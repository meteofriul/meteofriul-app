"""Run the complete TurismoFVG year control inside the shared pilot job."""
from datetime import date, datetime, timedelta, timezone
import json
import time
from zoneinfo import ZoneInfo

from .pilot_regional_display_audit import create_year_display_audit
from .pilot_regional_filtered import fetch_year_partitioned, fetch_year_resilient
from .pilot_regional_historical import resolve_historical_years
from .pilot_regional_sitemap import discover_detail_urls
from .pilot_regional_sitemap_audit import fetch_detail
from .pilot_regional_year_control import (create_snapshot, inspect_batch,
                                          reconcile_removed_future,
                                          reconcile_same_edition_duplicates,
                                          summary)


NEAR_HOURS = 48
FAR_HOURS = 96
INACTIVE_HOURS = 7 * 24
NEXT_ORDINARY_REFRESH_HOURS = 24
# A 48-page batch can require three waves of 16 reads. Each read may make
# two HTTP attempts with 4s connect / 15s read timeouts. Leave enough time
# for the result to return to the parent process before its 360s hard limit.
DETAIL_BATCH_MIN_REMAINING_SECONDS = 90
FULL_DETAIL_BATCH_MIN_REMAINING_SECONDS = 180


def detail_age_limit_hours(result, *, today):
    """Keep near dates freshest for either annual or rolling verification."""
    if result.get('status') == 'detail_aligned':
        event = result.get('event') or {}
        try:
            start = date.fromisoformat(event['start_date'])
        except (KeyError, TypeError, ValueError):
            return NEAR_HOURS
        return NEAR_HOURS if start <= today + timedelta(days=7) else FAR_HOURS
    if result.get('status') in {'excluded_current_year', 'past_event',
                                'non_event', 'non_event_experience'}:
        return INACTIVE_HOURS
    return NEAR_HOURS


def job_results_fresh(control, *, today, now=None):
    now = now or datetime.now(timezone.utc)
    if set(control.get('results') or {}) != set(control.get('entries') or {}):
        return False
    for result in control['results'].values():
        try:
            checked = datetime.fromisoformat(result['checked_at'])
            age = now - checked
        except (KeyError, TypeError, ValueError):
            return False
        if (checked.tzinfo is None or age < timedelta(0)
                or age > timedelta(hours=detail_age_limit_hours(result, today=today))):
            return False
    return True


def _result_within_age(result, *, today, now):
    try:
        checked = datetime.fromisoformat(result['checked_at'])
        age = now - checked
    except (KeyError, TypeError, ValueError):
        return False
    return (checked.tzinfo is not None and timedelta(0) <= age
            <= timedelta(hours=detail_age_limit_hours(result, today=today)))


def detail_due_before_next_refresh(result, *, today, now):
    """Recheck valid details only when their proof expires by the next run."""
    try:
        checked = datetime.fromisoformat(result['checked_at'])
        age = now - checked
    except (KeyError, TypeError, ValueError):
        return True
    if checked.tzinfo is None or age < timedelta(0):
        return True
    limit = detail_age_limit_hours(result, today=today)
    return age >= timedelta(hours=max(0, limit - NEXT_ORDINARY_REFRESH_HOURS))


def known_future_evidence(previous_control, previous_batch):
    """Retain verified distant cards until they enter a later rolling window."""
    prior = previous_control or {}
    evidence = dict(prior.get('known_future') or {})
    for card in (previous_batch or {}).get('events', []):
        url = card.get('url')
        entry = (prior.get('entries') or {}).get(url)
        result = (prior.get('results') or {}).get(url)
        if (url and card.get('start_date') and entry
                and result and result.get('status') == 'detail_aligned'):
            evidence[url] = {'entry': entry, 'result': result}
    return evidence


def _evidence_occurrences(witness):
    result = witness['result']
    event = result.get('event') or {}
    if event.get('verified_programme_occurrences'):
        return event['verified_programme_occurrences']
    if (event.get('schedule_kind') == 'occurrences'
            or result.get('schedule_interpretation') == 'recurrence_requires_expansion'):
        return (event.get('occurrences')
                or (witness['entry'].get('candidate') or {}).get('listing_occurrences')
                or [])
    return None


def evidence_overlaps_window(witness, *, today, window_end):
    """A recurring listing needs an actual date in the publication window."""
    occurrences = _evidence_occurrences(witness)
    if occurrences is not None:
        return any(today.isoformat() <= day <= window_end.isoformat()
                   for day in occurrences if isinstance(day, str))
    event = witness['result'].get('event') or {}
    return ((event.get('start_date') or '') <= window_end.isoformat()
            and (event.get('end_date') or '') >= today.isoformat())


def evidence_has_future_after_window(witness, *, window_end):
    occurrences = _evidence_occurrences(witness)
    if occurrences is not None:
        return any(day > window_end.isoformat()
                   for day in occurrences if isinstance(day, str))
    event = witness['result'].get('event') or {}
    return (event.get('start_date') or '') > window_end.isoformat()


def collect_regional_verified(previous_control=None, *, today=None,
                              fetch_calendar=fetch_year_partitioned,
                              fetch_sitemap=discover_detail_urls,
                              fetch_html=None, max_seconds=335):
    """Collect once for the year, checkpointing a partial result without publishing it."""
    today = today or datetime.now(ZoneInfo('Europe/Rome')).date()
    if not isinstance(today, date) or not 30 <= max_seconds <= 335:
        raise ValueError('invalid TurismoFVG job bounds')
    deadline = time.monotonic() + max_seconds
    calendar = fetch_calendar(date(today.year, 1, 1),
                              date(today.year, 12, 31), max_workers=16)
    sitemap = fetch_sitemap()
    if previous_control and previous_control.get('as_of_date', '')[:4] != str(today.year):
        previous_control = None
    control = create_snapshot(calendar, sitemap, today=today,
                              previous=previous_control,
                              max_result_age_days=7)
    now = datetime.now(timezone.utc)
    retained = {}
    for url, result in control['results'].items():
        try:
            checked = datetime.fromisoformat(result['checked_at'])
            age = now - checked
        except (KeyError, TypeError, ValueError):
            continue
        if (checked.tzinfo is not None and timedelta(0) <= age
                <= timedelta(hours=detail_age_limit_hours(result, today=today))):
            retained[url] = result
    control = {**control, 'results': retained}

    def detail(url):
        return (fetch_html(url) if fetch_html is not None
                else fetch_detail(url))

    refreshed = set()
    while time.monotonic() < deadline - 20:
        pending = [url for url in control['entries']
                   if url not in control['results']
                   and control['attempts'].get(url, {}).get('count', 0) < 3]
        if not pending:
            if set(control['results']) != set(control['entries']):
                break
            now = datetime.now(timezone.utc)
            due = []
            for url, result in control['results'].items():
                if url in refreshed or result.get('status') == 'duplicate_detail':
                    continue
                try:
                    age = now - datetime.fromisoformat(result['checked_at'])
                    limit = detail_age_limit_hours(result, today=today)
                    if age >= timedelta(hours=limit / 2):
                        due.append((age.total_seconds() / (limit * 3600), url))
                except (KeyError, TypeError, ValueError):
                    due.append((1.0, url))
            if not due:
                break
            due.sort(reverse=True)
            chosen = {url for _, url in due[:48]}
            control = {**control, 'results': {
                url: result for url, result in control['results'].items()
                if url not in chosen}}
        updated = inspect_batch(control, batch_size=48, max_workers=16,
                                fetch_html=detail)
        if (updated['results'] == control['results']
                and updated['attempts'] == control['attempts']):
            raise RuntimeError('TurismoFVG detail inspection made no progress')
        refreshed.update(set(updated['results']) - set(control['results']))
        control = updated
    if (set(control['results']) == set(control['entries'])
            and not control['attempts'] and time.monotonic() < deadline - 20):
        control = reconcile_same_edition_duplicates(control)
        control = resolve_historical_years(
            control,
            fetch_window=lambda start, end: fetch_calendar(
                start, end, max_workers=16),
            fetch_html=detail)
        if previous_control:
            control = reconcile_removed_future(control, previous_control)

    stats = summary(control)
    within_budget = time.monotonic() <= deadline
    fresh_details = job_results_fresh(control, today=today)
    complete = (stats['source_complete'] and not stats['ambiguous']
                and not stats['review_required'] and fresh_details)
    verification = {'collection_mode': 'complete-annual-year-control',
                    'as_of_date': today.isoformat(),
                    'index_fingerprint': control['index_fingerprint'],
                    'inventory_urls': stats['inventory_urls'],
                    'calendar_pages': stats['calendar_pages'],
                    'source_complete': complete,
                    'near_detail_age_hours': NEAR_HOURS,
                    'far_detail_age_hours': FAR_HOURS,
                    'inactive_detail_age_hours': INACTIVE_HOURS,
                    'within_budget': within_budget,
                    'pending': stats['pending'],
                    'ambiguous': stats['ambiguous'],
                    'review_required': stats['review_required']}
    if not complete or not within_budget:
        return {'status': 'error', 'error_type': 'incomplete_source',
                'year_control': control, 'verification': verification,
                'events': [], 'review_required': [
                    {'url': url, 'reason': result.get('reason')}
                    for url, result in control['results'].items()
                    if result.get('status') in {'ambiguous', 'review_required'}]}
    display = create_year_display_audit(control, today=today)
    if not display['source_complete'] or display['quarantined'] or display['review']:
        return {'status': 'error', 'error_type': 'source_verification_failed',
                'year_control': control, 'verification': verification,
                'events': [], 'review_required': display['review'] + display['quarantined']}
    verification['cards_total'] = len(display['cards'])
    verification['cards_with_preview'] = sum(
        bool(card.get('description_excerpt')) for card in display['cards'])
    return {'status': 'ok', 'events': display['cards'],
            'year_control': control, 'verification': verification,
            'coverage': 'regional-annual-calendar-sitemap-and-details-verified',
            'review_required': []}


def collect_regional_window_verified(previous_control=None, previous_batch=None,
                                     *, today=None,
                                     fetch_calendar=fetch_year_resilient,
                                     fetch_sitemap=discover_detail_urls,
                                     fetch_html=None, max_seconds=335,
                                     clock=None):
    """Verify the next 45 days, including active events and sitemap changes.

    The first run may inspect the full sitemap. Later runs use the saved
    control to inspect only dated cards, still-active URLs and changed sitemap
    entries. Each detail is accounted for; isolated failures require healthy
    current detail evidence before the verified cards can be published.
    """
    today = today or datetime.now(ZoneInfo('Europe/Rome')).date()
    if not isinstance(today, date) or not 30 <= max_seconds <= 335:
        raise ValueError('invalid TurismoFVG job bounds')
    if clock is None:
        clock = time.monotonic
    deadline = clock() + max_seconds
    detail_reserve = min(DETAIL_BATCH_MIN_REMAINING_SECONDS, max_seconds - 10)
    print(json.dumps({'event_turismofvg_progress': {
        'phase': 'window_started', 'budget_seconds': max_seconds}}), flush=True)
    window_end = today + timedelta(days=45)
    segments, cards, current_year_window_urls = [], [], set()
    cursor = today
    while cursor <= window_end:
        end = min(window_end, date(cursor.year, 12, 31))
        part = fetch_calendar(cursor, end, max_workers=16)
        if (part.get('start') != cursor.isoformat()
                or part.get('end') != end.isoformat()
                or part.get('declared_results') != part.get('cards_seen')
                or part.get('cards_seen') != len(part.get('cards') or [])
                or not isinstance(part.get('pages'), int) or part['pages'] < 1):
            raise ValueError('incomplete TurismoFVG dated window')
        segments.append({key: part[key] for key in
                         ('start', 'end', 'declared_results', 'cards_seen', 'pages')})
        cards.extend(part['cards'])
        if cursor.year == today.year:
            current_year_window_urls.update(card['url'] for card in part['cards'])
        cursor = end + timedelta(days=1)
    unique = {}
    for card in cards:
        identity = (card.get('url'), card.get('badge_date'),
                    card.get('title'), card.get('place'))
        unique[identity] = card
    calendar = {'start': today.isoformat(), 'end': window_end.isoformat(),
                'declared_results': len(unique), 'cards_seen': len(unique),
                'pages': sum(part['pages'] for part in segments),
                'cards': list(unique.values())}
    print(json.dumps({'event_turismofvg_progress': {
        'phase': 'calendar_verified', 'cards': len(calendar['cards']),
        'pages': calendar['pages']}}), flush=True)
    sitemap = fetch_sitemap()
    if (sitemap.get('status') != 'ok'
            or sitemap.get('unique_urls') != len(sitemap.get('detail_urls') or [])):
        raise ValueError('incomplete TurismoFVG sitemap')
    listed = {card['url'] for card in calendar['cards']}
    indexed = {item['url']: item for item in sitemap['detail_urls']}
    old_entries = (previous_control or {}).get('entries') or {}
    old_sitemap_index = ((previous_control or {}).get('sitemap_index')
                         or {url: entry.get('sitemap_lastmod')
                             for url, entry in old_entries.items()
                             if entry.get('in_sitemap')})
    future_evidence = known_future_evidence(previous_control, previous_batch)
    due_future = {
        url for url, witness in future_evidence.items()
        if evidence_overlaps_window(witness, today=today, window_end=window_end)
    }
    active_prior = {
        item['url'] for item in (previous_batch or {}).get('events', [])
        if item.get('url') and (item.get('end_date') or '') >= today.isoformat()
        and (not item.get('start_date')
             or item['start_date'] <= window_end.isoformat())
    } | due_future
    carried_prior = sorted(active_prior - listed)
    missing_prior = sorted(set(carried_prior) - set(indexed))
    changed = {
        url for url, item in indexed.items()
        if url not in old_sitemap_index
        or item.get('lastmod') != old_sitemap_index[url]
    }
    selected = listed | active_prior | changed
    narrowed_sitemap = {
        'status': 'ok',
        'detail_urls': [item for item in sitemap['detail_urls']
                        if item['url'] in selected],
        'unique_urls': len(set(indexed) & selected),
    }
    basis = previous_control
    if previous_control and due_future:
        basis = {**previous_control,
                 'entries': {**old_entries,
                             **{url: future_evidence[url]['entry']
                                for url in due_future}},
                 'results': {**(previous_control.get('results') or {}),
                             **{url: future_evidence[url]['result']
                                for url in due_future}}}
    control = create_snapshot(calendar, narrowed_sitemap, today=today,
                              previous=basis, max_result_age_days=7,
                              window_end=window_end,
                              prior_active_urls=carried_prior)
    control.update(calendar_segments=segments,
                   current_year_window_urls=sorted(current_year_window_urls),
                   sitemap_total_urls=sitemap['unique_urls'],
                   sitemap_selected_urls=narrowed_sitemap['unique_urls'],
                   sitemap_index={url: item.get('lastmod')
                                  for url, item in indexed.items()},
                   carried_prior_urls=carried_prior,
                   prior_detail_urls=missing_prior)
    now = datetime.now(timezone.utc)
    control = {**control, 'results': {
        url: result for url, result in control['results'].items()
        if _result_within_age(result, today=today, now=now)
    }}

    # Resume successful reads without trusting the failed attempt's inventory,
    # sitemap index, active-card carry or distant-event evidence.
    from .pilot_regional_checkpoint import resumable_details
    resumed = resumable_details(control, previous_batch, today=today, now=now)
    for url, result in resumed.items():
        retained = control['results'].get(url)
        if (retained is None or datetime.fromisoformat(result['checked_at'])
                > datetime.fromisoformat(retained['checked_at'])):
            control['results'][url] = result
    print(json.dumps({'event_turismofvg_progress': {
        'phase': 'inventory_ready', 'entries': len(control['entries']),
        'verified_details': len(control['results']),
        'resumed_details': len(resumed),
        'remaining_seconds': round(deadline - clock(), 1)}}), flush=True)

    def detail(url):
        return fetch_html(url) if fetch_html is not None else fetch_detail(url)

    from .pilot_regional_health import (detail_health, detail_health_verified,
        has_read_failures, pending_details, settle_detail_failures, structured_reads)
    refreshed = set()
    fallbacks = {}
    control['detail_observations'] = {}
    budget_reserved = False
    while True:
        remaining = deadline - clock()
        if remaining < detail_reserve:
            budget_reserved = True
            break
        batch_size = (48 if remaining >= FULL_DETAIL_BATCH_MIN_REMAINING_SECONDS
                      else 16)
        pending = [url for url in control['entries']
                   if url not in control['results']
                   and control['attempts'].get(url, {}).get('count', 0) < 3
                   and control['attempts'].get(url, {}).get('retryable', True)]
        if not pending:
            if set(control['results']) != set(control['entries']):
                break
            due = []
            now = datetime.now(timezone.utc)
            for url, result in control['results'].items():
                if url in refreshed or result.get('status') == 'duplicate_detail':
                    continue
                try:
                    age = now - datetime.fromisoformat(result['checked_at'])
                    limit = detail_age_limit_hours(result, today=today)
                    if detail_due_before_next_refresh(result, today=today, now=now):
                        due.append((age.total_seconds() / (limit * 3600), url))
                except (KeyError, TypeError, ValueError):
                    due.append((1.0, url))
            if not due:
                break
            due.sort(reverse=True)
            chosen = {url for _, url in due[:batch_size]}
            fallbacks.update({url: control['results'][url] for url in chosen})
            control = {**control, 'results': {
                url: result for url, result in control['results'].items()
                if url not in chosen}}
        updated = inspect_batch(control, batch_size=batch_size, max_workers=16,
                                fetch_html=detail, record_health=True)
        if (updated['results'] == control['results']
                and updated['attempts'] == control['attempts']):
            raise RuntimeError('TurismoFVG window inspection made no progress')
        refreshed.update(set(updated['results']) - set(control['results']))
        control = updated
        print(json.dumps({'event_turismofvg_progress': {
            'phase': 'detail_batch_completed', 'batch_size': batch_size,
            'verified_details': len(control['results']),
            'pending_details': len(control['entries']) - len(control['results']),
            'remaining_seconds': round(deadline - clock(), 1)}}), flush=True)
    # When every attempted read failed, a recent cached card alone is not proof
    # that the provider currently serves details. Probe up to three distinct
    # verified pages within the existing time budget, preserving their evidence.
    if has_read_failures(control) and not structured_reads(control):
        probes = sorted(url for url, result in control['results'].items()
                        if result.get('status') == 'detail_aligned'
                        and url not in control['detail_observations'])[:3]
        for url in probes:
            if (structured_reads(control)
                    or deadline - clock() < detail_reserve):
                break
            fallbacks.setdefault(url, control['results'][url])
            probe = {**control, 'results': {u: r for u, r in control['results'].items() if u != url}}
            # Restrict this health probe to its chosen URL; do not retry other pending URLs.
            blocked = {u: {**r, 'retryable': False} for u, r in control['attempts'].items()}
            updated = inspect_batch({**probe, 'attempts': blocked}, batch_size=1,
                                    max_workers=1, fetch_html=detail, record_health=True)
            updated['attempts'] = {**control['attempts'],
                                   **{u: r for u, r in updated['attempts'].items() if u == url}}
            control = updated
    stop_reason = ('budget_reserve' if budget_reserved else
                   'detail_failures' if control['attempts'] else 'complete')
    control = settle_detail_failures(control, fallbacks, today=today, stop_reason=stop_reason)
    if (set(control['results']) == set(control['entries'])
            and not control['attempts'] and clock() < deadline - 20):
        print(json.dumps({'event_turismofvg_progress': {
            'phase': 'historical_started',
            'remaining_seconds': round(deadline - clock(), 1)}}), flush=True)
        control = reconcile_same_edition_duplicates(control)
        control = resolve_historical_years(
            control, fetch_window=lambda start, end: fetch_calendar(
                start, end, max_workers=16), fetch_html=detail)
        print(json.dumps({'event_turismofvg_progress': {
            'phase': 'historical_finished',
            'remaining_seconds': round(deadline - clock(), 1)}}), flush=True)
    future_evidence.update({
        url: {'entry': control['entries'][url], 'result': result}
        for url, result in control['results'].items()
        if (result.get('status') == 'detail_aligned'
            and evidence_has_future_after_window(
                {'entry': control['entries'][url], 'result': result},
                window_end=window_end))
    })
    control['known_future'] = {
        url: witness for url, witness in future_evidence.items()
        if evidence_has_future_after_window(witness, window_end=window_end)
    }
    stats = summary(control)
    within_budget = clock() <= deadline
    print(json.dumps({'event_turismofvg_progress': {
        'phase': 'detail_stage_finished', 'verified_details': len(control['results']),
        'pending_details': stats['pending'], 'stop_reason': stop_reason,
        'within_budget': within_budget}}), flush=True)
    healthy = detail_health_verified(control, previous_control=basis, today=today,
                                     resumed_results=resumed)
    complete = (stats['inventory_complete'] and job_results_fresh(control, today=today)
                and healthy)
    verification = {'collection_mode': 'verified-rolling-45-day-window',
                    'as_of_date': today.isoformat(),
                    'window_end': window_end.isoformat(),
                    'source_complete': complete,
                    'within_budget': within_budget,
                    'index_fingerprint': control['index_fingerprint'],
                    'calendar_pages': stats['calendar_pages'],
                    'inventory_urls': stats['inventory_urls'],
                    'sitemap_total_urls': sitemap['unique_urls'],
                    'sitemap_selected_urls': narrowed_sitemap['unique_urls'],
                    'prior_detail_count': len(missing_prior),
                    'carried_prior_count': len(carried_prior),
                    'known_future_count': len(control['known_future']),
                    'calendar_segments': segments,
                    'pending': stats['pending'],
                    'ambiguous': stats['ambiguous'],
                    'review_required': stats['review_required'],
                    'detail_health': detail_health(control)}
    if not complete or not within_budget:
        return {'status': 'error', 'error_type': 'incomplete_source',
                'year_control': control, 'verification': verification,
                'detail_candidates': pending_details(control),
                'detail_diagnostics': control['detail_diagnostics'],
                'events': [], 'review_required': [
                    {'url': url, 'reason': result.get('reason')}
                    for url, result in control['results'].items()
                    if result.get('status') in {'ambiguous', 'review_required'}]}
    display = create_year_display_audit(control, today=today)
    if (not display['inventory_complete']
            or (not display['cards'] and (display['review'] or display['quarantined']))):
        return {'status': 'error', 'error_type': 'source_verification_failed',
                'year_control': control, 'verification': verification,
                'detail_candidates': pending_details(control),
                'detail_diagnostics': control['detail_diagnostics'],
                'events': [], 'review_required': display['review'] + display['quarantined']}
    issues = display['quarantined'] + display['review']
    if any(not isinstance(item, dict) or not item.get('url') for item in issues):
        return {'status': 'error', 'error_type': 'invalid_quarantine',
                'year_control': control, 'verification': verification,
                'events': [], 'review_required': issues}
    quarantined = {item['url']: {'url': item['url'],
                                'reason': item.get('reason') or item.get('status')
                                          or 'detail_requires_review'}
                   for item in issues}
    verification['cards_total'] = len(display['cards'])
    verification['cards_with_preview'] = sum(
        bool(card.get('description_excerpt')) for card in display['cards'])
    verification['quarantine_count'] = len(quarantined)
    return {'status': 'ok', 'events': display['cards'],
            'year_control': control, 'verification': verification,
            'detail_candidates': [], 'detail_diagnostics': control['detail_diagnostics'],
            'coverage': 'regional-rolling-calendar-sitemap-delta-and-details-verified',
            'review_required': list(quarantined.values())}
