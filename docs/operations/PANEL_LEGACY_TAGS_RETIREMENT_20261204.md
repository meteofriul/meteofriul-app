# Centro di gestione: ritiro dei tag API storici — 4 dicembre 2026

## Ambito

Sono stati rimossi solo sei tag Cloud Run Sponsor/Webcam non usati dal pannello
pubblicato. Nessuna revisione è stata eliminata; non sono stati cambiati
immagini, flag, Scheduler, Cloud Run Job, frontend, Hosting, Web app o Android.
L'avviso sulle fonti Eventi resta fuori da questa operazione.

## Controllo prima della modifica

- Account attivo `meteofriul@gmail.com`, progetto `meteo-friul`, servizio
  `meteofriul-api`, regione `europe-west1`.
- Mapping dei sei tag identici all'[audit precedente](PANEL_OPS_LEGACY_TAGS_AUDIT_20261204.md).
  Nessuna richiesta trovata nei log interrogati per gli ultimi 30 giorni;
  ricerca validata con un tag attivo. Nessun riferimento nel codice runtime
  locale o nei rami predefiniti cercati su GitHub, nei 13 Cloud Scheduler Job
  o nelle configurazioni dei 16 Cloud Run Job della regione.
- I cinque tag usati dal pannello avevano i mapping attesi. Il traffico app era
  100% su `meteofriul-api-play-b6fbe4d-001`. La configurazione non indicava
  istanze minime per le revisioni storiche.

| Tag rimosso | Revisione a cui puntava |
| --- | --- |
| `sponsor-metrics-20261011` | `meteofriul-api-00251-jow` |
| `sponsor-bdde99b` | `meteofriul-api-notify-3c82c89a` |
| `sponsor-f189fe1` | `meteofriul-api-sponsor-f189fe1` |
| `sponsor-retention-23160005` | `meteofriul-api-00251-jow` |
| `webcamrel-6854b10` | `meteofriul-api-webcamrel-6854b10` |
| `webcamsp-bbbfdbb` | `meteofriul-api-webcamsp-bbbfdbb` |

## Modifica

Un solo `gcloud run services update-traffic` con `--remove-tags` per i sei nomi
esatti, senza `--to-latest` o nuova quota di traffico. Lo stato precedente dei
tag è stato salvato localmente in
`.tmp/panel-legacy-tags-before-20261204.json` (file ignorato da Git).
Cloud Run ha confermato il routing aggiornato.

## Verifica dopo la modifica

- I sei tag non compaiono più nel routing. Le voci di traffico sono passate da
  18 a 12; i cinque tag del pannello — `sponsor-card-c3c2a80`,
  `webcams-bbbfdbb`, `editorial-7a1f188a`, `events-sources-v1` e
  `ops-panel-v1` — conservano le revisioni precedenti. Il traffico app resta
  100% su `meteofriul-api-play-b6fbe4d-001`.
- Due vecchi URL rappresentativi (`sponsor-f189fe1` e `webcamsp-bbbfdbb`)
  restituiscono HTTP 404. La scomparsa degli altri quattro è stata verificata
  nel routing del servizio, senza invocare le vecchie revisioni.
- I cataloghi correnti rispondono HTTP 200: Sponsor `enabled:false`, zero
  campagne; Webcam 35 record. Gli endpoint amministrativi del Consiglio e
  delle fonti Eventi rispondono HTTP 401 senza login, come previsto.
- La richiesta anonima a `ops-panel-v1` ha superato il limite client di 30
  secondi; il log Cloud Run mostra che la revisione ha poi risposto HTTP 401
  dopo 35,31 secondi, con avvio di istanza. Questo documenta un'attesa sul
  collegamento operativo, non un guasto attribuibile al ritiro dei tag.

## Limiti e prossima azione

La ricerca dei client esterni non può escludere un URL conservato fuori dai
repository e dai log osservati. Ripristinare un tag storico è tecnicamente
possibile usando il mapping sopra, ma riaprirebbe l'accesso a una revisione
precedente; richiede quindi una valutazione puntuale, non un rollback
automatico. Nessun risparmio misurato è attribuito al ritiro: i tag non
mostravano istanze minime né richieste nella finestra osservata. Il beneficio
immediato è eliminare sei percorsi obsoleti.

La pagina «Da controllare» si era caricata nella verifica autenticata
precedente. Se il caricamento lento ricompare, raccogliere i tempi del client
e del servizio nello stesso tentativo prima di cambiare codice o risorse.
