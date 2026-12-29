# Allarmi Meteo Friûl — controllo live del 29 dicembre 2026

## Seguito operativo dello stesso giorno

Questo rapporto conserva la fotografia delle 08:10–08:33 UTC. Dopo quel
rilievo, FVG e nazionale sono stati recuperati sul ciclo ICON
`20261229T000000Z`; il [verbale del recupero](ICON_SOURCE_BUDGET_PREVENTION_20261229.md)
registra commit, digest, fence, readback Storage/HTTP e limiti. Il monitor
schedulato delle **11:40 UTC** ha registrato per entrambi `complete=true`,
`check_state=0`, `critical_active=0` e telemetria `confirmed`. I due Scheduler
ICON sono tornati agli orari originali.

Una corsa nazionale ordinaria avviata manualmente alle 11:22 UTC, fuori
finestra, ha restituito `outside_recovery_window`; non ha cambiato fence o
puntatore e non dimostra l'esito del prossimo slot delle 18:00. La verifica
dei job a valle (Avvisi locali e sintesi) resta distinta dal recupero dei
dati ICON. Le altre priorità Eventi e CAMS descritte sotto sono quelle del
rilievo mattutino, non un nuovo controllo di fine giornata.

La corsa **programmata** Avvisi locali delle 12:00 UTC,
`meteofriul-local-notice-kszh5`, è terminata `Completed=True`: 29 valutazioni
sul ciclo `20261229T000000Z`, `source_failed=0`, nessuna valutazione
impossibile, esito `no_candidate`. `sent=0` significa che non c'erano
candidati, non che la fonte fosse indisponibile. Le sintesi mattutina e
serale vanno ancora osservate nei prossimi slot naturali; il successo di
Avvisi locali non dimostra l'invio FCM ai singoli dispositivi.

## Ambito e metodo

Rilievo in sola lettura tra le **08:10 e le 08:33 UTC** (09:10–09:33 CET),
progetto `meteo-friul`, account Cloud atteso verificato. Il ramo documentale
`codex/alerts-audit-20261229` parte da `main` `d601a08f`; il ramo Scopri e
Mercati non sono stati modificati. Sono stati letti: policy e incidenti Cloud
Monitoring, Cloud Scheduler, Cloud Run Jobs ed esecuzioni, Cloud Logging,
stato ICON in Cloud Storage, email di Alerting e API pubbliche Meteo/Eventi.
Nessun job è stato avviato; nessuna policy, dato, Scheduler o app è stata
modificata. Nessuna email è stata inviata.

**Lettura corretta:** un'email segnala una condizione di policy, un job
`Completed=True` segnala soltanto l'esito del processo, e una risposta HTTP
segnala il dato effettivamente servito. Queste tre prove non sono
intercambiabili. Il badge email «No severity» indica una policy senza livello
di gravità impostato, non l'assenza di un problema.

## Esito in breve e priorità

| Priorità | Stato verificato | Impatto e prossima decisione |
| --- | --- | --- |
| **P0 — ICON FVG e nazionale** | Entrambi bloccati in `manual_review` sul ciclo `20261226T120000Z`, con **23 esecuzioni consecutive fallite ciascuno**. Il monitor li considera critici. | Nuove previsioni non pubblicate. FVG HTTP 200 ma ciclo vecchio; endpoint nazionale `pilot.json` e `resolve.json` HTTP **503**. Verificare il recupero della fence e prevenire nuovi claim su cicli fuori budget. |
| **P1 — sintesi e avvisi locali** | La sintesi serale ha fallito tre giorni consecutivi; quella mattutina oggi. Gli avvisi locali hanno **11 fallimenti orari consecutivi** dopo l'ultimo successo del 28 dicembre alle 21:00 UTC. | Mancano gli invii automatici previsti. Sono effetti a valle del blocco dei dati ICON, con cause specifiche da ricontrollare dopo il recupero dei prodotti. |
| **P2 — Eventi** | Refresh e ripresa condizionale completati; API HTTP 200 con 251 eventi nel campione Udine/20 km, ma `catalog_status=degraded`. | Tre fonti non verificate oggi: CSS Udine, Le Giornate del Cinema Muto, MESS. Non è un fallimento globale del job né uno svuotamento dell'intero catalogo. |
| **P3 — CAMS** | Tre corse fallite il 25 dicembre; da quella del 25 alle 15:00 UTC, 17 corse consecutive riuscite. Puntatore pubblico HTTP 200 sul ciclo del 28 dicembre. | Incidente del 25 recuperato. Controllare ancora la freschezza quando parte lo slot del 29 alle 09:00 UTC. |

Le [13 segnalazioni aperte in Monitoring](https://console.cloud.google.com/monitoring/alerting/alerts?project=meteo-friul)
comprendono più sintomi dello stesso guasto ICON, non 13 guasti indipendenti.

## Cosa ha prodotto le email

La ricerca Gmail `subject:ALERT after:2026/12/20` ha mostrato **26
conversazioni** (49 messaggi secondo i contatori delle conversazioni) tra il
26 e il 29 dicembre. È una misura delle email con quel filtro, non di tutte le
notifiche Cloud o degli incidenti chiusi. Due conversazioni ICON, FVG e
nazionale, contengono **11 messaggi ciascuna**: la policy ripete l'email ogni
6 ore finché l'incidente resta aperto. L'incidente è iniziato il 26 dicembre
alle 20:13 UTC circa. Le altre conversazioni riguardano soprattutto tentativi
ICON falliti, assenza di successi ICON, Eventi degradato, avvisi locali,
sintesi mattutina e serale. Il titolo `on __missing__` è una resa poco utile
delle policy PromQL, non il nome di un prodotto mancante.

In Monitoring sono aperti, al momento del rilievo: 2 criticità di freschezza
ICON; 4 incidenti ICON su tentativi/assenza di successi; 2 sugli avvisi
locali; 2 sulla sintesi mattutina; 1 sulla sintesi serale; 1 sulle fonti
Eventi; 1 sulla revisione delle fonti Eventi candidate, aperto dal **10
dicembre**. L'ultimo è storico e non ha un canale email; occorre verificarne
il ciclo di chiusura, senza chiuderlo solo per rendere verde la console.

## Causa verificata e catena dei guasti

Il 26 dicembre alle 18:00 UTC i due produttori ICON hanno tentato il ciclo
serale `20261226T120000Z`. L'acquisizione FVG e nazionale si è fermata con
`ValueError` in `run_pilot.py`, funzione `StreamingReader.chunks`, **riga
235**. Il codice in quel punto rifiuta un file oltre **100 MiB** o il totale
delle letture oltre **1.250 MiB**. I log non registrano il `Content-Length`
del file né i byte cumulati: da soli non dimostrano quale soglia sia stata
superata. La misura successiva degli indici pubblici, riportata in fondo al
documento, conferma che il ciclo supera **entrambe** le soglie. Non bisogna
alzare i limiti alla cieca.

Entrambe le fence durevoli in Storage sono in `manual_review`, con il solo
record `acquisition.json` del ciclo fallito e senza checkpoint completo.
Le 23 esecuzioni fallite complessivamente per ciascun job comprendono il
primo errore di acquisizione e i tentativi successivi, che hanno letto quella
condizione e fallito; ulteriori tentativi identici generano esecuzioni ed
email senza sbloccare la pubblicazione. Cancellare la fence o avviare un job
operatore senza verifiche potrebbe perdere la prova del ciclo e creare
scritture concorrenti. Il [protocollo operatore](ICON_MANUAL_REVIEW_OPERATOR_DESIGN_20261125.md)
spiega i gate necessari, ma descrive un incidente precedente: va adattato e
verificato per questo caso.

Alle 08:10 UTC il [monitor di freschezza](../../experiments/weather_autonomy/freshness_monitor/)
ha completato il proprio job, ma ha registrato `critical_active=1` per
entrambi i prodotti. L'ultimo ciclo FVG e nazionale servito è
`20261226T000000Z`, pubblicato il 26 dicembre intorno alle 06:03–06:07 UTC:
circa **74 ore** senza nuova pubblicazione. Il puntatore FVG risponde HTTP
200, coerente ma vecchio; quello nazionale e il resolver rispondono HTTP
503. Il monitor segnala anche copertura temporale critica. Il successo del
job di monitoraggio non attesta dati sani.

La sintesi mattutina del 29 dicembre ha registrato `source_failed=23`,
`sent=0`; l'ultima esecuzione riuscita è del 28 dicembre. La sintesi serale
del 28 ha registrato `source_failed=23`, `sent=0` e leggeva ancora il ciclo
del 26; ultima esecuzione riuscita il 25 dicembre. L'ultimo avviso locale
ha registrato `status=source_unavailable`, 13 valutazioni non possibili e
`sent=0`. I log dimostrano dipendenza da dati ICON non utilizzabili; non
dimostrano consegna FCM sui singoli telefoni neppure nei giorni riusciti.

## Altri flussi e dati serviti

| Flusso | Evidenza recente | Conclusione |
| --- | --- | --- |
| Eventi refresh | 4/4 esecuzioni riuscite dal 26 al 29 dicembre; ultima il 29 alle 04:00 UTC, durata circa 6m46s. | Catalogo salvato, ma fonti degradate; allarme log correttamente distinto dal fallimento del job. |
| Eventi ripresa condizionale | 4/4 riuscite; il 29 alle 06:00 UTC `action=skipped`, `reason=not_stale` per TurismoFVG. | Non recupera CSS Udine, Le Giornate o MESS; non è il suo compito. |
| API Eventi | HTTP 200; campione Udine/20 km: 251 eventi, snapshot 29 dicembre 05:00 CET, `degraded`. TurismoFVG `partial`, Magazzino delle Idee `fresh`, Galleria Spazzapan `paused`. | CSS Udine `stale` dal 17 dicembre (`ConnectTimeout`), Le Giornate `stale` dal 23 (`ValueError`), MESS `stale` dal 28 (`source_verification_failed`). Il campione non è il totale regionale. |
| CAMS | 3 errori il 25 dicembre (`catalogue_sanity_unavailable`, retry limit), poi 17 esecuzioni riuscite. HTTP `families/cams/latest.json` 200, ciclo `20261228T000000Z`. | Ripresa osservata; una corsa riuscita senza nuovo ciclo può essere un no-op. |
| Allerte ufficiali FVG | Ultime 100 esecuzioni campionate in `europe-west8`: 100 riuscite; ultima 29 dicembre 07:00 UTC. | Nessun guasto di processo osservato nel campione. |
| Allerte DPC nazionali | Sync e invio: 49/49 esecuzioni riuscite ciascuno nel campione recente. | Nessun guasto di processo osservato; consegna ai dispositivi non verificata. |
| Mercati | Scheduler settimanale ancora `ENABLED`; corsa del 29 dicembre riuscita in circa 5m40s. | Il lavoro Mercati resta in pausa; l'esistenza del job va riesaminata in una decisione separata, anche per il costo. Nessuna modifica eseguita. |

## Inventario completo delle policy

Lettura Cloud Monitoring: **28 policy**, di cui **26 attive** e **2 vecchie
prove disattivate**. Tra le attive, **23** hanno il canale email; tre
osservano soltanto in console. `Aperto` descrive l'incidente al momento del
rilievo; `—` significa che non compariva fra i 13 aperti, non che non sia
mai scattato.

| Ambito | Policy attiva | Canale email | Incidente aperto |
| --- | --- | --- | --- |
| Freschezza ICON | `ICON2I freshness - fvg` | sì, promemoria 6h | **sì** |
| Freschezza ICON | `ICON2I freshness - national` | sì, promemoria 6h | **sì** |
| Freschezza ICON | `ICON2I freshness - telemetry` | sì, promemoria 6h | — |
| ICON FVG | `Meteo Friul - job ICON FVG` | sì | **sì** |
| ICON FVG | `Meteo Friul - ICON FVG senza successi` | sì | **sì** |
| ICON nazionale | `Meteo Friul - job ICON nazionale` | sì | **sì** |
| ICON nazionale | `Meteo Friul - ICON nazionale senza successi` | sì | **sì** |
| CAMS | `Meteo Friul - job CAMS` | sì | — |
| Mattino | `Meteo Friul - sintesi meteo del mattino` | **no** | **sì** |
| Mattino | `Meteo Friul - sintesi del mattino senza successi` | sì | **sì** |
| Mattino | `Meteo Friul - invocazione scheduler sintesi mattutina` | sì | — |
| Sera | `Meteo Friul - anticipazione meteo serale` | **no** | — |
| Sera | `Meteo Friul - anticipazione serale senza successi` | sì | **sì** |
| Sera | `Meteo Friul - invocazione scheduler anticipazione serale` | sì | — |
| Avvisi locali | `Meteo Friul - job avvisi locali` | sì | **sì** |
| Avvisi locali | `Meteo Friul - avvisi locali senza successi` | sì | **sì** |
| Avvisi locali | `Meteo Friul - invocazione scheduler avvisi locali` | sì | — |
| Allerte FVG | `Meteo Friul - job allerte ufficiali` | sì | — |
| Allerte DPC | `Meteo Friul - job allerte DPC nazionali` | sì | — |
| Eventi | `Meteo Friul - job Eventi` | sì | — |
| Eventi | `Meteo Friul - job Eventi senza successi` | sì | — |
| Eventi | `Meteo Friul - invocazione scheduler Eventi` | sì | — |
| Eventi | `Meteo Friul - ripresa condizionale Eventi fallita` | sì | — |
| Eventi | `Meteo Friul - invocazione scheduler ripresa Eventi` | sì | — |
| Eventi | `Meteo Friul - fonti Eventi non aggiornate` | sì | **sì** |
| Eventi | `Meteo Friul - revisione fonti Eventi candidate` | **no** | **sì, dal 10/12** |

Disattivate: `PROVA EMAIL - monitor ICON2I - collaudo 2026-10-16` e
`PROVA RISOLUZIONE - monitor ICON2I - 16 ottobre 2026`.

## Copertura, incoerenze e costo

- I **13 Cloud Scheduler** letti sono `ENABLED`; ci sono 17 istanze Cloud
  Run Job nelle due regioni, incluse quattro senza Scheduler ordinario. La
  maggior parte dei fallimenti attuali avviene **dopo** un'invocazione
  riuscita dello Scheduler. Non emergono incidenti Scheduler aperti.
- L'audit versionato `scripts/sync-cloud-run-job-monitoring.ps1 -Mode Audit`
  restituisce `ready=false`: tre policy risultano `drifted`. Le policy dei
  singoli fallimenti mattutini e serali non hanno canale email nel Cloud,
  benché il file versionato ne chieda uno; lo stesso vale per la revisione
  delle fonti Eventi candidate. Non sincronizzare automaticamente: il
  routing senza email può essere una scelta per contenere il rumore, e va
  prima allineato intenzionalmente tra Cloud e repository.
- Il testo della policy `fonti Eventi non aggiornate` afferma in generale
  che le schede precedenti non siano visibili. Questo dipende invece dal
  campo `serving_previous_snapshot` della singola fonte. L'allarme attuale
  riguarda tre fonti con `false`, ma il testo generale può fuorviare in
  incidenti diversi. Il [controllo del 3 dicembre](EVENTS_FIRST_RUN_AUDIT_20261203.md)
  aveva già evidenziato il punto.
- Non c'è una policy dedicata al **job di invio** delle allerte nazionali,
  al job Mercati né alla **freschezza CAMS** equivalente a ICON tra le 28
  policy lette. L'assenza di email per questi flussi non basta a considerarli
  sani; oggi le verifiche di esecuzione e del puntatore CAMS sono state
  manuali. Le istanze manuali/QA non richiedono necessariamente email.
- Il costo non è stato letto dal conto Billing: questo rapporto **non
  attribuisce euro** ai guasti. Ci sono però 46 esecuzioni ICON fallite
  nei due prodotti dal blocco e 197 corse del monitor nel campione di circa
  quattro giorni. Ripetere il ciclo in `manual_review` aumenta esecuzioni e
  notifiche senza pubblicare dati. Qualunque modifica di Scheduler, retry o
  frequenze va valutata separatamente con costo e rischio di copertura.

## Ordine di intervento proposto, senza modifiche in questo audit

1. **Prevenire il blocco ICON:** controllare le dimensioni con richieste
   metadati prima del claim, lasciare il ciclo fuori budget senza fence e
   riprovare al ciclo successivo. Registrare soglia e dimensione nei log,
   senza payload o credenziali. Il controllo è in preparazione in un ramo
   distinto; non è distribuito al momento di questo rapporto.
2. **Preparare il recupero controllato di entrambe le fence.** Catturare
   generazione/hash dello stato, verificare assenza di checkpoint e di writer
   concorrenti, correggere la causa e collaudare un ciclo nuovo. Usare il
   protocollo operatore solo con gate attuali; non cancellare `active.json`,
   non eseguire retry manuali ciechi.
3. **Verificare il rientro end to end:** nuovi cicli FVG/nazionale in
   Storage, HTTP 200 e copertura valida, monitor senza criticità su almeno
   una verifica completa, poi una corsa riuscita di avvisi locali e delle
   sintesi negli slot previsti. La chiusura degli incidenti da sola non è
   prova sufficiente.
4. **Rivedere Eventi per fonte**: CSS Udine timeout ripetuti, errore di
   estrazione Le Giornate, verifica MESS. Conservare il catalogo utile e
   osservare lo stato API; non avviare riprese TurismoFVG per questi tre
   problemi. Infine correggere il testo dell'allarme Eventi.
5. **Ridurre il rumore con una decisione esplicita** su rinotifiche ICON,
   severità e tre policy senza canale; aggiungere controlli di invio DPC e
   freschezza CAMS solo dopo averne valutato costo e reale utilità. Decidere
   separatamente se lo Scheduler Mercati debba restare attivo durante la
   pausa del lavoro.

## Prove ripetibili e limiti

- Cloud Monitoring: [policy](https://console.cloud.google.com/monitoring/alerting/policies?project=meteo-friul)
  e [incidenti](https://console.cloud.google.com/monitoring/alerting/alerts?project=meteo-friul),
  letti anche tramite API `alertPolicies`. Le 28 policy sono lo stato live;
  il [registro versionato](../../scripts/cloud-run-job-monitoring-policies.json)
  è il confronto desiderato, non la prova della distribuzione.
- Cloud Run: `gcloud run jobs list`, `gcloud run jobs executions list` in
  `europe-west1` e `europe-west8`; campione 500 esecuzioni west1 dalla
  mattina del 25 dicembre e 100 west8. I totali del campione non sono totali
  storici. [Job Cloud Run](https://console.cloud.google.com/run/jobs?project=meteo-friul).
- Cloud Logging: log strutturati dei job ICON, CAMS, Eventi, sintesi, avvisi
  locali e monitor. Le eccezioni spesso omettono dettagli volutamente:
  `failure_file`/`failure_line` indicano il punto del codice, non la misura
  fisica che ha superato la soglia.
- Storage: sola lettura di `pilot/state/icon-recovery/v1/{fvg,national}/`
  nel bucket meteo; oggetti del ciclo fallito limitati ad `acquisition.json`.
  Nessun oggetto è stato scritto o eliminato.
- HTTP: letti `weather/v1/icon2i/latest.json`,
  `weather/v2/icon2i/pilot.json`, `weather/v2/icon2i/resolve.json`,
  `weather/v1/families/cams/latest.json` e
  `/api/local/events?lat=46.0693&lon=13.23715&radius=20&limit=100`.
  Le coordinate sono il punto di catalogo pubblico di Udine, non la posizione
  di una persona. Il risultato Eventi può cambiare con ora e filtri.
- Posta: solo ricerca e lettura delle notifiche Alerting; il thread aperto
  per la verifica è stato riportato allo stato «da leggere». Non sono state
  aperte email estranee al controllo degli allarmi né inviati messaggi.

Questo verbale fotografa il Cloud alle ore indicate; non è una conferma di
recupero successivo.

## Aggiornamento diagnostico delle 08:45–08:50 UTC

La lettura dei 14 indici pubblici ICON, senza scaricare file GRIB, ha misurato
il ciclo fallito `2026122612` a **1.786.349.490 byte** complessivi; il file
più grande è **128.590.503 byte**. Le soglie del lettore sono rispettivamente
**1.310.720.000** e **104.857.600 byte**. Già `T_2M` è di **128.587.839
byte**: la [directory pubblica del file](https://meteohub.agenziaitaliameteo.it/nwp/ICON-2I_SURFACE_PRESSURE_LEVELS/2026122612/T_2M/)
mostra il valore e una richiesta HEAD ha confermato il medesimo
`Content-Length`. Anche il totale supera il budget. Il ciclo `2026122900`
misura **1.145.725.156 byte** negli indici, entro entrambe le soglie; il
collaudo della nuova preflight con HEAD ha contato **1.145.737.623 byte**
inclusi i pochi byte delle directory. La differenza fra cicli spiega perché
un aumento permanente delle soglie farebbe scaricare molto più materiale per
un'anomalia circoscritta.

Questa diagnosi **non cambia lo stato Cloud**: le fence del ciclo fallito
restano da recuperare con prova di assenza di checkpoint e scrittori
concorrenti. La prevenzione per i cicli futuri è distinta dal recupero di
questo incidente.
