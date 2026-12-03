"""Magazzino cards require complete API, sitemap, year and detail agreement."""
from datetime import date
import json
import unittest

from app.events.pilot_magazzino import collect_magazzino, event_url
from app.events.pilot_source_policy import gate_batch


BASE = 'https://magazzinodelleidee.it'
URL = BASE + '/evento/ila-beka-fotoni/'
NEW_URL = BASE + '/evento/stefano-graziani-deriva-dei-continenti/'


class Response:
    status_code = 200
    def __init__(self, body, headers=None):
        self.body = body.encode('utf-8') if isinstance(body, str) else body
        self.headers = headers or {}
    def __enter__(self): return self
    def __exit__(self, *_): return None
    def raise_for_status(self): return None
    def iter_content(self, *_): yield self.body


def row(*, content=None):
    return {
        'id': 15505, 'status': 'publish', 'type': 'evento', 'link': URL,
        'title': {'rendered': 'Ila Bêka'},
        'content': {'rendered': content or (
            '<h2>Fotoni</h2><h2>27.06-11.10.2026</h2>'
            '<p>Dal 27 giugno all’11 ottobre 2026 il Magazzino delle Idee '
            'di Trieste ospita la mostra fotografica di Ila Bêka.</p>')},
        'featured_media': 0, 'modified': '2026-06-16T17:03:57',
        '_embedded': {'wp:term': [[{'taxonomy': 'anno', 'name': '2026'},
                                   {'taxonomy': 'tipologia', 'name': 'Mostra'}]]},
    }


def sitemap(*urls):
    return ('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
            + ''.join(f'<url><loc>{url}</loc></url>' for url in urls)
            + '</urlset>')


def fake_get(record, *, archive=None, sitemap_text=None, mostre=None,
             eventi=None, detail=None):
    body = record['content']['rendered']
    pages = {
        BASE + '/anno/2026/': archive if archive is not None else
            f'<main><a href="{URL}">Ila Bêka</a></main>',
        BASE + '/evento-sitemap.xml': sitemap_text if sitemap_text is not None else sitemap(URL),
        BASE + '/mostre/': mostre if mostre is not None else
            f'<main><h1>ILA BÊKA FOTONI</h1><p>Dal 27.06 -11.10.2026</p>'
            f'<a href="{URL}">Scopri di più</a></main>',
        BASE + '/eventi/': eventi if eventi is not None else
            f'<main><a href="{URL}">Fotoni</a></main>',
        URL: detail if detail is not None else '<h1>Ila Bêka</h1>' + body,
    }

    def get(url, **_):
        if '/wp-json/' in url:
            return Response(json.dumps([record]),
                            {'X-WP-Total': '1', 'X-WP-TotalPages': '1'})
        return Response(pages[url])
    return get


def unlisted_exhibition_get(*, archive_title='Stefano Graziani. Deriva dei continenti',
                            archive_period='12.12.2026 – 31.03.2027',
                            intro_period='Dal 12 dicembre 2026 al 31 marzo 2027',
                            kind='Mostra'):
    old = row()
    new = row(content=(
        '<h2>12.12.2026 – 31.03.2027</h2>'
        f'<p>{intro_period} il Magazzino delle Idee di Trieste presenta la '
        'mostra fotografica di Stefano Graziani.</p>'))
    new.update(id=16214, link=NEW_URL,
               title={'rendered': 'Stefano Graziani. Deriva dei continenti'},
               modified='2026-12-03T08:35:45',
               _embedded={'wp:term': [[{'taxonomy': 'anno', 'name': '2026'},
                                       {'taxonomy': 'tipologia', 'name': kind}]]})
    archive = (
        f'<article class="post"><h2 class="entry-title"><a href="{NEW_URL}">'
        f'{archive_title}</a></h2><p>a cura di Francesco Zanot {archive_period} '
        'Il fotografo triestino presenta una mostra al Magazzino.</p></article>'
        f'<article class="post"><h2 class="entry-title"><a href="{URL}">'
        'Ila Bêka</a></h2><p>Fotoni 27.06-11.10.2026</p></article>')
    pages = {
        BASE + '/anno/2026/': archive,
        BASE + '/evento-sitemap.xml': sitemap(URL, NEW_URL),
        BASE + '/mostre/': (f'<h1>ILA BÊKA FOTONI</h1><p>Dal 27.06 -11.10.2026</p>'
                            f'<a href="{URL}">Scopri di più</a>'),
        BASE + '/eventi/': f'<main><a href="{URL}">Fotoni</a></main>',
        NEW_URL: '<h1>Stefano Graziani. Deriva dei continenti</h1>'
                 + new['content']['rendered'],
    }

    def get(url, **_):
        if '/wp-json/' in url:
            return Response(json.dumps([old, new]),
                            {'X-WP-Total': '2', 'X-WP-TotalPages': '1'})
        return Response(pages[url])
    return get


class MagazzinoPilotTests(unittest.TestCase):
    today = date(2026, 10, 7)

    def test_complete_source_has_a_dated_exhibition_and_excerpt(self):
        batch = collect_magazzino(get=fake_get(row()), today=self.today)
        accepted = gate_batch('Magazzino delle Idee', batch, today=self.today)
        self.assertEqual(accepted['status'], 'ok')
        self.assertEqual(len(accepted['events']), 1)
        event = accepted['events'][0]
        self.assertEqual(event['title'], 'Ila Bêka - Fotoni')
        self.assertEqual((event['start_date'], event['end_date']),
                         ('2026-06-27', '2026-10-11'))
        self.assertEqual(event['event_city'], 'Trieste')
        self.assertTrue(event['description_excerpt'])
        self.assertEqual(accepted['verification']['exhibition_dates_checked'], 1)

    def test_cross_year_en_dash_date_heading_keeps_the_official_title(self):
        record = row(content=(
            '<h2>12.12.2026 – 31.03.2027</h2>'
            '<p>Dal 12 dicembre 2026 al 31 marzo 2027 il Magazzino delle Idee '
            'di Trieste presenta la mostra fotografica di Stefano Graziani.</p>'))
        record['title'] = {'rendered': 'Stefano Graziani. Deriva dei continenti'}
        title = record['title']['rendered']
        mostre = (f'<main><h1>{title}</h1><p>Dal 12.12.2026 – 31.03.2027</p>'
                  f'<a href="{URL}">Scopri di più</a></main>')
        detail = f'<h1>{title}</h1>' + record['content']['rendered']
        batch = collect_magazzino(get=fake_get(record, mostre=mostre, detail=detail),
                                  today=date(2026, 12, 3))
        self.assertEqual(batch['status'], 'ok')
        self.assertEqual(len(batch['events']), 1)
        event = batch['events'][0]
        self.assertEqual(event['title'], title)
        self.assertEqual((event['start_date'], event['end_date']),
                         ('2026-12-12', '2027-03-31'))
        self.assertEqual(batch['verification']['exhibition_dates_checked'], 1)

    def test_unlisted_exhibition_requires_matching_official_archive_and_intro(self):
        batch = collect_magazzino(get=unlisted_exhibition_get(),
                                  today=date(2026, 12, 3))
        accepted = gate_batch('Magazzino delle Idee', batch,
                              today=date(2026, 12, 3))
        self.assertEqual(accepted['status'], 'ok')
        self.assertEqual(len(accepted['events']), 1)
        self.assertEqual(accepted['events'][0]['title'],
                         'Stefano Graziani. Deriva dei continenti')
        self.assertEqual(accepted['verification']['archive_fallback_count'], 1)
        self.assertEqual(accepted['verification']['exhibition_dates_checked'], 1)
        accepted['verification']['archive_fallback_count'] = 2
        self.assertEqual(gate_batch('Magazzino delle Idee', accepted,
                                    today=date(2026, 12, 3))['status'], 'error')

    def test_cross_year_exhibition_uses_start_year_archive_in_january(self):
        batch = collect_magazzino(get=unlisted_exhibition_get(),
                                  today=date(2027, 1, 3))
        accepted = gate_batch('Magazzino delle Idee', batch,
                              today=date(2027, 1, 3))
        self.assertEqual(accepted['status'], 'ok')
        self.assertEqual(len(accepted['events']), 1)
        self.assertEqual(accepted['events'][0]['end_date'], '2027-03-31')
        self.assertEqual(accepted['verification']['archive_fallback_count'], 1)

    def test_unlisted_exhibition_rejects_archive_or_intro_disagreement(self):
        for change in ({'archive_title': 'Unrelated exhibition'},
                       {'archive_period': '12.12.2026 – 30.03.2027'},
                       {'intro_period': 'Dal 13 dicembre 2026 al 31 marzo 2027'}):
            with self.subTest(change=change):
                batch = collect_magazzino(get=unlisted_exhibition_get(**change),
                                          today=date(2026, 12, 3))
                self.assertEqual(batch['status'], 'error')
                self.assertEqual(batch['events'], [])
                self.assertEqual(batch['review_required'][0]['reason'],
                                 'exhibition archive or introduction mismatch')

    def test_unlisted_non_exhibition_still_requires_public_list(self):
        batch = collect_magazzino(get=unlisted_exhibition_get(kind='Evento'),
                                  today=date(2026, 12, 3))
        self.assertEqual(batch['status'], 'error')
        self.assertEqual(batch['events'], [])
        self.assertEqual(batch['review_required'][0]['reason'],
                         'active Magazzino event missing from public lists')

    def test_sitemap_or_year_archive_omission_stops_source(self):
        with self.assertRaisesRegex(ValueError, 'sitemap/API mismatch'):
            collect_magazzino(get=fake_get(row(), sitemap_text=sitemap()),
                              today=self.today)
        with self.assertRaisesRegex(ValueError, 'archive/API mismatch'):
            collect_magazzino(get=fake_get(row(), archive='<main></main>'),
                              today=self.today)

    def test_official_detail_date_disagreement_stops_source(self):
        bad = ('<h1>Ila Bêka</h1><h2>Fotoni</h2><h2>27.06-12.10.2026</h2>'
               '<p>Dal 27 giugno all’11 ottobre 2026 il Magazzino delle Idee '
               'di Trieste ospita la mostra fotografica di Ila Bêka.</p>')
        batch = collect_magazzino(get=fake_get(row(), detail=bad), today=self.today)
        self.assertEqual(batch['status'], 'error')
        self.assertEqual(batch['review_required'][0]['reason'],
                         'detail date or text mismatch')

    def test_visible_exhibition_date_disagreement_stops_source(self):
        mostre = (f'<h1>ILA BÊKA FOTONI</h1><p>Dal 27.06 -12.10.2026</p>'
                  f'<a href="{URL}">Scopri di più</a>')
        batch = collect_magazzino(get=fake_get(row(), mostre=mostre),
                                  today=self.today)
        self.assertEqual(batch['status'], 'error')
        self.assertEqual(batch['review_required'][0]['reason'],
                         'exhibition listing date or title mismatch')

    def test_missing_venue_or_public_listing_stops_source(self):
        invalid = row(content='<h2>Fotoni</h2><h2>27.06-11.10.2026</h2>'
                      '<p>Una mostra fotografica di lunga durata con oltre '
                      'trecento fotografie inedite da una collezione privata.</p>')
        batch = collect_magazzino(get=fake_get(invalid), today=self.today)
        self.assertEqual(batch['status'], 'error')
        self.assertEqual(batch['verification']['review_count'], 1)
        with self.assertRaisesRegex(ValueError, 'public list/API mismatch'):
            collect_magazzino(get=fake_get(
                row(), mostre='<main></main>', eventi='<main></main>'),
                today=self.today)

    def test_disappearing_future_event_fails_gate(self):
        batch = collect_magazzino(get=fake_get(row()), today=self.today)
        old = {**batch['events'][0], 'url': BASE + '/evento/other/',
               'start_date': '2026-12-01', 'end_date': '2026-12-01'}
        self.assertEqual(gate_batch('Magazzino delle Idee', batch, today=self.today,
                                    previous_batch={'events': [old]})['status'], 'error')

    def test_untrusted_url_rejected(self):
        self.assertIsNone(event_url('https://magazzinodelleidee.it.evil.test/evento/x/'))


if __name__ == '__main__':
    unittest.main()
