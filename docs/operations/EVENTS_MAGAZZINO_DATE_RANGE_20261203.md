# Eventi: data della nuova mostra Magazzino, 3 dicembre 2026

## Confronto delle fonti

La mostra [Stefano Graziani. Deriva dei continenti](https://magazzinodelleidee.it/evento/stefano-graziani-deriva-dei-continenti/) è presente nell'API ufficiale e nell'[archivio 2026](https://magazzinodelleidee.it/anno/2026/). Il titolo della scheda e il testo indicano 12 dicembre 2026 – 31 marzo 2027. La stessa pagina riporta `31.03.2026` nella sezione Orari: è una discordanza del sito da non correggere per supposizione.

Nel catalogo pubblico del 3 dicembre, snapshot `2026-12-03T07:00:37.187957+01:00`, Magazzino delle Idee è `stale` con zero schede e TurismoFVG è `partial` con 1.523 schede. Nessuna scheda di alcuna fonte nel catalogo riporta Graziani o *Deriva dei continenti*. Il controllo delle fonti è alla revisione 1: Galleria Spazzapan è in pausa, Magazzino è attiva. Quindi la duplicazione della mostra precedente *Fotoni* non dimostra copertura TurismoFVG per quella nuova.

## Correzione del lettore

La lettura locale prima della correzione ha esaminato 105 record API, due pagine e 105 URL unici della sitemap; ha trattenuto l'unica candidata futura con `Magazzino event date missing`. Il titolo data usa un trattino `–` che `_search_text` eliminava prima del riconoscimento del periodo.

Il lettore ora conserva quel separatore per il riconoscimento della data e non aggiunge una data iniziale al titolo della scheda. Il caso `12.12.2026 – 31.03.2027` è coperto da una prova con titolo, date e confronto della tessera Mostre.

La fonte non richiede contatti esterni: per una **mostra** assente dall'elenco Mostre, il lettore può usare la tessera dell'archivio annuale, già pubblico, solo se il suo titolo e periodo coincidono con l'API, il testo introduttivo contiene lo stesso periodo e la pagina di dettaglio supera il confronto esistente. Restano obbligatori l'inventario completo API/sitemap, la riconciliazione degli URL degli archivi annuali letti con l'API e il controllo che gli URL degli elenchi pubblici appartengano all'API. Per gli eventi non classificati come mostra e per le mostre presenti nell'elenco Mostre valgono i controlli precedenti. Il contatore `archive_fallback_count` rende visibile il ricorso all'alternativa ed è validato dal gate.

La mostra termina nel 2027 ma appartiene alla categoria/archivio 2026. Per una mostra ancora in corso iniziata nell'anno precedente, il lettore usa anche quell'archivio; se non ci sono record dell'anno corrente non richiede una pagina annuale vuota o inesistente. Nel dicembre 2026 non aggiunge una richiesta per l'archivio 2025, perché nessuna relativa mostra è ancora in corso. `year_archive_years` registra gli anni effettivamente verificati.

## Verifiche e limite aperto

- La prima correzione ha passato 52 test mirati Magazzino, deduplica e policy e la suite backend completa (2.139 test, uno saltato) con `lxml 6.1.0`, versione richiesta da `backend/requirements-dev.txt`. La prima corsa con il Python globale e `lxml 5.4.0` aveva fallito due controlli XML estranei a questa modifica; la versione richiesta è stata installata solo in una directory temporanea ignorata.
- La lettura locale reale dopo la sola correzione del parser tratteneva ancora la mostra con `active Magazzino event missing from public lists`. I 105 URL API e sitemap concordavano; le pagine [Mostre](https://magazzinodelleidee.it/mostre/) ed [Eventi](https://magazzinodelleidee.it/eventi/) non includevano il nuovo URL.
- Con la verifica alternativa, una nuova lettura locale reale produce un lotto `ok` che supera anche `gate_batch`: una scheda *Stefano Graziani. Deriva dei continenti*, 12 dicembre 2026 – 31 marzo 2027, zero revisioni e `archive_fallback_count=1`. Il titolo, il periodo e l'URL nell'archivio pubblico sono stati letti dalla pagina ufficiale, senza compilare schede a mano. Una prova con data simulata 3 gennaio 2027 usa l'archivio 2026 e verifica ancora la mostra; l'archivio 2027 ufficiale risponde oggi HTTP 404.
- Dopo la verifica alternativa e la gestione del cambio d'anno: 56 test mirati passati, suite backend completa con `lxml 6.1.0` passata (2.143 test, uno saltato), `compileall -q app` e `git diff --check` passati. L'ultima lettura locale reale conferma `collector_status=ok`, `gate_status=ok`, una scheda, zero revisioni, `archive_fallback_count=1` e `year_archive_years=[2026]`.
- La CI della [PR 88](https://github.com/meteofriul/meteofriul-app/pull/88) è passata. Una simulazione in memoria, usando una copia dello snapshot pubblico e senza scrivere su Storage, ha superato il gate del lotto, portato il catalogo da 304 a 305 schede e restituito la nuova mostra una sola volta nella ricerca Eventi di Trieste entro 20 km.
- L'API pubblica Eventi continua a rispondere con lo snapshot delle 07:00, `catalog_status=degraded`, Magazzino `stale`, TurismoFVG `partial`. Non è stata pubblicata alcuna nuova scheda.

Il refuso `31.03.2026` nella sezione Orari della pagina ufficiale resta aperto: il titolo della data, l'introduzione, l'archivio e il dettaglio concordano invece sul 2027. La transizione 2027 è coperta da una prova simulata, non da una verifica live futura. La modifica riguarda solo la raccolta backend e conserva il contratto delle schede: non richiede una nuova build Android né una prova sul telefono per la validazione del lettore. Prima di aggiornare il job pubblico resta da verificarne l'esecuzione isolata sul catalogo QA. Nessun job cloud è stato avviato; nessun controllo fonte, catalogo pubblico, API, Web o Android è stato modificato.
