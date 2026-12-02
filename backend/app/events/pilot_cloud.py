"""Pilot-only atomic catalog publication. No beta or weather object access."""
from datetime import datetime, timezone
import gzip
import hashlib
import json
import os
import time
from functools import partial
from zoneinfo import ZoneInfo
from .pilot_attems_audit import collect_audit as collect_attems_audit, watch_changes as attems_watch_changes
from .pilot_girofvg_watch import collect_watch as collect_girofvg_watch
from .pilot_catalog import PILOT_PROJECT, can_serve_previous_batch, source_age_failure
from .pilot_collection import collect
from .pilot_regional_checkpoint import decode_control
from .pilot_regional_annual_watch import run_bounded_watch
from .pilot_sources import source_adapters
from .pilot_recovery import log_source_recovery
from .source_controls import KEY as CONTROLS_KEY, paused_names, read_controls

BUCKET = os.environ.get('EVENTS_DATA_BUCKET', 'meteofriul-pilot-20260906-data')
KEY = os.environ.get('EVENTS_CATALOG_KEY', 'pilot/events/v1/catalog.json')
MAX_BYTES = 8 * 1024 * 1024
ARCHIVE_PREFIX = KEY.rsplit('/', 1)[0] + '/archive/daily'
TURISMO_RECOVERY_CLAIM_PREFIX = KEY.rsplit('/', 1)[0] + '/recovery-claims/turismofvg'
TRANSIENT_TURISMO_EXCEPTIONS = frozenset({
    'CalendarPageUnavailable', 'ReadTimeout', 'ConnectTimeout',
    'ConnectionError',
})


def conditional_turismo_recovery_skip(batch, *, paused, now):
    """Return a safe skip reason, or None for one bounded source-only retry."""
    today = now.astimezone(ZoneInfo('Europe/Rome')).date()
    if 'TurismoFVG' in paused:
        return 'paused'
    if not isinstance(batch, dict):
        return 'not_stale'
    if batch.get('last_automatic_recovery_date') == today.isoformat():
        return 'already_attempted_today'
    if batch.get('status') in {'fresh', 'partial'}:
        return (None if source_age_failure(batch, now=now) == 'source_expired'
                else 'not_stale')
    if batch.get('status') != 'stale':
        return 'not_stale'
    pending = batch.get('last_attempt_pending_count')
    if batch.get('last_attempt_error_type') == 'incomplete_source':
        if isinstance(pending, int) and not isinstance(pending, bool) and pending > 0:
            return None
        # A run can exhaust its refresh budget with no missing detail candidates.
        verification = batch.get('last_attempt_verification')
        verification = verification if isinstance(verification, dict) else {}
        health = verification.get('detail_health')
        health = health if isinstance(health, dict) else {}
        if (verification.get('source_complete') is False
                and verification.get('within_budget') is True
                and type(verification.get('inventory_urls')) is int
                and verification['inventory_urls'] > 0
                and health.get('stop_reason') == 'budget_reserve'
                and type(health.get('failed_reads')) is int
                and health['failed_reads'] == 0
                and type(health.get('structured_reads')) is int
                and health['structured_reads'] > 0):
            return None
    if (batch.get('last_attempt_error_type') == 'adapter_exception'
            and batch.get('last_attempt_exception_type')
            in TRANSIENT_TURISMO_EXCEPTIONS):
        return None
    return 'not_transient_or_incomplete'


def claim_conditional_turismo_recovery(client, *, today, catalog_generation):
    """Allow at most one scheduled source read per local day, even on duplicate delivery."""
    from google.api_core.exceptions import PreconditionFailed

    key = f'{TURISMO_RECOVERY_CLAIM_PREFIX}/{today.isoformat()}.json'
    claim = client.bucket(BUCKET).blob(key)
    data = json.dumps({'schema': 'event-source-recovery-claim-v1',
                       'source': 'TurismoFVG', 'date': today.isoformat(),
                       'catalog_generation': catalog_generation})
    try:
        claim.upload_from_string(data, content_type='application/json',
                                 if_generation_match=0, timeout=20)
    except PreconditionFailed:
        return False
    return True


def annual_watch_due(today, previous=None):
    if today.weekday() != 0:
        return False
    try:
        checked = datetime.fromisoformat(previous['checked_at'])
        checked_today = checked.astimezone(ZoneInfo('Europe/Rome')).date() == today
    except (KeyError, TypeError, ValueError):
        checked_today = False
    return not ((previous or {}).get('status') == 'checked' and checked_today)


def _save_catalog(blob, generation, catalog):
    data = json.dumps(catalog, ensure_ascii=False, allow_nan=False).encode('utf-8')
    if len(data) > MAX_BYTES:
        raise ValueError('catalog too large')
    # Compare-and-swap prevents an overlapping job from overwriting a newer run.
    blob.upload_from_string(data, content_type='application/json',
                            if_generation_match=generation, timeout=30)


def archive_previous_catalog(client, previous, previous_bytes, generation):
    """Keep one immutable, recoverable copy per UTC day before replacement."""
    if not previous or not previous_bytes or not generation:
        return 'no_previous_catalog'
    if previous.get('schema') != 'pilot-events-v1':
        return 'invalid_schema'
    try:
        attempted = datetime.fromisoformat(previous['attempted_at'].replace('Z', '+00:00'))
        if attempted.tzinfo is None:
            return 'invalid_timestamp'
    except (KeyError, AttributeError, ValueError, TypeError):
        return 'invalid_timestamp'
    # A failed first collection is not evidence worth calling a verified copy.
    if not any(isinstance(batch, dict) and isinstance(batch.get('events'), list)
               and isinstance(batch.get('updated_at'), str)
               and batch.get('status') in {'fresh', 'partial', 'stale'}
               for batch in (previous.get('sources') or {}).values()):
        return 'no_verified_batch'
    if len(previous_bytes) > MAX_BYTES:
        return 'catalog_too_large'
    key = f'{ARCHIVE_PREFIX}/{attempted.date().isoformat()}.json.gz'
    archive = client.bucket(BUCKET).blob(key)
    digest = hashlib.sha256(previous_bytes).hexdigest()
    archive.metadata = {'catalog_generation': str(generation),
                        'catalog_sha256': digest,
                        'catalog_attempted_at': attempted.isoformat()}
    from google.api_core.exceptions import PreconditionFailed
    try:
        archive.upload_from_string(gzip.compress(previous_bytes, mtime=0),
                                   content_type='application/gzip',
                                   if_generation_match=0, timeout=30)
    except PreconditionFailed:
        return 'already_archived'
    restored = gzip.decompress(archive.download_as_bytes(timeout=30))
    if hashlib.sha256(restored).hexdigest() != digest:
        raise ValueError('catalog archive readback mismatch')
    return 'archived'


def log_catalog_archive(client, previous, previous_bytes, generation):
    try:
        result = archive_previous_catalog(client, previous, previous_bytes, generation)
    except Exception as exc:
        print(json.dumps({'severity': 'ERROR', 'event': 'events_catalog_archive',
                          'status': 'failed', 'exception_type': type(exc).__name__}),
              flush=True)
    else:
        print(json.dumps({'event': 'events_catalog_archive', 'status': result}),
              flush=True)


def log_unavailable_sources(catalog, selected_sources):
    """Report unavailable ordinary-cycle sources only after persistence."""
    sources = catalog.get('sources') or {}
    failures = []
    now = datetime.now(timezone.utc)
    for name in sorted(selected_sources):
        batch = sources.get(name) or {}
        if batch.get('status') in {'fresh', 'partial'}:
            continue
        candidate_count = visible_snapshot_candidate_count(batch, now=now)
        failures.append({
            'source': name, 'status': batch.get('status'),
            'error_type': batch.get('last_attempt_error_type') or 'source_error',
            'exception_type': batch.get('last_attempt_exception_type'),
            'last_verified_at': batch.get('updated_at'),
            'last_attempted_at': batch.get('last_attempted_at'),
            'published_count': candidate_count,
            'serving_previous_snapshot': bool(candidate_count),
        })
    if failures:
        print(json.dumps({
            'event': 'event_sources_unavailable', 'severity': 'WARNING',
            'source_names': ', '.join(item['source'] for item in failures),
            'sources': failures, 'catalog_attempted_at': catalog.get('attempted_at'),
            'api_verified': False,
        }, ensure_ascii=False), flush=True)


def visible_snapshot_candidate_count(batch, *, now):
    """Count records eligible for API filtering, not necessarily in a radius."""
    status = batch.get('status')
    if status in {'fresh', 'partial'}:
        return len(batch.get('events') or [])
    if can_serve_previous_batch(batch) and not source_age_failure(batch, now=now):
        return len(batch.get('events') or [])
    return 0


def publish(client, *, project, adapters=None, retry_failed=False, source=None,
            conditional_turismo_recovery=False):
    started = time.monotonic()
    if project != PILOT_PROJECT or client.project != PILOT_PROJECT:
        raise ValueError('isolated events project required')
    if adapters is not None and (retry_failed or source or conditional_turismo_recovery):
        raise ValueError('explicit adapters cannot be combined with recovery modes')
    if sum(bool(value) for value in (source, retry_failed,
                                    conditional_turismo_recovery)) > 1:
        raise ValueError('source selection and recovery modes are exclusive')
    blob = client.bucket(BUCKET).blob(KEY)
    from google.api_core.exceptions import NotFound
    previous_bytes = None
    try:
        blob.reload(timeout=20)
        generation = int(blob.generation)
        if blob.size > MAX_BYTES:
            raise ValueError('catalog too large')
        previous_bytes = blob.download_as_bytes(if_generation_match=generation, timeout=20)
        previous = json.loads(previous_bytes)
        if previous.get('schema') != 'pilot-events-v1':
            raise ValueError('unexpected catalog schema')
    except NotFound:
        previous, generation = None, 0
    registered_adapters = source_adapters(project) if adapters is None else None
    controls, _ = read_controls(client.bucket(BUCKET).blob(CONTROLS_KEY)) if adapters is None else (None, None)
    paused = paused_names(controls, today=datetime.now(ZoneInfo('Europe/Rome')).date()) if controls else set()
    if conditional_turismo_recovery:
        recovery_now = datetime.now(timezone.utc)
        local_today = recovery_now.astimezone(ZoneInfo('Europe/Rome')).date()
        reason = conditional_turismo_recovery_skip(
            (previous or {}).get('sources', {}).get('TurismoFVG'),
            paused=paused, now=recovery_now)
        if reason:
            return {'event': 'event_source_conditional_recovery',
                    'action': 'skipped', 'reason': reason,
                    'source': 'TurismoFVG'}
        if not claim_conditional_turismo_recovery(
                client, today=local_today, catalog_generation=generation):
            return {'event': 'event_source_conditional_recovery',
                    'action': 'skipped', 'reason': 'already_claimed_today',
                    'source': 'TurismoFVG'}
        previous_batch = previous['sources']['TurismoFVG']
        due_reason = (previous_batch.get('last_attempt_error_type')
                      if previous_batch.get('status') == 'stale'
                      else 'source_expired')
        print(json.dumps({'event': 'event_source_conditional_recovery',
                          'source': 'TurismoFVG', 'action': 'run',
                          'reason': due_reason}, ensure_ascii=False), flush=True)
        selected_adapters = {'TurismoFVG': registered_adapters['TurismoFVG']}
    elif source:
        if source not in registered_adapters:
            raise ValueError('unknown registered source')
        selected_adapters = {source: registered_adapters[source]}
    elif retry_failed:
        failed = {name for name, batch in (previous or {}).get('sources', {}).items()
                  if isinstance(batch, dict)
                  and batch.get('status') not in {'fresh', 'partial'}}
        selected_adapters = {name: adapter for name, adapter in registered_adapters.items()
                             if name in failed and name not in paused}
        if not selected_adapters:
            raise ValueError('no failed registered source to retry')
    else:
        selected_adapters = adapters if adapters is not None else {
            name: adapter for name, adapter in registered_adapters.items() if name not in paused}
    single_turismo_recovery = (source == 'TurismoFVG'
                               or conditional_turismo_recovery)
    if adapters is None:
        from .pilot_regional_verified import collect_regional_window_verified
        checkpoint = ((previous or {}).get('sources', {}).get('TurismoFVG', {})
                      .get('control_checkpoint'))
        try:
            previous_control = decode_control(checkpoint) if checkpoint else None
        except (TypeError, ValueError):
            previous_control = None
        if 'TurismoFVG' in selected_adapters:
            selected_adapters['TurismoFVG'] = partial(
                collect_regional_window_verified, previous_control,
                previous_batch=(previous or {}).get('sources', {}).get('TurismoFVG'),
                **({'max_seconds': 755} if single_turismo_recovery else {}))
        if 'Pordenonelegge' in selected_adapters:
            from .pilot_pordenonelegge import collect_pordenonelegge
            selected_adapters['Pordenonelegge'] = partial(
                collect_pordenonelegge,
                previous_batch=(previous or {}).get('sources', {}).get('Pordenonelegge'))
    source_timeouts = {name: budget for name, budget in
                       (("TurismoFVG", 780 if single_turismo_recovery else 360),
                        ("Paesi in Festa", 90),
                        ("SagreFVG", 75), ("Pordenonelegge", 20),
                        ("Pordenone Pensa", 25),
                        ("Le Giornate del Cinema Muto", 30),
                        ("Azalea", 20), ("CSS Udine", 20),
                        ("Teatro Verdi Pordenone", 60),
                        ("Teatro Verdi Trieste", 25),
                        ("Villa Manin", 65),
                        ("Magazzino delle Idee", 30),
                        ("MESS", 10),
                        ("Galleria Spazzapan", 10),
                        ("Barcolana", 35))
                       if name in selected_adapters}
    # Fifteen bounded sources leave room for read-only inventory watches.
    catalog = collect(project, selected_adapters, previous,
                      datetime.now(timezone.utc).isoformat(), timeout=55,
                      source_timeouts=source_timeouts)
    if conditional_turismo_recovery:
        catalog['sources']['TurismoFVG']['last_automatic_recovery_date'] = (
            local_today.isoformat())
    if controls is not None:
        catalog['source_controls_revision'] = controls['revision']
        catalog['paused_sources'] = sorted(paused)
    # A source-only retry does not claim to have rerun the inventory monitors.
    catalog['monitors'] = dict((previous or {}).get('monitors') or {})
    # Retire old diagnostic entries even when this run only retries sources.
    catalog['monitors'].pop('Anteprima Sagre', None)
    catalog['monitors'].pop('Pro Loco FVG', None)
    report_now = datetime.now(timezone.utc)
    report = {name: {'status': batch['status'], 'count': len(batch['events']),
                     'published_count': (0 if name in paused else
                                         visible_snapshot_candidate_count(batch, now=report_now)),
                     'failure_tag': ('quarantined_cards' if batch['status'] == 'partial' else
                                     (batch.get('last_attempt_error_type') or 'source_error')
                                     if batch['status'] != 'fresh' else None),
                     'review_count': (len(batch.get('review_required', []))
                                      if batch['status'] in {'fresh', 'partial'}
                                      else batch.get('last_attempt_review_count', 0)),
                     'pending_count': (len(batch.get('detail_candidates', []))
                                       if batch['status'] in {'fresh', 'partial'}
                                       else batch.get('last_attempt_pending_count', 0)),
                     'detail_diagnostics': list(((
                         batch.get('detail_diagnostics') if batch['status'] in {'fresh', 'partial'}
                         else batch.get('last_attempt_detail_diagnostics')) or {}).values())[:30],
                     'verification': {
                         key: value for key, value in ((
                             batch.get('verification') if batch['status'] in {'fresh', 'partial'}
                             else batch.get('last_attempt_verification')) or {}).items()
                         if key in {'collection_mode', 'source_complete', 'records_scanned',
                                    'review_count', 'cards_total', 'quarantine_count',
                                    'pending', 'ambiguous', 'within_budget', 'detail_health'}},
                     'review_issues': [
                         {'url': item.get('url'), 'reason': item.get('reason'),
                          **({'reasons': item['reasons']} if item.get('reasons') else {})}
                         for item in ((batch.get('review_required')
                                       if batch['status'] in {'fresh', 'partial'}
                                       else batch.get('last_attempt_issues')) or [])[:30]
                         if isinstance(item, dict)]}
              for name, batch in catalog['sources'].items()}
    incomplete = [name for name in selected_adapters
                  if catalog['sources'].get(name, {}).get('status')
                  not in {'fresh', 'partial'}]
    invalid_source_states = [name for name in selected_adapters
                             if catalog['sources'].get(name, {}).get('status')
                             not in {'fresh', 'partial', 'stale', 'unavailable'}]
    ordinary_refresh = (adapters is None and not retry_failed and not source
                        and not conditional_turismo_recovery)
    if incomplete and (not ordinary_refresh or invalid_source_states):
        # Targeted retries retain their failure result when verification fails.
        # The ordinary cycle reports source health separately after persistence.
        if ordinary_refresh:
            log_catalog_archive(client, previous, previous_bytes, generation)
        _save_catalog(blob, generation, catalog)
        log_source_recovery(previous, catalog, selected_adapters)
        print(json.dumps({'event_source_verification': report}, ensure_ascii=False), flush=True)
        raise RuntimeError('event source verification failed: ' + ', '.join(sorted(incomplete)))
    watch_failures = []
    candidate_watch_alerts = []
    if ordinary_refresh:
        monitored_at = catalog.get('attempted_at') or datetime.now(timezone.utc).isoformat()
        monitor_status = {}
        try:
            attems = collect_attems_audit(datetime.now(ZoneInfo('Europe/Rome')).date())
            changes = attems_watch_changes(attems)
        except Exception as exc:
            monitor_status['Palazzo Attems'] = {
                'status': 'unverified', 'tag': 'upstream_unavailable',
                'checked_at': monitored_at}
            candidate_watch_alerts.append({
                'monitor': 'Palazzo Attems', 'status': 'unverified',
                'reason': 'upstream_unavailable',
                'exception_type': type(exc).__name__})
        else:
            monitor_status['Palazzo Attems'] = {
                'status': 'review_required' if changes else 'checked',
                'source_complete': attems['source_complete'],
                'checked_at': monitored_at}
            print(json.dumps({'palazzo_attems_watch': {
                'source_complete': attems['source_complete'],
                'event_api_count': attems['event_api_count'],
                'current_exhibition_count': attems['current_exhibition_count'],
                'known_blockers': len(attems['blockers']),
                'changes': changes}}, ensure_ascii=False), flush=True)
            if changes:
                candidate_watch_alerts.append({
                    'monitor': 'Palazzo Attems', 'status': 'review_required',
                    'change_count': len(changes), 'changes': changes[:10]})
        try:
            girofvg = collect_girofvg_watch(datetime.now(ZoneInfo('Europe/Rome')).date())
        except Exception as exc:
            monitor_status['GiroFVG'] = {
                'status': 'unverified', 'tag': 'upstream_unavailable',
                'checked_at': monitored_at}
            candidate_watch_alerts.append({
                'monitor': 'GiroFVG', 'status': 'unverified',
                'reason': 'upstream_unavailable',
                'exception_type': type(exc).__name__})
        else:
            monitor_status['GiroFVG'] = {
                'status': 'review_required' if girofvg['changes'] else 'checked',
                'source_complete': girofvg['source_complete'],
                'checked_at': monitored_at}
            print(json.dumps({'girofvg_watch': {
                'source_complete': girofvg['source_complete'],
                'sitemap_urls': girofvg['sitemap_urls'],
                'category_pages_expected': girofvg['category_pages_expected'],
                'category_pages_read': girofvg['category_pages_read'],
                'known_page_errors': girofvg['known_page_errors'],
                'changes': girofvg['changes']}}, ensure_ascii=False), flush=True)
            if girofvg['changes']:
                candidate_watch_alerts.append({
                    'monitor': 'GiroFVG', 'status': 'review_required',
                    'change_count': len(girofvg['changes']),
                    'changes': girofvg['changes'][:10]})
        annual_name = 'TurismoFVG annual inventory'
        previous_annual = ((previous or {}).get('monitors') or {}).get(annual_name)
        local_today = datetime.now(ZoneInfo('Europe/Rome')).date()
        if 'TurismoFVG' in incomplete:
            monitor_status[annual_name] = {
                'status': 'unverified', 'tag': 'source_unavailable',
                'checked_at': monitored_at}
        elif 'TurismoFVG' not in paused and annual_watch_due(local_today, previous_annual):
            try:
                if time.monotonic() - started >= 600:
                    raise TimeoutError('insufficient remaining job budget')
                regional_control = decode_control(
                    catalog['sources']['TurismoFVG']['control_checkpoint'])
                window_urls = regional_control['current_year_window_urls']
                annual = run_bounded_watch(local_today, window_urls)
            except Exception as exc:
                monitor_status[annual_name] = {
                    'status': 'unverified', 'tag': 'annual_inventory_unavailable',
                    'checked_at': monitored_at,
                    'exception_type': type(exc).__name__}
                watch_failures.append('TurismoFVG annual inventory watch unavailable: '
                                      + type(exc).__name__)
            else:
                monitor_status[annual_name] = {
                    'status': 'checked' if annual['source_complete']
                              else 'review_required',
                    'source_complete': annual['source_complete'],
                    'checked_at': monitored_at,
                    'calendar_cards': annual['calendar_cards'],
                    'calendar_pages': annual['calendar_pages'],
                    'missing_window_count': annual['missing_window_count']}
                print(json.dumps({'turismofvg_annual_inventory_watch': annual},
                                 ensure_ascii=False), flush=True)
                if not annual['source_complete']:
                    watch_failures.append('TurismoFVG annual inventory mismatch')
        elif previous_annual:
            monitor_status[annual_name] = previous_annual
        catalog['monitors'] = monitor_status
    if ordinary_refresh:
        log_catalog_archive(client, previous, previous_bytes, generation)
    _save_catalog(blob, generation, catalog)
    log_source_recovery(previous, catalog, selected_adapters)
    if ordinary_refresh:
        log_unavailable_sources(catalog, incomplete)
    if incomplete:
        print(json.dumps({'event_source_verification': report},
                         ensure_ascii=False), flush=True)
    if candidate_watch_alerts:
        # A dedicated log alert reports candidate-site changes independently
        # of the publication result for the fifteen approved sources.
        print(json.dumps({'severity': 'WARNING',
                          'event': 'event_candidate_watch_alert',
                          'alerts': candidate_watch_alerts},
                         ensure_ascii=False), flush=True)
    if watch_failures:
        raise RuntimeError(' | '.join(watch_failures))
    return report


if __name__ == '__main__':
    import argparse
    from google.cloud import storage
    parser = argparse.ArgumentParser(description='Refresh the verified Events catalog')
    actions = parser.add_mutually_exclusive_group()
    actions.add_argument('--retry-failed', action='store_true',
                         help='recollect only registered sources tagged as failed')
    actions.add_argument('--source', help='recollect one registered source only')
    actions.add_argument('--recover-turismofvg-if-stale', action='store_true',
                         help='retry TurismoFVG once per local date only after a transient or incomplete run')
    options = parser.parse_args()
    project = os.environ.get('GOOGLE_CLOUD_PROJECT')
    if project != PILOT_PROJECT:
        raise ValueError('isolated events project required')
    print(json.dumps(publish(storage.Client(project=project), project=project,
                             retry_failed=options.retry_failed,
                             source=options.source,
                             conditional_turismo_recovery=options.recover_turismofvg_if_stale)))
