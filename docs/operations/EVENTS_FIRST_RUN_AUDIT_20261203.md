# Eventi: prima corsa con archivio — 3 dicembre 2026

## Ambito

Controllo in sola lettura dei due job automatici, del catalogo, dell'archivio
e dell'API dopo la distribuzione backend della [PR 85](https://github.com/meteofriul/meteofriul-app/pull/85).
Nessun job manuale, deploy, modifica di Scheduler o policy è stato eseguito.
Le due esecuzioni hanno usato il digest distribuito
`sha256:8cbcc402a463efea8a77364e4f390f9ac5c05227d27f0d14d8c9b01dda107c17`.

## Esecuzioni e archivio

| Controllo | Evidenza |
| --- | --- |
| [Refresh ordinario `...-jqzvv`](https://console.cloud.google.com/run/jobs/executions/details/europe-west1/meteofriul-events-refresh-jqzvv?project=meteo-friul) | 04:00:03–04:08:06 UTC (05:00–05:08 CET), `Completed=True`, un task riuscito. Il catalogo è stato salvato. |
| Log `events_catalog_archive` | Alle 04:08:03 UTC riporta `status=archived` nella stessa esecuzione. |
| Oggetto `pilot/events/v1/archive/daily/2026-12-02.json.gz` | Creato il 3 dicembre alle 05:08 CET; il nome usa la data del **catalogo precedente**, non il giorno della creazione. Generazione oggetto `1796270883723880`; 945.443 byte compressi. |
| Rilettura indipendente | Decompressione riuscita: 2.930.396 byte, schema `pilot-events-v1`, 15 fonti. SHA-256 `c5fd413082c6706646aaf68783b058070de976878a0a0ab41674eb719487b478`, identico ai metadati. I metadati indicano la generazione precedente `1796215921113020` e lo snapshot del 2 dicembre alle 13:49:32 CET; entrambi coincidono con il catalogo letto prima del refresh. La copia temporanea locale è stata eliminata. |
| [Recupero condizionale `...-94mvb`](https://console.cloud.google.com/run/jobs/executions/details/europe-west1/meteofriul-events-conditional-recovery-94mvb?project=meteo-friul) | 06:00:11–06:05:57 UTC (07:00–07:05 CET), `Completed=True`, un task riuscito. Il log `event_source_recovered` conferma TurismoFVG da `stale` a `partial`: 1.523 schede, 21 casi in revisione e zero dettagli pendenti. |

## Allarme delle 05:08 CET

L'email «fonti Eventi non aggiornate» corrisponde al log
`event_sources_unavailable` delle 04:08:04 UTC, emesso **dopo il salvataggio**
del catalogo. Non indica il fallimento del job, che è terminato con successo.
Il badge «No severity» dell'email riguarda la classificazione della policy,
non l'esito dell'esecuzione.

| Fonte alle 05:08 | Errore | Schede precedenti servibili | Esito successivo |
| --- | --- | ---: | --- |
| Magazzino delle Idee | `no_verified_cards`; ultima verifica 29 novembre, 05:00 CET | 0 | Ancora `stale`; richiede indagine della fonte/estrazione. |
| TurismoFVG | `incomplete_source`; ultima verifica 2 dicembre, 13:49 CET | 1.494 | Recuperata automaticamente alle 07:05 CET, ora `partial`. |

La documentazione della [policy](../../scripts/cloud-run-job-monitoring-policies.json)
afferma che le schede precedenti di tutte le fonti elencate non siano visibili.
Per TurismoFVG era falso: il log stesso riportava
`serving_previous_snapshot=true` e 1.494 schede. Il titolo dell'allarme è
corretto; la spiegazione va resa condizionale. Testo proposto:

> Il catalogo è stato salvato, ma queste fonti non sono state verificate in
> questa corsa. Le schede precedenti possono essere ancora visibili:
> controllare lo stato attuale di ciascuna fonte. L'allarme non indica che
> il job sia fallito.

La policy cloud non è stata cambiata durante l'audit. Una chiusura automatica
dell'incidente non dimostra il recupero; qui lo dimostrano il log
`event_source_recovered`, il catalogo e l'API.

## Dati pubblici dopo il recupero

Il catalogo è alla generazione `1796277953400919`, snapshot
`2026-12-03T07:00:37.187957+01:00`, con 15 fonti. Alle 07:30 CET l'API
Eventi risponde HTTP 200: 421 eventi nel campione Udine/20 km,
`catalog_status=degraded`, TurismoFVG `partial`, Magazzino delle Idee
`stale` e Galleria Spazzapan ancora in pausa. Le schede TurismoFVG nel
catalogo sono passate da 1.494 a 1.523. Il confronto con l'archivio mostra
tre schede non più presenti in CSS Udine e Pordenone Pensa: tutte avevano
`end_date=2026-12-02`, quindi erano concluse. Per TurismoFVG, il confronto
per URL e date rileva 41 schede precedenti assenti e 70 nuove: 39 delle
assenti erano concluse entro il 2 dicembre. Le altre **due schede future**
non sono più visibili nell'app, ma i loro URL sono presenti nella lista
`review_required` del catalogo nuovo. Una è stata trattenuta per
`listed_detail_http_404`, l'altra per
`detail_identity_or_schedule_requires_review`. La loro versione precedente
resta nell'archivio verificato. Il controllo non stabilisce se la fonte
abbia cancellato o corretto quegli eventi: vanno riesaminati se la revisione
persiste. Non risultano altre rimozioni di eventi futuri nel confronto per
URL e date; questo non verifica ogni contenuto delle schede.

## Controlli aperti

- Magazzino delle Idee resta senza schede visibili, con errore
  `no_verified_cards`. Se la fonte non viene recuperata, l'allarme sulle
  fonti non aggiornate può ripresentarsi nella prossima corsa ordinaria.
- Riesaminare le due schede future TurismoFVG trattenute in revisione se
  restano escluse dopo il prossimo ciclo; non reinserirle senza verifica
  della fonte e delle date.
- Correggere separatamente il testo della policy per distinguere una fonte
  non verificata da schede effettivamente invisibili, senza sopprimere
  l'allarme operativo.
- La nuova cache frontend a 72 ore è nel sorgente `main`, ma non negli
  artefatti Web/Android pubblicati. Questo controllo non qualifica una
  release dell'app nativa.
