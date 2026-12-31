# Meteo Friûl

**Scopri, audit editoriale aggiornato al 31 dicembre 2026.** Il censimento ampliato di
2.597 record include anche 366 domande «I perché del Friûl», omesse al primo
controllo. Nel ramo sono state aggiunte spiegazioni IT/FUR per i 69 proverbi
riusati e tolta una nota interna dalla scheda di San Giovanni. Il gate segnala
411 verifiche aperte: 363 «perché», 17 Ostermann, 31 Consigli della terra.
Le code di Memorie e Almanacco sono [registrate per record](docs/operations/SCOPRI_FULL_EDITORIAL_AUDIT_20261230.md).
La [prima verifica puntuale dei «perché»](docs/operations/SCOPRI_WHY_SOURCE_REVIEW_20261231.md)
ha trovato una scheda sul Lago di Cornino contraddetta dalla Riserva; i testi
e il calendario di quella scheda restano in attesa di correzione IT/FUR.
Due risposte selezionate, Pignarûl e rugiada di San Giovanni, sono state
corrette nel ramo con fonti puntuali; la revisione FUR indipendente è aperta.
La PR 101 resta in bozza; `main`, Web e Android pubblicati sono invariati.

**ICON, recupero del 29 dicembre 2026.** I job FVG e nazionale sono tornati
al ciclo `20261229T000000Z`; Scheduler riattivati e dati pubblici verificati.
Il monitor delle 11:40 UTC ha confermato freschezza e copertura. Sono cambiati
solo i worker meteo e gli operatori Cloud: nessuna nuova app Web o Android.
[Diagnosi, modifica e verifiche](docs/operations/ICON_SOURCE_BUDGET_PREVENTION_20261229.md).

**Centro di gestione, ritiro del 4 dicembre 2026.** Rimossi sei tag API
Sponsor/Webcam storici senza cambiare i cinque tag del pannello né il 100% del
traffico app sulla revisione Play. Sponsor resta OFF; le 35 Webcam restano
leggibili. Nessuna nuova app, build o job. La sezione «Da controllare» ha avuto
una risposta lenta dopo l'avvio di istanza; resta un controllo separato.
[Ritiro, verifiche e limiti](docs/operations/PANEL_LEGACY_TAGS_RETIREMENT_20261204.md).

**Centro di gestione, controllo del 4 dicembre 2026.** La pagina «Da
controllare» ha completato una seconda prova autenticata dopo un primo
caricamento prolungato; nessun fix è stato distribuito. Sei tag Sponsor/Webcam
storici non hanno riferimenti nei componenti esaminati né richieste trovate nei
log degli ultimi 30 giorni; erano ancora raggiungibili al momento dell'audit
e sono stati poi rimossi come documentato sopra.
[Audit e limiti](docs/operations/PANEL_OPS_LEGACY_TAGS_AUDIT_20261204.md).

**Centro di gestione, 4 dicembre 2026.** Le protezioni API Sponsor e Webcam
sono in `main` ([PR 93](https://github.com/meteofriul/meteofriul-app/pull/93),
[PR 94](https://github.com/meteofriul/meteofriul-app/pull/94), CI verde). I
due tag usati dal pannello puntano alla revisione protetta, mentre il traffico
dell'app resta sulla revisione Play. Il solo Hosting esterno del pannello
serve la UI protetta: Sponsor OFF e Webcam leggibili senza modifiche. Nessuna
nuova AAB o pubblicazione Web dell'app. [Stato, prove e limiti](docs/operations/PANEL_APP_READINESS_GATES_20261204.md).

**Android 300040, pubblicata il 3 dicembre 2026.** La console Play mostra la
release 0.1.15/300040 come ultima produzione al 100%. L'invio 15 comprende
anche la descrizione completa italiana dello Store, approvata e pubblicata
separatamente dal pacchetto Android. Play indica le modifiche in rete dalle
19:01 CET; la disponibilità sui singoli dispositivi può richiedere più tempo.
Le metriche iniziali non dimostrano ancora la stabilità sul pubblico.
[Readback e limiti](docs/operations/ANDROID_0.1.15_300040_PRODUCTION_20261203.md).

**Android 300040, stato Play del 3 dicembre 2026.** La [PR 77](https://github.com/meteofriul/meteofriul-app/pull/77)
è in `main` (`b1605cff`), con CI della PR e di `main` verdi. La release 300040
è stata inviata alla revisione Play; alle 18:34 CET era ancora in esame.
A quella lettura la produzione era 300038 e la descrizione italiana dello
Store era pronta ma non pubblicata. La pubblicazione gestita era attiva.
[Stato della revisione](docs/operations/ANDROID_0.1.15_300040_PLAY_REVIEW_20261203.md).

**Android, prova della 300040 sul telefono il 3 dicembre 2026.** ADB ha
confermato la versione Play 300040 su Galaxy A52/Android 14. Home, le tre
viste Meteo, Eventi e Scopri sono visibili; anche −0,7 °C e +0,5 °C sono
formattati senza schermata vuota. Il raggio Eventi a 5 km resta salvato
secondo la prova del proprietario. Al momento della prova la produzione Play
era ancora 300038; la 300040 è stata poi pubblicata. Android 15/16 e la matrice
completa restano aperti.
[Esito e limiti](docs/operations/ANDROID_0.1.15_300040_PHONE_CHECK_20261203.md).

**Eventi, Magazzino delle Idee recuperata il 3 dicembre 2026.** La
[PR 88](https://github.com/meteofriul/meteofriul-app/pull/88) e la CI di
`main` sono verdi. Dopo il QA isolato, i due job Eventi usano il digest
verificato; una sola ripresa mirata ha pubblicato la mostra
*Stefano Graziani. Deriva dei continenti*. Il lotto è `fresh` e l'API
mostra la scheda una volta entro 20 km da Trieste. Gli altri lotti sono
rimasti identici; il catalogo resta `degraded` per altre fonti.
Scheduler e artefatti Web/Android invariati; nessuna AAB.
[Esecuzione, dati e limiti](docs/operations/EVENTS_MAGAZZINO_DATE_RANGE_20261203.md).

**Eventi, Magazzino delle Idee: QA del 3 dicembre 2026.** La
[PR 88](https://github.com/meteofriul/meteofriul-app/pull/88) ha CI verde;
un unico job temporaneo ha recuperato nella copia QA la mostra
*Stefano Graziani. Deriva dei continenti* senza cambiare le altre fonti.
Il job QA è stato eliminato e il catalogo pubblico resta invariato:
Magazzino è ancora `stale` nell'API. Nessuna AAB o pubblicazione Web/Android.
[Prova isolata e limiti](docs/operations/EVENTS_MAGAZZINO_DATE_RANGE_20261203.md).

**Eventi, prima corsa verificata il 3 dicembre 2026.** Il job ordinario è
riuscito e ha archiviato la versione precedente del catalogo: copia
decompressa, SHA-256, generazione e 15 fonti sono stati verificati.
Anche il recupero condizionale è riuscito: TurismoFVG è tornata `partial`
con 1.523 schede; l'API mostra 421 eventi nel campione Udine/20 km.
Magazzino delle Idee resta `stale` e senza schede visibili. L'allarme
delle 05:08 CET segnalava correttamente due fonti non aggiornate in quella
corsa, ma la sua spiegazione afferma erroneamente che nessuna scheda
precedente fosse visibile: TurismoFVG ne serviva ancora 1.494.
Due schede future TurismoFVG sono ora trattenute in revisione; la copia
precedente resta nell'archivio verificato.
[Esecuzioni, archivio e controlli aperti](docs/operations/EVENTS_FIRST_RUN_AUDIT_20261203.md).

Le note seguenti conservano gli esiti dei controlli precedenti.

**Eventi, backend distribuito il 2 dicembre 2026.** La [PR 85](https://github.com/meteofriul/meteofriul-app/pull/85)
è in `main`, con CI di PR e `main` verdi. Il lettore `00028-xad` serve il
100% del traffico e i due job Eventi usano il digest `sha256:8cbcc402…107c17`.
I soli lotti `stale` con errori ammessi possono restare visibili fino a
72 ore; il job ordinario è predisposto per archiviare il catalogo precedente
una volta al giorno. L'API mostra 410 eventi nel campione Udine/20 km e
resta `degraded` per altre fonti. La prima archiviazione reale sarà
verificabile dopo la corsa ordinaria del 3 dicembre. Scheduler, risorse,
retry e artefatti Web/Android pubblicati sono invariati; la cache frontend
modificata è solo nel sorgente. [Distribuzione e controlli aperti](docs/operations/EVENTS_RETENTION_72H_20261202.md).

**Eventi, audit su letture e conservazione del 2 dicembre 2026.** Il
catalogo conserva i lotti verificati nei fallimenti, ma il lettore
nasconde una fonte `stale` dopo 48 ore. Storage conserva per 7 giorni
le generazioni sostituite; non è un archivio duraturo. Il costo
ricorrente di TurismoFVG è soprattutto la scansione del calendario,
non la rilettura dei dettagli già validi. Nessun job o dato Cloud è
stato modificato dall'audit.
[Misure, rischi e piano](docs/operations/EVENTS_COLLECTION_RETENTION_AUDIT_20261202.md).

**TurismoFVG, recupero pubblico del 2 dicembre 2026.** La
[PR 82](https://github.com/meteofriul/meteofriul-app/pull/82) e la CI
di `main` sono verdi. I due job Eventi usano il digest QA verificato;
una sola ripresa pubblica mirata ha portato TurismoFVG da `stale`
con 1.384 schede a `partial` con 1.494 schede verificate oggi.
L'API mostra 410 eventi nel campione Udine/20 km, contro 374 prima.
Il catalogo resta `degraded` per altre fonti stale. Scheduler, risorse,
retry e artefatti Web/Android sono invariati.
[Esecuzione, dati e limiti](docs/operations/EVENTS_TURISMOFVG_BUDGET_20261202.md).

**TurismoFVG, secondo collaudo QA del 2 dicembre 2026.** La prima
prova aveva lasciato 170 dettagli pendenti; la seconda, con un budget
più lungo solo per la ripresa mirata o condizionale, li ha chiusi
tutti. La copia QA è `partial`, con 1.489 schede verificate e casi
da rivedere esclusi; il catalogo pubblico è invariato e resta `degraded`.
La [PR 82](https://github.com/meteofriul/meteofriul-app/pull/82)
ha CI verde, ma la correzione non è ancora distribuita.
[Modifica, prova e limiti](docs/operations/EVENTS_TURISMOFVG_BUDGET_20261202.md).

**Eventi, continuità pubblica del 2 dicembre 2026.** La [PR 80](https://github.com/meteofriul/meteofriul-app/pull/80)
è in `main` e la CI è verde. Il lettore `meteofriul-events-00026-qog`
serve il 100% del traffico; i soli job Eventi ordinario e condizionale
usano il digest verificato `sha256:ccd392e1…1d3b20`, con Scheduler e
risorse invariati. L'API ha risposto HTTP 200 con 374 eventi nel campione
Udine/20 km dopo una ripresa mirata fallita: TurismoFVG resta `stale` per
timeout, ma il lettore serve il lotto verificato il 1° dicembre entro il
limite di 48 ore. Il checkpoint non è avanzato durante il timeout;
il recupero della fonte è ancora aperto. Non sono stati pubblicati nuovi
artefatti Web/Android né una AAB. [Evidenza e scadenza del lotto](docs/operations/EVENTS_CONTINUITY_20261202.md).

**Job, 2 dicembre 2026.** ICON nazionale ha recuperato automaticamente il
ciclo odierno; CAMS aveva recuperato la corsa precedente. Eventi resta
`degraded`: TurismoFVG, Barcolana e Magazzino delle Idee non hanno un lotto
verificato visibile. La [PR 78](https://github.com/meteofriul/meteofriul-app/pull/78)
e le CI di PR/`main` sono verdi; è stata aggiornata soltanto l'immagine del
job di ripresa condizionale TurismoFVG. Il nuovo codice non è ancora stato
esercitato dallo Scheduler e l'API Eventi non è stata recuperata. Nessuna
nuova versione o pubblicazione Web/Android.
[Diagnosi, esecuzioni e limiti](docs/operations/JOBS_INCIDENT_20261202.md).

**Stato Web al 1° dicembre 2026:** `meteofriul.app` serve la Web 0.1.15,
pubblicata dalla stessa sorgente frontend della AAB Android 300040 nel test
interno. Home, Meteo, Eventi e Scopri si aprono sul dominio pubblico; durante
la selezione dei chilometri nel browser il pannello è rimasto aperto. Safari
su iPhone reale e la riproduzione del gesto sul telefono Android restano da
verificare. [Deploy, prove e limiti](docs/operations/WEB_0.1.15_300040_DEPLOYMENT_20261201.md).

Le voci datate sotto documentano anche stati precedenti al deploy Web.

**Web 0.1.15 allineata alla sorgente Android 300040: candidata preparata il 1° dicembre 2026.**
La build `BuildOnly` contiene lo stesso albero frontend dell'AAB 300040;
506 file e relativi SHA-256 sono archiviati localmente. La verifica statica e
l'apertura delle quattro schede nel browser interno passano; i servizi live
ICON, Eventi e Community ammettono l'origine pubblica. **La Web non è stata
pubblicata**: il profilo Cloudflare `meteofriul` richiede una nuova
autenticazione e Safari/iPhone reale non è stato verificato. Il 1° dicembre
il proprietario ha confermato che Meteo, Home, Eventi e Scopri tornano
visibili sul telefono dopo la 300040.
[Preparazione Web e limiti](docs/operations/WEB_0.1.15_300040_PREPARATION_20261201.md).

**Correzione Meteo, 0.1.15/300040 nel test interno dal 30 novembre 2026.**
Il builder Play ha archiviato la AAB dal commit `855404be` (SHA-256
`5860c84e352ab82e7a4b8acc13a795bee50f6f5357b011a09f110485150421c1`).
Include la correzione del `RangeError` che svuotava Meteo nella 300039.
La [CI della candidata](https://github.com/meteofriul/meteofriul-app/actions/runs/46519081050)
è verde e [Play la mostra disponibile ai tester interni](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4700755128382710882/releases/23/details)
dalle 22:51. Il 1° dicembre il proprietario ha riferito che Meteo mostra di
nuovo la UI e che Home, Eventi e Scopri si aprono come prima. È una verifica
visiva dei percorsi indicati; la versione installata non è stata letta via ADB
e la matrice runtime completa resta aperta.
La produzione e la Web pubblica sono invariate.
[Evidenze e limiti](docs/operations/ANDROID_0.1.15_300040_PREPARATION_20261130.md).

**Candidata Play interna 0.1.15/300039: collaudo Meteo FALLITO il 30 novembre 2026.**
Il ramo `codex/android-0.1.15-300039-events` parte dal `main` `ca9f4bdf` e
include il raggio Eventi da 5 a 50 km e l'ordinamento delle liste per distanza.
Mercati è escluso. La 300038 resta
[in produzione](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4697360122570839691/releases/4/details)
dal 27 ottobre; la 300039 è limitata al test interno. La AAB è stata generata
dal commit `75849c12` e archiviata con SHA-256
`1a2a3cebfeca2ba172d4be19e262b8744db2be0ebbc84d95ffa5d82befaa7d5f`;
la riserva e il manifesto restano immutabili come evidenza della build. La CI
del ramo è verde e [Play la mostra disponibile per i tester interni](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4700755128382710882/releases/22/details)
dal 30 novembre alle 20:03. Sul telefono la scheda Meteo svuota l'interfaccia:
una temperatura fra 0 e 1 °C causa un `RangeError` nel formato del riepilogo.
La [correzione sorgente](https://github.com/meteofriul/meteofriul-app/actions/runs/46514826093)
ha CI verde nel ramo, ma non è nell'AAB 300039 già caricata; questa
non va promossa. Servono un nuovo artefatto autorizzato e il collaudo runtime.
Web e promozione restano separati.
[Preparazione e limiti](docs/operations/ANDROID_0.1.15_300039_PREPARATION_20261130.md).

**Raggio di ricerca Eventi, candidato isolato del 30 novembre 2026.** Sul ramo
`codex/events-radius-android-candidate-20261130`, nato dal `main` verificato,
la scelta persistente da 5 a 50 km è nelle Impostazioni e si applica a Eventi
e all'anteprima Home. La cache è separata per raggio e il reset elimina anche
le vecchie chiavi; Mercati resta escluso e il suo ramo non è stato modificato.
Le liste Eventi Oggi, Weekend e Prossimi mostrano prima le schede con distanza
minore; le distanze sconosciute seguono quelle note e a parità resta l'ordine
di rilevanza. La selezione editoriale Home mantiene i propri criteri. Test
mirati, lint e compilazione Vite di anteprima superati; la suite frontend
completa è verde: 5.116 test superati e 13 saltati.
Questo ramo funzionale non contiene il codice versione Android. I suoi due
commit sono stati ripresi nel ramo release 300039 descritto sopra; qualifica
sul telefono e pubblicazione Web restano aperte.
[Stato della candidata](docs/operations/RELEASE_0.1.15_STATUS_20261021.md).

**Eventi, TurismoFVG recuperata il 27 novembre 2026 alle 08:34 UTC.** La
[PR 69](https://github.com/meteofriul/meteofriul-app/pull/69) e la CI di
`main` sono verdi. Il solo job Eventi usa ora il digest QA verificato; una
ripresa mirata ha pubblicato 1.575 schede TurismoFVG `partial`, zero
dettagli pendenti e zero letture fallite. Udine e Trieste rispondono HTTP 200;
le altre fonti e lo Scheduler sono invariati. La prima corsa ordinaria della
nuova immagine resta da osservare. La ripresa condizionale è stata poi
attivata come descritto sotto. Nessuna nuova versione o pubblicazione Web/Android.
[Prove e limiti](docs/operations/EVENTS_TURISMOFVG_TIMEOUT_REVIEW_20261127.md).

**Eventi, ripresa condizionale attiva il 27 novembre 2026.** La PR 71 e la
CI di `main` sono verdi. Un nuovo job, pianificato ogni giorno alle 06:00 UTC,
controlla il catalogo e riprende solo TurismoFVG se incompleta o scaduta;
un claim limita le letture automatiche a una per data italiana. La prova
pubblica su dati sani ha registrato `skipped/not_stale`, senza scrittura o
claim; il job ordinario e il catalogo pubblico restano invariati. Quattro
nuove policy Eventi sono attive sul canale operativo. La prova QA di un
vecchio backlog è rimasta incompleta dopo 552 dettagli pendenti: una sola
ulteriore corsa non garantisce il recupero. Il primo slot programmato è il
28 novembre; dati e allarmi futuri restano da osservare. Nessuna nuova
versione o pubblicazione dell'app. [Rapporto di attivazione](docs/operations/EVENTS_CONDITIONAL_RECOVERY_ACTIVATION_20261127.md).

**CAMS aria e pollini recuperati, 25 novembre 2026 alle 20:04 UTC.** Lo
slot ordinario ha ripreso la richiesta ADS già salvata e ha pubblicato
la famiglia revisione 73, ciclo `20261125T000000Z`. Storage e HTTP 200
coincidono; i due manifest coprono 215 comuni e i campioni di Udine e
Pordenone superano i controlli su ore, variabili e valori numerici.
ICON nazionale, recuperato alle 19:41, ha poi superato lo slot ordinario
delle 20:00 con `publication_already_verified`. Nessuna nuova versione
dell'app o pubblicazione Web/Android.
[Rapporto e limiti](docs/operations/WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**ICON nazionale recuperato, 25 novembre 2026 alle 19:41 UTC.** Il solo
job nazionale usa il codice della [PR 63](https://github.com/meteofriul/meteofriul-app/pull/63)
e l'immagine verificata `sha256:ecb75d53…`. Una ripresa controllata ha
pubblicato il ciclo `20261125T120000Z`: fence `completed`, puntatore
Storage revisione 122, manifest identico per hash su Storage e HTTP,
resolver Udine HTTP 200. Lo Scheduler è stato riattivato. Il monitor delle
19:40 aveva ancora letto il vecchio puntatore; quello delle 20:10 ha
registrato stato sano senza criticità. CAMS aria/pollini era alla revisione
72 prima dello slot delle 20:00 UTC. Nessuna nuova versione o pubblicazione
Web/Android.
[Prove e limiti](docs/operations/WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Job ICON, 25 novembre 2026, slot delle 18 UTC.** ICON FVG è riuscito e
serve il ciclo 25 novembre 12Z; ICON nazionale è fallito ancora sulla fence
`manual_review` e il suo puntatore resta al 21 novembre. CAMS aria/pollini
era ancora al ciclo del 23 novembre alle 17:57 UTC. Il problema dei job è
quindi aperto per nazionale, CAMS ed Eventi.
[Esiti e limiti](docs/operations/WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Allineamento app, 25 novembre 2026.** `main` è aggiornato e l'ultima CI
del codice è verde; il checkout canonico resta sul ramo Mercati in pausa.
La Web pubblica serve ancora i byte della 0.1.14 del 21 ottobre. La AAB
0.1.15/300038 è nel test interno Play sul ramo release, con Web candidata
dalla stessa sorgente non pubblicata; il suo runtime su telefono non è
attestato. ICON nazionale, CAMS aria/pollini e due fonti Eventi hanno dati
da recuperare. [Stato verificato e limiti](docs/operations/APP_ALIGNMENT_STATUS_20261125.md).

**CAMS e ICON, 25 novembre 2026, ore 17:31 UTC.** Una ripresa CAMS della
stessa richiesta ADS è terminata in attesa della fonte, senza nuova POST:
aria/pollini pubblicati ancora al ciclo del 23 novembre. ICON nazionale
resta in `manual_review`: l'acquisizione del 21 novembre non aveva salvato
un checkpoint completo, quindi gli slot successivi non acquisiscono un
nuovo ciclo. [Cause, prove e recupero](docs/operations/WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**ICON nazionale, 25 novembre 2026, ore 17:12 UTC.** Il solo job nazionale
usa ora l'immagine diagnostica verificata `sha256:6fe9e498…` della PR 61,
con Scheduler e fence `manual_review` invariati. La prima corsa ordinaria
è prevista alle 18:00 UTC; dati nazionali e reader HTTP non sono ancora
dichiarati recuperati. Il protocollo di ripresa è nella [PR 63 bozza](https://github.com/meteofriul/meteofriul-app/pull/63),
con CI verde ma senza deploy o uso operativo. Nessuna app pubblicata.
[Prove e limiti](docs/operations/WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Job CAMS, 25 novembre 2026, ore 16:39 UTC.** La [PR 61](https://github.com/meteofriul/meteofriul-app/pull/61)
è integrata in `main` e la CI è verde. Il solo job CAMS usa il digest
`sha256:b377e7d0…`; una corsa ha superato i metadati U11, ma ADS era ancora
`accepted` al termine del budget di attesa. Aria/pollini non sono ancora
dichiarati recuperati. ICON nazionale resta in `manual_review`; la sua
diagnostica è nel codice, mentre la ripresa della fence è un lavoro separato.
[Stato e log](docs/operations/WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**ICON nazionale e CAMS, 25 novembre 2026, verifica sorgenti.** La
[PR 61](https://github.com/meteofriul/meteofriul-app/pull/61) corregge la
validazione dei metadati CAMS U11 e registra il primo errore ICON con campi
sicuri. 120 test mirati e la CI della PR sono riusciti. Al controllo delle
15:34 UTC aria/pollini CAMS erano fermi al 23 novembre; ICON nazionale era in
`manual_review` e richiede una ripresa separata della fence. Nessuna immagine
job o app era stata distribuita in quel controllo.
[Diagnosi, log e gate](docs/operations/WEATHER_ICON_CAMS_RECOVERY_20261125.md).

**Anticipazione serale, integrata in `main` il 23 novembre 2026.** La [PR 58](https://github.com/meteofriul/meteofriul-app/pull/58)
prepara un testo limitato alle
temperature quando la pioggia oraria ICON è incerta e la giornata successiva
ha copertura completa. 59 test mirati e un campione pubblico reale superati;
un replay isolato ha inviato una sola notifica TEST all'Android owner, che
ha confermato ricezione e apertura del Bollettino. La CI di `main` è verde;
il solo job serale usa ora il digest `sha256:7d4596ae…`, con scheduler
invariato. La prima corsa ordinaria con dati correnti è ancora da verificare;
l'app è invariata. [Prove e stato dei job](docs/operations/OPS_JOBS_PROMOTION_20261123.md).

**Fonti Eventi, integrate in `main` il 23 novembre 2026.** La [PR 59](https://github.com/meteofriul/meteofriul-app/pull/59)
velocizza la lettura completa di
Azalea e ridistribuisce il tempo di recupero di Barcolana dopo la terza corsa
Eventi fallita. I lettori locali e 72 test mirati passano; il collaudo Cloud
completo, con una copia QA dei checkpoint pubblici, recupera tutte le 14 fonti
attive. La CI di `main` è verde; il job Eventi usa ora il digest
`sha256:d6ff27f2…`. Il catalogo online resta invariato fino alla prossima
corsa ordinaria.
[Evidenza e stato dei job](docs/operations/OPS_JOBS_PROMOTION_20261123.md).

**Stato operativo del pannello, 22 novembre 2026.** La
[PR 56](https://github.com/meteofriul/meteofriul-app/pull/56), integrata in
`main` con `4cab51b2` e CI `main` verde, aggiunge un'API
amministrativa in sola lettura che riassume le corse mattutine/serali e le
fonti Eventi. Il digest `sha256:82877df0…` è distribuito sul solo tag API
`ops-panel-v1` a zero traffico app; il pannello online autenticato mostra 2
problemi e le revisioni editoriali separate. Quattro policy di singola corsa
o revisione sono rimaste attive ma senza email; le email «senza successi» e
quelle per le allerte ufficiali restano attive. App Web/Android, job e
Scheduler invariati. [Prove, policy e limite residuo Eventi](docs/operations/OPERATIONAL_ALERT_ROUTING_20261122.md).

**Controllo operativo 20–22 novembre 2026.** Tre corse mattutine riuscite
(66/67/66 invii, zero errori e zero `location_changed`); tre corse serali
fallite prima dell'invio per dati ICON del giorno successivo insufficienti.
Eventi: corsa del 20 riuscita, 21–22 fallite per timeout di alcune fonti;
Azalea e Barcolana risultano `stale` ed escluse dagli eventi visibili, mentre
l'API resta HTTP 200 in stato `degraded`. Nessuna risorsa modificata
dall'audit. [Prove, limiti e interventi consigliati](docs/operations/OPERATIONAL_JOBS_CHECK_20261122.md).

**Notifiche, cambio di posizione durante l'invio — 19 novembre 2026.**
[PR 53](https://github.com/meteofriul/meteofriul-app/pull/53) integrata in
`main` (`05030561`), CI PR/main verdi. Se il comune cambia durante il controllo
finale, la notifica viene saltata e contata come `location_changed`, senza
far fallire il job; gli errori reali restano errori. I job mattutino e serale
usano il digest `sha256:3811ae86...`, con configurazione e Scheduler invariati.
Prima corsa ordinaria con il nuovo codice ancora da osservare.
[Provenienza, prove e limiti](docs/operations/FORECAST_LOCATION_CHANGE_NONFAILURE_20261119.md).
App Web/Android e policy di allarme invariate.

**Eventi, servizio recuperato il 19 novembre 2026.** [PR 48](https://github.com/meteofriul/meteofriul-app/pull/48), [49](https://github.com/meteofriul/meteofriul-app/pull/49), [50](https://github.com/meteofriul/meteofriul-app/pull/50) e [51](https://github.com/meteofriul/meteofriul-app/pull/51) integrate in `main`, CI verdi. Il job pubblico usa il digest `sha256:fcf3a81c...` e una corsa completa è riuscita: 14 fonti attive verificate o parziali con casi singoli in revisione, Spazzapan in pausa. Il lettore Eventi `00024-vaz` serve il 100% del traffico con Udine e Trieste HTTP 200. Scheduler e policy invariati; pannello online non attivato e app Web/Android non rigenerate. Prima corsa ordinaria del nuovo job attesa il 20 novembre alle 04:00 UTC. [Verbale e limiti](docs/operations/EVENTS_JOB_DEPLOYMENT_20261119.md).

**Eventi, recupero del job in QA il 19 novembre 2026.** Il ramo Eventi
`codex/events-source-controls-20261115` corregge i lettori CSS Udine,
Cinema Muto, MESS e SagreFVG, oltre al Verdi Trieste già preparato.
Il job cloud isolato è riuscito: 14 fonti attive verificate o con casi
esplicitamente in revisione; Spazzapan in pausa. La
[CI della PR 48](https://github.com/meteofriul/meteofriul-app/actions/runs/44567292574)
è verde. Il browser del telefono ha confermato la scheda *SDENG!* con
entrambe le repliche, sede e Indicazioni. Il job e il lettore pubblici,
il pannello online e l'app distribuita non sono cambiati.
[Esiti e limiti](docs/operations/EVENTS_JOB_RECOVERY_20261119.md).

**Eventi, 19 novembre 2026.** Registrata online la pausa motivata di
Galleria Spazzapan (revisione controlli 1); il job e il lettore pubblici non
usano ancora il nuovo controllo. Il lettore XML corretto ha verificato 56
schede di Teatro Verdi Trieste in sola lettura. CSS Udine resta bloccato dal
confronto con cinque occorrenze future precedenti, presenti nelle pagine
ufficiali ma assenti nella nuova raccolta. 60 test mirati PASS.
[Decisione, prove e limiti](docs/operations/EVENTS_SOURCE_DECISION_20261119.md).

**Eventi, comandi per fonte preparati il 15 novembre 2026.** Il ramo
`codex/events-source-controls-20261115` aggiunge pausa motivata per singola
fonte, verifica mirata tramite il job esistente e stato amministrativo per il
pannello. [Stato e ordine di attivazione](docs/operations/EVENTS_SOURCE_CONTROLS_20261115.md).
[PR 48](https://github.com/meteofriul/meteofriul-app/pull/48) in bozza,
CI backend/frontend/Hosting PASS sul commit `aec1c806`. Il 15 novembre il
worker, il lettore Eventi e l'API amministrativa sono stati provati in
revisioni cloud isolate; il job QA temporaneo è stato rimosso. Il lettore QA
recupera Teatro Verdi Trieste, mentre CSS Udine e Galleria Spazzapan restano
da correggere. Il ramo non è integrato, il job ordinario e l'app pubblicata
non sono cambiati.

**Eventi, lettore XML Teatro Verdi Trieste preparato il 15 novembre 2026.** Il ramo `codex/events-xml-recovery-20261115` accetta la riga vuota iniziale delle sitemap ufficiali senza allentare gli altri controlli. Lettura reale in sola lettura: 59 eventi, gate di fonte superato anche contro il lotto online precedente; 77 test mirati PASS. [Prova e limiti](docs/operations/EVENTS_VERDI_TRIESTE_XML_RECOVERY_20261115.md). Il successivo collaudo cloud isolato è descritto nel verbale dei controlli Eventi; nessuna modifica all'app distribuita.

**Notifiche, job mattutino aggiornato il 12 novembre 2026.** La frase tecnica sulle precipitazioni e stata ricondotta ai valori `null` ICON; il testo ora usa solo dati verificati e richiede copertura oraria sufficiente per la massima. [PR 46](https://github.com/meteofriul/meteofriul-app/pull/46) integrata in `main` `b939a177`, CI PR e main verdi. Il collaudo owner ha confermato ricezione e tap sul Bollettino; il job QA e stato rimosso. Il solo job ordinario `meteofriul-morning-forecast` usa ora il digest `sha256:6c2b64c8c52e3f613aea406214b54da955e38330862abcb95c30845ea1aa20c5`, con readback `ready=true` e scheduler invariato alle 07:30 Europe/Rome. [Audit, provenienza e verifica ordinaria ancora aperta](docs/operations/NOTIFICATIONS_ALERTS_AUDIT_20261111.md). Nessuna AAB o pubblicazione Web/Android, policy o sito modificati.

**Sintesi mattutina, 7 novembre — backend distribuito.** Il job delle 07:30 ha scartato 19 gruppi ICON prima di FCM; [PR 44](https://github.com/meteofriul/meteofriul-app/pull/44) e CI PR/main verdi hanno corretto il testo per dati orari incompleti. Una prova mirata ha prodotto un solo invio confermato sul telefono; il job ordinario usa ora il nuovo digest, con orario e destinatari invariati. [Evidenze e verifica ordinaria ancora aperta](docs/operations/MORNING_SUMMARY_SOURCE_QUALITY_DEPLOY_20261107.md). Web e Android non rigenerati.

**Sintesi mattutina e avvisi, 6 novembre:** [PR 42](https://github.com/meteofriul/meteofriul-app/pull/42) integrata in `main` e CI PR/main verdi. Distribuita al solo job mattutino la gestione dei token FCM ritirati; le due policy di errore mattino/sera notificano ora solo l'apertura, mentre le policy «nessun successo» conservano l'avviso di recupero. [Digest, audit e limiti](docs/operations/MORNING_SUMMARY_ALERT_NOISE_DEPLOY_20261106.md). Prima corsa ordinaria con la nuova immagine attesa il 7 novembre alle 07:30 CET. Web e Android invariati.

**CAMS e avvisi ICON, 2 novembre — distribuiti.** [PR 40](https://github.com/meteofriul/meteofriul-app/pull/40) e CI PR/main superate; immagine CAMS aggiornata alle 21:51 CET dopo 437 test Linux PASS. Applicate le due policy ICON: vecchi incidenti chiusi alle 21:46, CAMS già chiuso dalle 19:10. [Digest, verifiche e limiti](docs/operations/WEATHER_JOB_RECOVERY_20261102.md). La prima corsa ordinaria della nuova immagine CAMS resta da osservare, prevista il 3 novembre alle 10:00 CET. Eventi escluso; pianificazioni e pubblicazioni Web/Android invariate.

**Audit costi e servizi, 31 ottobre:** 120 avvii programmati/giorno prima dell’attivazione del recupero ICON (ora 132), 845 esecuzioni e 848 tentativi nella settimana osservata. Compute dei job stimato prima del deploy a 4,88–6,43 USD/30 giorni prima delle franchigie; modello parziale, non fattura. [Audit e limiti](docs/operations/JOBS_COST_AUDIT_20261031.md). Salvata anche la [mappa degli stati JSON e delle prove ancora mancanti](docs/operations/APP_SERVICE_REPORT_COVERAGE_20261031.md), senza nuovi controlli cloud o job nell’audit.

**ICON, 31 ottobre — recupero automatico distribuito e attivo.** Sorgente `04ea00b2`, [PR 38](https://github.com/meteofriul/meteofriul-app/pull/38) e CI di main superate. Aggiornati i soli produttori FVG/nazionale, entrambi collaudati; attivati i tentativi dopo una, due e quattro ore tramite i due Scheduler esistenti. [Immagini, test, configurazione e limiti](docs/operations/ICON_AUTOMATIC_RECOVERY_DEPLOY_20261031.md). Verificata l’adozione dei checkpoint senza nuovi download GRIB; il primo caso reale di fonte in ritardo resta da osservare. Nessuna nuova build di distribuzione o pubblicazione Web/Android, nessuna attivazione Mercati/pannello.

**Home, 30 ottobre: correzione integrata in main.** «I perché del Friûl» e «Memoria del giorno» condividono dimensione del titolo, metadati e spaziature. Risultato osservato approvato dal proprietario, 50 test locali e CI della [PR 36](https://github.com/meteofriul/meteofriul-app/pull/36) superati; merge `05ec9aa9`, incluso il prerequisito di avvio CAMS. [Modifica, prove e limiti](docs/operations/HOME_EDITORIAL_TYPOGRAPHY_20261030.md). CI di main superata in tutti e tre i job; pacchetti e pubblicazioni applicative invariati.

**Avvio locale, 30 ottobre:** corretto il blocco del launcher dopo le 30 ore CAMS, riconoscendo l'estensione esplicita a 36 ore. 93 asserzioni, preflight cloud e avvio locale superati; frontend 5174 e API 8002 sani. Correzione preparata nel ramo `codex/local-pilot-cams-startup-20261030`. [Diagnosi e prove](docs/operations/LOCAL_PILOT_CAMS_STARTUP_20261030.md). Pacchetti, pubblicazioni e servizi cloud invariati.

**Consolidamento del 27 ottobre: completato in main.** [PR 34](https://github.com/meteofriul/meteofriul-app/pull/34) integrata nel merge `cab2b6ee`; [CI della PR](https://github.com/meteofriul/meteofriul-app/actions/runs/40585354043) e [CI di main](https://github.com/meteofriul/meteofriul-app/actions/runs/40586282824) superate nei tre job, incluso il lint completo. Consolidati agenti e confini, launcher, inventari documentali, mappa architetturale e correzioni radar/Eventi. [Evidenze e limiti](docs/operations/PROJECT_CONSOLIDATION_20261027.md). Originali Scopri conservati localmente; cache Python locale ancora inaccessibile al lint. AAB 300038, Web, servizi e qualificazioni esistenti invariati.

**Pordenone Pensa — correzione su main locale, 26 ottobre:** sul ramo `codex/events-programme-membership` i cinque incontri autunnali restano autonomi, con le proprie date, senza essere attribuiti al programma di settembre. 81 test IT/FUR, lint, build e replay dei quattro campioni API superati. [Verbale, ricevuta e limiti](docs/operations/EVENTS_PNPENSA_PROGRAMME_MEMBERSHIP_20261026.md). Verifica Brave sul Galaxy A52 superata in italiano/chiaro e friulano/scuro: tre incontri entro i 15 giorni, con dettagli corretti; gli altri due restano coperti dai test locali. Commit `759b354d` salvato e promosso su main locale dopo revisione; nessun push, PR o CI remota eseguiti in questo passaggio. Per aggiornare GitHub resta la PR obbligatoria con CI. La AAB interna 300038 e la Web candidata già archiviate restano immutate. Nessun aggiornamento dei job richiesto; sponsor invariati e spenti.

**CAMS — deploy del 26 ottobre:** [PR 32](https://github.com/meteofriul/meteofriul-app/pull/32) e CI PR/main superate; aggiornati solo job CAMS e policy, con rollback compatibile pronto. [Verbale, letture e limiti](docs/operations/CAMS_CONTINUITY_DEPLOY_20261026.md). Letture attuali di aria/pollini verificate su Udine e Pordenone. La famiglia già pubblicata mantiene 30 ore; il grant a 36 ore deve ancora essere verificato sulla nuova famiglia attesa dal 27 ottobre. Orari e destinatari invariati. Nessun nuovo monitor permanente o follow-up, nessuna AAB o Web rigenerata. Sponsor spenti; follow-up Eventi eliminato su richiesta del proprietario.

**Eventi — aggiornamento del 26 ottobre:** PR 30 integrata, CI PR/main superate; solo job Eventi e policy `events-failures` aggiornati con rollback pronto. Il secondo tentativo Barcolana usa più tempo entro lo stesso budget; la chiusura della finestra degli errori non notifica più un falso recupero. [Deploy e verifica](docs/operations/EVENTS_BARCOLANA_RECOVERY_DEPLOY_20261026.md). Corsa ordinaria del 27 ottobre alle 05:00: non ancora verificata; follow-up automatico eliminato il 26 ottobre su richiesta del proprietario. Nessuna esecuzione manuale. Sponsor spenti, contratti Web/Android e pacchetti invariati.

**Antenna radar — pubblicata in main il 25 ottobre:** commit `738c6538` verificato su Brave/Galaxy in chiaro e scuro, con radar attivo e disattivo, integrato tramite [PR 28](https://github.com/meteofriul/meteofriul-app/pull/28), merge `d159ec59`. CI della PR e di main superate in tutti e tre i job. [Verbale ed evidenze](docs/operations/RADAR_ANTENNA_ICON_20261025.md). Sorgenti su GitHub; ramo release, AAB, pacchetti Web e pubblicazioni applicative non aggiornati da questo intervento. Sponsor disattivati. Il controllo del 26 ottobre è concluso; il follow-up del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Avvio HTTP FVG — sorgenti del 25 ottobre:** [PR 26](https://github.com/meteofriul/meteofriul-app/pull/26) integrata in main (`613fe78a`), commit della correzione `a431bd14`. 91 test locali e CI di PR/main superati. [Verbale, evidenze e limiti](docs/operations/WEATHER_HTTP_STARTUP_20261025.md). Il successivo deploy HTTP del 25 ottobre e la corsa avvisi delle 18:00 sono attestati nelle evidenze operative locali: source_failed=0 e tolleranze esercitate in 11/11 punti. Contratti Web/Android invariati; nessuna nuova AAB necessaria per il solo servizio HTTP. Sponsor disattivati. Il controllo del 26 ottobre è concluso; il follow-up del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Sintesi per data locale — sorgenti del 25 ottobre:** [PR 24](https://github.com/meteofriul/meteofriul-app/pull/24) integrata in main (`8a47c752`); 84 test locali e CI di PR/main superati. [Verbale e limiti](docs/operations/SUMMARY_LOCAL_DATE_MONITOR_20261025.md). Nuovo allarme non attivato: collegamento operativo ancora da completare. Orari, Web/Android e sponsor invariati. Il follow-up Eventi del 27 ottobre è stato successivamente eliminato su richiesta del proprietario.

**Aggiornamento backend del 25 ottobre:** PR 22 integrata, CI superata e solo job Eventi aggiornato. [Verbale e rollback](docs/operations/EVENTS_PNPENSA_BARCOLANA_DEPLOY_20261025.md). Corsa ordinaria del 26 ottobre alle 05:00 italiane: `needs_review`, timeout Barcolana; Pordenone Pensa verificato. Web e Android mantengono lo stesso contratto; pacchetti e pubblicazioni invariati, sponsor disattivati. Correzione successiva distribuita il 26 ottobre, come indicato sopra; recupero da verificare nella corsa del 27 ottobre.

**Prima di preparare una release Android:** leggere le [regole obbligatorie di preparazione e recupero dagli errori](docs/operations/ANDROID_BUILD_PREVENTION_RULES.md), insieme al [runbook Play](docs/operations/PLAY_AAB_RUNBOOK.md).

Meteo Friûl è un'app indipendente dedicata al Friuli-Venezia Giulia. Riunisce
meteo locale, bollettino regionale, allerte ufficiali, radar, webcam, eventi e
contenuti culturali; l'interfaccia è disponibile in italiano e friulano.

> Lettura Web del 23 ottobre 2026: `meteofriul.app` serviva la
> pubblicazione del 21 ottobre, versione `0.1.14`, sorgente `1b0287c1`.
> La candidata **0.1.15** con le successive correzioni di main, inclusi aria e pollini e Tempo reale, è ora
> archiviata dalla stessa base della AAB 300036; allora non era pubblicata. Le quattro
> correzioni successive sono nel ramo release e richiedono nuovi pacchetti.
>
> La Web App deve seguire la release Android: è anche il canale per chi usa
> iPhone dal browser. Il [percorso di allineamento Web/Android](docs/operations/WEB_ANDROID_RELEASE_PARITY.md)
> richiede sorgenti e funzionalità coerenti, oltre alla verifica Safari/iPhone.

**AAB storica del 23 ottobre:** **0.1.15 / 300036**, sorgente `9d5ff2f4`, include main `2d8b0c32` e il fix Tempo reale. Firmata e verificata, CI verde; candidata Web dalla stessa sorgente. **Disponibile nel test interno dal 23 ottobre alle 13:37**, con la lista di due account confermata dal proprietario. Sponsor disattivati. La 300036 è stata verificata sul Galaxy A52 Android 14 dopo aggiornamento Play: Tempo reale visibile anche dopo avvio a freddo, Posizione conservata, aria/pollini IT/FUR e percorsi di navigazione osservati PASS. La matrice Android 15/16 e i casi non esercitati restano aperti. [Prova sul dispositivo](docs/operations/ANDROID_0.1.15_300036_DEVICE_CHECK_20261023.md). [Caricamento e limiti](docs/operations/ANDROID_0.1.15_300036_UPLOAD_20261023.md).

**Rilievo storico della 300035: Tempo reale mostrava una schermata vuota.
Difetto riprodotto dopo la segnalazione del proprietario; promozione allora
sospesa.** Il difetto è risolto e verificato nella 300036, come documentato sopra. La prima verifica era mirata e aveva omesso questa sezione.
I risultati positivi sotto non equivalgono a qualifica completa della release.
[Difetto ed evidenze](docs/operations/ANDROID_0.1.15_300035_DEVICE_CHECK_20261023.md#realtime-layout-01--difetto-riprodotto-dopo-la-segnalazione-del-proprietario).

**Precedente release interna del 23 ottobre 2026:** AAB **0.1.15 / 300035**,
caricata alle 09:59 con una sola lista e un account, sostituita alle 13:37 dalla 300036. Produzione invariata a 0.1.14 / 300031. Include main `f9e178b2`, transitorio aria/pollini,
conservazione della Posizione e configurazione nativa. CI e builder completo
PASS; la Web associata alla 300035 era preparata dalla stessa sorgente `5e9bc7dc`, non pubblicata. La candidata locale corrente è quella indicata sopra.
Sponsor disattivati. Il tentativo 300034 è conservato e abbandonato.
[Artefatto e controlli](docs/operations/ANDROID_0.1.15_300035_BUILD_20261023.md) ·
[Accettazione Play e limiti](docs/operations/ANDROID_0.1.15_300035_UPLOAD_20261023.md).

La **300035 è stata aggiornata dal proprietario via Play Store e verificata
sul Galaxy A52 Android 14**: posizione conservata nei percorsi osservati,
aria/pollini IT/FUR disponibili senza falsa indisponibilità nei campioni di
rientro, avvio nativo e navigazione verificati. Il proprietario conferma
Posizione attiva prima e subito dopo l'aggiornamento. Restano non esercitati
l'errore GPS temporaneo sul telefono e la matrice Android 15/16 e schermi grandi.
[Verifica e limiti](docs/operations/ANDROID_0.1.15_300035_DEVICE_CHECK_20261023.md).
La 300033 rimane una prova storica distinta. La [PR 11](https://github.com/meteofriul/meteofriul-app/pull/11)
è stata unita in main (`eb109518`); questo non ha pubblicato Web o produzione Play.
[Stato e prossimi passi](docs/operations/RELEASE_0.1.15_STATUS_20261021.md).

**Allineamento sorgenti del 24 ottobre:** il ramo `codex/release-0.1.15` incorpora
main `23153e54` e le quattro correzioni `cd471769`: recupero aria/pollini,
impaginazione del messaggio GPS e due traduzioni friulane. Le correzioni sono
verificate anche su Brave del Galaxy in italiano e friulano il 24 ottobre.
La prova reale richiesta da AGENTS.md è completata; promozione e CI sono
tracciate nella [PR 19](https://github.com/meteofriul/meteofriul-app/pull/19).
[Esiti e limiti sul Galaxy](docs/operations/WEB_POST_300036_GALAXY_20261024.md).
La AAB 300036 e il suo archivio Web non contengono queste quattro modifiche.
Nessun nuovo codice versione riservato. [Verbale di allineamento](docs/operations/RELEASE_WEB_SOURCE_ALIGNMENT_20261024.md).

**Aggiornamento GitHub del 24 ottobre, dopo PR 19:** correzioni `53bedfe4`
pubblicate in main tramite la [PR 20](https://github.com/meteofriul/meteofriul-app/pull/20),
merge `7813d5c4`: transitorio iniziale aria/pollini e contatore Eventi in
scuro corretti. Verifica Brave/Galaxy IT/FUR, 76 test, lint e compilazione
superati; [CI di main](https://github.com/meteofriul/meteofriul-app/actions/runs/40107051151) verde in tutti e tre i job.
Il ramo release rimane a `8fb11af8`, da riallineare prima dei prossimi pacchetti.
AAB 300036, archivio Web e canali pubblicati invariati; questi pacchetti non
includono le nuove correzioni. Sponsor disattivati.
[Evidenze e limiti](docs/operations/CAMS_INITIAL_LOADING_EVENTS_CONTRAST_20261024.md).

**Job meteo ICON-2I — verifica del 21 ottobre 2026:** nuova corsa pubblicata,
checkpoint schema 2, 215 documenti e sidecar e campione nazionale verificati.
Le tolleranze sono esercitate nei dati reali. Il 21 ottobre sono stati aggiornati
anche il job avvisi (valutazione per fenomeno e sidecar abilitato) e il job Eventi
(Spazzapan e recupero dei timeout). Riepilogo serale e avvisi locali verificati:
42 invii serali accettati da FCM; avvisi con 7/7 comuni valutabili e tolleranze
esercitate, senza candidati tempestivi da inviare. Anche la corsa Eventi del
22 ottobre alle 06:00 è verificata: Cinema Muto, Barcolana e Spazzapan recuperati;
restano 12 schede in revisione e i rilievi dei monitor Attems/GiroFVG.
[Esiti e limiti](docs/operations/JOBS_RECOVERY_DEPLOY_20261021.md).
[Verifica del produttore e limiti](docs/operations/ICON2I_PAYLOAD_LIMIT_DEPLOY_20261020.md).

**Allerte FVG e Community:** aggiornamenti già distribuiti e verificati nei
rispettivi [verbali allerte](docs/operations/FVG_ALERTS_DEPLOY_20261020.md) e
[Community](docs/operations/COMMUNITY_0.1.15_DEPLOY_20261021.md).
Sponsor, pannello e allineamento dati sponsor restano disattivati.

**Storico TEST — verifica locale del 19 ottobre 2026:** il candidato integrato con testi
IT/FUR, Indietro Android, conferma/ricevuta Community, aggiornamento FVG e nuovi
temi delle previsioni ha superato le verifiche sulla TEST `.6` (`300037`) del
Galaxy A52. Il lavoro approvato è integrato in main; le impostazioni speciali
della TEST restano escluse. Questa prova storica precede la AAB ufficiale 300033
e non sostituisce la sua verifica. Evidenze e limiti nel [verbale sul telefono](docs/operations/APP_INTEGRATED_TEST_DEVICE_20261019.md).

[Apri l'app web](https://meteofriul.app) ·
[Sostieni il progetto](https://ko-fi.com/meteofriul)

## Canali — Web verificata il 1° dicembre; Play letto il 3 dicembre 2026

| Canale | Stato |
| --- | --- |
| Web | `0.1.15` pubblicata il 1° dicembre dal deploy Pages `d1e82885` con la sorgente frontend della AAB 300040. Browser interno verificato; Safari/iPhone reale ancora aperto. [Ricevuta](docs/operations/WEB_0.1.15_300040_DEPLOYMENT_20261201.md) |
| API | FastAPI su Cloud Run, chiamata direttamente via HTTPS da Web e Android |
| Android | `0.1.15` (`300040`) in produzione al 100%; quattro schede e raggio persistente a 5 km verificati sul Galaxy A52 prima della pubblicazione. Matrice Android completa ancora aperta. [Esito e limiti](docs/operations/RELEASE_0.1.15_STATUS_20261021.md) |
| Google Play | Invio 15 pubblicato il 3 dicembre: produzione `300040` e descrizione completa italiana dello Store. Modifiche in rete dalle 19:01 CET; distribuzione sui dispositivi e metriche iniziali ancora da osservare. [Readback](docs/operations/ANDROID_0.1.15_300040_PRODUCTION_20261203.md) |
| Landing `meteofriul.it` | Gestita e distribuita da un progetto separato |
| Push | Generazione `play-beta-v1`, App Check in enforce, Android/Web abilitati e lotti Firestore/FCM da 200 elementi |
| Sintesi mattutina | Una notifica quotidiana alle 07:30 `Europe/Rome`, con apertura diretta del Bollettino |
| Sostegno | Link Ko-fi esterno attivo, senza funzioni riservate |

L'app è gratuita e può includere contenuti pubblicitari, promozionali o
sponsorizzati. Il sostegno è volontario e non cambia le funzionalità
disponibili. Ko-fi si apre all'esterno: non sono presenti SDK di pagamento, IAP
o entitlement.

## Funzionalità

| Sezione | Contenuto |
| --- | --- |
| Home | Meteo locale, scena illustrata, sintesi del bollettino, almanacco ed eventi vicini |
| Bollettino | Testo ARPA FVG-OSMER, dati locali, allerte ufficiali e radar nazionale Radar-DPC |
| Territorio | Webcam regionali e segnalazioni community anonime, limitate e moderate |
| Eventi | Eventi locali raccolti da fonti territoriali con collegamento alla fonte |
| Scopri | Località selezionata, ricorrenze, storia, santi, proverbi e contenuti editoriali |
| Impostazioni | Lingua, tema, posizione, preferenze di notifica Web/Android, fonti, crediti e cache |

La ricerca manuale usa un catalogo canonico di 215 Comuni FVG. Con il GPS, il
Comune viene determinato dai confini ISTAT 2026 e la localita visibile viene
accettata solo se corroborata dal catalogo toponomastico IRDAT della Regione
FVG; per esempio Vigonovo resta visualizzato come localita del Comune di
Fontanafredda. La registrazione push conserva Comune, identita canonica della
localita, istante e fascia di precisione del fix; non conserva le coordinate
GPS. Gli Avvisi locali richiedono una posizione recente e precisa e falliscono
chiusi quando tale prova manca; un Comune o una localita canonica scelti
manualmente restano invece un target esplicito finche l'utente non li cambia.
Le fonti ufficiali e di terzi restano attribuite: Meteo Friûl non rappresenta
ARPA FVG, OSMER, Protezione Civile FVG, Regione o gli altri enti citati.

## Impostazioni predefinite

| Impostazione | Valore iniziale |
| --- | --- |
| Lingua | Italiano; friulano selezionabile e persistente |
| Tema | Sistema; chiaro e scuro selezionabili |
| Località web | Udine è il placeholder iniziale finché non viene scelta o rilevata una località |
| Primo avvio Web | Due azioni esplicite: richiesta GPS, poi richiesta notifiche; entrambe rinviabili |
| Posizione automatica | Proposta al primo avvio e attivata solo dopo il consenso del browser o di Android |
| Primo avvio Android | Richiesta GPS, poi richiesta notifiche |
| Allerte ufficiali Web/Android | Preferenza attiva; consegna soltanto alle registrazioni attestate ed eleggibili |
| Avvisi meteo locali Web/Android | Preferenza attiva; richiedono una località canonica e i gate di eleggibilità |
| Sintesi meteo mattutina | Invio quotidiano alle 07:30 per le registrazioni eleggibili; tap verso il Bollettino |

La posizione Android in primo piano usa un percorso rapido a tre stadi: fix
recente validato, fix bilanciato e, solo se necessario, alta precisione. Viene
controllata all'avvio, al ritorno in primo piano e, mentre l'app resta visibile,
al massimo ogni 3 minuti. Per mantenere aggiornato il target degli Avvisi anche
con app chiusa, l'utente puo concedere separatamente `Consenti sempre`:
Android usa allora un geofence di uscita e un controllo periodico WorkManager.
Non esiste un servizio GPS continuo ne' una notifica permanente di posizione.
La scelta manuale di un Comune disattiva la posizione automatica. Sul Web GPS
e notifiche richiedono due gesti separati perché il browser consente di aprire
ciascun prompt di permesso solo dopo un'azione dell'utente; Android mantiene
l'ordine GPS → notifiche.

Le preferenze `Allerte` e `Avvisi` sono entrambe attive per impostazione
predefinita su Web e Android. `Allerte` rende la registrazione eleggibile agli
invii ufficiali regionali e non è una sottoscrizione comunale. Gli `Avvisi`
meteo locali usano una pipeline separata, conservativa e comunale. Android è
ammesso soltanto con una release Play riconosciuta e licenziata; il Web usa il
proprio App ID attestato. Il valore operativo `200` è la dimensione dei lotti
Firestore/FCM, non un tetto al numero complessivo di registrazioni, e non
sostituisce i gate App Check, versione e preferenza. Le allerte mostrate dentro
l'app restano visibili indipendentemente dalle preferenze push.

Il fix preciso viene inviato soltanto nel body HTTPS della route App Check
dedicata e viene risolto subito contro confini ISTAT e localita IRDAT. Firestore
conserva Comune/localita canonici, orario e accuratezza, ma non latitudine o
longitudine GPS. Senza il permesso in background gli Avvisi automatici
falliscono chiusi quando l'evidenza scade; le Allerte ufficiali regionali non
dipendono da questo target.

## Web e Android Play

In produzione il browser usa una base API HTTPS assoluta e chiama direttamente
Cloud Run: Cloudflare Pages serve soltanto gli asset statici. In sviluppo Vite
mantiene il proxy relativo `/api`. La release Android incorpora a sua volta
una base HTTPS esplicita, verificata dal gate AAB insieme al worker nativo.

Nella release Android corrente:

- package: `com.meteofriul.app`;
- orientamento: solo verticale;
- localizzazione: one-shot in primo piano; geofence e WorkManager in background
  soltanto dopo il consenso separato `Consenti sempre`, senza servizio GPS
  permanente;
- splash screen: sfondo Blu Friuli e icona centrale;
- link Ko-fi: aperto esternamente;
- `Segnala`: App Check Debug soltanto nel preflight locale; Play Integrity nella
  release;
- registrazione push: token FCM nativo protetto da App Check/Play Integrity e
  ammesso soltanto per identità Play consentite;
- allerte ufficiali push: implementate con modalità fail-closed
  `off`/`dry_run`/`send`;
- avvisi locali: pipeline meteo separata e deduplicata in modalità `send`, con
  sorgenti ICON e comportamento fail-closed quando manca l'evidenza di
  località richiesta; log sanitizzati con TTL di 14 giorni;
- sintesi mattutina: notifica quotidiana deduplicata alle 07:30
  `Europe/Rome`, con deep link al Bollettino;
- release R8: `minifyEnabled` e `shrinkResources` attivi, profilo ottimizzato e
  `mapping.txt` verificato e archiviato dal gate Play;
- debug WebView: ammesso esclusivamente nel preflight owner e disattivato nella
  release;
- firma e distribuzione Play: configurate; la AAB `0.1.8` è stata accettata nel
  test interno e l'upload resta sempre un'azione esplicita.

Il runtime Web pubblicato usa:

- onboarding in due passaggi espliciti, prima GPS e poi notifiche;
- Firebase Cloud Messaging tramite Firebase Installation ID (FID) e service
  worker locale `/firebase-messaging-sw.js`;
- Firebase App Check con reCAPTCHA Enterprise;
- `Segnala` e mutazioni push abilitate soltanto quando App Check Web è
  configurato nella build e l'App ID Web è autorizzato dal backend;
- preferenze e semantica degli avvisi uguali all'APK.

La chiave pubblica VAPID è stata generata ed è versionata nella configurazione
di produzione; `VITE_FIREBASE_VAPID_KEY` consente un override locale esplicito.
Il codice Web non inizializza
Analytics. La lettura delle segnalazioni community resta pubblica; creazione,
conferma, annullamento, flag di moderazione e registrazione/revoca push sono
fail-closed senza un token App Check valido. La `0.1.8` pubblica è stata
verificata con service worker, registrazione push e API HTTPS correnti.

Le segnalazioni Territorio sono UGC strutturati ed effimeri: otto fenomeni
predefiniti, nessun testo, foto, profilo o nome, posizione pubblica sul Comune
canonico e scadenza di 60 minuti. Il client permette di segnalare il contenuto e
di nascondere localmente una fonte anonima fino al rinnovo della sua `sourceKey`
opaca giornaliera, comunque per non piu' di 24 ore. La chiave genera sul
dispositivo uno pseudonimo friulano amichevole e non espone identificatori
interni. Il `client_id` casuale nasce e resta memorizzato localmente, viene
trasmesso soltanto con le mutazioni e il backend ne conserva chiavi/hash
pseudonimi scoped: non e' un account o una registrazione pubblica del dispositivo,
ma non va descritto come assenza totale di identificatori. Report e fonte interna
scadono dopo 60 minuti, cooldown dopo 45 minuti, conferme entro la scadenza
dell'ultimo report attivo del gruppo, contatori antiabuso entro 2 ore e flag o
blocchi amministrativi eventuali entro 24 ore. La cancellazione fisica TTL
Firestore e' asincrona. Ogni flag nasconde subito il contenuto al segnalante e
crea un record privato temporaneo; non esiste un hide globale automatico basato
sul numero di flag. Un operatore conserva uno strumento privato per un'eventuale
rimozione o blocco temporaneo. Per la prima beta non sono richiesti ne' attivi
job, scheduler o email automatiche di moderazione. Il gate completo e' in
`docs/operations/COMMUNITY_MODERATION_GATE.md`; l'handoff privacy/Data Safety
e' in `docs/operations/COMMUNITY_PRIVACY_DATA_SAFETY_HANDOFF.md`.

Il rango personale e' separato dal feed pubblico effimero. Il backend conserva
un riepilogo pseudonimo per 365 giorni dall'ultima convalida o revoca e
assegnazioni idempotenti per episodio per 365 giorni dal relativo evento:
nessun `client_id` grezzo e nessun punto sono
pubblicati. Un punto va soltanto all'autore dopo corroborazione indipendente;
`Tutto tranquillo` e i votanti sono esclusi, con cap di tre punti al giorno
`Europe/Rome`. Questo nuovo trattamento riapre il gate privacy/Data Safety e
richiede due ulteriori policy TTL `ACTIVE` prima di un rilascio ufficiale.

Le registrazioni push supportano Android e Web/PWA. Il backend opera in modalità
`play_beta`, con App ID separati, generazione `play-beta-v1`, versioni Android
ammesse fino a `0.1.8+300025` e lotti Firestore/FCM da 200 elementi, senza un
tetto complessivo implicito. Il job degli Avvisi locali gira ogni ora, quello
delle Allerte ufficiali ogni due ore e la Sintesi mattutina ogni giorno alle
07:30, sempre nel fuso `Europe/Rome`.
La consegna FCM e il tap verso il Bollettino sono stati verificati con Android
in primo piano, in background e con processo normalmente chiuso, oltre che sul
Web. Un vero `Forza arresto` Android blocca invece FCM finché l'app non viene
riaperta, come previsto dal sistema operativo. Build HTTPS e test E2E restano
gate obbligatori per qualunque nuova release o modifica alla consegna.

Gli aggiornamenti sullo stesso telefono si installano con `adb install -r`,
così da preservare dati applicativi e ID installazione. Una disinstallazione o
la cancellazione dei dati genera un nuovo ID: prima di una nuova registrazione
va rimossa manualmente dal backend la precedente installazione owner.

Le allerte ufficiali della Protezione Civile FVG usano una cache regionale
separata da meteo e bollettino comunali: restano immediatamente visibili dopo un
avvio a freddo o un cambio località fino alla scadenza ufficiale, anche durante
un errore temporaneo delle fonti. Solo una scadenza o una conferma regionale di
assenza allerta può rimuoverle.

Il provider App Check Play Integrity è stato validato attraverso la build
firmata `0.1.8` distribuita nel test interno Google Play. I token Debug sono
individuali per dispositivo e non devono essere salvati nel repository,
nell'APK, nei documenti o negli screenshot.

## Architettura

La [mappa corrente dell'app e dei flussi](docs/operations/APP_SYSTEM_MAP_20261125.md)
collega tab, pagine, API, risorse cloud, cache e job; l'[inventario dei job](docs/operations/JOBS_INVENTORY.md)
e il [verbale del 25 novembre](docs/operations/JOBS_READONLY_AUDIT_20261125.md)
separano pianificazione ed esiti osservati.

```text
frontend/                React 19, Vite 8, UI web e wrapper Capacitor
frontend/src/            schermate, dominio, servizi, testi e dati condivisi
frontend/android/        wrapper Android: release e varianti pilota
android/launcher-assets/ sorgenti grafiche e inventari delle icone Android
backend/                 API modulare FastAPI, fonti e persistenza
contracts/               fixture e invarianti dei contratti runtime
scripts/                 avvio locale, export dati e guardrail di rilascio
firebase.json            Hosting, SPA e rewrite /api
```

Le fonti originali e le lavorazioni editoriali recuperate per Scopri sono
raccolte nell'[archivio Scopri](docs/archive/scopri/README.md), separato dal
runtime. L'indice e i checksum sono versionabili; i materiali originali sono
locali ed esclusi da Git, da includere esplicitamente nei backup del progetto.

Flusso web principale previsto:

```text
Browser -> Cloudflare Pages (asset statici)
Browser -> Cloud Run API -> fonti/cache/Firestore/Firebase
```

Il backend UI3 è autonomo dal monolite storico. La persistenza community in
produzione è fail-closed: non degrada silenziosamente su memoria locale. Le
allerte conservano l'ultimo stato confermato ancora valido e dichiarano sempre
fonte e modalità, senza trasformare un errore in una falsa assenza.

### Codice condiviso e possibilità futura iPhone

Ricognizione documentale del **27 ottobre 2026**, sui sorgenti `08af2032`.
**Android e Web restano le priorità.** Una futura app iPhone è una possibilità
da mantenere percorribile, senza avviarne ora lo sviluppo o fissare una
scadenza. Questa mappa identifica i punti da conservare e quelli da adattare
soltanto se il proprietario deciderà di iniziare quel lavoro.

Il frontend comune usa React/Vite e Capacitor `8.5.1`. La build produce i file
Web che Capacitor include nel wrapper Android; Gradle genera APK/AAB. Restano
validi i comandi e i guardrail esistenti: in particolare il builder Play
gestisce già preparazione degli asset e sincronizzazione prevista, senza
richiedere un `android:sync` manuale prima del suo avvio.

"Già condiviso" indica codice e regole riutilizzati dal prodotto attuale.
La compatibilità nativa iOS dovrà essere verificata separatamente: oggi
`frontend/ios/` e la dipendenza `@capacitor/ios` non sono presenti.

| Area | Già condiviso | Specifico Android oggi | Necessario per iPhone, se e quando si avvierà il lavoro |
| --- | --- | --- | --- |
| **API e dati** | Servizi HTTP, contratti dei dati, logica di dominio e cache; stesso backend per le informazioni del prodotto. | Selezione dell'indirizzo HTTPS nativo tramite `VITE_ANDROID_API_BASE`; origine del contenitore autorizzata dal backend come `https://localhost`. | Definire un profilo di indirizzi nativi iOS e l'origine esatta da autorizzare nel backend. Il percorso `/api` del browser e le estensioni CORS attuali, limitate a HTTPS, non attestano il supporto iOS. Conservare validazione degli indirizzi e controlli sulle origini. |
| **Posizione** | Scelta manuale della località, risoluzione geografica, controlli di qualità e distinzione tra posizione del telefono e Comune mostrato; acquisizione browser separata. | L'adapter del plugin standard Geolocation è abilitato solo per Android; sono presenti anche il bridge `MeteoAndroid` e codice nativo dedicato al background. | Collegare e verificare l'acquisizione in primo piano, i permessi Apple e i casi di rifiuto o revoca, conservando la scelta manuale. Valutare separatamente l'eventuale background: non è un requisito per la prima prova di compilazione. |
| **Notifiche** | Preferenze, contenuti degli avvisi e destinazioni nell'app; percorso Web con Firebase Messaging e service worker. | Adapter push nativo, canali Android, impostazioni di sistema e token FCM. Client di registrazione, contratto e invio backend distinguono oggi soltanto `android` e `web`. | Progettare registrazione e consegna iOS, permessi e apertura dell'app. Il plugin standard restituisce un token APNs su iOS: va scelta e verificata l'integrazione con FCM/APNs, estendendo esplicitamente il contratto backend senza trattare iOS come Android. |
| **Firebase e protezioni** | Servizi backend Firebase/Firestore e verifica server dei token App Check; sul Web sono presenti SDK Firebase e App Check con reCAPTCHA Enterprise. | Plugin nativo App Check e provider Play Integrity per la release; configurazione Firebase Android dedicata. | Registrare/configurare l'app Apple, scegliere e integrare il provider App Check nativo e autorizzare la sua identità nel backend. L'adapter nativo non Android e l'allowlist backend oggi non implementano iOS. Mantenere il rifiuto delle richieste non valide e le regole di privacy. |

Riferimenti verificati nei sorgenti:

- API: [selezione client](frontend/src/services/apiConfig.js) e
  [origini autorizzate dal backend](backend/app/main.py).
- Posizione: [orchestrazione](frontend/src/services/deviceLocation.js),
  [adapter Capacitor](frontend/src/services/capacitorLocationAdapter.js),
  [bridge Android](frontend/src/services/nativeLocationAdapter.js) e
  [background](frontend/src/services/backgroundLocationAdapter.js).
- Notifiche: [adapter nativo](frontend/src/services/nativePushAdapter.js),
  [registrazione client](frontend/src/services/pushDeviceRegistration.js),
  [percorso Web](frontend/src/services/firebaseWebMessaging.js),
  [contratto backend](backend/app/contracts/push.py) e
  [invio](backend/app/push/fcm.py).
- Firebase: [adapter App Check](frontend/src/services/firebaseAppCheckAdapter.js),
  [provider Web](frontend/src/services/firebaseWebAppCheck.js),
  [plugin Android](frontend/android/app/src/main/java/com/meteofriul/app/MeteoFirebaseAppCheckPlugin.java)
  e [verifica server](backend/app/infrastructure/app_check.py).

Per mantenere aperta questa strada, le nuove funzioni possono continuare a
condividere schermate e regole di prodotto, lasciando le differenze del
telefono negli adapter e nei progetti nativi. Si aggiorna questa mappa quando
un intervento modifica uno dei confini sopra; non occorre spostare cartelle,
duplicare le quattro sezioni, installare dipendenze Apple o introdurre
astrazioni preventive. Landing e pannello restano progetti esterni,
coordinati attraverso collegamenti pubblici e contratti API esistenti.

Un'eventuale prima prova iOS richiederà una decisione separata: ambiente Mac
con Xcode compatibile, pacchetto Capacitor iOS allineato, wrapper e profilo
di compilazione dedicati, poi verifica nel simulatore e su iPhone. Le versioni
richieste andranno ricontrollate allora. Compilazione, completezza delle
funzioni native e pubblicazione sono traguardi distinti. I riferimenti
ufficiali per quel futuro lavoro sono [Capacitor iOS](https://capacitorjs.com/docs/ios),
[Geolocation](https://capacitorjs.com/docs/apis/geolocation),
[notifiche native](https://capacitorjs.com/docs/apis/push-notifications),
[Firebase Messaging Apple](https://firebase.google.com/docs/cloud-messaging/ios/get-started)
e [App Check Apple](https://firebase.google.com/docs/app-check/ios/app-attest-provider).

L'accesso da Safari o da Aggiungi a Home resta il percorso Web/PWA, con la
propria verifica su iPhone reale secondo il
[runbook di parità Web/Android](docs/operations/WEB_ANDROID_RELEASE_PARITY.md).
Questo aggiornamento documentale non attesta prove iOS, non cambia la
qualificazione delle AAB esistenti e lascia invariati build, permessi,
protezioni e servizi remoti. I dossier architetturali datati restano evidenze
del rispettivo stato storico.

## Sviluppo locale

Prerequisiti:

- Node.js `22.17.1`;
- npm `10.9.2`;
- Python `3.13`;
- PowerShell su Windows;
- Android Studio con JBR 21 soltanto per il wrapper Android.

Preparazione iniziale:

```powershell
python -m venv backend\venv
backend\venv\Scripts\python.exe -m pip install -r backend\requirements-dev.txt
npm --prefix frontend ci
```

Avvio tecnico ordinario dalla radice del repository:

```powershell
.\scripts\start-dev.ps1 -Restart
```

Servizi avviati:

- frontend Vite: `http://localhost:5173`;
- API UI3: `http://127.0.0.1:8002`;
- health API: `http://127.0.0.1:8002/healthz`.

Comandi utili:

```powershell
.\scripts\start-dev.ps1 -CheckOnly
.\scripts\start-dev.ps1 -Stop
```

Questo launcher è autonomo e non cerca più backend o repository storici in
cartelle adiacenti. Serve ai test tecnici ordinari; non rappresenta la variante
pilota.

Per vedere e validare la app pilota usare invece esclusivamente:

```powershell
.\scripts\start-local-weather-pilot.ps1 -WeatherCloud
```

Se la toolchain richiesta è estratta in una directory utente separata, indicarla
esplicitamente senza cambiare l'installazione globale o il PATH permanente:

```powershell
$pilotNode = Join-Path $env:LOCALAPPDATA "MeteoFriul\toolchains\node-v22.17.1-win-x64"
.\scripts\start-local-weather-pilot.ps1 -WeatherCloud -NodeDirectory $pilotNode -CheckOnly
.\scripts\start-local-weather-pilot.ps1 -WeatherCloud -NodeDirectory $pilotNode
```

`-NodeDirectory` richiede Node e npm nelle versioni di `frontend/package.json`;
un percorso esplicito non valido blocca l'avvio, senza fallback globale. Il PATH
selezionato vale soltanto per il frontend e i suoi figli. Per riavviare il
frontend posseduto aggiungere `-RestartFrontend`; per fermare la preview usare
`.\scripts\start-local-weather-pilot.ps1 -Stop`, anche senza la toolchain.

La pilota è esposta su `http://127.0.0.1:5174/`. Se il reader cloud non è
disponibile, il launcher può usare uno snapshot locale soltanto con un
`-WeatherTestNow` esplicito e compatibile con la finestra dichiarata dallo
snapshot. `STARTUP_PROMPT.md` contiene la procedura breve e il percorso
canonico del progetto.

Il runtime normale usa il flag assente oppure `?uiV3=0`. `?uiV3=1` sostituisce
soltanto la Home con il laboratorio dimostrativo e non va usato per validare i
dati reali.

## Test e qualità

Frontend:

```powershell
Push-Location frontend
npm test
npm run lint
Remove-Item Env:VITE_ANDROID_API_BASE -ErrorAction SilentlyContinue
$env:VITE_API_BASE = "/api"
npm run build
Pop-Location
```

Backend:

```powershell
Push-Location backend
.\venv\Scripts\python.exe -m unittest discover -s tests -v
.\venv\Scripts\python.exe -m compileall -q app
Pop-Location
```

Guardrail dello strumento di preview Hosting:

```powershell
.\scripts\deploy-hosting-preview-rest.contract.tests.ps1
.\scripts\deploy-hosting-preview-rest.tests.ps1
```

La CI esegue test, lint e build frontend; test e compilazione backend; test del
tool di preview Hosting. La compilazione Gradle Android resta un controllo
locale descritto nel runbook del pilot.

## Build e rilascio: web e Android restano separati

`npm run build` e `npm run build:android` scrivono entrambi in `frontend/dist`.
Non distribuire mai sul web un `dist` generato in modalità Android.

Per una build web locale, `VITE_API_BASE` resta `/api`. La build Cloudflare
deve invece ricevere come `VITE_API_BASE` l'URL HTTPS assoluto della revisione
Cloud Run approvata, comprensivo di `/api`; `VITE_ANDROID_API_BASE` non deve
essere presente nell'ambiente Web. Il valore incorporato va verificato nel
bundle prima di collegare il dominio pubblico.

Il deploy di produzione non va eseguito direttamente da `frontend/dist`. Usare
il comando fail-closed, che costruisce in una cartella temporanea, verifica il
binding nel bundle e controlla l'account Wrangler prima di pubblicare:

```powershell
.\scripts\deploy-cloudflare-app.ps1 `
  -ApiBase "https://<TAG>---<SERVIZIO>-<HASH>.a.run.app/api" `
  -ExpectedRevision "meteofriul-api-<SCOPO>-<COMMIT7>" `
  -ExpectedBackendCommit "<COMMIT_BACKEND_40>"
```

Il comando rifiuta `/api`, endpoint Cloud Run non tagged, variabili Android
presenti nella build Web, worktree non committati e account Cloudflare diversi
da quello Meteo Friûl. Prima della build risolve realmente il tag tramite
Google Cloud, verifica revisione attesa, commit backend identificato nel nome,
stato `Ready`, digest dell'immagine e `/api/healthz`; ripete il controllo prima
e dopo il deploy per intercettare spostamenti del tag durante la procedura. Un
deploy reale richiede inoltre che `HEAD` coincida con il branch remoto.
`-BuildOnly` esegue i controlli Cloud Run e del bundle senza pubblicare.

La parità Web richiede inoltre le variabili pubbliche `VITE_FIREBASE_*`
documentate in `frontend/.env.example`. App Check usa la site key reCAPTCHA
Enterprise; FCM Web richiede anche `VITE_FIREBASE_VAPID_KEY`. La chiave VAPID è
configurazione pubblica del bundle, non una credenziale server, ed è versionata
nella configurazione di produzione. Una build incompleta deve restare fail-closed e
mostrare la funzione come non configurata.

La mappa `Territorio` della sola pilota usa CARTO Positron quando la build
riceve `VITE_TERRITORY_CARTO_API_KEY`; senza chiave, o al primo errore di
caricamento delle tessere CARTO, conserva OpenStreetMap come fallback senza
rimontare Leaflet. La chiave CARTO è client-side e deve essere limitata e
monitorata. Le tessere sono richieste direttamente al provider: non introdurre
proxy/cache server, cache applicative o pacchetti offline. Le attribuzioni
CARTO e OpenStreetMap restano visibili sulla mappa.

Per la build Android locale della pilota, configurare la chiave in
`frontend/.env.android-local-pilot.local`. Vite compila quella variante con
la modalità `android-local-pilot`, quindi il file della pilota Web
`frontend/.env.local-pilot.local` non viene caricato automaticamente.

Nella pilota Web, il meteo FVG continua a usare il data-plane autonomo. Le
località italiane esplicitamente fuori FVG usano invece il prefisso Vite
dedicato `/__national-weather-api`, inoltrato all'API Cloud ordinaria senza
l'header della pilota. Il target predefinito è la revisione tagged pubblica
usata dall'app; per un collaudo controllato può essere sostituito con
`VITE_NATIONAL_WEATHER_PROXY_TARGET`, che deve essere una sola origine HTTPS
senza path, query o credenziali. La pilota Android usa direttamente
`VITE_ANDROID_API_BASE`. Questa selezione è preventiva e non introduce fallback
automatici tra provider.

`VITE_TERRITORY_BASEMAP_URL` permette un futuro provider alternativo e ha
precedenza sulla chiave CARTO. Prima di attivare CARTO in produzione vanno
verificati con la chiave reale gli header di cache, le restrizioni Web/Android
e l'assenza di watermark: una risposta grafica con chiave invalida potrebbe
non generare `tileerror` e quindi non attivare il fallback automatico.

Per il solo preflight debug owner, `VITE_ANDROID_API_BASE` deve essere l'URL
HTTPS tagged approvato. Su questa postazione Codex deve eseguire
`npm run android:sync` e Gradle direttamente fuori dal sandbox per evitare i
falsi `EPERM` Windows su `frontend/dist`. Il preflight non e' distribuibile e
non dimostra Play Integrity. La procedura completa e il fallback unico sono in
`ANDROID_PILOT_RUNBOOK.md`.

Per i tester usare esclusivamente il candidato AAB protetto di Google Play,
senza eseguire prima un `android:sync` manuale:

```powershell
pwsh -NoProfile -File .\scripts\build-play-aab.ps1 `
  -ApiBase "https://<TAG>---<SERVIZIO>-<HASH>.a.run.app/api" `
  -CommunityApiBase "https://meteofriul-community-49007668366.europe-west1.run.app/api" `
  -ExpectedRevision "meteofriul-api-<SCOPO>-<COMMIT7>" `
  -ExpectedBackendCommit "<COMMIT_BACKEND_40>" `
  -ExpectedLatestPlayVersionCode <ULTIMO_VERSION_CODE_PLAY_O_0> `
  -BundletoolPath "C:\secure\bundletool-all.jar" `
  -ExpectedBundletoolSha256 "<SHA256_BUNDLETOOL_ATTESO>" `
  -ExpectedUploadCertificateSha256 "<SHA256_UPLOAD_KEY>"
```

La build protetta richiede PowerShell 7 e il supporto
`ConvertFrom-Json -DateKind`; Windows PowerShell 5.1 viene rifiutato prima dei
preflight. Lo script Play costruisce gli asset in `%TEMP%`, incorpora e verifica
separatamente l'API meteo generale e l'API Community ufficiale, mantiene
allineati React e worker nativo dove previsto, verifica tag–revisione–commit,
firma e identita', riserva la versione nel ledger append-only e archivia AAB e
manifesto senza upload automatico. Firebase App Distribution e
`build-private-test-apk.ps1` sono congelati come storico e non sono un canale
tester corrente.

Il gate Community combina un read-back LIVE fresco, nel quale le collection
vuote sono ammesse, con evidenza storica LIVE aggregata e append-only che deve
coprire tutte le dieci collection. I due producer temporanei, il recorder
esplicito e la sequenza seed -> recorder -> cleanup sono documentati in
`release-history/firestore-community-ttl/README.md`; non si assumono report
reali e nessun producer viene eseguito durante la build AAB.
La policy della collection digest puo' restare attiva e vuota come contingenza
dormiente: non prova ne' richiede un job. La build verifica invece il contratto
effimero dell'API pubblica prima della compilazione e prima della copia
dell'artefatto: otto tipi chiusi, Comuni canonici, TTL di 60 minuti, posizione
zonale e nessun identificatore interno o contenuto libero nelle risposte. Dettagli e
diagnostica sono in
`ANDROID_PILOT_RUNBOOK.md` e
`docs/operations/COMMUNITY_MODERATION_GATE.md`.

I rilasci web seguono sempre questa sequenza:

1. commit pulito, inviato al remoto e CI verde;
2. revisione Cloud Run nominata con il commit backend, tagged a 0% traffico e
   collaudata direttamente;
3. risoluzione automatica del tag, revisione `Ready`, digest e health coerenti;
4. build web verificata con lo stesso endpoint assoluto;
5. nuova verifica del tag subito prima del deploy Cloudflare Pages;
6. smoke test di dati, GPS, App Check, `Segnala` e service worker;
7. collegamento di `meteofriul.app` soltanto dopo esito verde;
8. verifica finale del tag, smoke test sul dominio e rollback disponibile.

## Fonti, crediti e privacy

La schermata `Fonti e crediti` collega le principali fonti e licenze: ARPA
FVG-OSMER, Protezione Civile FVG, Open-Meteo, CAMS, Radar-DPC, OpenStreetMap,
NASA, Ostermann e le principali librerie open source.

Restano attività aperte prima di una distribuzione pubblica più ampia:

- pubblicare sulla futura landing il catalogo pubblico completo dei crediti
  delle 215 fotografie comunali già censite nel progetto;
- definire un contatto per rettifiche e richieste di rimozione;
- verificare autorizzazione e provenienza delle immagini Eventi e Webcam;
- verificare e documentare i termini d'uso delle osservazioni recenti e delle
  webcam OSMER, richiedendo un chiarimento scritto se i termini non coprono il
  riuso previsto;
- pubblicare privacy, crediti e disclaimer nella futura landing.

Un link o un'attribuzione non sostituiscono un'autorizzazione quando una fonte
o un'immagine è soggetta a condizioni ulteriori.

## Documentazione operativa

### Runtime e operazioni

- [Mappa completa dell'app e dei flussi](docs/operations/APP_SYSTEM_MAP_20261125.md):
  pagine, servizi, dati, API, cache, job e confini Web/Android sul `main`
  del 25 novembre 2026.
- [Inventario dei job](docs/operations/JOBS_INVENTORY.md): scopo,
  pianificazioni, dipendenze e ragioni delle scelte; [audit operativo](docs/operations/JOBS_READONLY_AUDIT_20261125.md)
  per gli esiti cloud osservati e i limiti del controllo.
- [API UI3](backend/README.md): avvio, route, fonti, Firestore, App Check e test.
- [Osservazioni test chiuso Google Play](docs/operations/PLAY_CLOSED_BETA_OBSERVATIONS.md):
  problemi rilevati e miglioramenti da pianificare durante la beta Alpha.
- [Runbook pilot owner Android/Web](ANDROID_PILOT_RUNBOOK.md): target ammessi,
  matrici di prova, build e gestione delle attestazioni.
- [Wrapper Android](frontend/android/README-PILOT.md): identità, runtime e
  configurazione esclusa dal repository.
- [Hardening Android 0.1.8](docs/operations/ANDROID_0.1.8_TECHNICAL_HARDENING.md):
  obiettivi, gate e stato del lavoro R8.
- [Audit R8 Android 0.1.8](docs/operations/ANDROID_0.1.8_R8_AUDIT.md):
  mappatura nativa, refactoring, prove e artefatti di deoffuscazione.
- [Architettura CSS](CSS_ARCHITECTURE.md): layer, ownership e naming.
- [Contratto API Live](contracts/runtime-api/v1/live/README.md): fixture e
  invarianti delle risposte Territorio.
- [Contratto località](contracts/runtime-api/v1/location/README.md): ricerca e
  reverse geocoding.
- [Runbook del cutover web](PRODUCTION_CUTOVER_RUNBOOK.md): baseline storica,
  rollback e criteri di smoke test; non è lo stato live corrente.
- [Audit automazioni](PRODUCTION_AUTOMATION_AUDIT.md): fotografia operativa
  datata 11 agosto, da riverificare dopo la stabilizzazione.

### Contenuti e asset

- [Contratto Almanacco e Scopri](ALMANAC_DISCOVER_CONTENT_CONTRACT.md).
- [Asset launcher Android](android/launcher-assets/README.md).
- [Asset astronomici](frontend/public/astronomy/README.md).
- [Foto e stemmi comunali](frontend/public/municipalities/README.md).
- [Archivio Ostermann](scripts/data/ostermann-proverbs-1876/README.md).
- [Profili dei santi](scripts/data/saint-profiles/README.md).

Gli altri file `*_AUDIT.md`, i piani di migrazione e i documenti di importazione
sono evidenze datate del percorso di sviluppo. Non devono essere interpretati
come descrizione dello stato corrente senza una nuova verifica.

## Lavoro ancora aperto

- completare privacy/Data Safety e ottenere verdi i gate effimeri e TTL della
  Community, senza attivare il digest dormiente;
- custodire la upload key Play, mantenere aggiornate le dichiarazioni manuali e
  completare le evidenze richieste dalla Play Console;
- decidere e collaudare separatamente qualunque estensione del test Play oltre
  il telefono owner, senza confonderla con un rollout pubblico;
- mantenere l'osservazione delle soglie Open-Meteo e del comportamento
  geofence/WorkManager durante il closed test;
- consolidare coordinate, health e autorizzazioni del catalogo Webcam prima di
  ampliarlo o aggiungere una mappa;
- affrontare edge-to-edge e large-screen in cicli separati dalla pipeline R8;
- completare i gate di fonti, crediti, privacy e contatti.

## Regole di contribuzione

- Leggere e rispettare [AGENTS.md](AGENTS.md) prima di iniziare un intervento.
- Non committare `google-services.json`, keystore, password, token App Check
  Debug, token FCM o Firebase Installation ID. Le chiavi pubbliche di build
  Firebase/reCAPTCHA/VAPID non sostituiscono mai credenziali server.
- Non includere coordinate GPS precise nei log o nei documenti di test.
- Non mascherare un errore di fonte con dati vuoti o attribuzioni diverse.
- Conservare attribuzioni e collegamenti alle fonti nei cambi di UI.
- Tenere separati build web, build Android e deploy backend.
- Partire dal `main` verificato con un ramo dedicato al workstream; più build
  dello stesso lavoro restano sullo stesso ramo.
- Eseguire i controlli pertinenti e promuovere su `main` soltanto dopo la
  verifica, tramite pull request oppure avanzamento esplicitamente autorizzato.
- Prima di una promozione importante, verificare se le affermazioni di stato di
  questo README richiedono un aggiornamento.
