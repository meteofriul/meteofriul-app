# Preparazione AAB 0.1.15 / 300039 — 30 novembre 2026

## Perimetro e stato

Il proprietario ha autorizzato la generazione e il caricamento della AAB
0.1.15/300039 **nel solo test interno Play**. Il test sul telefono è stato
eseguito dopo l'aggiornamento tramite Play; promozione in produzione e pubblicazione Web sono
azioni distinte. Il builder protetto ha creato riserva, AAB e manifesto il 30
novembre. La [release 300039](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4700755128382710882/releases/22/details)
è **disponibile per i tester interni** dal 30 novembre alle 20:03. La
produzione non è stata modificata. **Collaudo sul telefono: FAIL.** La scheda
Meteo della 300039 svuota l'interfaccia; questa AAB non va promossa.

Il ramo `codex/android-0.1.15-300039-events` deriva da `origin/main`
`ca9f4bdfe871569760e3948d27d3382fa725bba6` e riprende i due commit del
ramo Eventi `ed8ed21a` e `0901b529`. Contiene la scelta persistente del raggio
5–50 km nelle Impostazioni, usata per Eventi e anteprima Home; Oggi, Weekend e
Prossimi ordinano le schede per distanza nota crescente, conservando la
rilevanza a parità. Mercati e il suo ramo non sono stati modificati. Nessun
codice di backend o job entra nella candidata.

## Versione e registro

Lettura diretta della [Console Play](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/releases/overview)
del 30 novembre: massimo caricato **300038**. La 300038 è disponibile per i
tester interni dal 26 ottobre ed è [in produzione](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/tracks/4697360122570839691/releases/4/details)
dal 27 ottobre. Questa osservazione corregge i rapporti precedenti che la
indicavano ancora soltanto nel test interno. Il ledger di `main` arrivava a
300036; nel ramo release sono stati riportati senza modifica i sei record
immutabili 300037/300038 dal vecchio ramo release. Audit: **63 record, PASS**.
Il controllo `Assert-PlayCandidateVersion` accetta 0.1.15/300039, con minimo
esclusivo 300038. Nessun record successivo è nella cronologia privata. Nel
Gradle del nuovo ramo `versionCode` è 300039 e `versionName` è 0.1.15; la
riserva è stata creata dal builder e il codice 300039 è ora consumato.

## Preflight completato

- Checkout canonico pulito secondo il controllo di struttura; ramo Mercati
  conservato. Dipendenze installate con `npm ci --offline` in una directory
  fisica; lockfile identico al precedente checkout release. Il controllo di
  versione frontend/Android passa.
- Build Vite Android preliminare in una directory unica del temporaneo:
  2.124 moduli trasformati, import riusciti, binding della API tagged e di
  Community verificato, Carto e attribuzioni presenti. Il warning sulla
  dimensione del chunk è quello già noto e non blocca la build.
- Tag `play-b6fbe4d` letto in Cloud Run: punta ancora a
  `meteofriul-api-00251-jow`, digest `sha256:5522b4cf…`, commit sorgente
  originale `e180b87a…` con attestazione esistente. Preflight API read-only e
  `/healthz` **PASS**. Le revisioni più recenti del servizio non cambiano il
  tag usato dalla release.
- Configurazione Firebase ufficiale per `com.meteofriul.app`, SDK Android 36,
  JBR 21 e bundletool 1.18.3 con SHA-256 atteso verificati. La chiave privata
  è stata letta solo per confrontare il fingerprint del certificato upload con
  l'ultima accettazione Play: **coincide**; nessuna credenziale è nel ramo.
- Suite frontend: **5.116 test passati, 13 saltati**; lint PASS; 9 controlli
  release guard PASS; contratti R8 PASS; 43 asserzioni della configurazione
  nativa PASS. I test locali usano Node 24/npm 11, mentre il progetto prescrive
  Node 22.17.1/npm 10.9.2; la [CI della PR](https://github.com/meteofriul/meteofriul-app/actions/runs/46474950997)
  è verde con la toolchain prevista.
- TTL push: il primo tentativo del builder si è fermato **prima della riserva**
  perché il set di digest dei job mattutino e serale era superato. Un nuovo
  set append-only, con digest e provenienza Cloud Build verificati, ha chiuso
  quel gate; il precedente rimane intatto.
- TTL Community: il secondo tentativo si è fermato **prima della riserva**
  perché l'evidenza storica aveva più di 30 giorni. Le dieci collection live
  erano vuote. I due tool QA previsti dal runbook hanno creato dieci campioni
  privati temporanei, ne hanno verificato la non pubblicazione e li hanno
  rimossi. L'evidenza aggregata
  `20261130T173129657Z-community-ttl.evidence.json` è stata attestata in Cloud
  Logging e registrata append-only; test del validator e dell'audit PASS. Il
  controllo live dopo la pulizia ha trovato **zero documenti** nelle dieci
  collection, `ready=true` e nessun problema bloccante. L'assenza di campioni
  recenti dopo la pulizia è attesa; l'evidenza storica fresca copre quel caso.

Nel worktree nuovo mancava il file Gradle generato da Capacitor
`cordova.variables.gradle`: `npx cap update android` ha ricreato i file
ignorati, senza modificare Gradle tracciato. Il contratto completo del
builder è poi passato. Nessuna sincronizzazione Android manuale è stata
eseguita prima del builder; la build protetta è stata avviata fuori sandbox.

## Build e artefatti

- Sorgente pubblicata: `75849c12aadcfb8839bf4f2cf8b93239ef9ca751`,
  [CI verde](https://github.com/meteofriul/meteofriul-app/actions/runs/46474950997).
- Gradle `bundleRelease`: **BUILD SUCCESSFUL**, 294 task, 2 minuti e 47 secondi.
  Il builder ha verificato bundle, firma, `com.meteofriul.app`, versione,
  configurazione Capacitor, plugin, risorsa Cordova `xml/config`, binding API,
  Firebase, R8 e mapping.
- AAB archiviata localmente:
  `release-artifacts/android-play/meteofriul-300039-0.1.15.aab`, SHA-256
  `1a2a3cebfeca2ba172d4be19e262b8744db2be0ebbc84d95ffa5d82befaa7d5f`.
  Mapping R8 SHA-256
  `1578fd6e78e3f27ea18a568673e571bf6e602f88a7d9bf349a1f34300307e6ff`.
  Riserva e manifesto sono in `release-history/android-play/`.
- Bundletool 1.18.3 SHA-256
  `a099cfa1543f55593bc2ed16a70a7c67fe54b1747bb7301f37fdfd6d91028e29`;
  certificato upload SHA-256
  `338c051587d62cdad6f9bd38eaa1e793d3da2d6c30c4270f8450a93a6ecec3b4`,
  coerente con l'ultima AAB accettata da Play.
- Il builder segnala simboli nativi separati non disponibili per librerie
  transitive. Il mapping Java/Kotlin R8 è conservato e Play lo mostra allegato
  alla AAB; l'anteprima 300039 ha un avviso non bloccante sui simboli di debug
  nativi mancanti.

## Accettazione Play e controlli aperti

Il proprietario ha caricato la AAB nel canale di test interno. Play l'ha
registrata nella raccolta come `300039/0.1.15`; è stata associata alla bozza
`300039 (0.1.15) - Raggio Eventi`, con note italiane sul raggio 5–50 km e
l'ordine degli eventi più vicini. L'anteprima mostrava un nuovo bundle, zero
dispositivi precedentemente supportati persi, e un solo avviso sui simboli
nativi. Dopo `Salva e pubblica`, la Console mostra **Disponibile per i tester
interni**, data 30 novembre alle 20:03 e 19.671 dispositivi supportati. Il
record `20261130T190429880Z-play-accepted-5d3c5dbb5d3d474b8e2dbcac6544d040.evidence.json`
è stato aggiunto al ledger senza modificare riserva o manifesto. Nessuna
promozione in produzione è stata eseguita.

I quattro controlli Android del runbook restano distinti:

- **Edge-to-edge e inset:** la 300038 aveva una segnalazione Play; il layout
  della 300039 richiede prova su dispositivo con gesture e tre tasti.
- **API delle barre di sistema:** Play segnalava su 300038 le chiamate
  `setStatusBarColor` e `setNavigationBarColor` deprecate. L'origine offuscata
  e lo stato della 300039 non sono ancora accertati; non sono marcati risolti.
- **Orientamento, ridimensionamento e schermi grandi:** l'anteprima Play non
  segnala dispositivi persi, ma portrait smartphone, tablet e multi-window
  richiedono prova runtime.
- **R8 e risorse:** bundle minificato, mapping e configurazione nativa passano
  i controlli statici; avvio e plugin minificati richiedono prova runtime.
  Play segnala simboli nativi mancanti. Il suggerimento AGP 9.0 visto sulla
  300038 resta un lavoro separato, non una correzione implicita di questa AAB.

## Difetto rilevato sul telefono il 30 novembre

Il proprietario ha installato la versione dal Play Store interno; la lettura
ADB ha confermato `versionCode=300039` e `versionName=0.1.15`. La Home e le
Impostazioni si aprono, ma l'accesso a Meteo lascia soltanto lo sfondo, senza
intestazione, contenuto o navigazione. Dopo chiusura e riapertura la Home
torna; lo svuotamento della cache non ripristina Meteo. La gerarchia di
accessibilità della schermata vuota contiene solo il contenitore WebView e un
`root` senza testo. Nei log filtrati del processo non compare un'eccezione
JavaScript diagnostica; gli avvisi WebView sui tile grafici non sono prova
della causa. Non sono conservati log grezzi né identificativi del telefono.

La riproduzione deterministica usa il payload ICON pubblico del 30 novembre
12Z per Pordenone. Il riepilogo orario passa una temperatura tra 0 e 1 °C a
`formatMetric` in `weatherForecastViewModel.js`: la funzione richiedeva una
cifra decimale minima ma manteneva `maximumFractionDigits=0`. Il costruttore
`Intl.NumberFormat` lancia `RangeError: maximumFractionDigits value is out of
range`, interrompendo il rendering React. La stessa prova con il codice
corretto genera 48 ore e l'intera vista Meteo. Il test di regressione copre
anche i valori fra −1 e 0 °C. Questo difetto di formato è indipendente dalla
funzione Raggio Eventi; era sfuggito alle prove statiche e al controllo Play.

La correzione sorgente appartiene al ramo release (commit `53dd6f50`): il test di regressione e la
prova di rendering con il payload ICON reale passano, così come la suite
frontend completa (5.117 test passati, 13 saltati), lint e build Web locale.
La [CI del commit di correzione](https://github.com/meteofriul/meteofriul-app/actions/runs/46514826093)
è verde.
La correzione **non** appartiene all'AAB 300039
immutabile già caricata. Prima di considerare la candidata pronta servono un
nuovo codice versione e una nuova AAB espressamente autorizzata, quindi una
prova della scheda Meteo sul telefono e le altre verifiche runtime aperte.
Nessuna promozione o pubblicazione Web segue automaticamente questa diagnosi.

## Passi ed evidenze ancora aperti

1. Il codice 300039 rimane consumato e il suo artefatto resta fallito sul
   telefono, nonostante la correzione sorgente e la CI verdi.
2. Solo dopo un nuovo artefatto e relativo collaudo si potrà rivalutare il
   runtime. Restano **NON VERIFICATI** Android 15/16 e versione
   precedente, gesture e tre tasti, inset, API deprecate segnalate da Play,
   orientamento e tablet/multi-window, avvio R8/bridge/plugin minificati.
   L'avvio parziale della 300039 non supera la qualifica del dispositivo.
3. Il candidato Web `BuildOnly` dal commit `5e91ea78` contiene lo stesso albero
   `frontend/` della AAB (`75849c12` aggiunge solo l'evidenza TTL). I 506 file
   locali hanno `manifest.json` SHA-256
   `37000bfa206afa51e145eefc8911cdc192a3a91f41fdcb308b1238616474931f`.
   Safari/iPhone reale e PWA sono **NON VERIFICATI**; nessun deploy Web è incluso.

I quattro gruppi Android del [runbook](PLAY_AAB_RUNBOOK.md#controlli-android-obbligatori-per-ogni-release)
rimangono aperti quanto alle prove runtime. Test automatici e compilazione non
vengono presentati come un collaudo del dispositivo.
