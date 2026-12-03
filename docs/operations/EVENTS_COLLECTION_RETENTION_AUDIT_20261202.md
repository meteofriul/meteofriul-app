# Eventi: letture, conservazione e continuità — audit del 2 dicembre 2026

## Ambito ed evidenza

Controllo in sola lettura sul sorgente `main`
`323fdf820882caa28baaf9132fa1b590709901e0`, sul catalogo pubblico
Storage alla generazione `1796215921113020`, sulle esecuzioni dei due job
Eventi e sulla configurazione del bucket `meteo-friul-weather-data`.
Le misure sono campioni, non una previsione di fatturazione. Non sono stati
avviati job, interrogate nuove pagine TurismoFVG né modificati dati Cloud.
Percorsi controllati: [raccolta regionale](../../backend/app/events/pilot_regional_verified.py),
[fusione e visibilità](../../backend/app/events/pilot_catalog.py),
[orchestrazione Cloud](../../backend/app/events/pilot_cloud.py),
[controller frontend](../../frontend/src/features/events/eventsDataController.js),
[cache dispositivo](../../frontend/src/services/eventsCache.js) e
[policy di monitoraggio](../../scripts/cloud-run-job-monitoring-policies.json).

## Che cosa succede oggi

1. Il job ordinario delle 04:00 UTC legge in sequenza le fonti. Per
   TurismoFVG controlla una finestra di 45 giorni, spezzata al cambio
   d'anno: l'ultima esecuzione ha letto **251 pagine di calendario**,
   poi sitemap, inventario e dettagli. La ripresa condizionale delle
   06:00 UTC lavora sulla sola TurismoFVG se serve. Il job ordinario
   concede 360 secondi al processo della fonte, la ripresa mirata o
   condizionale 780; entrambi hanno un task, zero retry e limite di
   task di 900 secondi.
2. Un risultato incompleto conserva nel catalogo le schede e il
   checkpoint dell'ultimo lotto verificato; i dettagli riusciti del
   tentativo fallito possono essere riusati se corrispondono ancora
   all'inventario. Il lettore mostra un lotto `stale` solo per errori
   ammessi e per **48 ore dall'ultima verifica**, scartando comunque
   gli eventi conclusi. Dopo 48 ore il lotto può ancora essere nel
   JSON Storage, ma non compare più nell'API.
3. Un nuovo lotto riuscito sostituisce le schede della fonte. Il
   bucket non riporta Object Versioning né regole lifecycle; ha però
   **soft delete per 7 giorni**. Il readback mostra 12 generazioni
   precedenti del catalogo recuperabili. Questa è una rete di
   sicurezza temporanea, non un archivio a lungo termine.
4. Nel sorgente frontend, la cache Eventi sul dispositivo scade dopo
   48 ore. Una risposta API `degraded` completa ma vuota può
   sostituire una cache non vuota: un test lo richiede espressamente.
   Questo è un secondo punto in cui gli eventi possono sparire dalla
   vista. Gli artefatti Web/Android distribuiti non sono stati
   verificati in questo audit: il comportamento del loro codice va
   attestato per versione prima di attribuirgli questo rischio.

## Misure e integrità del dato

| Misura | Risultato |
| --- | ---: |
| Schede TurismoFVG nel lotto pubblico verificato il 2 dicembre | 1.494 |
| Schede con `end_date` dal 4 dicembre in poi | 1.409 |
| URL di dettaglio nell'inventario e risultati verificati | 1.525 / 1.525 |
| Dettagli stimati in scadenza prima del prossimo ciclo ordinario | circa 19 |
| Catalogo pubblico JSON / compresso gzip livello 6 | 2,93 MB / 0,95 MB |
| Ultime 10 esecuzioni del job ordinario: tempo totale / errori | 4.421 s / 4 |
| Ultime 7 esecuzioni del job condizionale: tempo totale / errori | 544 s / 1 |

Le serie dei job includono tentativi manuali e non equivalgono a
consumo fatturato. Cloud Run fattura i job per la durata dell'istanza,
con minimo un minuto: [prezzi e modello ufficiale](https://cloud.google.com/run/pricing).
Le 1.409 schede indicano una data finale almeno pari al 4 dicembre,
non che saranno tutte ancora attive all'ora esatta della scadenza.

L'ultimo refresh non ha fatto sparire arbitrariamente le vecchie
schede: fra 1.357 URL precedenti ancora attivi, cinque non sono nel
nuovo lotto visibile. Tutti e cinque restano nell'inventario come
`review_required` per pagina 404, dettaglio irrisolto o possibile
variazione di programma. Ripubblicarli automaticamente rischierebbe
di mostrare eventi annullati o modificati.

Il carico ricorrente è soprattutto la scansione del calendario:
nei due QA la preparazione dell'inventario ha richiesto circa 248
e 67 secondi. Dopo il recupero, la maggior parte dei risultati di
dettaglio è riutilizzabile e la stima per il prossimo ciclo è di
circa 19 letture in scadenza. La fonte può però rallentare o
cambiare durante una scansione; un solo esito veloce non garantisce
le corse successive.

## Decisioni tecniche consigliate

**P0 — Conservare una copia recuperabile separata dalla visibilità.**
Archiviare, sotto un prefisso privato dedicato, un catalogo compresso
e verificato al massimo una volta al giorno prima di sostituirlo,
con generazione, hash e data. Conservare per 90 giorni con regola
lifecycle limitata a quel prefisso e provare il ripristino in una
copia QA, mai direttamente nel catalogo live. Alla dimensione
attuale, 90 copie giornaliere compresse occuperebbero circa
**81,5 MiB** prima di crescita e overhead; il costo reale richiede
readback della fatturazione. Soft delete continua a proteggere le
copie eliminate per altri 7 giorni, con relativo costo di Storage.
Non abilitare Object Versioning sull'intero bucket meteo: allargherebbe
la conservazione anche ad altri dati. [Lifecycle per prefisso](https://docs.cloud.google.com/storage/docs/lifecycle),
[soft delete e ripristino](https://docs.cloud.google.com/storage/docs/soft-delete).

**P1 — Decidere quanto mostrare durante un guasto lungo.**
Conservare il dato non significa pubblicarlo senza limiti. Una
finestra fino a 72 ore, con avviso chiaro, filtro delle date finite
e quarantene sempre escluse, darebbe un giorno in più al recupero.
Oltre il limite scelto, tenere l'archivio recuperabile ma non
presentare schede non più verificate. La stessa scelta deve valere
per API e cache dell'app: la risposta `degraded` non deve diventare
una falsa cache `fresh`. Il limite di visibilità resta una scelta
di prodotto ancora aperta.

**P2 — Ridurre i giri inutili senza perdere completezza.**
Non saltare una pagina in timeout e non pubblicare un lotto parziale
come completo. Prima misurare in un unico log per esecuzione pagine,
tentativi HTTP, durata di calendario/sitemap/dettagli e risultati
riusati. Poi prototipare in QA una scansione per blocchi di date con
checkpoint duraturo: ogni blocco deve essere verificato per intero;
un blocco fallito conserva quello precedente e riparte solo da lì.
La riconciliazione finale deve dimostrare la copertura della finestra
e deduplicare gli eventi che attraversano più blocchi. Questo
richiede un contratto di dati nuovo e collaudo con cambi, cancellazioni
e timeout reali; la sola divisione in job non riduce necessariamente
le richieste né il costo.

**P3 — Cercare il canale strutturato della fonte.**
Un'API o feed ufficiale di PromoTurismoFVG, se disponibile e
utilizzabile, potrebbe evitare il vincolo più costoso: paginazione HTML
variabile e verifica ripetuta di 251 pagine. Fino a quel momento il
lettore corrente deve restare il percorso verificato.

## Ordine di lavoro e limiti

Preparare prima l'archivio con test di idempotenza, limite dimensionale,
fallimento Storage e ripristino QA. Definire poi la finestra di
visibilità e allineare API/cache; infine sperimentare i blocchi di
calendario senza toccare la produzione. Per ogni passaggio:
CI, prova su catalogo QA, readback di generazione e risposta API,
confronto dei conteggi e rollback dell'immagine se la visibilità
peggiora. Nessuna modifica runtime o di policy Cloud è inclusa
in questo audit.
