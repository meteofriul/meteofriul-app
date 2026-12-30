# Stato release 0.1.15 e lavoro salvato — aggiornato al 30 dicembre 2026

**Scopri, 30 dicembre.** L'[audit completo dei cataloghi locali](SCOPRI_FULL_EDITORIAL_AUDIT_20261230.md)
rettifica la precedente chiusura editoriale: 117 record di Scopri hanno
blocchi di contenuto o revisione; la PR 101 resta in bozza. Il controllo non
modifica la release Android 300040 né la Web pubblicata.
Nel ramo è stata rimossa una nota di lavorazione dalla scheda di San Giovanni;
il controllo IT/FUR passa, ma l'audit stretto segnala ancora 117 record.

**ICON, 29 dicembre.** I job meteo FVG e nazionale sono stati recuperati e
pubblicano il ciclo `20261229T000000Z`; i due Scheduler sono tornati agli
orari originali. Il monitor delle 11:40 UTC ha confermato freschezza e
copertura per entrambi. Questa è una modifica backend: Android 300040 e la
Web app non sono stati ricompilati né ripubblicati.
[Evidenza e limiti](ICON_SOURCE_BUDGET_PREVENTION_20261229.md).

**Centro di gestione, ritiro tag del 4 dicembre.** Sei tag Sponsor/Webcam
storici sono stati rimossi; i cinque tag attivi del pannello e il 100% del
traffico ordinario app restano sulle revisioni precedenti. Sponsor è OFF e le
35 Webcam sono leggibili. Nessun job, AAB, deploy Web app o Android è stato
eseguito. [Readback e limiti](PANEL_LEGACY_TAGS_RETIREMENT_20261204.md).

**Centro di gestione, verifica successiva del 4 dicembre.** «Da controllare»
si è caricata nella seconda prova autenticata; il primo caricamento lento non
ha una causa unica confermata. In quella lettura sei tag API Sponsor/Webcam
storici erano ancora raggiungibili, senza riferimenti nei componenti
controllati o richieste trovate nei log degli ultimi 30 giorni. Il loro
ritiro successivo è registrato sopra; l'audit non aveva cambiato alcun
artefatto app. [Audit](PANEL_OPS_LEGACY_TAGS_AUDIT_20261204.md).

**Centro di gestione, 4 dicembre 2026.** I blocchi API Sponsor e Webcam
sono in `main` con CI verde. I tag operativi del pannello puntano alla
revisione protetta, con Sponsor OFF e Webcam in sola lettura; il traffico
ordinario dell'app resta 100% sulla revisione Play. Il solo Hosting esterno
`meteofriul-inserzioni` serve la UI verificata. La versione Android 300040,
l'AAB e la Web app pubblica non sono cambiati. Il primo caricamento lento
della rotta «Da controllare» è stato controllato separatamente sopra.
[Evidenza e limiti](PANEL_APP_READINESS_GATES_20261204.md).

**Android 300040, produzione del 3 dicembre 2026.** Google Play indica
0.1.15/300040 come ultima release di produzione, implementata al 100%.
L'invio 15 ha pubblicato sia la release sia la modifica alla descrizione
completa italiana dello Store; Play le indica in rete dalle 19:01 CET.
Non è stata prodotta un'altra AAB. Le metriche crash/ANR erano ancora prive
di dati e la distribuzione ai singoli dispositivi può richiedere più tempo.
[Readback e limiti](ANDROID_0.1.15_300040_PRODUCTION_20261203.md).

**Android 300040, revisione Play del 3 dicembre 2026.** La [PR 77](https://github.com/meteofriul/meteofriul-app/pull/77)
è stata integrata in `main` (`b1605cff`) con CI della PR e di `main` verdi.
La release 300040 al 100% è stata inviata alla revisione Play; alle 18:34 CET
era ancora in esame. A quella lettura la produzione era 300038 e la
descrizione italiana dello Store era pronta ma non pubblicata. La
pubblicazione gestita era attiva.
[Stato della revisione](ANDROID_0.1.15_300040_PLAY_REVIEW_20261203.md).

**Android 300040, verifica sul telefono del 3 dicembre 2026.** ADB conferma
la versione 300040 sul Galaxy A52/Android 14. Home, Previsioni (anche valori
tra −1 e 1 °C), Bollettino, Tempo reale, Eventi e Scopri sono visibili;
Previsioni resta visibile dopo il ritorno nell'app. Il proprietario ha
verificato la persistenza del raggio a 5 km. Al momento della prova la 300040
era nel test interno e la produzione era 300038; è stata poi pubblicata.
Android 15/16 e matrice completa restano aperti.
[Prove e limiti](ANDROID_0.1.15_300040_PHONE_CHECK_20261203.md).

**Eventi, Magazzino delle Idee recuperata il 3 dicembre 2026.** PR 88
e CI di `main` verdi; i due job Eventi usano il digest QA collaudato.
Una sola ripresa mirata ha pubblicato la mostra verificata, ora `fresh`
e visibile una volta nell'API Trieste/20 km. Gli altri lotti sono
identici; il catalogo resta `degraded` per altre fonti. Scheduler,
AAB e artefatti Web/Android invariati.
[Rapporto](EVENTS_MAGAZZINO_DATE_RANGE_20261203.md).

**Eventi, Magazzino delle Idee: QA del 3 dicembre 2026.** La PR 88 ha
CI verde e il job QA isolato è riuscito: una mostra verificata, zero
revisioni, altre fonti identiche. Il catalogo pubblico e i due job
Eventi restano invariati; Magazzino è ancora `stale` nell'API.
Nessuna AAB, installazione o pubblicazione Web/Android.
[Rapporto](EVENTS_MAGAZZINO_DATE_RANGE_20261203.md).

**Eventi, verifica del 3 dicembre 2026.** Il job ordinario e il
condizionale sono riusciti con il digest backend della PR 85. L'archivio
giornaliero del catalogo precedente è stato creato e verificato con
decompressione e SHA-256. TurismoFVG è `partial` con 1.523 schede;
Magazzino delle Idee resta `stale` con zero schede. L'API Udine/20 km
mostra 421 eventi ma resta `degraded`. L'allarme mattutino non era un
fallimento del job; il suo testo sovrastima l'invisibilità delle schede.
Nessuna AAB, installazione o pubblicazione Web/Android.
[Rapporto](EVENTS_FIRST_RUN_AUDIT_20261203.md).

Le note successive conservano le verifiche precedenti.

**Eventi, backend pubblico del 2 dicembre 2026.** La PR 85 è in `main`
con CI PR/`main` verdi. Il lettore `meteofriul-events-00028-xad` serve il
100% e i due job Eventi usano il digest `sha256:8cbcc402…107c17`.
Il campione API Udine/20 km resta a 410 eventi e `degraded`; il primo
archivio giornaliero live è atteso dopo il job ordinario del 3 dicembre.
Nessuna AAB, installazione o pubblicazione Web/Android: la cache a 72 ore
è nel sorgente, non negli artefatti distribuiti. La prova nel browser del
telefono è passata; non costituisce una prova dell'app Android nativa.
[Readback e limiti](EVENTS_RETENTION_72H_20261202.md).

**Eventi, recupero pubblico del 2 dicembre 2026.** PR 82 e CI di
`main` verdi; i due job Eventi usano il digest collaudato
`sha256:69bc2e86…112986`. La ripresa mirata pubblica è riuscita:
TurismoFVG è `partial`, aggiornato oggi, con 1.494 schede verificate
e zero dettagli pendenti. Udine/20 km mostra 410 eventi, da 374;
il catalogo resta `degraded` per altre fonti stale. Scheduler, risorse,
retry, AAB e artefatti Web/Android invariati.
[Readback e limiti](EVENTS_TURISMOFVG_BUDGET_20261202.md).

**TurismoFVG, QA e seguito del 2 dicembre 2026.** La prima revisione
aveva lasciato 170 dettagli pendenti nella copia QA. La seconda,
con budget più lungo solo per riprese TurismoFVG, li ha chiusi tutti:
la copia QA è `partial` con 1.489 schede verificate. La PR 82 ha
CI verde; la correzione non è ancora distribuita al pubblico.
Stato Eventi pubblico, AAB e artefatti Web/Android restano quelli
descritti sotto.
[Prova e limiti](EVENTS_TURISMOFVG_BUDGET_20261202.md).

**Eventi, distribuzione del 2 dicembre 2026.** La PR 80 è in `main` con
CI verde. Il lettore `meteofriul-events-00026-qog` serve il 100% del
traffico e i due job Eventi usano il digest `sha256:ccd392e1…1d3b20`;
Scheduler, risorse e retry sono invariati. L'API pubblica risponde
HTTP 200 e serve il lotto TurismoFVG verificato il 1° dicembre finché
rientra nelle 48 ore, ma resta `degraded`. La singola ripresa mirata
`meteofriul-events-refresh-mrttl` è fallita per timeout: nessun nuovo
checkpoint, fonte ancora `stale`. Il problema di acquisizione non è
risolto. Nessuna nuova versione, AAB, upload Play o pubblicazione
Web/Android. [Readback e limiti](EVENTS_CONTINUITY_20261202.md).

**Job backend, 2 dicembre 2026.** La PR 78 e le CI di PR/`main` sono verdi.
Aggiornata soltanto l'immagine del job di ripresa condizionale Eventi:
digest `sha256:37360dfb…8caa9fb`, generazione 2; job ordinario e Scheduler
invariati. ICON nazionale si è recuperato automaticamente, CAMS aveva
recuperato la corsa precedente. L'API Eventi resta `degraded`; il nuovo
job non ha ancora eseguito una corsa pianificata. Nessuna nuova versione,
AAB, upload Play o pubblicazione Web/Android.
[Evidenze](JOBS_INCIDENT_20261202.md).

**Web, 1° dicembre 2026 — pubblicata.** `meteofriul.app` serve 0.1.15 dal
deploy Cloudflare Pages `d1e82885-5631-4585-b059-95ac1911423b`, con albero
frontend identico alla AAB Android 300040 del test interno. Le quattro schede
e le viste Meteo sono state aperte sul dominio pubblico; il raggio Eventi è
rimasto aperto durante la selezione nel browser. Il test tattile Android e
Safari/iPhone reale restano aperti. Radar temporaneamente non disponibile
durante la prova. Nessuna promozione Play. [Identità, verifiche e limiti](WEB_0.1.15_300040_DEPLOYMENT_20261201.md).

Le voci storiche sotto conservano la data della rispettiva osservazione;
quelle che descrivono la Web non ancora pubblicata precedono il deploy.

**Verifica sul telefono del 1° dicembre 2026.** Dopo la disponibilità della
300040 nel test interno, il proprietario conferma che Meteo mostra di nuovo
l'interfaccia e che Home, Eventi e Scopri si aprono come prima. Il difetto
visibile della 300039 non si ripresenta nei percorsi riferiti. Non abbiamo
letto il codice versione installato via ADB né completato la matrice Android;
la conferma non equivale a promozione in produzione. La candidata Web è pronta
ma ancora non pubblicata. [Verbale Android](ANDROID_0.1.15_300040_PREPARATION_20261130.md)
e [stato Web](WEB_0.1.15_300040_PREPARATION_20261201.md).

**Aggiornamento Web del 1° dicembre 2026.** Preparato e archiviato in locale
un candidato Web `BuildOnly` da `bb80a93d`, con albero `frontend/` identico
alla sorgente AAB 300040 (`855404be`). Binding API, Carto, service worker e
manifest dei 506 file passano. La Web pubblica mantiene l'asset precedente
`main-D-Nry2Xb.js`; non è stato eseguito alcun deploy. Prima della
pubblicazione servono la riautenticazione del profilo Wrangler `meteofriul`,
la verifica dell'account Cloudflare e l'autorizzazione specifica al deploy.
Safari/iPhone reale resta
non verificato. [Rapporto Web](WEB_0.1.15_300040_PREPARATION_20261201.md).

**Aggiornamento del 30 novembre 2026, correzione 300040.** Il codice Android
è avanzato a 300040 sul medesimo ramo release; `versionName` resta 0.1.15.
Preflight Android, provenienza API, TTL e controlli di versione sono passati.
Il builder protetto ha archiviato AAB firmata, mapping, riserva e manifesto
`built-not-uploaded` dal commit `855404be`, SHA-256 AAB
`5860c84e352ab82e7a4b8acc13a795bee50f6f5357b011a09f110485150421c1`.
La [CI della nuova candidata](https://github.com/meteofriul/meteofriul-app/actions/runs/46519081050)
è verde. La [Console Play](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4700755128382710882/releases/23/details)
mostra la 300040 **disponibile per i tester interni** dal 30 novembre alle
22:51, con mapping ReTrace; la 300039 è disattivata nel canale. L'accettazione
è nel ledger append-only. La verifica visiva sul telefono è riportata
nell'aggiornamento del 1° dicembre qui sopra. Nessuna promozione o Web deploy.
[Verbale 300040](ANDROID_0.1.15_300040_PREPARATION_20261130.md).

**Aggiornamento del 30 novembre 2026, candidata 300039 nel test interno.**
La [Console Play](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/releases/overview)
mostrava 300038 come codice massimo prima di questo caricamento: è nel test
interno dal 26 ottobre e in **produzione dal 27 ottobre**. Le precedenti fotografie che la
indicavano solo nel test interno erano incomplete. Il nuovo ramo
`codex/android-0.1.15-300039-events`, da `main` `ca9f4bdf`, contiene il raggio
Eventi e l'ordinamento per distanza, senza Mercati. I record Play 300037/300038
sono stati riportati senza modifica nel ledger append-only; il controllo di
300039 passa. `versionName` resta 0.1.15 e il `versionCode` nel ramo è 300039.
Build preliminare, API tagged, firma, Firebase, lint e 5.116 test passano;
la [CI della PR](https://github.com/meteofriul/meteofriul-app/actions/runs/46474950997)
è verde. Dal commit `75849c12` il builder protetto ha creato riserva, AAB e
manifesto `built-not-uploaded`; SHA-256 AAB
`1a2a3cebfeca2ba172d4be19e262b8744db2be0ebbc84d95ffa5d82befaa7d5f`.
La [Console Play](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4700755128382710882/releases/22/details)
la mostra **disponibile per i tester interni** dal 30 novembre alle 20:03;
l'accettazione è nel ledger append-only. **Il collaudo sul telefono è FALLITO:**
Meteo svuota la UI con una temperatura fra 0 e 1 °C. La correzione del formato
numerico è nel ramo con [CI verde](https://github.com/meteofriul/meteofriul-app/actions/runs/46514826093),
ma non nell'AAB 300039 immutabile. Occorrono un nuovo
artefatto autorizzato e il collaudo prima di qualsiasi promozione. La
pubblicazione Web resta aperta; la produzione non è stata toccata.
[Build e accettazione](ANDROID_0.1.15_300039_PREPARATION_20261130.md).

**Raggio Eventi, proposta separata del 30 novembre 2026.** Il ramo
`codex/events-radius-android-candidate-20261130` parte da `origin/main`
`ca9f4bdf`, senza importare le schede o le rotte Mercati. La scelta di 5–50 km
in passi di 5, con default 20 km e conferma esplicita, è nelle Impostazioni e
alimenta le richieste Eventi e l'anteprima Home. Cache e contatori di
navigazione distinguono i raggi; il reset comprende le chiavi precedenti e
conserva la preferenza. Le liste Eventi Oggi, Weekend e Prossimi sono ordinate
per distanza numerica crescente dopo la deduplica; i valori sconosciuti sono
in fondo e le parità conservano la rilevanza. I gruppi con più date usano la
prima occorrenza visibile senza perdere le altre. Home conserva la propria
selezione editoriale. Dopo l'aggiunta dell'ordinamento la suite frontend
completa è verde: 5.116 test superati, 13 saltati; lint e build Vite di
anteprima superati. I controlli
locali hanno usato Node 24/npm 11, invece di 22.17.1/10.9.2 prescritti.
Il ramo funzionale non è integrato in `main`: i suoi due commit sono stati
ripresi nel ramo release 300039, ora nel test interno Play. La 300038 in
produzione resta immutata. Prova sul telefono e pubblicazione Web restano
passaggi separati.

**Eventi, recupero pubblico del 27 novembre 2026.** La PR 69 è in `main`,
CI PR/`main` verdi, job Eventi generazione 50 con la sola immagine aggiornata.
Un'esecuzione mirata TurismoFVG è riuscita: catalogo pubblico generazione
`1795768491780598`, fonte `partial` con 1.575 schede e zero pendenti.
Udine e Trieste HTTP 200; altre fonti e Scheduler invariati. La prima corsa
ordinaria della nuova immagine è ancora da verificare. Nessun AAB, upload
Play o deploy Web/Android; versione 0.1.15 invariata. La ripresa condizionale
è stata poi attivata come descritto sotto. [Prove e limiti](EVENTS_TURISMOFVG_TIMEOUT_REVIEW_20261127.md).

**Eventi, ripresa condizionale attiva il 27 novembre 2026.** La PR 71 è in
`main`, con CI verde. Il nuovo job Eventi usa il digest QA verificato e uno
Scheduler alle 06:00 UTC; quattro policy mirate hanno il canale operativo.
L'avvio pubblico di controllo ha saltato TurismoFVG sana senza scrittura:
catalogo pubblico generazione `1795768491780598` e job ordinario
generazione 50 invariati. La prova QA del vecchio lotto `stale` ha conservato
il checkpoint ma è rimasta incompleta; il primo slot ordinario della nuova
sequenza è il 28 novembre. Nessuna nuova versione, AAB o pubblicazione
Web/Android. [Prove e limiti](EVENTS_CONDITIONAL_RECOVERY_ACTIVATION_20261127.md).

**Dati ICON/CAMS, 25 novembre 2026, 20:04 UTC.** ICON nazionale serve il
ciclo 25 novembre 12Z; la prima corsa ordinaria successiva ha verificato
la pubblicazione. CAMS aria/pollini serve il ciclo 25 novembre 00Z,
revisione 73, dopo ripresa della stessa richiesta ADS. Storage e HTTP
concordano; campioni aria/pollini sono stati controllati. Questi sono
aggiornamenti dei job e dei dati, senza nuova versione, AAB, upload Play
o pubblicazione Web/Android. Il monitor ICON delle 20:10 ha registrato
stato sano per nazionale e FVG. [Prove](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Dati meteo, 25 novembre 2026, 19:41 UTC.** Il job ICON nazionale ha
pubblicato il ciclo `20261125T120000Z` dopo una ripresa controllata della
fence; Storage e HTTP concordano sul manifest e lo Scheduler è di nuovo
abilitato. CAMS aria/pollini era ancora al ciclo del 23 novembre prima
dello slot delle 20:00 UTC. L'operazione ha aggiornato solo codice/immagine
del job e risorse operative; non è stata creata una nuova versione,
AAB o pubblicazione Web/Android. Il monitor nazionale successivo alla
pubblicazione resta da leggere. [Evidenza](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Job meteo, 25 novembre 2026, slot 18 UTC.** ICON FVG ha pubblicato il
ciclo 25 novembre 12Z, verificato via HTTP 200; ICON nazionale è ancora
in `manual_review` e il suo puntatore resta al 21 novembre. CAMS
aria/pollini era ancora al ciclo del 23 novembre alle 17:57 UTC. Sono
aggiornamenti di stato dei dati, senza nuova versione, AAB o pubblicazione
Web/Android. [Evidenza](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Rettifica dello stato app, 25 novembre 2026.** La AAB 0.1.15/300038,
documentata nel ramo `codex/release-0.1.15`, è stata accettata nel test
interno Play il 26 ottobre; sostituisce la 300036 in quel canale. Il
collaudo runtime della 300038 su telefono non è attestato. La Web pubblica
serve ancora HTML e JavaScript della 0.1.14 del 21 ottobre, verificati oggi
per hash. La produzione Play era 0.1.14/300031 nell'ultima lettura Console
del 26 ottobre: stato attuale non interrogato. Le tabelle 300036 più sotto
sono fotografie del 23 ottobre, non l'ultimo stato dei canali.
[Matrice repository, artefatti, dati e verifiche](APP_ALIGNMENT_STATUS_20261125.md).

**CAMS e ICON, 25 novembre 2026, ore 17:31 UTC.** La seconda corsa CAMS
ha ripreso l'unica richiesta ADS senza nuova POST, ma la fonte era ancora
in elaborazione e il dato aria/pollini resta al 23 novembre. ICON resta
in `manual_review` per assenza di checkpoint del ciclo del 21 novembre;
la fase precisa del primo errore non era stata registrata. Nessuna nuova
versione, AAB o pubblicazione Web/Android.
[Cause e verifiche](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**ICON nazionale, 25 novembre 2026, ore 17:12 UTC.** Il solo job nazionale
ha ricevuto l'immagine diagnostica `sha256:6fe9e498…` verificata con 125
test offline e readback del template; Scheduler e fence `manual_review`
invariati. La prima corsa ordinaria è attesa alle 18:00 UTC. La PR 63 di
recupero è una bozza con CI verde, non distribuita; nessun dato ICON
recuperato attestato. Nessuna nuova versione, AAB o pubblicazione
Web/Android. [Evidenza](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**CAMS U11, 25 novembre 2026, dopo il deploy del solo job.** PR 61 e CI
PR/`main` verdi; digest CAMS `sha256:b377e7d0…`, Scheduler invariato. La
corsa manuale ha oltrepassato la precedente validazione metadati, ma ADS era
ancora `accepted` quando il worker ha esaurito il budget: nessun recupero
aria/pollini attestato. ICON nazionale resta in `manual_review` con nuova
diagnostica sorgente, senza sblocco della fence. Nessuna nuova versione,
AAB o pubblicazione Web/Android.
[Evidenza e limiti](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**ICON nazionale e CAMS, 25 novembre 2026.** La [PR 61](https://github.com/meteofriul/meteofriul-app/pull/61)
propone la correzione CAMS U11 e log più precisi per il primo guasto ICON;
120 test mirati e CI PR sono verdi. La fence ICON del 21 novembre rimane in
`manual_review` e richiede un protocollo separato. Al controllo delle 15:34
UTC la famiglia CAMS aria/pollini era ancora al run del 23 novembre; UV era
aggiornato. Nessun artefatto Web/Android, AAB o versione app cambia con
questo intervento. [Stato e verifiche](WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Anticipazione serale, integrata in `main` il 23 novembre 2026.** La [PR 58](https://github.com/meteofriul/meteofriul-app/pull/58)
prepara un testo ridotto da
temperature complete e verificate quando la pioggia oraria ICON è incerta;
59 test mirati e prova sul documento pubblico del 22 novembre superati. Un
job QA isolato ha inviato una sola notifica TEST all'Android owner, che ha
confermato ricezione e apertura del Bollettino; il job QA è stato eliminato.
La CI di `main` è verde; il solo job serale è stato aggiornato al digest
`sha256:7d4596ae…`, senza cambiare scheduler o destinatari. La prima corsa
ordinaria con dati correnti resta da verificare.
[Evidenza e stato dei job](OPS_JOBS_PROMOTION_20261123.md).

**Eventi, integrati in `main` il 23 novembre 2026.** La [PR 59](https://github.com/meteofriul/meteofriul-app/pull/59)
velocizza Azalea e ridistribuisce
il tempo di recupero Barcolana, senza aumentare il budget totale. 72 test
mirati e il collaudo Cloud delle 14 fonti attive su catalogo QA con checkpoint
pubblici sono riusciti; CI di `main` verde. Il solo job Eventi usa ora il
digest `sha256:d6ff27f2…`; catalogo pubblico e app invariati fino alla
prossima corsa. [Prove e limiti](OPS_JOBS_PROMOTION_20261123.md).

**Pannello operativo e email, 22 novembre 2026.** La
[PR 56](https://github.com/meteofriul/meteofriul-app/pull/56), integrata in
`main` con `4cab51b2`, aggiunge un lettore amministrativo senza invii né
scritture: 2105 test backend e CI PR/`main` verdi. Il servizio isolato
`ops-panel-v1` legge i dati reali; il pannello
online autenticato mostra 2 problemi e apre Fonti Eventi. Quattro policy
duplicate restano attive ma non inviano più email; le policy di assenza
prolungata e delle allerte ufficiali mantengono l'email. Versione 0.1.15,
AAB, Web/Android, job e Scheduler invariati. Il limite di una possibile
indisponibilità totale Eventi senza email dedicata è registrato nel
[verbale](OPERATIONAL_ALERT_ROUTING_20261122.md).

**Verifica dei job del 20–22 novembre 2026.** Mattino: tre corse riuscite,
zero `location_changed` reali. Sera: tre corse fallite senza invii perché
nessun gruppo superava la verifica dei dati ICON di domani. Eventi: dopo il
successo del 20, fallimenti del 21–22 per timeout di fonti; Azalea e
Barcolana `stale` ed escluse dall'API visibile. [Audit e prossime verifiche](OPERATIONAL_JOBS_CHECK_20261122.md).
Nessun nuovo deploy, pacchetto o cambiamento di versione in questo audit.

**Notifiche, job mattutino e serale aggiornati il 19 novembre 2026.**
[PR 53](https://github.com/meteofriul/meteofriul-app/pull/53) e CI PR/main
verdi. Un cambio di comune durante il controllo finale resta senza invio,
ma viene contato come `location_changed` senza uscita di errore del job.
Entrambi i job Cloud Run sono pronti con il digest `sha256:3811ae86...`;
configurazione e Scheduler invariati. Prima corsa ordinaria ancora aperta.
[Evidenza e limiti](FORECAST_LOCATION_CHANGE_NONFAILURE_20261119.md).
Versione 0.1.15, AAB, Web/Android, pannello e policy invariati.

**Eventi, servizio pubblico aggiornato il 19 novembre 2026.** Le PR 48–51 sono in `main`, con CI PR/main verdi. Job `meteofriul-events-refresh` generazione 48 e lettore `meteofriul-events-00024-vaz` al 100% usano il digest `sha256:fcf3a81c...`; la corsa pubblica completa `...-c79k5` è riuscita, catalogo generazione `1795112372655876`, 14 fonti attive `fresh`/`partial`, Spazzapan in pausa. API pubblica da Udine e Trieste HTTP 200. Scheduler, policy, pannello online, versione 0.1.15, AAB e artefatti Web/Android invariati. La prima corsa ordinaria del 20 novembre alle 04:00 UTC resta da verificare. [Evidenza e limiti](EVENTS_JOB_DEPLOYMENT_20261119.md).

**Eventi, prova job QA del 19 novembre 2026.** Il commit `eb9fbfcb`
della [PR 48](https://github.com/meteofriul/meteofriul-app/pull/48)
ha superato CI e job cloud isolato; il catalogo QA contiene 14 fonti
attive verificate o parziali con i casi incerti in revisione. Il lettore
QA serve il catalogo con 0% del traffico. [Dettagli e controlli aperti](EVENTS_JOB_RECOVERY_20261119.md).
Il job ordinario, il lettore pubblico, il pannello online, la versione
0.1.15, l'AAB e la Web App pubblicata restano invariati. Nel browser del
telefono il proprietario ha confermato le due repliche *SDENG!* nella
scheda unica, sede e Indicazioni; il collaudo non riguarda un APK.

**Eventi, 19 novembre 2026.** Pausa di Galleria Spazzapan registrata nel
controllo online (revisione 1), senza effetto ancora sul job o sul lettore
pubblico. Verdi Trieste: 56 schede, una in revisione, gate superato dal
lettore XML corretto. CSS Udine: 128 schede raccolte, gate bloccato perché
cinque occorrenze future già verificate non sono state conservate. 60 test
mirati PASS; [evidenza e passi aperti](EVENTS_SOURCE_DECISION_20261119.md).
App Web/Android, AAB, pannello online e policy invariati.

**Eventi, controlli per fonte preparati il 15 novembre 2026.** La
[PR 48](https://github.com/meteofriul/meteofriul-app/pull/48) in bozza
allinea la correzione XML del Teatro Verdi Trieste con pausa, riattivazione e
verifica mirata delle fonti: 98 test combinati e CI PR `43702113612` PASS.
Collaudo cloud del 15 novembre: job temporaneo eliminato, lettore Eventi e API
amministrativa su tag a zero traffico. La copia QA recupera Verdi Trieste;
CSS Udine e Galleria Spazzapan richiedono revisione della fonte. Il job
ordinario e il lettore pubblico non sono stati aggiornati; la
[PR del pannello #2](https://github.com/meteofriul/meteofriul-inserzioni/pull/2)
è anch'essa in bozza. [Prove e limiti](EVENTS_SOURCE_CONTROLS_20261115.md).
AAB, Web e Android distribuiti invariati.

**Eventi, correzione sorgenti preparata il 15 novembre 2026.** Nel ramo `codex/events-xml-recovery-20261115` il lettore Teatro Verdi Trieste gestisce la riga vuota iniziale delle sitemap; 77 test mirati e lettura reale di 59 eventi con gate `ok`. [Evidenza](EVENTS_VERDI_TRIESTE_XML_RECOVERY_20261115.md). Il job e il catalogo online non sono stati modificati; versione, AAB e app Web/Android distribuite restano invariati.

**Notifiche, 12 novembre — solo job mattutino distribuito.** La [PR 46](https://github.com/meteofriul/meteofriul-app/pull/46) e integrata in `main` `b939a177`; CI PR `43241690768` e CI main `43242575701` PASS. Suite backend locale: 2.083 test PASS, 2 saltati, con `lxml 6.1.0`. Collaudo isolato con un solo Android: replay TEST ricevuto, tap sul Bollettino confermato, job QA rimosso. Il solo job `meteofriul-morning-forecast` usa ora il digest `sha256:6c2b64c8c52e3f613aea406214b54da955e38330862abcb95c30845ea1aa20c5`; readback `ready=true`, scheduler e modalita di invio invariati. [Provenienza, controlli e prima corsa ordinaria ancora aperta](NOTIFICATIONS_ALERTS_AUDIT_20261111.md). Versione app, AAB, Web, policy e candidata Mercati/editoriale invariati.

**Sintesi mattutina, 7 novembre — solo backend distribuito.** [PR 44](https://github.com/meteofriul/meteofriul-app/pull/44) e CI PR/main verdi; il job ordinario usa l'immagine col testo prudente per precipitazioni incomplete. Una prova su un solo telefono è stata ricevuta; la corsa ordinaria dell'8 novembre alle 07:30 resta da verificare. [Digest, test e limiti](MORNING_SUMMARY_SOURCE_QUALITY_DEPLOY_20261107.md). Versione, AAB e Web invariati.

**Sintesi mattutina e avvisi, 6 novembre:** [PR 42](https://github.com/meteofriul/meteofriul-app/pull/42) e CI PR/main superate. Aggiornata solo l'immagine del job mattutino; le due policy di errore mattino/sera notificano solo l'apertura, mentre quelle «nessun successo» mantengono il recupero. [Deploy, digest e verifica ancora aperta](MORNING_SUMMARY_ALERT_NOISE_DEPLOY_20261106.md). Nessuna AAB, Web o nuova pubblicazione applicativa.

**CAMS e avvisi ICON, 2 novembre — distribuiti.** [PR 40](https://github.com/meteofriul/meteofriul-app/pull/40), CI PR/main e 437 test Linux PASS. Aggiornati il solo digest CAMS e le due policy errori ICON; tutti i cinque incidenti meteo odierni noti risultano chiusi al controllo delle 21:53 CET. [Prove e verifica ordinaria ancora aperta](WEATHER_JOB_RECOVERY_20261102.md). Nessuna nuova AAB o Web, numero di versione o pubblicazione; qualificazioni esistenti invariate.

**Audit costi e servizi, 31 ottobre:** completati il [modello economico](JOBS_COST_AUDIT_20261031.md) e l'[indice delle prove e degli stati già conservati](APP_SERVICE_REPORT_COVERAGE_20261031.md). La spesa effettivamente addebitata resta non verificata; nessuna pianificazione o risorsa cloud modificata dall'audit.

**ICON, 31 ottobre — recupero automatico distribuito e attivo.** Sorgente `04ea00b2`, [PR 38](https://github.com/meteofriul/meteofriul-app/pull/38) e CI di main superate. Aggiornati i soli produttori FVG/nazionale, entrambi collaudati; attivati i tentativi dopo una, due e quattro ore tramite i due Scheduler esistenti. [Immagini, test, configurazione e limiti](ICON_AUTOMATIC_RECOVERY_DEPLOY_20261031.md). Verificata l’adozione dei checkpoint senza nuovi download GRIB; il primo caso reale di fonte in ritardo resta da osservare. Nessuna nuova build di distribuzione o pubblicazione Web/Android, nessuna attivazione Mercati/pannello.

**Home, 30 ottobre:** correzione tipografica approvata dal proprietario e integrata tramite [PR 36](https://github.com/meteofriul/meteofriul-app/pull/36), merge `05ec9aa9`, con il prerequisito di avvio CAMS. 50 test Home, 93 asserzioni launcher, lint, compilazione e CI PR/main PASS nei tre job. [Prove e portata del riscontro visivo](HOME_EDITORIAL_TYPOGRAPHY_20261030.md). Versioni, pacchetti Android, canali Play e pubblicazioni Web invariati.

**Avvio locale, 30 ottobre:** corretto e verificato il controllo CAMS del launcher, nel ramo `codex/local-pilot-cams-startup-20261030`: 93 asserzioni e avvio reale PASS; [diagnosi e prove](LOCAL_PILOT_CAMS_STARTUP_20261030.md). Nessuna variazione di versione, pacchetto, canale Play, pubblicazione Web o servizio cloud.

**Consolidamento del 27 ottobre: completato in main.** [PR 34](https://github.com/meteofriul/meteofriul-app/pull/34) integrata nel merge `cab2b6ee`; [CI della PR](https://github.com/meteofriul/meteofriul-app/actions/runs/40585354043) e [CI di main](https://github.com/meteofriul/meteofriul-app/actions/runs/40586282824) superate nei tre job, incluso il lint completo. Consolidati agenti e confini, launcher, inventari documentali, mappa architetturale e correzioni radar/Eventi. [Evidenze e limiti](PROJECT_CONSOLIDATION_20261027.md). Originali Scopri conservati localmente; cache Python locale ancora inaccessibile al lint. AAB 300038, Web, servizi e qualificazioni esistenti invariati.

**Pordenone Pensa — correzione su main locale, 26 ottobre:** sul ramo `codex/events-programme-membership` i cinque incontri autunnali restano autonomi, con le proprie date, senza essere attribuiti al programma di settembre. 81 test IT/FUR, lint, build e replay dei quattro campioni API superati. [Verbale, ricevuta e limiti](EVENTS_PNPENSA_PROGRAMME_MEMBERSHIP_20261026.md). Verifica Brave sul Galaxy A52 superata in italiano/chiaro e friulano/scuro: tre incontri entro i 15 giorni, con dettagli corretti; gli altri due restano coperti dai test locali. Commit `759b354d` salvato e promosso su main locale dopo revisione; nessun push, PR o CI remota eseguiti in questo passaggio. Per aggiornare GitHub resta la PR obbligatoria con CI. La AAB interna 300038 e la Web candidata già archiviate restano immutate. Nessun aggiornamento dei job richiesto; sponsor invariati e spenti.

**CAMS — deploy del 26 ottobre:** [PR 32](https://github.com/meteofriul/meteofriul-app/pull/32) e CI PR/main superate; aggiornati solo job CAMS e policy, con rollback compatibile pronto. [Verbale, letture e limiti](CAMS_CONTINUITY_DEPLOY_20261026.md). Letture attuali di aria/pollini verificate su Udine e Pordenone. La famiglia già pubblicata mantiene 30 ore; il grant a 36 ore deve ancora essere verificato sulla nuova famiglia attesa dal 27 ottobre. Orari e destinatari invariati. Nessun nuovo monitor permanente o follow-up, nessuna AAB o Web rigenerata. Sponsor spenti; follow-up Eventi eliminato su richiesta del proprietario.

**Eventi — aggiornamento del 26 ottobre:** PR 30 integrata, CI PR/main superate; solo job Eventi e policy `events-failures` aggiornati con rollback pronto. Il secondo tentativo Barcolana usa più tempo entro lo stesso budget; la chiusura della finestra degli errori non notifica più un falso recupero. [Deploy e verifica](EVENTS_BARCOLANA_RECOVERY_DEPLOY_20261026.md). Corsa ordinaria del 27 ottobre alle 05:00: non ancora verificata; follow-up automatico eliminato il 26 ottobre su richiesta del proprietario. Nessuna esecuzione manuale. Sponsor spenti, contratti Web/Android e pacchetti invariati.

**Antenna radar — pubblicata in main il 25 ottobre:** commit `738c6538` verificato su Brave/Galaxy in chiaro e scuro, con radar attivo e disattivo, integrato tramite [PR 28](https://github.com/meteofriul/meteofriul-app/pull/28), merge `d159ec59`. CI della PR e di main superate in tutti e tre i job. [Verbale ed evidenze](RADAR_ANTENNA_ICON_20261025.md). Sorgenti su GitHub; ramo release, AAB, pacchetti Web e pubblicazioni applicative non aggiornati da questo intervento. Sponsor disattivati. Il controllo del 26 ottobre è concluso; il follow-up del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Avvio HTTP FVG — sorgenti del 25 ottobre:** [PR 26](https://github.com/meteofriul/meteofriul-app/pull/26) integrata in main (`613fe78a`), commit della correzione `a431bd14`. 91 test locali e CI di PR/main superati. [Verbale, evidenze e limiti](WEATHER_HTTP_STARTUP_20261025.md). Il successivo deploy HTTP del 25 ottobre e la corsa avvisi delle 18:00 sono attestati nelle evidenze operative locali: source_failed=0 e tolleranze esercitate in 11/11 punti. Contratti Web/Android invariati; nessuna nuova AAB necessaria per il solo servizio HTTP. Sponsor disattivati. Il controllo del 26 ottobre è concluso; il follow-up del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Sintesi per data locale — sorgenti del 25 ottobre:** [PR 24](https://github.com/meteofriul/meteofriul-app/pull/24) integrata in main (`8a47c752`); 84 test locali e CI di PR/main superati. [Verbale e limiti](SUMMARY_LOCAL_DATE_MONITOR_20261025.md). Nuovo allarme non attivato: collegamento operativo ancora da completare. Orari, Web/Android e sponsor invariati. Il follow-up Eventi del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Aggiornamento backend del 25 ottobre:** PR 22 integrata, CI superata e solo job Eventi aggiornato. [Verbale e rollback](EVENTS_PNPENSA_BARCOLANA_DEPLOY_20261025.md). Corsa ordinaria del 26 ottobre alle 05:00 italiane: `needs_review`, timeout Barcolana; Pordenone Pensa verificato. Follow-up concluso ed eliminato. Contratti Web/Android e pacchetti invariati; correzione successiva soltanto locale.

**Stato storico del 23 ottobre:** AAB **0.1.15 / 300036** generata e verificata da `9d5ff2f4`, con main `2d8b0c32` e Tempo reale corretto. Web dalla stessa sorgente; sponsor spenti. Disponibile nel test interno dalle 13:37 del 23 ottobre e aggiornata dal proprietario via Play. Verifica sul Galaxy Android 14: PASS dei percorsi osservati, compreso Tempo reale dopo avvio a freddo; qualifica completa ancora limitata dalla matrice non esercitata. Nessuna installazione dell’agente. [Verbale del 23 ottobre](ANDROID_0.1.15_300036_DEVICE_CHECK_20261023.md).

**La precedente 0.1.15 / 300035 è stata sostituita nel test interno dalla 300036.
Nella prova storica della 300035 Tempo reale risultava vuoto:
difetto riprodotto sul Galaxy dopo la segnalazione del proprietario,
promozione allora sospesa. Il difetto è risolto nella 300036 verificata sopra.** La nuova AAB 300036 è quella indicata sopra; nessuna installazione dell'agente.

Già nella prova della 300035: Posizione conservata dopo ripresa e avvio a freddo; il proprietario la conferma
attiva prima e subito dopo l'aggiornamento. Aria/pollini IT/FUR e navigazione
superano i controlli osservati; configurazione nativa presente nell'APK e
precedente errore assente all'avvio. Restano da esercitare sul telefono gli
errori temporanei GPS; Android 15/16 e grandi schermi non provati.
[Verbale sul Galaxy](ANDROID_0.1.15_300035_DEVICE_CHECK_20261023.md).

AAB 300035 e sua candidata Web storica dalla sorgente `5e9bc7dc`; CI `39917176816` e builder PASS.
Web non pubblicata, sponsor disattivati. La sospensione della promozione per
Tempo reale appartiene alla 300035; la successiva prova della 300036 è descritta
sopra. Il tentativo 300034 resta abbandonato e conservato.
[Build](ANDROID_0.1.15_300035_BUILD_20261023.md) ·
[Accettazione Play](ANDROID_0.1.15_300035_UPLOAD_20261023.md).

## Allineamento sorgenti del 24 ottobre

Il ramo `codex/release-0.1.15` contiene `cd471769` (quattro correzioni successive
alla 300036) e main `23153e54`, uniti senza conflitti in `ffa61949`. I sorgenti
frontend sono identici a quelli delle prove del 23 ottobre; i 116 test mirati
sono nuovamente superati dopo l’allineamento. Il 24 ottobre anche la prova
Brave/Galaxy IT/FUR delle quattro correzioni è PASS, nei limiti del
[verbale dedicato](WEB_POST_300036_GALAXY_20261024.md). Promozione e CI sono
tracciate nella [PR 19](https://github.com/meteofriul/meteofriul-app/pull/19).

Questa è la base sorgente comune per il prossimo pacchetto Web e Android;
non una nuova AAB o Web distribuibile. Sponsor disattivati. Nessuna nuova
versione riservata, installazione, pubblicazione o invio manuale.
[Allineamento, controlli e passaggi ancora aperti](RELEASE_WEB_SOURCE_ALIGNMENT_20261024.md).

## Promozione e GitHub dopo la PR 19

Le correzioni `53bedfe4` e il registro `dd7ea109` sono stati pubblicati tramite
la [PR 20](https://github.com/meteofriul/meteofriul-app/pull/20), merge `7813d5c4`.
Corretti il transitorio prima della prima risposta aria/pollini e il contatore
Eventi poco contrastato in scuro. Prova Brave/Galaxy IT/FUR, 76 test, lint e
compilazione PASS; hash dei sorgenti confermati prima della promozione.
[CI della PR](https://github.com/meteofriul/meteofriul-app/actions/runs/40106722957) e [CI di main](https://github.com/meteofriul/meteofriul-app/actions/runs/40107051151) entrambe verdi nei tre job.
Il ramo `codex/release-0.1.15` resta a `8fb11af8`, da riallineare prima dei
prossimi pacchetti. Nessuna nuova AAB, installazione, pubblicazione Web/Play,
modifica dei job o invio. Sponsor disattivati.
[Verbale e limiti](CAMS_INITIAL_LOADING_EVENTS_CONTRAST_20261024.md).

## Canali e rami

Le righe seguenti conservano la fotografia del **23 ottobre**. La 300038
successiva e la verifica Web del 25 novembre sono nella
[matrice aggiornata](APP_ALIGNMENT_STATUS_20261125.md).

| Ambito | Stato attestato |
| --- | --- |
| Produzione Play | Lettura Console del 23 ottobre: 0.1.14 / 300031; nessuna promozione della 0.1.15 in produzione |
| Test interno Play | Stato del 23 ottobre: 0.1.15 / 300036 disponibile dalle 13:37; una sola lista con due account, mantenuta su conferma del proprietario; sponsor disattivati. Superato dalla 300038 del 26 ottobre, documentata nella rettifica sopra |
| Web pubblica | Pubblicazione del 21 ottobre da `1b0287c1`, versione 0.1.14; HTML e asset riconfermati il 23 ottobre. Candidata 0.1.15 aggiornata da `9d5ff2f4` preparata, non distribuita; Safari/iPhone non verificato |
| Base main incorporata nella AAB | `2d8b0c32`, PR 17 e CI 39935808248 verde. La [PR 11](https://github.com/meteofriul/meteofriul-app/pull/11) è unita in main con `eb109518`. Main su GitHub include ora `53bedfe4` tramite PR 20 (`7813d5c4`); i commit aggiunti dopo la build non cambiano la AAB |
| `codex/release-0.1.15` | Sorgente AAB `9d5ff2f4`: main `2d8b0c32`, Posizione, transitorio CAMS e configurazione nativa conservati. I verbali di build/Play/dispositivo sono seguiti dal fix frontend `cd471769` e dall’unione di main `ffa61949`. Queste nuove correzioni non sono nell’artefatto 300036 né nella Web archiviata; prova Brave/Galaxy IT/FUR del 24 ottobre PASS; promozione tracciata nella PR 19 |
| Ultimo artefatto osservato sul telefono al 23 ottobre (300036) | Sorgente `9d5ff2f415ab8b10be510eff2a0b058a8c2408ac`, AAB SHA256 `024212752b3af72f163d75849aa53c2b191ba0352e42423b11efccd2d7f8b51f`; installer Play Store; [verifica sul Galaxy](ANDROID_0.1.15_300036_DEVICE_CHECK_20261023.md). Non prova il runtime della successiva 300038 |

I commit successivi, anche quando modificano il frontend, non cambiano il
commit sorgente dell’AAB già firmata. L’allineamento conserva la configurazione
0.1.15 / 300036: non riserva un nuovo codice, non ricostruisce la AAB e non
cambia i canali pubblicati. Una futura AAB richiederà un codice superiore a
300036 e la relativa autorizzazione.

**Preparazione locale del 22 ottobre:** la guardia del ramo release consente
un'altra AAB ufficiale con nome 0.1.15 e codice crescente, anche dopo 300033
accettata da Play. Riserve aperte e codici già consumati restano bloccati.
Suite locali e audit ledger superati; nessuna nuova versione riservata o
generata. [Dettagli e limiti](ANDROID_NATIVE_CONFIG_FIX_20261022.md#numerazione-e-prossimi-passi).

## Rilievi aperti e prossima azione

| Rilievo | Evidenza e stato |
| --- | --- |
| REALTIME-LAYOUT-01 | FAIL nella 300035 installata. Fix `40af8779` approvato e in main, integrato nella AAB 300036 da `9d5ff2f4`; regressioni e build PASS, sorgenti identici alla prova Brave/Galaxy. CHIUSO nella 300036 installata da Play sul Galaxy: mappa e dock visibili in IT chiaro/FUR scuro, webcam e lista utilizzabili, conferma dopo avvio a freddo. Matrice Android restante esplicita nel nuovo verbale |
| NATIVE-CONFIG-01 | Nell'AAB 300033 mancano il JSON Capacitor e la risorsa Cordova `xml/config`. [Correzione locale del 22 ottobre](ANDROID_NATIVE_CONFIG_FIX_20261022.md): copia esplicita, keep mirato e controllo del bundle; regressioni locali superate. CHIUSO nella 300035: JSON e risorsa presenti anche nell’APK installato; avvio a freddo sul Galaxy senza il precedente errore |
| LOCATION-UPDATE-01 | Causa dell'episodio Play ancora non provata. Il 22 ottobre è stato riprodotto e corretto localmente un percorso di avvio che disattiva la preferenza dopo errori temporanei: 114 test passano. Correzione inclusa nella sorgente 300036 oggetto della PR 11. Percorsi ordinari sul Galaxy PASS; proprietario conferma preferenza attiva prima/dopo Play. Recupero da errore temporaneo sul dispositivo ancora non esercitato. [Analisi e limiti](ANDROID_LOCATION_STARTUP_20261022.md) |
| BULLETIN-MAP-01 | [Spaziatura corretta e verificata su Brave/Galaxy](BULLETIN_MAP_LABEL_SPACING_20261022.md), già in main e incorporata nella candidata. Ricontrollata nei campioni delle AAB 300035 e 300036 installate sul Galaxy il 23 ottobre |
| CAMS-TRANSITION-01 | Causa riprodotta e corretta: cache incompleta durante una nuova richiesta. Fix `53aba4ff` incluso nella AAB 300035, regressioni automatiche IT/FUR superate; rientro IT/FUR sul Galaxy senza falsa indisponibilità osservata. Con cache disponibile i valori arrivano subito: testo di caricamento intermedio non esercitato sul telefono. [Verbale](CAMS_REENTRY_LOADING_20261023.md) |
| WEB-300036-01/04 | Quattro correzioni `cd471769`: layout GPS Community, Eventi «Mostre altris», errore fonte OSMER in FUR e recupero CAMS. Test locali, browser PC e Brave/Galaxy IT/FUR superati nei casi documentati. [Prova reale e limiti](WEB_POST_300036_GALAXY_20261024.md); nuovi pacchetti ancora da preparare. [Verbale](WEB_0.1.15_300036_CORRECTIONS_20261023.md) |
| Copertura restante | Android 15/16, gesti, tablet/multi-window e percorsi con scritture o consegne reali non verificati; nessun PASS implicito |

Superate sul precedente pacchetto ufficiale 300033 le prove di avvio/ripresa, Indietro, previsioni
FVG e nazionali, temi e campione IT/FUR, Eventi, ricerca, allerte, aria/pollini,
webcam e conferma Community **senza invio**. Nessun crash osservato nella sessione.
Lo stato delle preferenze è stato riportato alla prima osservazione dell'agente,
già successiva all'aggiornamento: non certifica la migrazione dal vecchio pacchetto.

La verifica corrente non ricostruisce né sovrascrive gli artefatti precedenti.
Promozione del codice e pubblicazione restano azioni separate secondo il
[runbook Play](PLAY_AAB_RUNBOOK.md), con i limiti runtime sopra dichiarati.
La 300036 è ora installata dal proprietario; nessuna installazione dell’agente, deploy o invio manuale. [Preparazione precedente](RELEASE_0.1.15_300034_PREPARATION_20261023.md) e [verbale di build](ANDROID_0.1.15_300034_BUILD_20261023.md).

## Servizi e Web

- **ICON:** nuova corsa `20261021T000000Z` verificata; checkpoint schema 2,
  215 documenti/sidecar compatibili con i due lettori storici e sei località
  nazionali. **Aggiornamento 22 ottobre:** consumatore distribuito e corsa
  ordinaria delle 21:00 del 21 ottobre verificata: tolleranze usate in 7/7
  comuni, 42/42 valutazioni possibili, nessun candidato tempestivo da inviare.
  Tolleranza SWE e consegna FCM degli avvisi locali non esercitate in quella corsa.
  [Esiti del consumatore e riepilogo serale](JOBS_RECOVERY_DEPLOY_20261021.md).
  [Verbale ICON](ICON2I_PAYLOAD_LIMIT_DEPLOY_20261020.md).
- **Allerte FVG:** correzione distribuita e corsa ordinaria verificata; primo
  invio parziale e successiva deduplicazione documentati. La notifica ricevuta
  dal proprietario non dimostra consegna a tutti i dispositivi.
  [Verbale allerte](FVG_ALERTS_DEPLOY_20261020.md).
- **Community:** aggiornamento compatibile v2/v3 già distribuito e attivato;
  il controllo sul Galaxy non ha eseguito nuove scritture.
  [Verbale Community](COMMUNITY_0.1.15_DEPLOY_20261021.md).
- **Sponsor:** schede, sviluppo del pannello e allineamento dati restano
  sospesi fino a nuovo ordine. Ultima lettura 23 ottobre: `enabled=false`,
  zero campagne, revisione 117.
- **Web:** pubblicazione del 21 ottobre confermata; il nuovo pacchetto locale
  0.1.15 deve ancora essere pubblicato separatamente. Manifest e sorgenti comuni
  nel [verbale corrente](RELEASE_WEB_REALTIME_ALIGNMENT_20261023.md); Safari/iPhone
  resta non verificato nel [piano Web](WEB_ANDROID_RELEASE_PARITY.md).
- **Eventi, aggiornamento 22 ottobre:** correzioni distribuite, corsa ordinaria
  delle 06:00 verificata; Cinema Muto, Barcolana e Spazzapan recuperati. Restano
  12 schede in revisione e i monitor Attems/GiroFVG. La classificazione degli
  errori FCM resta un'attività distinta.
  [Verbale Eventi e limiti](JOBS_RECOVERY_DEPLOY_20261021.md).

## Registri, prove e GitHub

- [PR 11 — promozione del codice verificato e verbali della release](https://github.com/meteofriul/meteofriul-app/pull/11).
- [Verbale build e accettazione Play](https://github.com/meteofriul/meteofriul-app/blob/codex/release-0.1.15/docs/operations/ANDROID_0.1.15_BUILD_20261021.md).
- [Verbale sul Galaxy e rettifica sulla posizione](https://github.com/meteofriul/meteofriul-app/blob/codex/release-0.1.15/docs/operations/ANDROID_0.1.15_DEVICE_CHECK_20261021.md).
- [Ricevuta strutturata del dispositivo](https://github.com/meteofriul/meteofriul-app/blob/codex/release-0.1.15/release-history/android-preparation/0.1.15-20261021/device-verification.json).
- [Registro immutabile del ramo release](https://github.com/meteofriul/meteofriul-app/blob/codex/release-0.1.15/release-history/android-play/README.md).
- [Regole obbligatorie di preparazione](ANDROID_BUILD_PREVENTION_RULES.md).

Le riserve 300032 (abbandonata senza bundle) e 300033 (bundle accettato da Play)
restano consumate e immutabili nel ramo release. Non duplicare o riscrivere quei
record per la sincronizzazione documentale di main: consultarli prima di una
nuova riserva. I log privati, gli screenshot e gli artefatti firmati restano
nell'archivio locale ignorato `release-artifacts/android-play/`; non vengono
pubblicati su GitHub. Sono conservati gli hash delle evidenze nei verbali.

La CI verde controlla il codice nei commit indicati dalle esecuzioni, non
risolve i rilievi del dispositivo. CI del sorgente `39944265214`, dei record di
build `39945799912` e dell'accettazione Play `39948472277` verdi per la 300036.
Il salvataggio dell'accettazione Play segue il registro append-only previsto dal runbook.

Il 23 ottobre il proprietario ha autorizzato commit/push dei verbali e
allineamento a main dopo la prova della 300036. La PR 11 è stata unita in `eb109518`;
il suo record GitHub conserva l’esito e la CI. Il successivo allineamento del
24 ottobre è documentato separatamente: prova delle quattro correzioni
sul dispositivo completata e PR 19 promossa. Le due rifiniture ulteriori
sono anch'esse verificate e pubblicate in main tramite PR 20, con CI verde. Nessuno SHA di merge sostituisce l’identità
sorgente della AAB già firmata.
Nessuna pubblicazione Web o produzione Play è inclusa. Restano espliciti i casi
non esercitati, i vecchi worktree indipendenti e i loro file non ancora salvati;
non vengono importati né eliminati per questo allineamento.
