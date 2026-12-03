import gzip
import hashlib
import json
import unittest
from datetime import date, datetime, timezone
from unittest.mock import Mock, patch
from zoneinfo import ZoneInfo
from google.api_core.exceptions import PreconditionFailed

from app.events.pilot_catalog import PILOT_PROJECT, merge_collection
from app.events.pilot_cloud import (ARCHIVE_PREFIX, BUCKET, archive_previous_catalog,
                                     annual_watch_due, claim_conditional_turismo_recovery,
                                     conditional_turismo_recovery_skip, log_catalog_archive, publish,
                                    visible_snapshot_candidate_count)
from app.events.pilot_regional_checkpoint import encode_control
from app.events.pilot_sources import source_adapters
from app.events.pilot_source_policy import APPROVED_SOURCES
from app.events.pilot_recovery import log_source_recovery


class SourceRecoveryTests(unittest.TestCase):
    OLD = '2026-10-26T04:00:00Z'
    NEW = '2026-10-27T04:00:00Z'

    def test_log_count_distinguishes_retained_timeout_from_invalid_snapshot(self):
        now = datetime.fromisoformat(self.NEW.replace('Z', '+00:00'))
        batch = {'status': 'stale', 'events': [{'title': 'verified'}],
                 'updated_at': self.OLD, 'last_attempt_error_type': 'timeout'}
        self.assertEqual(visible_snapshot_candidate_count(batch, now=now), 1)
        self.assertEqual(visible_snapshot_candidate_count(
            {**batch, 'last_attempt_error_type': 'source_verification_failed'}, now=now), 0)

    def prior_failure(self):
        valid = merge_collection(PILOT_PROJECT, None, {
            'Barcolana': {'status': 'ok', 'events': [{'title': 'Old'}]}},
            '2026-10-25T04:00:00Z')
        return merge_collection(PILOT_PROJECT, valid, {
            'Barcolana': {'status': 'error', 'error_type': 'timeout'}}, self.OLD)

    @patch('app.events.pilot_cloud.collect')
    def test_recovery_is_logged_only_after_persistence_and_only_once(self, collect):
        for status, events in [('ok', [{'title': 'New'}]), ('ok', []),
                               ('partial', [{'title': 'Verified subset'}])]:
            with self.subTest(status=status, count=len(events)):
                previous = self.prior_failure()
                collected = merge_collection(PILOT_PROJECT, previous, {
                    'Barcolana': {'status': status, 'events': events,
                                  'review_required': ([{'reason': 'conflict'}]
                                                      if status == 'partial' else [])}
                }, self.NEW)
                collect.return_value = collected
                blob = Mock(generation=7, size=100)
                blob.download_as_bytes.return_value = json.dumps(previous).encode()
                client = Mock(project=PILOT_PROJECT)
                client.bucket.return_value.blob.return_value = blob
                seen = []
                def printed(line, **_):
                    blob.upload_from_string.assert_called_once()
                    seen.append(json.loads(line))
                with patch('builtins.print', side_effect=printed):
                    publish(client, project=PILOT_PROJECT, adapters={'Barcolana': object()})
                self.assertEqual(len(seen), 1)
                recovered = seen[0]['recovered'][0]
                self.assertEqual(recovered['published_count'], len(events))
                self.assertEqual(recovered['status'], 'partial' if status == 'partial' else 'fresh')
                self.assertEqual(seen[0]['partial_sources'], ['Barcolana'] if status == 'partial' else [])
                self.assertFalse(seen[0]['api_verified'])
                with patch('builtins.print') as output:
                    log_source_recovery(collected, collected, ['Barcolana'])
                output.assert_not_called()

    @patch('app.events.pilot_cloud.collect')
    def test_failed_storage_write_never_reports_recovery(self, collect):
        previous = self.prior_failure()
        collect.return_value = merge_collection(PILOT_PROJECT, previous, {
            'Barcolana': {'status': 'ok', 'events': []}}, self.NEW)
        blob = Mock(generation=7, size=100)
        blob.download_as_bytes.return_value = json.dumps(previous).encode()
        blob.upload_from_string.side_effect = RuntimeError('conditional write failed')
        client = Mock(project=PILOT_PROJECT)
        client.bucket.return_value.blob.return_value = blob
        with patch('builtins.print') as output:
            with self.assertRaisesRegex(RuntimeError, 'conditional write failed'):
                publish(client, project=PILOT_PROJECT, adapters={'Barcolana': object()})
        output.assert_not_called()

    def test_old_missing_invalid_or_unselected_batches_never_report_recovery(self):
        previous = self.prior_failure()
        current = merge_collection(PILOT_PROJECT, previous, {
            'Barcolana': {'status': 'ok', 'events': []}}, self.NEW)
        cases = [(previous, previous, ['Barcolana']), (previous, current, []),
                 (None, current, ['Barcolana'])]
        for timestamp in (self.OLD, None, 'invalid', '2026-10-27T04:00:00'):
            altered = json.loads(json.dumps(current))
            altered['sources']['Barcolana']['updated_at'] = timestamp
            cases.append((previous, altered, ['Barcolana']))
        for before, after, selected in cases:
            with self.subTest(after=after, selected=selected), patch('builtins.print') as output:
                log_source_recovery(before, after, selected)
                output.assert_not_called()

    @patch('app.events.pilot_cloud.collect')
    def test_one_source_recovered_does_not_hide_other_failure(self, collect):
        previous = self.prior_failure()
        collect.return_value = merge_collection(PILOT_PROJECT, previous, {
            'Barcolana': {'status': 'ok', 'events': []},
            'Azalea': {'status': 'error', 'error_type': 'timeout'}}, self.NEW)
        blob = Mock(generation=7, size=100)
        blob.download_as_bytes.return_value = json.dumps(previous).encode()
        client = Mock(project=PILOT_PROJECT)
        client.bucket.return_value.blob.return_value = blob
        with patch('builtins.print') as output:
            with self.assertRaisesRegex(RuntimeError, 'Azalea'):
                publish(client, project=PILOT_PROJECT,
                        adapters={'Barcolana': object(), 'Azalea': object()})
        messages = [json.loads(call.args[0]) for call in output.call_args_list]
        recovery = [item for item in messages if item.get('event') == 'event_source_recovered']
        self.assertEqual(len(recovery), 1)
        self.assertEqual(recovery[0]['remaining_unavailable_sources'], ['Azalea'])
        self.assertEqual([item['source'] for item in recovery[0]['recovered']], ['Barcolana'])

    def test_recovery_keeps_expired_unselected_source_explicit(self):
        previous = self.prior_failure()
        previous['sources']['Azalea'] = {
            'status': 'fresh', 'updated_at': '2026-10-24T04:00:00Z', 'events': []}
        current = merge_collection(PILOT_PROJECT, previous, {
            'Barcolana': {'status': 'ok', 'events': []}}, self.NEW)
        with patch('builtins.print') as output:
            log_source_recovery(previous, current, ['Barcolana'])
        self.assertEqual(json.loads(output.call_args.args[0])['remaining_unavailable_sources'],
                         ['Azalea'])

    def test_recovery_separates_intentionally_paused_source(self):
        previous = self.prior_failure()
        current = merge_collection(PILOT_PROJECT, previous, {
            'Barcolana': {'status': 'ok', 'events': []}}, self.NEW)
        current['sources']['Galleria Spazzapan'] = {
            'status': 'stale', 'events': []}
        current['paused_sources'] = ['Galleria Spazzapan']
        with patch('builtins.print') as output:
            log_source_recovery(previous, current, ['Barcolana'])
        message = json.loads(output.call_args.args[0])
        self.assertEqual(message['remaining_unavailable_sources'], [])
        self.assertEqual(message['paused_sources'], ['Galleria Spazzapan'])


class CatalogArchiveTests(unittest.TestCase):
    def setUp(self):
        self.previous = {'schema': 'pilot-events-v1',
                         'attempted_at': '2026-12-01T04:00:00Z',
                         'sources': {'TurismoFVG': {
                             'status': 'fresh', 'updated_at': '2026-12-01T04:00:00Z',
                             'events': [{'title': 'Verified'}]}}}
        self.raw = json.dumps(self.previous).encode('utf-8')
        self.client = Mock()
        self.archive = Mock()
        self.client.bucket.return_value.blob.return_value = self.archive
        def upload(data, **_):
            self.archive.download_as_bytes.return_value = data
        self.archive.upload_from_string.side_effect = upload

    def test_one_daily_copy_preserves_exact_bytes_generation_and_hash(self):
        self.assertEqual(archive_previous_catalog(self.client, self.previous, self.raw, 17),
                         'archived')
        self.client.bucket.assert_called_once_with(BUCKET)
        self.client.bucket.return_value.blob.assert_called_once_with(
            f'{ARCHIVE_PREFIX}/2026-12-01.json.gz')
        args, kwargs = self.archive.upload_from_string.call_args
        self.assertEqual(gzip.decompress(args[0]), self.raw)
        self.assertEqual(kwargs['if_generation_match'], 0)
        self.assertEqual(self.archive.metadata['catalog_generation'], '17')
        self.assertEqual(self.archive.metadata['catalog_sha256'],
                         hashlib.sha256(self.raw).hexdigest())
        self.archive.download_as_bytes.assert_called_once()

    def test_duplicate_day_does_not_overwrite(self):
        self.archive.upload_from_string.side_effect = PreconditionFailed('exists')
        self.assertEqual(archive_previous_catalog(self.client, self.previous, self.raw, 17),
                         'already_archived')
        self.archive.download_as_bytes.assert_not_called()

    def test_missing_verification_is_not_archived(self):
        self.previous['sources'] = {'TurismoFVG': {'status': 'unavailable', 'events': []}}
        self.assertEqual(archive_previous_catalog(self.client, self.previous, self.raw, 17),
                         'no_verified_batch')
        self.client.bucket.assert_not_called()

    def test_readback_mismatch_is_detected(self):
        self.archive.upload_from_string.side_effect = None
        self.archive.download_as_bytes.return_value = gzip.compress(b'other', mtime=0)
        with self.assertRaisesRegex(ValueError, 'readback mismatch'):
            archive_previous_catalog(self.client, self.previous, self.raw, 17)

    def test_archive_failure_is_logged_and_does_not_raise(self):
        self.archive.upload_from_string.side_effect = RuntimeError('storage unavailable')
        with patch('builtins.print') as output:
            log_catalog_archive(self.client, self.previous, self.raw, 17)
        message = json.loads(output.call_args.args[0])
        self.assertEqual(message, {'severity': 'ERROR', 'event': 'events_catalog_archive',
                                   'status': 'failed', 'exception_type': 'RuntimeError'})


class CloudPublicationTests(unittest.TestCase):
    def setUp(self):
        controls_patcher = patch('app.events.pilot_cloud.read_controls',
                                 return_value=({'schema': 'event-source-controls-v1',
                                                'revision': 0, 'sources': {}}, 0))
        controls_patcher.start()
        self.addCleanup(controls_patcher.stop)
        annual_patcher = patch('app.events.pilot_cloud.annual_watch_due',
                               return_value=False)
        annual_patcher.start()
        self.addCleanup(annual_patcher.stop)
        giro_patcher = patch('app.events.pilot_cloud.collect_girofvg_watch')
        self.giro_watch = giro_patcher.start()
        self.addCleanup(giro_patcher.stop)
        self.giro_watch.return_value = {
            'source_complete': False, 'sitemap_urls': 12297,
            'category_pages_expected': 90, 'category_pages_read': 89,
            'known_page_errors': ['https://www.girofvg.com/fiere-e-mostre?start=168'],
            'changes': []}

    def client(self):
        blob = Mock()
        blob.generation = 7
        blob.size = 100
        blob.download_as_bytes.return_value = json.dumps({
            'schema': 'pilot-events-v1', 'sources': {},
        }).encode('utf-8')
        client = Mock(project=PILOT_PROJECT)
        client.bucket.return_value.blob.return_value = blob
        return client, blob

    def test_weekly_inventory_runs_once_per_monday(self):
        monday = date(2026, 10, 12)
        self.assertTrue(annual_watch_due(monday))
        self.assertFalse(annual_watch_due(monday, {
            'status': 'checked', 'checked_at': '2026-10-12T04:00:00+00:00'}))
        self.assertTrue(annual_watch_due(monday, {
            'status': 'unverified', 'checked_at': '2026-10-12T04:00:00+00:00'}))

    @patch('app.events.pilot_cloud.attems_watch_changes', return_value=[])
    @patch('app.events.pilot_cloud.collect_attems_audit')
    @patch('app.events.pilot_cloud.collect')
    @patch('app.events.pilot_regional_verified.collect_regional_window_verified')
    def test_default_job_collects_every_registered_source(self, regional, collect,
                                                          attems_audit, attems_changes):
        client, blob = self.client()
        prior_control = {'schema': 'turismofvg-current-year-control-v1',
                         'as_of_date': '2026-10-05'}
        blob.download_as_bytes.return_value = json.dumps({
            'schema': 'pilot-events-v1', 'sources': {'TurismoFVG': {
                'control_checkpoint': encode_control(prior_control)}},
            'monitors': {'Pro Loco FVG': {
                'status': 'review_required', 'checked_at': '2026-10-11T04:00:00+00:00'}}
        }).encode('utf-8')
        expected = set(APPROVED_SOURCES)
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            name: {'status': 'fresh', 'events': []} for name in expected
        }}
        attems_audit.return_value = {'source_complete': False, 'event_api_count': 27,
                                     'current_exhibition_count': 1, 'blockers': [
                                         {'reasons': ['venue_not_in_event_text']}]}
        with patch('app.events.pilot_cloud.log_catalog_archive') as archive:
            blob.upload_from_string.side_effect = (
                lambda *_args, **_kwargs: archive.assert_called_once())
            publish(client, project=PILOT_PROJECT)
        archive.assert_called_once_with(client, json.loads(blob.download_as_bytes.return_value),
                                        blob.download_as_bytes.return_value, 7)

        selected = collect.call_args.args[1]
        self.assertEqual(set(selected), expected)
        self.assertEqual(set(selected), set(source_adapters(PILOT_PROJECT)))
        self.assertIs(selected['TurismoFVG'].func, regional)
        self.assertEqual(selected['TurismoFVG'].args[0], prior_control)
        self.assertEqual(collect.call_args.kwargs['timeout'], 55)
        self.assertEqual(collect.call_args.kwargs['source_timeouts'],
                         {'TurismoFVG': 360, 'Paesi in Festa': 90,
                          'SagreFVG': 75, 'Pordenonelegge': 20,
                          'Pordenone Pensa': 25,
                          'Le Giornate del Cinema Muto': 30,
                          'Azalea': 20, 'CSS Udine': 20,
                          'Teatro Verdi Pordenone': 60,
                          'Teatro Verdi Trieste': 25,
                          'Villa Manin': 65,
                          'Magazzino delle Idee': 30,
                          'MESS': 10, 'Galleria Spazzapan': 10,
                          'Barcolana': 35})
        self.assertEqual(sum(collect.call_args.kwargs['source_timeouts'].values()), 875)
        blob.upload_from_string.assert_called_once()
        attems_audit.assert_called_once()
        attems_changes.assert_called_once_with(attems_audit.return_value)
        self.giro_watch.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual({name: item['status'] for name, item in saved['monitors'].items()},
                         {'Palazzo Attems': 'checked', 'GiroFVG': 'checked'})

    @patch('app.events.pilot_cloud.collect')
    @patch('app.events.pilot_regional_verified.collect_regional_window_verified')
    def test_targeted_turismofvg_gets_recovery_budget_only(self, regional, collect):
        client, _ = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'TurismoFVG': {'status': 'fresh', 'events': []}}}
        publish(client, project=PILOT_PROJECT, source='TurismoFVG')
        selected = collect.call_args.args[1]
        self.assertEqual(set(selected), {'TurismoFVG'})
        self.assertIs(selected['TurismoFVG'].func, regional)
        self.assertEqual(selected['TurismoFVG'].keywords['max_seconds'], 755)
        self.assertEqual(collect.call_args.kwargs['source_timeouts'],
                         {'TurismoFVG': 780})

    @patch('app.events.pilot_cloud.attems_watch_changes', return_value=[])
    @patch('app.events.pilot_cloud.collect_attems_audit')
    @patch('app.events.pilot_cloud.collect')
    def test_ordinary_cycle_reports_failed_source_after_save_without_failing_job(
            self, collect, attems_audit, _):
        client, blob = self.client()
        paused = {'schema': 'event-source-controls-v1', 'revision': 1,
                  'sources': {'Galleria Spazzapan': {'enabled': False}}}
        batches = {name: {'status': 'fresh', 'events': []}
                   for name in APPROVED_SOURCES}
        batches['Magazzino delle Idee'] = {
            'status': 'stale', 'events': [],
            'last_attempt_error_type': 'adapter_exception',
            'last_attempt_exception_type': 'ReadTimeout'}
        batches['Azalea'] = {'status': 'stale', 'events': []}
        batches['Galleria Spazzapan'] = {'status': 'stale', 'events': [{}]}
        collect.return_value = {'schema': 'pilot-events-v1',
                                'attempted_at': '2026-11-30T04:00:00Z',
                                'sources': batches}
        attems_audit.return_value = {'source_complete': True,
                                     'event_api_count': 0,
                                     'current_exhibition_count': 0,
                                     'blockers': []}
        messages = []

        def printed(line, **_):
            message = json.loads(line)
            if message.get('event') == 'event_sources_unavailable':
                blob.upload_from_string.assert_called_once()
            messages.append(message)

        with patch('app.events.pilot_cloud.read_controls', return_value=(paused, 1)), \
             patch('builtins.print', side_effect=printed):
            report = publish(client, project=PILOT_PROJECT)
        self.assertEqual(set(collect.call_args.args[1]),
                         set(APPROVED_SOURCES) - {'Galleria Spazzapan'})
        self.assertEqual(report['Magazzino delle Idee']['status'], 'stale')
        unavailable = [item for item in messages
                       if item.get('event') == 'event_sources_unavailable']
        self.assertEqual(len(unavailable), 1)
        self.assertEqual(unavailable[0]['source_names'],
                         'Azalea, Magazzino delle Idee')
        self.assertEqual([item['source'] for item in unavailable[0]['sources']],
                         ['Azalea', 'Magazzino delle Idee'])
        self.assertEqual(unavailable[0]['sources'][1]['exception_type'],
                         'ReadTimeout')
        self.assertFalse(unavailable[0]['api_verified'])
        self.assertEqual(len([item for item in messages
                              if 'event_source_verification' in item]), 1)

    @patch('app.events.pilot_cloud.attems_watch_changes', return_value=[])
    @patch('app.events.pilot_cloud.collect_attems_audit')
    @patch('app.events.pilot_cloud.collect')
    def test_failed_catalog_write_never_reports_unavailable_source(
            self, collect, attems_audit, _):
        client, blob = self.client()
        blob.upload_from_string.side_effect = RuntimeError('storage failed')
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            name: {'status': 'stale' if name == 'Magazzino delle Idee' else 'fresh',
                   'events': []} for name in APPROVED_SOURCES}}
        attems_audit.return_value = {'source_complete': True,
                                     'event_api_count': 0,
                                     'current_exhibition_count': 0,
                                     'blockers': []}
        with patch('builtins.print') as output:
            with self.assertRaisesRegex(RuntimeError, 'storage failed'):
                publish(client, project=PILOT_PROJECT)
        self.assertFalse(any('event_sources_unavailable' in call.args[0]
                             for call in output.call_args_list))

    @patch('app.events.pilot_cloud.run_bounded_watch')
    @patch('app.events.pilot_cloud.attems_watch_changes', return_value=[])
    @patch('app.events.pilot_cloud.collect_attems_audit')
    @patch('app.events.pilot_cloud.collect')
    def test_stale_turismo_skips_dependent_annual_watch(
            self, collect, attems_audit, _, annual_watch):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            name: {'status': 'stale' if name == 'TurismoFVG' else 'fresh',
                   'events': []} for name in APPROVED_SOURCES}}
        attems_audit.return_value = {'source_complete': True,
                                     'event_api_count': 0,
                                     'current_exhibition_count': 0,
                                     'blockers': []}
        with patch('app.events.pilot_cloud.annual_watch_due', return_value=True):
            publish(client, project=PILOT_PROJECT)
        annual_watch.assert_not_called()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['monitors']['TurismoFVG annual inventory']['status'],
                         'unverified')
        self.assertEqual(saved['monitors']['TurismoFVG annual inventory']['tag'],
                         'source_unavailable')

    @patch('app.events.pilot_cloud.collect')
    def test_unclassified_source_state_still_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            name: {'status': 'fresh', 'events': []}
            for name in APPROVED_SOURCES if name != 'Magazzino delle Idee'}}
        with self.assertRaisesRegex(RuntimeError, 'Magazzino delle Idee'):
            publish(client, project=PILOT_PROJECT)
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.run_bounded_watch')
    @patch('app.events.pilot_cloud.attems_watch_changes', return_value=[])
    @patch('app.events.pilot_cloud.collect_attems_audit')
    @patch('app.events.pilot_cloud.collect')
    def test_weekly_annual_inventory_is_diagnostic_after_rolling_publication(
            self, collect, attems_audit, attems_changes, annual_watch):
        client, blob = self.client()
        from app.events import pilot_cloud
        with patch.object(pilot_cloud, 'annual_watch_due', return_value=True):
            control = {'schema': 'turismofvg-current-year-control-v1',
                       'current_year_window_urls': [
                           'https://www.turismofvg.it/eventi/prova']}
            collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
                name: {'status': 'fresh', 'events': [],
                       **({'control_checkpoint': encode_control(control)}
                          if name == 'TurismoFVG' else {})}
                for name in APPROVED_SOURCES}}
            attems_audit.return_value = {
                'source_complete': False, 'event_api_count': 1,
                'current_exhibition_count': 0, 'blockers': []}
            annual_watch.return_value = {
                'source_complete': False, 'calendar_cards': 2,
                'calendar_pages': 1, 'missing_window_count': 1,
                'missing_window_urls': [
                    'https://www.turismofvg.it/eventi/prova']}
            with self.assertRaisesRegex(RuntimeError, 'annual inventory mismatch'):
                publish(client, project=PILOT_PROJECT)
        annual_watch.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['sources']['TurismoFVG']['status'], 'fresh')
        self.assertEqual(saved['monitors']['TurismoFVG annual inventory']['status'],
                         'review_required')

    @patch('app.events.pilot_cloud.attems_watch_changes', return_value=[])
    @patch('app.events.pilot_cloud.collect_attems_audit')
    @patch('app.events.pilot_cloud.collect')
    def test_girofvg_new_candidate_is_logged_without_failing_publication(
            self, collect, attems_audit, attems_changes):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            name: {'status': 'fresh', 'events': []} for name in APPROVED_SOURCES}}
        attems_audit.return_value = {'source_complete': False, 'event_api_count': 27,
                                     'current_exhibition_count': 1, 'blockers': []}
        self.giro_watch.return_value['changes'] = [
            {'reason': 'new_or_changed_active_card', 'url': 'https://www.girofvg.com/new'}]
        with patch('builtins.print') as output:
            publish(client, project=PILOT_PROJECT)
        self.assertNotIn('GiroFVG', collect.return_value['sources'])
        blob.upload_from_string.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['monitors']['GiroFVG']['status'], 'review_required')
        alerts = [json.loads(call.args[0]) for call in output.call_args_list
                  if 'event_candidate_watch_alert' in call.args[0]]
        self.assertEqual(len(alerts), 1)
        self.assertEqual(alerts[0]['alerts'][0]['monitor'], 'GiroFVG')
        self.assertEqual(alerts[0]['alerts'][0]['change_count'], 1)

    @patch('app.events.pilot_cloud.attems_watch_changes', return_value=['event_inventory_changed'])
    @patch('app.events.pilot_cloud.collect_attems_audit')
    @patch('app.events.pilot_cloud.collect')
    def test_palazzo_watch_detects_new_event_without_failing_publication(
            self, collect, attems_audit, attems_changes):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            name: {'status': 'fresh', 'events': []} for name in APPROVED_SOURCES
        }}
        attems_audit.return_value = {'source_complete': False, 'event_api_count': 28,
                                     'current_exhibition_count': 1, 'blockers': []}
        with patch('builtins.print') as output:
            publish(client, project=PILOT_PROJECT)
        blob.upload_from_string.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['monitors']['Palazzo Attems']['status'],
                         'review_required')
        self.assertTrue(any('event_candidate_watch_alert' in call.args[0]
                            for call in output.call_args_list))

    @patch('app.events.pilot_cloud.attems_watch_changes', return_value=[])
    @patch('app.events.pilot_cloud.collect_attems_audit')
    @patch('app.events.pilot_cloud.collect')
    def test_candidate_watch_unavailable_has_separate_alert(
            self, collect, attems_audit, attems_changes):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            name: {'status': 'fresh', 'events': []} for name in APPROVED_SOURCES}}
        attems_audit.return_value = {'source_complete': False,
                                     'event_api_count': 27,
                                     'current_exhibition_count': 1,
                                     'blockers': []}
        self.giro_watch.side_effect = TimeoutError('probe timed out')
        with patch('builtins.print') as output:
            publish(client, project=PILOT_PROJECT)
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['monitors']['GiroFVG']['status'], 'unverified')
        alerts = [json.loads(call.args[0]) for call in output.call_args_list
                  if 'event_candidate_watch_alert' in call.args[0]]
        self.assertEqual(alerts[0]['alerts'][0]['exception_type'], 'TimeoutError')

    @patch('app.events.pilot_cloud.collect')
    def test_partial_source_is_saved_as_stale_and_job_fails(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'TurismoFVG': {'status': 'stale', 'events': [{'title': 'Ultimo valido'}],
                           'last_attempt_verification': {'unresolved_count': 2}},
            'Azalea': {'status': 'fresh', 'events': [{'title': 'Nuovo'}]},
        }}
        with self.assertRaisesRegex(RuntimeError, 'TurismoFVG'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'TurismoFVG': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['sources']['TurismoFVG']['status'], 'stale')
        self.assertEqual(saved['sources']['TurismoFVG']['events'][0]['title'], 'Ultimo valido')

    @patch('app.events.pilot_cloud.collect')
    def test_failed_report_uses_latest_issues_instead_of_retained_snapshot(self, collect):
        old_review = {'url': 'https://www.villamanin.it/evento/old/', 'reason': 'old_issue'}
        previous = merge_collection(PILOT_PROJECT, None, {'Villa Manin': {
            'status': 'partial', 'events': [{'title': 'Last verified'}],
            'review_required': [old_review]}}, '2026-10-12T04:00:00Z')
        reviews = [
            {'url': 'https://www.villamanin.it/evento/new-a/', 'reason': 'publication_gate',
             'reasons': ['invalid_dates'], 'detail': 'private diagnostic'},
            {'url': 'https://www.villamanin.it/evento/new-b/', 'reason': 'detail_unavailable'}]
        pending = {'url': 'https://www.villamanin.it/evento/pending/',
                   'review_reason': 'pending_detail', 'detail': 'private diagnostic'}
        for prior in (previous, None):
            with self.subTest(previous=prior is not None):
                client, blob = self.client()
                collect.return_value = merge_collection(PILOT_PROJECT, prior, {'Villa Manin': {
                    'status': 'error', 'error_type': 'source_verification_failed',
                    'review_required': reviews, 'detail_candidates': [pending],
                    'verification': {'review_count': 2}}}, '2026-10-13T04:00:00Z')
                with patch('builtins.print') as output:
                    with self.assertRaisesRegex(RuntimeError, 'Villa Manin'):
                        publish(client, project=PILOT_PROJECT, adapters={'Villa Manin': object()})
                report = json.loads(output.call_args.args[0])['event_source_verification']['Villa Manin']
                self.assertEqual(report['review_count'], 2)
                self.assertEqual(report['pending_count'], 1)
                self.assertEqual(report['verification']['review_count'], 2)
                self.assertEqual([issue['url'] for issue in report['review_issues']],
                                 [item['url'] for item in reviews + [pending]])
                self.assertEqual(report['review_issues'][0]['reasons'], ['invalid_dates'])
                self.assertNotIn('private diagnostic', json.dumps(report))
                if prior:
                    saved = json.loads(blob.upload_from_string.call_args.args[0])
                    self.assertEqual(saved['sources']['Villa Manin']['review_required'], [old_review])

    @patch('app.events.pilot_cloud.collect')
    def test_recovered_report_uses_current_review_and_drops_failed_attempt(self, collect):
        client, blob = self.client()
        failed = merge_collection(PILOT_PROJECT, None, {'Villa Manin': {
            'status': 'error', 'review_required': [{'url': 'old', 'reason': 'old_issue'}]}},
            '2026-10-12T04:00:00Z')
        current = {'url': 'https://www.villamanin.it/evento/current/', 'reason': 'detail_conflict'}
        collect.return_value = merge_collection(PILOT_PROJECT, failed, {'Villa Manin': {
            'status': 'partial', 'events': [{'title': 'Verified'}],
            'review_required': [current], 'verification': {'review_count': 1}}},
            '2026-10-13T04:00:00Z')
        report = publish(client, project=PILOT_PROJECT, adapters={'Villa Manin': object()})['Villa Manin']
        self.assertEqual(report['review_count'], 1)
        self.assertEqual(report['pending_count'], 0)
        self.assertEqual(report['review_issues'], [current])
        self.assertEqual(report['failure_tag'], 'quarantined_cards')

    @patch('app.events.pilot_cloud.collect')
    def test_all_failed_sources_publish_failure_tags_and_fail_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'TurismoFVG': {'status': 'stale', 'events': [{'title': 'Ultimo valido'}],
                           'last_attempt_error_type': 'timeout'}}}
        with self.assertRaisesRegex(RuntimeError, 'TurismoFVG'):
            publish(client, project=PILOT_PROJECT, adapters={'TurismoFVG': object()})
        blob.upload_from_string.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['sources']['TurismoFVG']['status'], 'stale')

    @patch('app.events.pilot_cloud.collect')
    @patch('app.events.pilot_regional_verified.collect_regional_window_verified')
    def test_retry_failed_recollects_only_failed_source_with_checkpoint(
            self, regional, collect):
        client, blob = self.client()
        previous_control = {'schema': 'turismofvg-current-year-control-v1',
                            'as_of_date': '2026-10-05'}
        blob.download_as_bytes.return_value = json.dumps({
            'schema': 'pilot-events-v1', 'sources': {
                'TurismoFVG': {'status': 'stale',
                               'control_checkpoint': encode_control(previous_control)},
                'Azalea': {'status': 'fresh', 'events': []}},
            'monitors': {
                'Anteprima Sagre': {
                    'status': 'unverified', 'tag': 'upstream_unavailable',
                    'checked_at': '2026-10-08T08:00:00+00:00'},
                'Pro Loco FVG': {
                    'status': 'review_required',
                    'checked_at': '2026-10-11T04:00:00+00:00'}}}).encode('utf-8')
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'TurismoFVG': {'status': 'fresh', 'events': []},
            'Azalea': {'status': 'fresh', 'events': []}}}
        publish(client, project=PILOT_PROJECT, retry_failed=True)
        selected = collect.call_args.args[1]
        self.assertEqual(set(selected), {'TurismoFVG'})
        self.assertIs(selected['TurismoFVG'].func, regional)
        self.assertEqual(selected['TurismoFVG'].args[0], previous_control)
        blob.upload_from_string.assert_called_once()
        self.giro_watch.assert_not_called()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertNotIn('Anteprima Sagre', saved['monitors'])
        self.assertNotIn('Pro Loco FVG', saved['monitors'])

    @patch('app.events.pilot_cloud.collect')
    def test_retry_failed_refuses_when_no_source_is_tagged(self, collect):
        client, blob = self.client()
        blob.download_as_bytes.return_value = json.dumps({
            'schema': 'pilot-events-v1', 'sources': {
                'Azalea': {'status': 'fresh', 'events': []}}}).encode('utf-8')
        with self.assertRaisesRegex(ValueError, 'no failed registered source'):
            publish(client, project=PILOT_PROJECT, retry_failed=True)
        collect.assert_not_called()
        blob.upload_from_string.assert_not_called()

    def test_conditional_turismo_recovery_requires_recoverable_failure(self):
        today = date(2026, 11, 27)
        now = datetime(2026, 11, 27, 9, 0, tzinfo=timezone.utc)
        base = {'status': 'stale', 'last_attempt_error_type': 'incomplete_source',
                'last_attempt_pending_count': 572}
        self.assertIsNone(conditional_turismo_recovery_skip(
            base, paused=set(), now=now))
        budget_limited = {**base, 'last_attempt_pending_count': 0,
                          'last_attempt_verification': {
                              'source_complete': False, 'within_budget': True,
                              'inventory_urls': 1453,
                              'detail_health': {'stop_reason': 'budget_reserve',
                                                'structured_reads': 525,
                                                'failed_reads': 0}}}
        self.assertIsNone(conditional_turismo_recovery_skip(
            budget_limited, paused=set(), now=now))
        self.assertIsNone(conditional_turismo_recovery_skip(
            {'status': 'stale', 'last_attempt_error_type': 'adapter_exception',
             'last_attempt_exception_type': 'ReadTimeout'}, paused=set(), now=now))
        self.assertIsNone(conditional_turismo_recovery_skip(
            {'status': 'partial', 'updated_at': '2026-11-24T04:00:00Z'},
            paused=set(), now=now))
        cases = [
            (base, {'TurismoFVG'}, 'paused'),
            ({**base, 'status': 'partial', 'updated_at': '2026-11-27T04:00:00Z'},
             set(), 'not_stale'),
            ({**base, 'last_automatic_recovery_date': today.isoformat()},
             set(), 'already_attempted_today'),
            ({**base, 'last_attempt_pending_count': 0},
             set(), 'not_transient_or_incomplete'),
            ({**budget_limited, 'last_attempt_verification': 'invalid'},
             set(), 'not_transient_or_incomplete'),
            ({**budget_limited, 'last_attempt_verification': {
                **budget_limited['last_attempt_verification'],
                'detail_health': {'stop_reason': 'budget_reserve',
                                  'structured_reads': 525, 'failed_reads': False}}},
             set(), 'not_transient_or_incomplete'),
            ({**budget_limited, 'last_attempt_verification': {
                **budget_limited['last_attempt_verification'],
                'detail_health': {'stop_reason': 'detail_failures',
                                  'structured_reads': 525, 'failed_reads': 1}}},
             set(), 'not_transient_or_incomplete'),
            ({**base, 'last_attempt_error_type': 'source_verification_failed'},
             set(), 'not_transient_or_incomplete'),
            ({'status': 'stale', 'last_attempt_error_type': 'adapter_exception',
              'last_attempt_exception_type': 'ValueError'},
             set(), 'not_transient_or_incomplete'),
        ]
        for batch, paused, expected in cases:
            with self.subTest(expected=expected, batch=batch):
                self.assertEqual(conditional_turismo_recovery_skip(
                    batch, paused=paused, now=now), expected)

    @patch('app.events.pilot_cloud.collect')
    def test_conditional_turismo_healthy_skip_makes_no_source_request_or_write(self, collect):
        client, blob = self.client()
        blob.download_as_bytes.return_value = json.dumps({
            'schema': 'pilot-events-v1', 'sources': {
                'TurismoFVG': {'status': 'partial', 'events': [],
                               'updated_at': datetime.now(timezone.utc).isoformat()}}}).encode('utf-8')
        result = publish(client, project=PILOT_PROJECT,
                         conditional_turismo_recovery=True)
        self.assertEqual(result['reason'], 'not_stale')
        self.assertEqual(result['event'], 'event_source_conditional_recovery')
        collect.assert_not_called()
        blob.upload_from_string.assert_not_called()

    @patch('app.events.pilot_cloud.claim_conditional_turismo_recovery', return_value=True)
    @patch('app.events.pilot_cloud.collect')
    def test_conditional_turismo_budget_reserve_without_pending_runs_only_source(
            self, collect, claim):
        client, blob = self.client()
        previous = merge_collection(PILOT_PROJECT, None, {
            'TurismoFVG': {'status': 'ok', 'events': [{'title': 'Old'}]},
            'Azalea': {'status': 'ok', 'events': [{'title': 'Other'}]}},
            '2026-11-24T04:00:00Z')
        previous = merge_collection(PILOT_PROJECT, previous, {
            'TurismoFVG': {'status': 'error', 'error_type': 'incomplete_source',
                           'verification': {
                               'source_complete': False, 'within_budget': True,
                               'inventory_urls': 1453,
                               'detail_health': {'stop_reason': 'budget_reserve',
                                                 'structured_reads': 525,
                                                 'failed_reads': 0}}}},
            '2026-11-27T04:00:00Z')
        blob.download_as_bytes.return_value = json.dumps(previous).encode('utf-8')
        collect.return_value = merge_collection(PILOT_PROJECT, previous, {
            'TurismoFVG': {'status': 'ok', 'events': [{'title': 'New'}]}},
            '2026-11-27T08:00:00Z')
        publish(client, project=PILOT_PROJECT, conditional_turismo_recovery=True)
        self.assertEqual(set(collect.call_args.args[1]), {'TurismoFVG'})
        self.assertEqual(
            collect.call_args.args[1]['TurismoFVG'].keywords['max_seconds'], 755)
        self.assertEqual(collect.call_args.kwargs['source_timeouts'],
                         {'TurismoFVG': 780})
        claim.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['sources']['TurismoFVG']['status'], 'fresh')
        self.assertEqual(saved['sources']['Azalea'], previous['sources']['Azalea'])

    def test_conditional_turismo_claim_is_atomic_and_duplicate_is_skipped(self):
        client, blob = self.client()
        today = date(2026, 11, 27)
        self.assertTrue(claim_conditional_turismo_recovery(
            client, today=today, catalog_generation=7))
        self.assertIn('/2026-11-27.json',
                      client.bucket.return_value.blob.call_args.args[0])
        self.assertEqual(blob.upload_from_string.call_args.kwargs['if_generation_match'], 0)
        self.assertEqual(json.loads(blob.upload_from_string.call_args.args[0])['catalog_generation'], 7)
        blob.upload_from_string.side_effect = PreconditionFailed('claim exists')
        self.assertFalse(claim_conditional_turismo_recovery(
            client, today=today, catalog_generation=7))

    @patch('app.events.pilot_cloud.claim_conditional_turismo_recovery', return_value=True)
    @patch('app.events.pilot_cloud.collect')
    def test_conditional_turismo_retry_marks_failed_attempt_and_skips_same_day(
            self, collect, claim):
        client, blob = self.client()
        previous = merge_collection(PILOT_PROJECT, None, {
            'TurismoFVG': {'status': 'ok', 'events': [{'title': 'Verified'}]}},
            '2026-11-24T04:00:00Z')
        previous = merge_collection(PILOT_PROJECT, previous, {
            'TurismoFVG': {'status': 'error', 'error_type': 'incomplete_source',
                           'detail_candidates': [{'url': 'https://example.org/pending'}]}},
            '2026-11-27T04:00:00Z')
        blob.download_as_bytes.return_value = json.dumps(previous).encode('utf-8')
        collect.return_value = merge_collection(PILOT_PROJECT, previous, {
            'TurismoFVG': {'status': 'error', 'error_type': 'incomplete_source',
                           'detail_candidates': [{'url': 'https://example.org/pending'}]}},
            '2026-11-27T08:00:00Z')
        with self.assertRaisesRegex(RuntimeError, 'TurismoFVG'):
            publish(client, project=PILOT_PROJECT,
                    conditional_turismo_recovery=True)
        self.assertEqual(set(collect.call_args.args[1]), {'TurismoFVG'})
        claim.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['sources']['TurismoFVG']['last_automatic_recovery_date'],
                         datetime.now(ZoneInfo('Europe/Rome')).date().isoformat())
        self.assertEqual(saved['sources']['TurismoFVG']['status'], 'stale')
        blob.download_as_bytes.return_value = json.dumps(saved).encode('utf-8')
        collect.reset_mock()
        blob.upload_from_string.reset_mock()
        result = publish(client, project=PILOT_PROJECT,
                         conditional_turismo_recovery=True)
        self.assertEqual(result['reason'], 'already_attempted_today')
        collect.assert_not_called()
        blob.upload_from_string.assert_not_called()
        claim.assert_called_once()

    @patch('app.events.pilot_cloud.claim_conditional_turismo_recovery', return_value=False)
    @patch('app.events.pilot_cloud.collect')
    def test_conditional_turismo_duplicate_claim_makes_no_source_request_or_write(
            self, collect, claim):
        client, blob = self.client()
        blob.download_as_bytes.return_value = json.dumps({
            'schema': 'pilot-events-v1', 'sources': {
                'TurismoFVG': {'status': 'stale',
                               'last_attempt_error_type': 'incomplete_source',
                               'last_attempt_pending_count': 1}}}).encode('utf-8')
        result = publish(client, project=PILOT_PROJECT,
                         conditional_turismo_recovery=True)
        self.assertEqual(result['reason'], 'already_claimed_today')
        claim.assert_called_once()
        collect.assert_not_called()
        blob.upload_from_string.assert_not_called()

    @patch('app.events.pilot_cloud.claim_conditional_turismo_recovery', return_value=True)
    @patch('app.events.pilot_cloud.collect')
    def test_conditional_turismo_success_updates_only_source_and_attempt_date(
            self, collect, claim):
        client, blob = self.client()
        previous = merge_collection(PILOT_PROJECT, None, {
            'TurismoFVG': {'status': 'ok', 'events': [{'title': 'Old'}]},
            'Azalea': {'status': 'ok', 'events': [{'title': 'Other'}]}},
            '2026-11-24T04:00:00Z')
        previous = merge_collection(PILOT_PROJECT, previous, {
            'TurismoFVG': {'status': 'error', 'error_type': 'adapter_exception',
                           'exception_type': 'ReadTimeout'}},
            '2026-11-27T04:00:00Z')
        blob.download_as_bytes.return_value = json.dumps(previous).encode('utf-8')
        collect.return_value = merge_collection(PILOT_PROJECT, previous, {
            'TurismoFVG': {'status': 'ok', 'events': [{'title': 'New'}]}},
            '2026-11-27T08:00:00Z')
        publish(client, project=PILOT_PROJECT, conditional_turismo_recovery=True)
        self.assertEqual(set(collect.call_args.args[1]), {'TurismoFVG'})
        claim.assert_called_once()
        saved = json.loads(blob.upload_from_string.call_args.args[0])
        self.assertEqual(saved['sources']['TurismoFVG']['status'], 'fresh')
        self.assertEqual(saved['sources']['TurismoFVG']['last_automatic_recovery_date'],
                         datetime.now(ZoneInfo('Europe/Rome')).date().isoformat())
        self.assertEqual(saved['sources']['Azalea'], previous['sources']['Azalea'])
        self.giro_watch.assert_not_called()

    @patch('app.events.pilot_cloud.collect')
    def test_azalea_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Azalea': {'status': 'stale', 'events': [{'title': 'Ultimo valido'}],
                       'last_attempt_verification': {'review_count': 1}},
            'TurismoFVG': {'status': 'fresh', 'events': []},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Azalea'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Azalea': object(), 'TurismoFVG': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_spazzapan_inventory_change_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Galleria Spazzapan': {
                'status': 'stale', 'events': [{'title': 'Ultimo valido'}],
                'last_attempt_verification': {'review_count': 1}},
            'TurismoFVG': {'status': 'fresh', 'events': []},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Galleria Spazzapan'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Galleria Spazzapan': object(),
                              'TurismoFVG': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_css_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'CSS Udine': {'status': 'stale', 'events': [],
                          'last_attempt_verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': []},
        }}
        with self.assertRaisesRegex(RuntimeError, 'CSS Udine'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'CSS Udine': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_villa_manin_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Villa Manin': {'status': 'stale', 'events': [],
                            'last_attempt_verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': []},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Villa Manin'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Villa Manin': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_magazzino_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Magazzino delle Idee': {'status': 'stale', 'events': [],
                                     'last_attempt_verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': []},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Magazzino delle Idee'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Magazzino delle Idee': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_pnpensa_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Pordenone Pensa': {'status': 'stale', 'events': [],
                                'last_attempt_verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': []},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Pordenone Pensa'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Pordenone Pensa': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_verdi_pordenone_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Teatro Verdi Pordenone': {
                'status': 'stale', 'events': [],
                'last_attempt_verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': []},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Teatro Verdi Pordenone'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Teatro Verdi Pordenone': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_verdi_trieste_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Teatro Verdi Trieste': {
                'status': 'stale', 'events': [],
                'last_attempt_verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': []},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Teatro Verdi Trieste'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Teatro Verdi Trieste': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_paesi_in_festa_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Paesi in Festa': {'status': 'stale', 'events': [{'title': 'Ultimo valido'}],
                               'last_attempt_verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': [{'title': 'Nuovo'}]},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Paesi in Festa'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Paesi in Festa': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_paesi_in_festa_partial_source_does_not_fail_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Paesi in Festa': {'status': 'partial', 'events': [{'title': 'Verificato'}],
                               'review_required': [{'url': 'https://paesiinfesta.com/bad/',
                                                    'reason': 'detail_conflict'}],
                               'verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': []},
        }}
        publish(client, project=PILOT_PROJECT,
                adapters={'Paesi in Festa': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_verified_partial_sources_do_not_fail_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'TurismoFVG': {'status': 'partial', 'events': [{'title': 'Valido'}],
                           'review_required': [{'url': 'https://www.turismofvg.it/eventi/bad',
                                                'reason': 'schedule_change'}],
                           'verification': {'source_complete': True, 'review_count': 1}},
            'Pordenone Pensa': {'status': 'partial', 'events': [{'title': 'Valido'}],
                                'review_required': [{'url': 'https://www.pnpensa.it/bad/',
                                                     'reason': 'additional_date'}],
                                'verification': {'source_complete': True, 'review_count': 1}},
        }}
        report = publish(client, project=PILOT_PROJECT,
                         adapters={'TurismoFVG': object(),
                                   'Pordenone Pensa': object()})
        self.assertEqual(report['TurismoFVG']['failure_tag'], 'quarantined_cards')
        self.assertEqual(report['Pordenone Pensa']['published_count'], 1)
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_sagrefvg_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'SagreFVG': {'status': 'stale', 'events': [{'title': 'Ultimo valido'}],
                         'last_attempt_verification': {'review_count': 1}},
            'Azalea': {'status': 'fresh', 'events': [{'title': 'Nuovo'}]},
        }}
        with self.assertRaisesRegex(RuntimeError, 'SagreFVG'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'SagreFVG': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_pordenonelegge_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Pordenonelegge': {'status': 'stale', 'events': [],
                               'last_attempt_verification': {'records_scanned': 120}},
            'Azalea': {'status': 'fresh', 'events': [{'title': 'Nuovo'}]},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Pordenonelegge'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Pordenonelegge': object(), 'Azalea': object()})
        blob.upload_from_string.assert_called_once()

    @patch('app.events.pilot_cloud.collect')
    def test_cinema_muto_incomplete_source_fails_job(self, collect):
        client, blob = self.client()
        collect.return_value = {'schema': 'pilot-events-v1', 'sources': {
            'Le Giornate del Cinema Muto': {
                'status': 'stale', 'events': [],
                'last_attempt_verification': {'parsed_count': 87}},
            'Azalea': {'status': 'fresh', 'events': [{'title': 'Nuovo'}]},
        }}
        with self.assertRaisesRegex(RuntimeError, 'Le Giornate del Cinema Muto'):
            publish(client, project=PILOT_PROJECT,
                    adapters={'Le Giornate del Cinema Muto': object(),
                              'Azalea': object()})
        blob.upload_from_string.assert_called_once()


if __name__ == '__main__':
    unittest.main()
