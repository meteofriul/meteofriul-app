# Allineamento della Web App con Android

**Scopri, audit locale aggiornato al 31 dicembre 2026.** Il ramo editoriale della PR 101
non è pronto per il merge: [inventario e lacune](SCOPRI_FULL_EDITORIAL_AUDIT_20261230.md).
Nel ramo, 69 detti hanno ora spiegazioni IT/FUR. Il censimento ampliato include
366 «perché» prima omessi e segnala 411 verifiche editoriali aperte.
La [verifica delle fonti del 31 dicembre](SCOPRI_WHY_SOURCE_REVIEW_20261231.md)
ha corretto nel ramo due risposte, Pignarûl e rugiada di San Giovanni, senza
modificare il catalogo storico o le date. Le versioni pubblicate non cambiano.
Il controllo locale della vista non equivale a una verifica di
parità su Web pubblicata e Android reale.
Nessun artefatto di release Web o Android è stato preparato o pubblicato; la parità
delle versioni pubblicate non cambia per questo audit.
La rimozione della nota interna dalla scheda di San Giovanni è limitata al
ramo Scopri e non costituisce una nuova verifica di parità Web/Android.

**ICON backend, 29 dicembre 2026.** I worker che alimentano FVG e nazionale
sono stati aggiornati e i dati pubblici sono sul ciclo `20261229T000000Z`.
Il monitor delle 11:40 UTC ha confermato entrambi i prodotti.
Gli artefatti Web e Android restano quelli già pubblicati: entrambi leggono
le API meteo aggiornate. Il recupero dei job non è un nuovo test di UI,
Safari o dispositivo Android.
[Readback e limiti](ICON_SOURCE_BUDGET_PREVENTION_20261229.md).

**Tag API storici del pannello, 4 dicembre 2026.** Sei tag Sponsor/Webcam
obsoleti sono stati rimossi dal servizio Cloud Run. I tag correnti del
pannello e il traffico app restano invariati; non è cambiato alcun artefatto
Web o Android né è stato eseguito un nuovo collaudo su dispositivo.
[Ritiro e verifiche](PANEL_LEGACY_TAGS_RETIREMENT_20261204.md).

**Audit del pannello del 4 dicembre 2026.** La verifica successiva della coda
operativa e dei sei tag Sponsor/Webcam storici è stata solo in lettura. Non ha
modificato frontend, API, job, Hosting, Web app o Android; la parità degli
artefatti app resta quella documentata sotto. [Audit](PANEL_OPS_LEGACY_TAGS_AUDIT_20261204.md).

**Centro di gestione esterno, 4 dicembre 2026.** I tag API Sponsor e Webcam
usati dal pannello sono stati associati alla revisione protetta e il solo
Hosting `meteofriul-inserzioni` è stato distribuito. Sponsor resta OFF; le
Webcam già disponibili nell'app restano leggibili, senza nuove modifiche dal
pannello. La Web app per utenti e Android 300040 continuano a usare gli
artefatti pubblicati in precedenza; questo intervento non costituisce una
nuova prova Safari/iPhone o Android. [Stato e verifiche](PANEL_APP_READINESS_GATES_20261204.md).

**Android 300040, produzione del 3 dicembre 2026.** Google Play mostra la
release 0.1.15/300040 al 100% in produzione. L'invio 15 ha pubblicato anche
la modifica separata alla descrizione completa italiana dello Store. La Web
pubblica serve l'albero frontend della AAB dal deploy del 1° dicembre; non è
stato eseguito un nuovo deploy Web. La parità del sorgente è documentata,
mentre Safari/iPhone reale e la matrice Android completa restano aperti.
[Readback Play](ANDROID_0.1.15_300040_PRODUCTION_20261203.md).

**Android 300040, revisione Play del 3 dicembre 2026.** La [PR 77](https://github.com/meteofriul/meteofriul-app/pull/77)
è in `main` con CI verde. La release 300040 era in revisione Play alle 18:34 CET;
la produzione era 300038 e la pubblicazione gestita era attiva. La Web
pubblica del 1° dicembre continua a servire l'albero frontend della AAB
300040; non è stato eseguito un nuovo deploy Web. Una modifica separata alla
descrizione dello Store era pronta e non pubblicata. Safari/iPhone reale e la
matrice Android completa restano non verificati.
[Stato Play](ANDROID_0.1.15_300040_PLAY_REVIEW_20261203.md).

**Android 300040, prova del 3 dicembre 2026.** Sul telefono Android 14 la
versione Play 300040 mostra Home, le tre viste Meteo, Eventi e Scopri; il
raggio di 5 km resta salvato nella prova del proprietario. La Web pubblica
serve l'albero frontend identico a quello della AAB, come attestato dal deploy
del 1° dicembre. Al momento della prova la produzione Play era 300038; la
300040 è stata poi pubblicata. Safari/iPhone e la matrice Android completa
restano non verificati.
[Prova sul telefono](ANDROID_0.1.15_300040_PHONE_CHECK_20261203.md).

**Eventi, Magazzino delle Idee: dati pubblici del 3 dicembre 2026.**
Dopo PR 88, CI di `main` e QA verdi, i due job backend usano il digest
verificato; una ripresa mirata ha aggiunto una mostra al catalogo
comune a Web e Android. L'API di Trieste/20 km la mostra una volta,
con Magazzino `fresh`; il catalogo resta `degraded` per altre fonti.
Contratto API, frontend e artefatti Web/Android invariati. Questa
lettura API non è un nuovo collaudo browser, Android nativo o Safari/iPhone.
[Readback e limiti](EVENTS_MAGAZZINO_DATE_RANGE_20261203.md).

**Eventi, Magazzino delle Idee: QA del 3 dicembre 2026.** Il solo
lettore backend nella PR 88 ha prodotto una mostra verificata nel
catalogo QA, conservando identiche le altre fonti. Catalogo e job
pubblici invariati; il frontend, il contratto delle schede e gli
artefatti Web/Android non cambiano. Il QA del job non è un nuovo
collaudo browser, Android nativo o Safari/iPhone.
[Evidenza](EVENTS_MAGAZZINO_DATE_RANGE_20261203.md).

**Eventi, dati pubblici del 3 dicembre 2026.** I job backend automatici
sono riusciti: archivio precedente verificato e TurismoFVG recuperata a
`partial`. La stessa API usata dagli artefatti Web e Android pubblicati
mostra 421 eventi nel campione Udine/20 km, pur restando `degraded` per
Magazzino delle Idee e fonti `partial`. Non sono stati pubblicati nuovi
artefatti Web/Android; la cache frontend a 72 ore resta solo nel sorgente.
La lettura API non sostituisce le prove Android native o Safari/iPhone.
[Evidenza](EVENTS_FIRST_RUN_AUDIT_20261203.md).

Le note successive sono la cronologia dei controlli precedenti.

**Eventi, backend pubblico del 2 dicembre 2026.** La PR 85 e le CI
PR/`main` sono verdi. Il lettore comune alla Web e all'app Android
pubblicate usa il limite di 72 ore per i soli lotti `stale` con errori
ammessi; il job ordinario è predisposto per l'archivio giornaliero.
La cache frontend a 72 ore e l'avviso con data di verifica sono nel
sorgente `main`, ma nessun nuovo artefatto Web/Android è stato pubblicato.
Il flusso Eventi è stato provato nel browser del telefono tramite pilot;
restano da verificare Android nativo e Safari/iPhone prima di dichiarare
parità di una futura release. [Evidenza e limiti](EVENTS_RETENTION_72H_20261202.md).

**Eventi, dati pubblici del 2 dicembre 2026.** Dopo PR 82 e CI
di `main` verdi, i soli job backend Eventi usano il digest
`sha256:69bc2e86…112986`. Una ripresa mirata ha aggiornato
TurismoFVG a `partial` con 1.494 schede verificate; l'API comune
di Web e Android mostra 410 eventi nel campione Udine/20 km.
Contratto API, frontend, artefatti e deployment Web/Android sono
invariati. Questa lettura API non è un nuovo collaudo su browser,
Safari/iPhone o dispositivo.
[Readback e limiti](EVENTS_TURISMOFVG_BUDGET_20261202.md).

**TurismoFVG, QA backend del 2 dicembre 2026.** La prima revisione
aveva lasciato 170 dettagli pendenti nella copia QA. La seconda
modifica della PR 82 estende il budget delle sole riprese TurismoFVG:
il QA Cloud ha chiuso tutti i dettagli e salvato 1.489 schede
verificate in stato `partial`. Non è ancora distribuita al pubblico.
Contratto API e sorgenti frontend invariati; nessun artefatto
Web/Android è stato generato o pubblicato, e il QA del job non
costituisce una nuova prova di parità.
[Verifiche e limiti](EVENTS_TURISMOFVG_BUDGET_20261202.md).

**Eventi, lettore pubblico del 2 dicembre 2026.** La PR 80 è in `main`,
con CI verde. Il lettore Eventi `00026-qog` serve il 100% e i due job
Eventi usano il medesimo digest backend; l'API risponde HTTP 200 e mostra
il lotto TurismoFVG precedente entro 48 ore, pur restando `degraded`.
La ripresa mirata è fallita per timeout e non ha aggiornato il lotto.
Il frontend modificato dalla PR è nel sorgente, ma non sono stati
rigenerati né pubblicati artefatti Web o Android: l'avviso visivo
aggiunto alla PR non è attestato nelle app distribuite. Nessuna nuova
verifica Safari/iPhone o AAB. [Evidenza e scadenza](EVENTS_CONTINUITY_20261202.md).

**Dati e job, 2 dicembre 2026.** Il solo job backend di ripresa Eventi è
stato aggiornato dopo PR 78 e CI verdi; il refresh ordinario, il contratto
API, il frontend e gli artefatti Web/Android sono invariati. ICON nazionale
serve il run `20261202T000000Z`; CAMS aveva recuperato il run precedente.
L'API Eventi risponde HTTP 200 ma resta `degraded`: questa lettura non
costituisce un nuovo collaudo di parità su browser o dispositivo e non
dimostra che le schede mancanti siano tornate visibili.
[Diagnosi e limiti](JOBS_INCIDENT_20261202.md).

**Web pubblicata il 1° dicembre 2026.** `meteofriul.app` serve la Web 0.1.15
dal deploy Pages `d1e82885-5631-4585-b059-95ac1911423b`, sorgente
`87154575`, albero `frontend/` `0237486f`, identico a quello della AAB
Android 300040 nel test interno. HTML e JavaScript sul dominio pubblico
corrispondono all'archivio di 506 file. Nel browser interno sono passate le
aperture di Home, Meteo, Bollettino, Tempo reale, Eventi, Scopri e Impostazioni;
la selezione del raggio non ha chiuso il pannello prima della
conferma. Radar temporaneamente non disponibile durante la prova. Safari su
iPhone reale, Aggiungi a Home e il gesto del raggio sul telefono Android sono
ancora aperti. Nessuna promozione Play. [Ricevuta e limiti](WEB_0.1.15_300040_DEPLOYMENT_20261201.md).

Le sezioni datate sotto riportano lo stato osservato **prima** di questa
pubblicazione.

**Riscontro Android del 1° dicembre 2026.** Il proprietario conferma che sul
telefono Meteo, Home, Eventi e Scopri sono nuovamente visibili dopo la
disponibilità della 300040 interna. Il codice installato non è stato letto via
ADB e la matrice Android completa resta aperta. La Web candidata con lo stesso
albero frontend rimane soltanto preparata; nessun deploy Web o test Safari è
stato eseguito. [Verbale Android](ANDROID_0.1.15_300040_PREPARATION_20261130.md).

**Candidata Web 0.1.15/300040, 1° dicembre 2026.** Il `BuildOnly` dal commit
`bb80a93d` ha albero `frontend/` identico a quello della AAB 300040
(`855404be`, tree `0237486f`). I 506 file sono archiviati localmente con
manifest SHA-256 `38dd53397059b38aef268642419ca6149820aca0c18c10d6556995866fb2af1a`.
Le quattro schede si aprono nel browser interno dall'anteprima statica; Meteo
mantiene la UI anche quando il dato è indisponibile. Da origine locale le
chiamate dati sono limitate da CORS. Dall'origine Web ufficiale gli endpoint
ICON, Eventi e Community rispondono 200; sponsor disattivati.
La Web pubblica serve ancora `main-D-Nry2Xb.js`. Nessun deploy: il profilo
Cloudflare `meteofriul` è scaduto e il test Safari/iPhone è aperto; il riscontro
Android sul telefono è descritto sopra. Il rapporto distingue queste prove
dalla parità effettivamente pubblicata.
[Preparazione Web 300040](WEB_0.1.15_300040_PREPARATION_20261201.md).

**Piano 300040, 30 novembre 2026.** La nuova AAB Android deriva dal commit
`855404be`, che include il fix Meteo. La Web pubblica e il vecchio candidato
`BuildOnly` 300039 non includono il fix. La build Web Android preliminare dalla
stessa sorgente 300040 ha superato i controlli binding API e Carto; non è un
artefatto Web da pubblicare. Preparare una nuova candidata Web dalla stessa
sorgente approvata solo in una fase Web autorizzata, poi registrare hash,
endpoint, controlli browser e Safari su iPhone reale prima di dichiarare parità.
La produzione Web e il test Safari non sono stati modificati da questa AAB.
La [CI della candidata](https://github.com/meteofriul/meteofriul-app/actions/runs/46519081050)
è verde e la 300040 è [disponibile nel test interno Play](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4700755128382710882/releases/23/details)
dal 30 novembre alle 22:51. Questo non pubblica la Web né dimostra il runtime
Android sul telefono.
[Evidenze 300040](ANDROID_0.1.15_300040_PREPARATION_20261130.md).

**Piano della candidata interna 300039, 30 novembre 2026.** Il ramo release
`codex/android-0.1.15-300039-events` contiene il frontend Eventi approvato e
il codice Android 300039. La AAB è stata costruita dal commit `75849c12` con
SHA-256 `1a2a3cebfeca2ba172d4be19e262b8744db2be0ebbc84d95ffa5d82befaa7d5f`.
Il candidato Web `BuildOnly` deriva dal commit `5e91ea78`: il commit successivo
aggiunge soltanto un record TTL, quindi l'albero `frontend/` è identico a
quello della AAB. I 506 file Web sono archiviati localmente; SHA-256 del
`manifest.json` `37000bfa206afa51e145eefc8911cdc192a3a91f41fdcb308b1238616474931f`.
Binding API/Community e guardia Carto passano. Browser e Safari su iPhone reale
restano da verificare; nessun deploy Web è stato eseguito. La pubblicazione Web
è rinviata come richiesto dal proprietario e richiede autorizzazione distinta.
La AAB 300039 è [disponibile nel test interno Play](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4700755128382710882/releases/22/details)
dal 30 novembre alle 20:03; la produzione e la Web pubblica sono invariate.
Il collaudo Android sul telefono ha poi trovato la scheda Meteo vuota nella
300039: un `RangeError` di formattazione della temperatura è stato riprodotto
con il payload ICON pubblico. La correzione sorgente successiva non cambia né
l'AAB caricata né il candidato Web `BuildOnly` già archiviato. Entrambi gli
artefatti richiedono una nuova preparazione e verifica prima di dichiarare
parità o pubblicazione.
La [CI del fix sorgente](https://github.com/meteofriul/meteofriul-app/actions/runs/46514826093)
è verde; non sostituisce la prova dei nuovi artefatti.
[Build, accettazione e limiti](ANDROID_0.1.15_300039_PREPARATION_20261130.md).

**Raggio Eventi, proposta del 30 novembre 2026.** Il frontend condiviso nel
ramo `codex/events-radius-android-candidate-20261130` aggiunge il controllo
nelle Impostazioni per Eventi e anteprima Home e l'ordinamento per distanza
nelle liste Eventi. La selezione editoriale Home non cambia. I due commit
funzionali sono stati ripresi nel ramo release 300039 descritto sopra; la Web
pubblica e la 300038 in produzione restano invariate. Il candidato Web locale
è archiviato, mentre deploy e prove Safari/iPhone restano separati.

**Eventi, dati pubblici del 27 novembre 2026.** La sola immagine del job
backend è stata aggiornata dopo PR 69, CI e collaudo QA; la ripresa mirata
ha reso TurismoFVG `partial` e visibile tramite l'API usata da Web e Android.
Udine e Trieste rispondono HTTP 200. Contratto API, frontend, versione,
artefatti e deployment Web/Android invariati. Questa lettura HTTP non è un
nuovo collaudo di parità su browser o dispositivo; la prima corsa ordinaria
del nuovo worker resta da osservare. [Prove e limiti](EVENTS_TURISMOFVG_TIMEOUT_REVIEW_20261127.md).

**Eventi, continuità attiva il 27 novembre 2026.** Il nuovo job backend e
lo Scheduler delle 06:00 UTC riprendono solo TurismoFVG quando necessario;
quattro policy Eventi sono attive. Contratto API, frontend e artefatti
Web/Android non cambiano. Il controllo pubblico su dati sani è terminato
`skipped/not_stale` senza cambiare il catalogo; nessun nuovo collaudo su
browser o dispositivo è stato eseguito. La prima corsa programmata e la
freschezza successiva restano da verificare.
[Prove e limiti](EVENTS_CONDITIONAL_RECOVERY_ACTIVATION_20261127.md).

**Dati meteo, 25 novembre 2026, 20:04 UTC.** ICON nazionale pubblica il
ciclo 25 novembre 12Z e CAMS aria/pollini il ciclo 25 novembre 00Z;
Storage e HTTP pubblico sono coerenti. Le app Web e Android consumano
i dati aggiornati attraverso i contratti esistenti: nessun frontend,
versione, AAB o deployment applicativo è cambiato. Questa verifica dei
dati non equivale a un nuovo collaudo Web/Android o Safari su dispositivo.
[Evidenza](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Dato ICON nazionale, 25 novembre 2026, 19:41 UTC.** Il job backend ha
pubblicato il ciclo `20261125T120000Z`; puntatore e manifest sono leggibili
su Storage e HTTP. CAMS aria/pollini attende lo slot delle 20:00 UTC.
Questa è una variazione dei dati serviti dalle API: versione, frontend,
artefatti e deployment delle app Web e Android non sono cambiati. Non è
un nuovo collaudo di parità su browser o dispositivo.
[Verifica del dato](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Dati meteo, 25 novembre 2026, slot 18 UTC.** Il reader ICON FVG serve
il ciclo 25 novembre 12Z dopo il job riuscito; ICON nazionale resta
bloccato sul ciclo del 21 novembre. CAMS aria/pollini era ancora al ciclo
del 23 novembre alle 17:57 UTC. Nessun codice, artefatto o deploy delle
app Web/Android è cambiato; non è un collaudo di parità su dispositivo.
[Esiti](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Verifica del 25 novembre 2026.** La Web pubblica serve ancora l'HTML e
l'asset principale della 0.1.14 del 21 ottobre, verificati per hash. La
AAB 0.1.15/300038 è nel test interno Play dal 26 ottobre, mentre la Web
candidata dalla sua stessa sorgente non è pubblicata. Non esiste dunque
parità fra Web pubblica e Android interno, né fra questi artefatti e il
frontend attuale di `main`. Il runtime 300038 su telefono e Safari/iPhone
restano non attestati. [Matrice e prove](APP_ALIGNMENT_STATUS_20261125.md).

**Dati CAMS e ICON, 25 novembre 2026, ore 17:31 UTC.** La ripresa della
stessa richiesta ADS non ha ancora prodotto una nuova famiglia aria/pollini;
il puntatore Storage e l'API HTTP restano alla revisione 72 del 23 novembre.
ICON nazionale resta in `manual_review`, senza nuovo dato pubblicato.
Nessuna modifica a codice/frontend, API, artefatti o deploy Web/Android e
nessun nuovo collaudo browser/dispositivo.
[Evidenza](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**ICON nazionale, 25 novembre 2026, ore 17:12 UTC.** Aggiornata soltanto
l'immagine diagnostica del job nazionale a `sha256:6fe9e498…`; Scheduler,
fence `manual_review`, API e codice frontend invariati. Il dato nazionale
resta da recuperare; la PR 63 operatore è solo una bozza con CI verde.
Nessun nuovo artefatto o deploy Web/Android e nessun nuovo collaudo su
browser o dispositivo. [Prove](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**CAMS U11, 25 novembre 2026, stato operativo.** Il backend del solo job
CAMS è passato al digest `sha256:b377e7d0…` dopo PR 61 e CI `main` verde;
Scheduler invariato. Una prova reale ha superato i nuovi metadati, ma il
prodotto aria/pollini resta in attesa ADS e non è attestato come corrente.
Il contratto API e il codice frontend delle app Web/Android non cambiano;
nessun artefatto applicativo è stato preparato o pubblicato e la parità su
dispositivo non è stata riesaminata. ICON nazionale resta bloccato dalla
fence esistente. [Prove](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Job meteo, 25 novembre 2026.** La [PR 61](https://github.com/meteofriul/meteofriul-app/pull/61)
modifica soltanto i worker CAMS e ICON: il piano U11 mantiene le 28 variabili
e 97 ore del contratto esistente e aggiunge diagnostica sicura. Non cambia
frontend, API dell'app, artefatti Web/Android o versione; non costituisce un
collaudo di parità su Safari o dispositivo. Al controllo delle 15:34 UTC i
dati pubblici CAMS aria/pollini e ICON nazionale non erano recuperati.
[Evidenza](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Anticipazione serale, integrata in `main` il 23 novembre 2026.** La modifica backend
di testo limitato alle temperature non cambia frontend o artefatti Web/Android.
Il solo job serale pubblico usa ora il digest `sha256:7d4596ae…`, con
scheduler invariato e prima corsa ordinaria ancora da verificare. Un job QA
isolato ha registrato una sola
notifica TEST inviata all'Android owner ed è stato eliminato; il proprietario
ha confermato ricezione e apertura del Bollettino sul dispositivo. La CI
di `main` è verde.
[Evidenza e stato dei job](OPS_JOBS_PROMOTION_20261123.md).

**Fonti Eventi, integrate in `main` il 23 novembre 2026.** I nuovi limiti di
lettura sono nel solo backend. Il collaudo Cloud completo su catalogo QA con i
checkpoint pubblici è riuscito; il solo job Eventi pubblico usa ora il digest
`sha256:d6ff27f2…`. Il catalogo pubblico resta al precedente snapshot fino
alla prossima corsa; frontend e artefatti Web/Android non sono stati
aggiornati. [Evidenza](OPS_JOBS_PROMOTION_20261123.md).

**API amministrativa operativa, 22 novembre 2026.** La
[PR 56](https://github.com/meteofriul/meteofriul-app/pull/56), integrata in
`main` con `4cab51b2` e CI `main` verde, legge log e
catalogo Eventi per il solo pannello; la revisione con tag `ops-panel-v1` ha
zero traffico app. Il pannello online è stato provato con login e viewport
360 px. Il frontend dell'app e i suoi endpoint pubblici non cambiano: nessun
nuovo artefatto Web/Android o collaudo Safari/telefono per l'app. Quattro
policy email duplicate sono state alleggerite, mentre gli avvisi importanti
restano. [Evidenza e limiti](OPERATIONAL_ALERT_ROUTING_20261122.md).

**Verifica backend del 20–22 novembre 2026.** Le sintesi mattutine sono state
inviate; le tre anticipazioni serali non sono state inviate perché la fonte
ICON non superava il controllo dei dati. L'API Eventi pubblica risponde
HTTP 200 ma segnala `degraded`: Azalea e Barcolana `stale` sono escluse
dagli eventi visibili. [Evidenza e limiti](OPERATIONAL_JOBS_CHECK_20261122.md).
Nessun contratto client, artefatto Web/Android o pubblicazione applicativa
e cambiato durante l'audit; la parita visiva e su dispositivo non e stata
riesaminata in questa verifica dei job.

**Notifiche, 19 novembre 2026 — aggiornati solo i job backend mattutino e
serale.** Il cambio di comune durante il claim ora risulta invio saltato,
senza errore del job. [PR 53](https://github.com/meteofriul/meteofriul-app/pull/53)
e CI PR/main verdi; digest Cloud Run `sha256:3811ae86...`, Scheduler e
configurazione invariati. Il payload e i contratti di Android e Web non sono
stati modificati; nessun nuovo artefatto o pubblicazione applicativa, nessuna
nuova qualifica Safari/Android. La prima corsa ordinaria resta da osservare.
[Provenienza e limiti](FORECAST_LOCATION_CHANGE_NONFAILURE_20261119.md).

**Eventi, backend pubblico del 19 novembre 2026.** Le PR 48–51 sono integrate e la CI è verde. Job e lettore Eventi usano il digest `sha256:fcf3a81c...`; una corsa completa pubblica è riuscita e il lettore `00024-vaz` ha il 100% del traffico. L'endpoint usato dalle app Web e Android risponde HTTP 200 da Udine e Trieste con 14 fonti attive `fresh`/`partial` e Spazzapan in pausa. Non sono stati creati nuovi artefatti Web/Android né eseguite pubblicazioni applicative; il contratto API resta lo stesso. Il browser del telefono ha verificato *SDENG!* nel collaudo locale, non un APK né Safari. Prima corsa ordinaria del 20 novembre ancora da osservare. [Evidenza e limiti](EVENTS_JOB_DEPLOYMENT_20261119.md).

**Eventi, job QA del 19 novembre 2026.** La
[PR 48](https://github.com/meteofriul/meteofriul-app/pull/48) ha CI verde;
il worker da commit `eb9fbfcb` ha completato un ciclo cloud su catalogo
separato. Il lettore QA con lo stesso digest ha 0% del traffico e mostra
Verdi Trieste e CSS Udine recuperati, con Spazzapan in pausa. Il catalogo
pubblico e gli artefatti Web/Android non sono cambiati. Il browser del
telefono Android ha confermato la scheda *SDENG!* con entrambe le repliche,
sede e Indicazioni; la prova non qualifica un APK o Safari.
[Evidenza](EVENTS_JOB_RECOVERY_20261119.md).

**Eventi, 19 novembre 2026.** Il controllo online ha Spazzapan in pausa
alla revisione 1, ma il lettore pubblico non lo consuma ancora. Il recupero
XML di Teatro Verdi Trieste è verificato in lettura locale; CSS Udine resta
esclusa dal catalogo pubblico per il gate di confronto. Nessun artefatto Web
o Android, endpoint pubblico o traffico Cloud Run è cambiato.
[Prove e limiti](EVENTS_SOURCE_DECISION_20261119.md). Il controllo sul client
reale resta aperto prima di promuovere il nuovo lettore.

**Eventi, collaudo isolato del 15 novembre 2026.** La
[PR 48](https://github.com/meteofriul/meteofriul-app/pull/48) aggiunge controlli
per fonte al backend e il ramo XML. Un job QA senza pianificazione ha verificato
il recupero di Teatro Verdi Trieste; il job è stato eliminato. Il lettore con
tag QA usa una copia del catalogo e ha 0% del traffico; CSS Udine e Galleria
Spazzapan restano escluse perché non verificate. Il lettore pubblico, il job
ordinario, gli artefatti Web e Android e i loro endpoint non sono cambiati.
[Prova e limiti](EVENTS_SOURCE_CONTROLS_20261115.md). La prova su Web/Android
reali resta necessaria prima di promuovere il nuovo lettore.

**Eventi, sorgenti del 15 novembre 2026.** Il ramo `codex/events-xml-recovery-20261115` modifica solo il lettore backend Teatro Verdi Trieste; 77 test mirati e lettura reale senza scritture PASS. [Prova](EVENTS_VERDI_TRIESTE_XML_RECOVERY_20261115.md). Nessun nuovo artefatto, deploy o controllo su dispositivo Web/Android: la parità delle versioni distribuite resta invariata.

**Notifiche, 12 novembre — aggiornato solo il job backend mattutino.** La correzione del testo e in `main` `b939a177` tramite [PR 46](https://github.com/meteofriul/meteofriul-app/pull/46), con CI PR/main PASS e [collaudo Android owner](NOTIFICATIONS_ALERTS_AUDIT_20261111.md) ricevuto e aperto sul Bollettino. Il job ordinario usa il digest candidato con readback `ready=true`; i canali Android e Web ricevono entrambi il testo costruito dal backend. Nessun artefatto o pubblicazione Web/Android nuova, nessuna qualifica Safari aggiunta. La parita degli artefatti pubblici non cambia.

**Sintesi mattutina, 7 novembre — job backend aggiornato.** Il testo della notifica gestisce dati di precipitazione incompleti senza dedurre assenza di pioggia. [PR 44](https://github.com/meteofriul/meteofriul-app/pull/44), CI PR/main, prova su un telefono e [readback del job](MORNING_SUMMARY_SOURCE_QUALITY_DEPLOY_20261107.md) verificati; la prima corsa ordinaria resta aperta. Frontend, contratti dati, artefatti e pubblicazioni Web/Android invariati; nessuna nuova qualifica Safari o Android.

**Sintesi mattutina e avvisi, 6 novembre — backend distribuito.** Il job mattutino ritira i token FCM invalidi confermati; le sole policy di errore mattino/sera notificano l'apertura. [Digest, CI, audit e limiti](MORNING_SUMMARY_ALERT_NOISE_DEPLOY_20261106.md). Nessun cambio al frontend o ai contratti dati Web/Android; nessun artefatto di release rigenerato o pubblicato e nessuna nuova qualifica browser/dispositivo.

**CAMS e avvisi ICON, 2 novembre — backend distribuito.** Correzione della ripresa ADS attiva nel job CAMS e due policy errori ICON aggiornate; [digest, CI, 437 test Linux e limiti](WEATHER_JOB_RECOVERY_20261102.md). Prima corsa ordinaria della nuova immagine ancora da osservare. Nessun cambio al frontend o ai contratti dati Web/Android; nessun artefatto di release rigenerato o pubblicato, nessuna nuova qualifica browser/dispositivo.

**Audit costi e servizi, 31 ottobre:** [letture e modello dei job](JOBS_COST_AUDIT_20261031.md) e [indice della copertura dei servizi](APP_SERVICE_REPORT_COVERAGE_20261031.md) salvati nel candidato ICON. Le prove mancanti su hosting e Safari/iPhone sono esplicite; questo audit non estende le qualificazioni browser/dispositivo.

**ICON, 31 ottobre — recupero automatico distribuito e attivo.** Sorgente `04ea00b2`, [PR 38](https://github.com/meteofriul/meteofriul-app/pull/38) e CI di main superate. Aggiornati i soli produttori FVG/nazionale, entrambi collaudati; attivati i tentativi dopo una, due e quattro ore tramite i due Scheduler esistenti. [Immagini, test, configurazione e limiti](ICON_AUTOMATIC_RECOVERY_DEPLOY_20261031.md). Verificata l’adozione dei checkpoint senza nuovi download GRIB; il primo caso reale di fonte in ritardo resta da osservare. Nessuna nuova build di distribuzione o pubblicazione Web/Android, nessuna attivazione Mercati/pannello.

**Home, 30 ottobre:** dimensioni e spaziature delle due schede editoriali uniformate in main tramite [PR 36](https://github.com/meteofriul/meteofriul-app/pull/36), merge `05ec9aa9`, con risultato osservato approvato dal proprietario. [Modifica e verifiche](HOME_EDITORIAL_TYPOGRAPHY_20261030.md). 50 test, lint, compilazione frontend e CI PR/main PASS nei tre job. Nessun artefatto Web/Android di release rigenerato, nessuna pubblicazione o nuova qualifica completa browser/dispositivo.

**Avvio locale, 30 ottobre:** corretto e verificato il controllo CAMS del launcher, nel ramo `codex/local-pilot-cams-startup-20261030`: 93 asserzioni e avvio reale PASS; [diagnosi e prove](LOCAL_PILOT_CAMS_STARTUP_20261030.md). Il frontend distribuito, gli artefatti Web/Android e le qualificazioni dei browser non cambiano; nessuna pubblicazione richiesta per il solo launcher locale.

**Consolidamento del 27 ottobre: completato in main.** [PR 34](https://github.com/meteofriul/meteofriul-app/pull/34) integrata nel merge `cab2b6ee`; [CI della PR](https://github.com/meteofriul/meteofriul-app/actions/runs/40585354043) e [CI di main](https://github.com/meteofriul/meteofriul-app/actions/runs/40586282824) superate nei tre job, incluso il lint completo. Consolidati agenti e confini, launcher, inventari documentali, mappa architetturale e correzioni radar/Eventi. [Evidenze e limiti](PROJECT_CONSOLIDATION_20261027.md). Originali Scopri conservati localmente; cache Python locale ancora inaccessibile al lint. AAB 300038, Web, servizi e qualificazioni esistenti invariati.

**Pordenone Pensa — correzione su main locale, 26 ottobre:** sul ramo `codex/events-programme-membership` i cinque incontri autunnali restano autonomi, con le proprie date, senza essere attribuiti al programma di settembre. 81 test IT/FUR, lint, build e replay dei quattro campioni API superati. [Verbale, ricevuta e limiti](EVENTS_PNPENSA_PROGRAMME_MEMBERSHIP_20261026.md). Verifica Brave sul Galaxy A52 superata in italiano/chiaro e friulano/scuro: tre incontri entro i 15 giorni, con dettagli corretti; gli altri due restano coperti dai test locali. Commit `759b354d` salvato e promosso su main locale dopo revisione; nessun push, PR o CI remota eseguiti in questo passaggio. Per aggiornare GitHub resta la PR obbligatoria con CI. La AAB interna 300038 e la Web candidata già archiviate restano immutate. Nessun aggiornamento dei job richiesto; sponsor invariati e spenti.

**CAMS — deploy del 26 ottobre:** [PR 32](https://github.com/meteofriul/meteofriul-app/pull/32) e CI PR/main superate; aggiornati solo job CAMS e policy, con rollback compatibile pronto. [Verbale, letture e limiti](CAMS_CONTINUITY_DEPLOY_20261026.md). Letture attuali di aria/pollini verificate su Udine e Pordenone. La famiglia già pubblicata mantiene 30 ore; il grant a 36 ore deve ancora essere verificato sulla nuova famiglia attesa dal 27 ottobre. Orari e destinatari invariati. Nessun nuovo monitor permanente o follow-up, nessuna AAB o Web rigenerata. Sponsor spenti; follow-up Eventi eliminato su richiesta del proprietario.

**Eventi — aggiornamento del 26 ottobre:** PR 30 integrata, CI PR/main superate; solo job Eventi e policy `events-failures` aggiornati con rollback pronto. Il secondo tentativo Barcolana usa più tempo entro lo stesso budget; la chiusura della finestra degli errori non notifica più un falso recupero. [Deploy e verifica](EVENTS_BARCOLANA_RECOVERY_DEPLOY_20261026.md). Corsa ordinaria del 27 ottobre alle 05:00: non ancora verificata; follow-up automatico eliminato il 26 ottobre su richiesta del proprietario. Nessuna esecuzione manuale. Sponsor spenti, contratti Web/Android e pacchetti invariati.

**Antenna radar — pubblicata in main il 25 ottobre:** commit `738c6538` verificato su Brave/Galaxy in chiaro e scuro, con radar attivo e disattivo, integrato tramite [PR 28](https://github.com/meteofriul/meteofriul-app/pull/28), merge `d159ec59`. CI della PR e di main superate in tutti e tre i job. [Verbale ed evidenze](RADAR_ANTENNA_ICON_20261025.md). Sorgenti su GitHub; ramo release, AAB, pacchetti Web e pubblicazioni applicative non aggiornati da questo intervento. Sponsor disattivati. Il controllo del 26 ottobre è concluso; il follow-up del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Avvio HTTP FVG — sorgenti del 25 ottobre:** [PR 26](https://github.com/meteofriul/meteofriul-app/pull/26) integrata in main (`613fe78a`), commit della correzione `a431bd14`. 91 test locali e CI di PR/main superati. [Verbale, evidenze e limiti](WEATHER_HTTP_STARTUP_20261025.md). Il successivo deploy HTTP del 25 ottobre e la corsa avvisi delle 18:00 sono attestati nelle evidenze operative locali: source_failed=0 e tolleranze esercitate in 11/11 punti. Contratti Web/Android invariati; nessuna nuova AAB necessaria per il solo servizio HTTP. Sponsor disattivati. Il controllo del 26 ottobre è concluso; il follow-up del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Sintesi per data locale — sorgenti del 25 ottobre:** [PR 24](https://github.com/meteofriul/meteofriul-app/pull/24) integrata in main (`8a47c752`); 84 test locali e CI di PR/main superati. [Verbale e limiti](SUMMARY_LOCAL_DATE_MONITOR_20261025.md). Nuovo allarme non attivato: collegamento operativo ancora da completare. Orari, Web/Android e sponsor invariati. Il follow-up Eventi del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Aggiornamento backend del 25 ottobre:** PR 22 integrata, CI superata e solo job Eventi aggiornato. [Verbale e rollback](EVENTS_PNPENSA_BARCOLANA_DEPLOY_20261025.md). Corsa ordinaria del 26 ottobre alle 05:00 italiane: `needs_review`, timeout Barcolana; Pordenone Pensa verificato. Follow-up concluso ed eliminato. Contratti Web/Android e pacchetti invariati; correzione successiva soltanto locale.

Regola del proprietario, 20 ottobre 2026: la Web App deve seguire la AAB,
perché chi usa iPhone accede al prodotto dal browser.

## Sorgenti allineate il 24 ottobre 2026

Il ramo release incorpora main `23153e54` e il fix `cd471769`, mediante
`ffa61949`, senza differenze frontend rispetto alle correzioni già verificate.
Nuova esecuzione dei 116 test mirati: PASS. Il 24 ottobre completata anche
la [prova reale Brave/Galaxy IT/FUR](WEB_POST_300036_GALAXY_20261024.md).
Promozione e CI sono tracciate nella [PR 19](https://github.com/meteofriul/meteofriul-app/pull/19).
Web e Android dovranno usare questa stessa base approvata alla prossima build.
[Verbale corrente](RELEASE_WEB_SOURCE_ALIGNMENT_20261024.md).

## Rifiniture pubblicate in main dopo la PR 19

Il 24 ottobre il commit `53bedfe4` è arrivato anche in main su GitHub tramite
la [PR 20](https://github.com/meteofriul/meteofriul-app/pull/20), merge `7813d5c4`:
transitorio iniziale aria/pollini e contatore Eventi in scuro corretti.
Verifica Brave/Galaxy in italiano e friulano, 76 test, lint e compilazione PASS;
sorgenti pubblicati identici a quelli verificati. CI della PR e
[di main](https://github.com/meteofriul/meteofriul-app/actions/runs/40107051151) verdi in tutti e tre i job.
Il ramo release rimane a `8fb11af8`: il suo riallineamento servirà prima dei
prossimi pacchetti Web e Android, dalla stessa base frontend approvata.
AAB 300036, archivio Web e sito pubblico non sono aggiornati da questo push.
[Prova e limiti](CAMS_INITIAL_LOADING_EVENTS_CONTRAST_20261024.md).

## Ultimi pacchetti prodotti il 23 ottobre 2026 — Tempo reale

AAB **0.1.15 / 300036** e candidata Web dalla stessa sorgente `9d5ff2f415ab8b10be510eff2a0b058a8c2408ac`,
allineata a main `2d8b0c32`. Inclusa la correzione di Tempo reale; conservate
Posizione, CAMS e configurazione nativa. AAB firmata, verificata e disponibile nel test interno dalle 13:37 del 23 ottobre;
Web compilata con `-BuildOnly` e non pubblicata. Sponsor spenti, zero campagne.
Archivio canonico `release-artifacts/web-candidates/20261023-0.1.15-9d5ff2f4/`.
[Controlli, hash e limiti](ANDROID_0.1.15_300036_BUILD_20261023.md).

La candidata `16890b8c` e quella precedente da `5e9bc7dc` restano conservate.
La AAB 300035, precedente candidata interna, non contiene il fix Tempo reale.
La 300036 è ora l'ultimo pacchetto osservato sul Galaxy: mappa e dock visibili
anche dopo avvio a freddo, Posizione conservata, aria/pollini IT/FUR e percorsi
di navigazione osservati PASS. [Prova e limiti](ANDROID_0.1.15_300036_DEVICE_CHECK_20261023.md).
Il caricamento resta attestato nel [verbale Play](ANDROID_0.1.15_300036_UPLOAD_20261023.md).
La verifica Android non sostituisce un collaudo del bundle statico Web.
Eseguita la [verifica locale IT/FUR del bundle statico](WEB_0.1.15_300036_FINAL_CHECK_20261023.md):
avvio e integrità confermati, servizi bloccati dalle regole CORS per localhost.
Il pilot della stessa sorgente ha verifiche complementari con dati reali.
I rilievi GPS, traduzioni e recupero CAMS hanno ora [correzioni locali verificate](WEB_0.1.15_300036_CORRECTIONS_20261023.md)
nel commit `cd471769`, con prova Brave/Galaxy completata e promozione
tracciata nella PR 19. Non sono contenute nella AAB 300036 o nella Web archiviata.
L'episodio iniziale CAMS non aveva una traccia temporale; è stato riprodotto e
corretto il meccanismo di recupero da errore di trasporto, senza dichiarare
retroattivamente provata ogni causa di quell'osservazione.
Prima della pubblicazione restano collaudo dei servizi del bundle da origine
autorizzata e aggiornamento cache; Safari/iPhone e PWA non verificati. Il sito pubblico nell'ultima lettura
del 23 ottobre rimane 0.1.14: HTML con `main-D-Nry2Xb.js` e asset SHA256
`c5ab69f0a4b63df56ea2254b60fcf829e91b30274632653f000962ac1aa010ca`,
identico alla ricevuta del 22 ottobre. La parità pubblicata non è ancora raggiunta.

## Base comune e confini

Usare lo stesso frontend approvato in main per Web e Android ufficiale. La TEST
serve al collaudo: marchio, package, simulazioni Community, endpoint locali e
servizi esclusi dalla TEST non vanno importati nella Web App pubblica.
Il numero di versione uguale è necessario ma non dimostra la parità del codice.
Una modifica solo nativa può differire: annotarne il motivo. Meteo, Eventi,
testi, temi, Community e contratti dati devono invece avere un comportamento
coerente nei due canali.

## Preparazione, prima di chiedere la pubblicazione

1. Identificare commit frontend approvato, versione, controlli Android già fatti
   e differenze rispetto al Web pubblico. Conservare manifest con hash degli
   asset e dei sorgenti; non usare una vecchia cartella dist come candidata.
2. Controllare versione frontend/lock/Android e configurazione Cloudflare:
   esperienza ufficiale, CARTO, endpoint assoluti, meteo FVG/nazionale, Eventi,
   Community e service worker. Nessuna impostazione speciale della TEST.
3. Per un candidato distribuibile usare `scripts/deploy-cloudflare-app.ps1`
   con `-BuildOnly`, passando API, revisione e commit backend verificati e,
   quando necessario, digest ed evidenza Cloud Build. L'health 200 non prova
   il legame fra immagine e sorgenti. Se tale legame manca, una compilazione
   frontend resta un'anteprima, non un pacchetto autorizzato alla pubblicazione.
4. Verificare nel browser IT/FUR, temi chiaro/scuro, selezione giorno/ora,
   aggiornamento FVG, località nazionale, catalogo Eventi, navigazione e
   Community senza invii reali. I controlli simulati vanno distinti dalle
   letture dei servizi veri. La UI pilot va avviata soltanto con il launcher
   canonico su 5174; un'anteprima statica del bundle Web va identificata come
   tale e non sostituisce la prova pilot o Android.
5. Su Safari di un iPhone reale verificare browser e Aggiungi a Home: avvio,
   safe area, barre del browser, tastiera, scorrimento, ripresa, ricaricamento,
   tema/lingua/località conservati, refresh dei dati e passaggio dalla versione
   precedente. Annotare modello e iOS. Fino ad allora: NON VERIFICATO.
6. Verificare cache HTTP, nomi asset con hash, manifest e service worker.
   Il worker Firebase attuale gestisce notifiche: non è una prova di uso
   offline. Nessuna attivazione di notifiche o iscrizione durante il collaudo
   senza autorizzazione. Non promettere servizi nativi nel browser.

## Pubblicazione coordinata, solo se autorizzata

Prima chiudere gli eventuali prerequisiti dei servizi; poi ricontrollare il
binding API subito prima della build/pubblicazione. Registrare esplicitamente
l'ordine e l'eventuale intervallo fra Web e Play. L'assenza di una nuova AAB
non impedisce di preparare il Web, ma non autorizza nessuna pubblicazione.

Per Cloudflare verificare da root `npx wrangler whoami`: profilo `meteofriul`,
account `b74cf20dd75712b35313b69c191c97d5`, email `meteofriul@gmail.com`, progetto
`meteofriul-app-bcee09e`. Non usare l'account globale o il sito `meteofriul.it`.
Usare lo script di deploy protetto, senza rimuoverne i controlli.

Conservare prima l'identità del deployment Web precedente. Dopo pubblicazione
confrontare HTML/asset realmente serviti con gli hash della candidata,
verificare una sessione esistente e una nuova, poi annotare esiti e limiti.
Un rollback Web deve ripristinare il deployment noto mantenendo la compatibilità
con i contratti dati attivi. Non è autorizzato implicitamente dalla preparazione.

## Aggiornamento dello stato

Quando cambia lo stato di sorgenti, verifiche o canali, aggiornare insieme
README, stato della release e questo piano. Ogni dichiarazione deve indicare
la data della verifica e distinguere codice salvato/promosso, pacchetto
generato, test interno e pubblicazione effettiva. Conservare i verbali storici
e gli hash degli artefatti; non attribuire una correzione a una build precedente.
I limiti del collaudo rimangono aperti finché non esiste una nuova evidenza.

## Evidenza minima per ogni aggiornamento

- Commit e versione frontend comune; AAB/versionCode solo se realmente prodotti.
- Manifest e hash del pacchetto Web, API/revisione/digest/backend verificati.
- Funzioni allineate, differenze native motivate, esiti dei controlli locali.
- Safari/iPhone e PWA: PASS, FAIL o NON VERIFICATO con evidenza.
- Deployment pubblico effettivo e precedente per rollback, dopo autorizzazione.
- Nessun riferimento a chiavi private, token o credenziali negli allegati.

Preparazioni precedenti: [300034](RELEASE_0.1.15_300034_PREPARATION_20261023.md) e [300035](ANDROID_0.1.15_300035_BUILD_20261023.md). Sono verbali storici; la candidata corrente è identificata sopra.

La Web pubblica è già stata aggiornata il 21 ottobre da `1b0287c1`, versione
0.1.14: non contiene le correzioni successive del 22 ottobre. Il precedente
[candidato del 20 ottobre](WEB_APP_CANDIDATE_20261020.md) resta un verbale storico,
non l'identità della nuova candidata o dello stato pubblico corrente.

# Eventi, preparazione dei controlli per fonte (15 novembre 2026)

Il ramo `codex/events-source-controls-20261115` e la
[PR 48](https://github.com/meteofriul/meteofriul-app/pull/48) in bozza
intervengono su job, API Eventi e API amministrativa. CI PR PASS nei tre job.
Non cambiano il bundle frontend, la Web app pubblicata o
l'APK/AAB Android. Nessun artefatto o endpoint è stato distribuito da questo
ramo. Prima dell'attivazione va verificato il client Eventi Web e Android
contro il catalogo con una fonte in pausa e dopo una verifica riuscita;
vedere [il passaggio operativo](EVENTS_SOURCE_CONTROLS_20261115.md).
