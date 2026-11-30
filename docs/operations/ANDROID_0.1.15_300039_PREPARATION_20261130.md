# Preparazione AAB 0.1.15 / 300039 — 30 novembre 2026

## Perimetro e stato

Il proprietario ha autorizzato la generazione e il caricamento della AAB
0.1.15/300039 **nel solo test interno Play**. Il test sul telefono seguirà
l'aggiornamento tramite Play; promozione in produzione e pubblicazione Web sono
azioni distinte. Questo verbale registra la preparazione **prima della riserva**:
nessuna AAB 300039 esiste ancora.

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
riserva non è ancora stata creata.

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
  Node 22.17.1/npm 10.9.2; la CI del ramo Eventi è verde con la toolchain
  prevista, la CI del ramo release resta da eseguire.
- Audit TTL Community live: `ready=true`; campioni recenti incompleti sono
  indicati come non bloccanti. Il controllo TTL push e tutti i gate del builder
  verranno rieseguiti prima della riserva.

Il contratto completo del builder, avviato prima della build, si è fermato
perché il worktree nuovo non contiene ancora il file Gradle generato da
Capacitor `cordova.variables.gradle`. Non è un errore del codice Eventi né una
riserva consumata. Il builder protetto prepara quel file; il contratto sarà
ripetuto dopo tale preparazione. Il primo tentativo in sandbox non poteva
scaricare Gradle; la ripetizione fuori sandbox ha raggiunto il prerequisito
Capacitor. Nessuna sincronizzazione Android manuale è stata eseguita.

## Passi ed evidenze ancora aperti

1. Salvare e pubblicare il commit sorgente, completare la CI della nuova PR.
2. Eseguire il builder protetto fuori sandbox una sola volta, poi verificare
   AAB, firma, package, versione, hash, mapping R8, configurazione Capacitor e
   binding API. Solo il builder crea la riserva 300039.
3. Conservare AAB e manifesto senza sovrascrittura; caricare lo stesso file
   nel test interno Play e registrare l'accettazione append-only.
4. Il proprietario proverà la versione installata tramite Play. Restano
   **NON VERIFICATI** il runtime del nuovo bundle, Android 15/16 e versione
   precedente, gesture e tre tasti, inset, API deprecate segnalate da Play,
   orientamento e tablet/multi-window, avvio R8/bridge/plugin minificati.
   Nessuna installazione sul telefono è autorizzata in questa fase.
5. Preparare il candidato Web dal commit finale della AAB, conservarne gli
   hash e programmare la pubblicazione separata. Safari/iPhone reale e PWA
   sono **NON VERIFICATI**; nessun deploy Web è incluso.

I quattro gruppi Android del [runbook](PLAY_AAB_RUNBOOK.md#controlli-android-obbligatori-per-ogni-release)
rimangono aperti quanto alle prove runtime. Test automatici e compilazione non
vengono presentati come un collaudo del dispositivo.
