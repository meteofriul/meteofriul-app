# Controllo dei job e dei dati — 2 dicembre 2026

**Aggiornamento successivo:** la [continuità Eventi](EVENTS_CONTINUITY_20261202.md)
è stata integrata e distribuita dopo questo controllo. L'API serve
temporaneamente il lotto TurismoFVG precedente; la prima ripresa
mirata con il nuovo worker è fallita per timeout e non ha avanzato
il checkpoint. I numeri e i digest riportati sotto descrivono
le osservazioni precedenti a quel deploy.

**Seguito Eventi:** [continuità del catalogo e limite dei ricontrolli](EVENTS_CONTINUITY_20261202.md).

## Perimetro

Lettura del progetto `meteo-friul` con l'account gcloud atteso. Codice di
riferimento: `origin/main` `ca9f4bdfe871569760e3948d27d3382fa725bba6`,
in un worktree separato dal ramo Mercati. I risultati sotto sono osservazioni
della mattina del 2 dicembre, prima e dopo le 06:30 UTC (07:30 CET).
L'[inventario permanente](JOBS_INVENTORY.md) spiega scopi e collegamenti.

Sono stati letti i Cloud Run Job in `europe-west1` e `europe-west8`, gli
Scheduler nelle stesse regioni, un campione di 300 esecuzioni west1 dalla
giornata del 1° dicembre, log strutturati mirati, metadati Storage e risposte
HTTP pubbliche. Il campione non prova ogni contenuto né il recapito delle
notifiche. Nessuna pianificazione, policy, immagine distribuita, app o fonte
Mercati è stata modificata. Dopo la diagnosi è stata avviata una sola ripresa
manuale di TurismoFVG, descritta sotto; nessun altro job è stato rilanciato.

## Quadro delle esecuzioni

Nelle regioni lette risultano **17 istanze Cloud Run Job**: 16 in
`europe-west1` e il sync allerte FVG anche in `europe-west8`. I **13
Scheduler** di `europe-west1` sono `ENABLED`; nessuno è presente in
`europe-west8`. Lo stato `Ready=True` di un job non prova che l'ultima
esecuzione o il dato pubblicato siano corretti.

| Percorso | Esito osservato | Risultato applicativo |
| --- | --- | --- |
| ICON FVG | Corsa del 2 dicembre alle 06:00 UTC riuscita | Puntatore pubblico HTTP 200, pubblicato alle 06:00:42 UTC |
| ICON nazionale | Corsa delle 06:00 UTC fallita; ripresa automatica delle 07:00 riuscita alle 07:03:44 UTC | Puntatore pubblico HTTP 200 sul run `20261202T000000Z` dopo la ripresa |
| CAMS | Una corsa fallita il 1° dicembre alle 10:00 UTC; corse delle 11:00, 15:00 e 20:00 riuscite | Aria e pollini del run `20261201T000000Z` verificati per 215 Comuni; UV verificato negli slot previsti |
| Eventi ordinario | Corse del 1° e 2 dicembre `Completed=True` | Catalogo scritto il 2 dicembre alle 04:10:12 UTC, ma API `degraded` |
| Ripresa Eventi | Corsa pianificata delle 06:00 UTC `Completed=True`, `skipped/not_transient_or_incomplete` | TurismoFVG non riprovata automaticamente |
| Mattino, sera, avvisi locali, sync e invio allerte nazionali, sync FVG | Ultime corse nel campione riuscite; mattino del 2 dicembre riuscito alle 06:32 UTC | Esito del container, non verifica del recapito |
| Monitor ICON freschezza | 58 esecuzioni dal 1° dicembre nel campione riuscite | Esito del monitor distinto dalla pubblicazione nazionale |
| Mercati settimanale | Ultima corsa del 1° dicembre riuscita | Solo lettura; ramo e schede Mercati non toccati |

Le policy Cloud Monitoring Eventi per fonti non aggiornate, fallimento della
ripresa e assenza di successi risultano abilitate. Lo sono anche le policy
ICON nazionale e CAMS. È configurato un canale operativo; questo controllo
non dimostra la consegna di una specifica email. I job storici/QA senza
Scheduler ordinario non sono stati trattati come corse quotidiane mancanti.

## ICON nazionale

L'esecuzione `meteofriul-national-icon-ffq6h` è fallita alle 06:05:31 UTC
con exit code 1. I log registrano completate acquisizione, validazione e
caricamento del checkpoint del run `20261202T000000Z`. Nella fase
`national_checkpoint_verification`, un GET dei metadati di un blocco su
Cloud Storage ha restituito `RemoteObjectStoreError` retryable, causa
`ConnectionError`. L'oggetto esatto è tornato raggiungibile in una lettura
Storage successiva. Il checkpoint è rimasto
`pending/checkpoint_ready_for_recovery` fino alla ripresa automatica. La corsa
`meteofriul-national-icon-66jbk`, partita alle 07:00:38 UTC, è terminata
`Completed=True` alle 07:03:44 UTC. Il puntatore pubblico riletto via HTTP 200
indica il nuovo run `20261202T000000Z`. Non è stata avviata una corsa manuale.

## CAMS

La corsa `meteofriul-cams-8nq84` del 1° dicembre ha consumato il budget
di attesa ADS mentre aria e pollini erano ancora `remote_processing`; UV
era fuori dallo slot previsto. La corsa delle 11:00 UTC ha poi pubblicato e
verificato aria e pollini, con continuità Storage/HTTP e 215 Comuni. Le
corse delle 15:00 e 20:00 UTC hanno verificato anche UV. Prima dello slot
del 2 dicembre alle 09:00 UTC non si pretende il run CAMS odierno.

## Eventi

L'API pubblica, interrogata con un punto cittadino generico di Udine e
raggio di 20 km, risponde HTTP 200 e `ready`, ma `catalog_status=degraded`
e mostra 91 eventi nel campione. TurismoFVG, Barcolana e Magazzino delle
Idee sono `stale`; Galleria Spazzapan è in pausa come previsto. Il catalogo
conserva internamente le 1.384 schede TurismoFVG verificate il 1° dicembre,
ma l'API non mostra un lotto `stale`.

Barcolana ha avuto `ReadTimeout` sul calendario dopo due tentativi.
Magazzino delle Idee ha letto l'inventario ma non ha verificato la data
dell'unica candidata. TurismoFVG ha verificato l'inventario di 1.453 URL
nel periodo corrente e 525 letture strutturate senza letture fallite, poi
ha raggiunto la riserva del budget di fonte: `incomplete_source`,
`source_complete=false`, `detail_health.stop_reason=budget_reserve`.
Il contatore `last_attempt_pending_count` era **zero**. La ripresa delle
06:00 ammetteva `incomplete_source` solo con contatore positivo, perciò ha
registrato `skipped/not_transient_or_incomplete` senza leggere TurismoFVG.

Una sola ripresa manuale mirata con l'immagine già distribuita e argomento
`--source TurismoFVG` (`meteofriul-events-conditional-recovery-mrdkc`) è
iniziata alle 06:38:57 UTC ed è terminata `Completed=False` alle 06:44:31 UTC
per nuovo esaurimento del budget. Ha salvato un checkpoint con 191 letture
strutturate, zero letture fallite e **90 dettagli pendenti**. Il lotto è
ancora `stale`; le 1.384 schede precedenti restano conservate. Non sono
state rilette le altre 14 fonti e non è stata dichiarata una ripresa
riuscita. Nessun altro tentativo manuale è stato avviato.
L'API riletta dopo il tentativo resta `degraded` con 91 eventi nel medesimo
campione. Il fallimento del job usato per la ripresa può attivare la policy
`events-conditional-failures`; la consegna di un'email non è stata verificata.

## Correzione e distribuzione del solo job condizionale

Il ramo `codex/events-incomplete-recovery-20261202`, nato da `origin/main`,
estende la decisione della ripresa condizionale solo quando il catalogo
attesta un `incomplete_source` con inventario presente, budget esaurito,
letture strutturate riuscite e zero letture fallite, anche se il numero dei
dettagli pendenti è zero. Errori strutturali o dati di verifica malformati
restano esclusi; claim giornaliero, timeout di 360 secondi, gate di
pubblicazione e limite a una fonte restano invariati. La classificazione
locale del catalogo reale precedente alla ripresa manuale è passata da
`skipped` a recuperabile. I 43 test mirati, 816 test `test_pilot_*.py`
(uno saltato), `compileall` e `git diff --check` sono passati.

La modifica evita il salto delle 06:00 ma **non garantisce** che una sola
corsa di 360 secondi basti quando il sito è lento: il checkpoint con 90
pendenti e l'esito API devono essere verificati nel ciclo successivo.

La [PR 78](https://github.com/meteofriul/meteofriul-app/pull/78) è stata
integrata in `main` (`ffaa06996d6a5c82d1122dcd7e628077ddb465a6`) alle
07:16 UTC. [CI della PR](https://github.com/meteofriul/meteofriul-app/actions/runs/46830614385)
e [CI di `main`](https://github.com/meteofriul/meteofriul-app/actions/runs/46831347172)
sono verdi nei tre job. Un archivio dei soli file `backend/` del commit
promosso, SHA-256 `EF9CCE5C23381CEDFEA1ACA34905EC4DA63499F61A0A2623B1EE205D8978F7B5`,
ha alimentato la Cloud Build `f2bb3eaf-6b84-45c5-aadb-4bf974099c5b`:
`SUCCESS`, inclusi i test del Dockerfile Eventi. Digest immutabile:
`sha256:37360dfbbaf0c9812447cba87e9db4d33f1bc6aac7cc1f5544793c1778caa9fb`.

È stata cambiata **solo l'immagine** di
`meteofriul-events-conditional-recovery` in `europe-west1`. Readback:
generazione 2, `Ready=True`, digest nuovo, comando
`python -m app.events.pilot_cloud --recover-turismofvg-if-stale`, quattro
nomi di variabili, account di servizio, timeout 900 secondi e zero retry
invariati. Digest precedente per rollback:
`sha256:7e9f65565101737ab571358ef6c813a6082d5a3ca72766b2cdcfea33f9f36f5b`.
Il job ordinario Eventi resta alla generazione 51 e al suo digest
`sha256:89cb375905a547215ab3299046e7ce2329c170c49420d3f0d627779f80837da4`;
lo Scheduler condizionale resta `ENABLED`, `0 6 * * *` UTC. Nessuna esecuzione
è stata avviata dopo il deploy. L'API riletta risponde ancora HTTP 200,
`degraded`, con 91 eventi nel campione Udine: **il dato non è ancora
recuperato**. Il prossimo ciclo ordinario e quello condizionale devono
essere valutati su esecuzione, catalogo e API, non solo su `Completed=True`.
