# Eventi: data della nuova mostra Magazzino, 3 dicembre 2026

## Confronto delle fonti

La mostra [Stefano Graziani. Deriva dei continenti](https://magazzinodelleidee.it/evento/stefano-graziani-deriva-dei-continenti/) è presente nell'API ufficiale e nell'[archivio 2026](https://magazzinodelleidee.it/anno/2026/). Il titolo della scheda e il testo indicano 12 dicembre 2026 – 31 marzo 2027. La stessa pagina riporta `31.03.2026` nella sezione Orari: è una discordanza del sito da non correggere per supposizione.

Nel catalogo pubblico del 3 dicembre, snapshot `2026-12-03T07:00:37.187957+01:00`, Magazzino delle Idee è `stale` con zero schede e TurismoFVG è `partial` con 1.523 schede. Nessuna scheda di alcuna fonte nel catalogo riporta Graziani o *Deriva dei continenti*. Il controllo delle fonti è alla revisione 1: Galleria Spazzapan è in pausa, Magazzino è attiva. Quindi la duplicazione della mostra precedente *Fotoni* non dimostra copertura TurismoFVG per quella nuova.

## Correzione del lettore

La lettura locale prima della correzione ha esaminato 105 record API, due pagine e 105 URL unici della sitemap; ha trattenuto l'unica candidata futura con `Magazzino event date missing`. Il titolo data usa un trattino `–` che `_search_text` eliminava prima del riconoscimento del periodo.

Il lettore ora conserva quel separatore per il riconoscimento della data e non aggiunge una data iniziale al titolo della scheda. Il caso `12.12.2026 – 31.03.2027` è coperto da una prova con titolo, date e confronto della tessera Mostre. Le altre regole di verifica restano in vigore.

## Verifiche e limite aperto

- 52 test mirati Magazzino, deduplica e policy: passati. La suite backend completa ha passato 2.139 test (uno saltato) con `lxml 6.1.0`, versione richiesta da `backend/requirements-dev.txt`. La prima corsa con il Python globale e `lxml 5.4.0` aveva fallito due controlli XML estranei a questa modifica; la versione richiesta è stata installata solo in una directory temporanea ignorata. `compileall -q app` e `git diff --check`: passati.
- Una nuova lettura locale reale, senza scrivere cataloghi, riconosce la data ma trattiene ancora la mostra con `active Magazzino event missing from public lists`. I 105 URL API e sitemap concordano; le pagine [Mostre](https://magazzinodelleidee.it/mostre/) ed [Eventi](https://magazzinodelleidee.it/eventi/) non includono il nuovo URL.
- L'API pubblica Eventi continua a rispondere con lo snapshot delle 07:00, `catalog_status=degraded`, Magazzino `stale`, TurismoFVG `partial`. Non è stata pubblicata alcuna nuova scheda.

Prima di includere la mostra occorre riconciliare gli elenchi e la data della fonte ufficiale e ripetere una prova locale completa. Nessun job cloud è stato avviato; nessun controllo fonte, catalogo pubblico, API, Web o Android è stato modificato.
