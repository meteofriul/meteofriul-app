# Prossima candidata Android 0.1.15 — preparazione del 3 dicembre 2026

**Aggiornamento successivo del 3 dicembre.** Il proprietario ha autorizzato
un APK locale per emulatori, con richiesta esplicita di chiedere prima di
installare sul telefono. L'APK TEST minificato è stato creato e ha mostrato
Home e le tre viste Meteo su Android 16. Android 15 e i flussi Eventi/raggio
restano incompleti; nessun telefono reale è stato modificato. La lettura
Play live conferma 300038 in produzione e 300040 nel solo test interno.
[Artefatto, prove e segnalazione Oppo](ANDROID_NEXT_LOCAL_APK_EMULATOR_20261203.md).

## Stato e contenuto

Ramo `codex/android-0.1.15-next-test-candidate-20261203`, creato da `main`
`fcfcb7e6c159c44b5e31dcfe19804e4ee915ffb6`. Il checkout canonico dei
Mercati non è stato modificato. La candidata incorpora la continuità Eventi
già presente in `main` (lettura dei lotti verificati e cache frontend a 72 ore),
più raggio di ricerca persistente 5–50 km, ordinamento degli eventi vicini,
correzioni dei testi IT/FUR e la protezione della vista Meteo per temperature
inferiori a un grado. Include inoltre la correzione della cronologia Web dei
pannelli annidati: confermare il raggio chiude il selettore e mantiene aperte
le Impostazioni.

[PR #90 in bozza](https://github.com/meteofriul/meteofriul-app/pull/90):
la [CI della revisione `ade6f70c`](https://github.com/meteofriul/meteofriul-app/actions/runs/47127169864)
è verde nei tre job backend, frontend e `hosting-preview-tool`, incluse le
correzioni native descritte sotto. La sincronizzazione Android della CI non è
una prova runtime.

Questa sezione fotografa la **preparazione del sorgente prima dell'APK locale**.
Il `versionCode` nel ramo è ancora `300036`, ereditato da `main`: nessun
nuovo numero è stato riservato. Non è stata generata né caricata una AAB;
nessuna Web è stata pubblicata e nessun servizio/job è stato modificato. Il proprietario
ha riferito che l'attuale build interna 300040 mostra di nuovo Home, Meteo,
Eventi e Scopri; questa dichiarazione non qualifica la nuova candidata.

## Verifiche svolte

- `scripts/test-canonical-workspace-cleanliness.ps1`: PASS prima della creazione
  del worktree.
- Dipendenze: `npm ci --offline --no-audit --no-fund`, 363 pacchetti in una
  directory `node_modules` fisica. La macchina usa Node 24.22.1/npm 11.19.1;
  il repository prescrive Node 22.17.1/npm 10.9.2, da riscontrare nella CI.
- Dopo la correzione dei pannelli: 5.129 test frontend PASS, 13 SKIP su 559
  file; `npm run lint` e `npm run build` PASS. Inoltre 44 test mirati a
  cronologia, Impostazioni e raggio e 19 test mirati a barre di sistema e safe
  area sono PASS. La CI della PR è PASS sulla revisione indicata sopra.
- Contratto R8: PASS per configurazione, mapping, simboli, keep rule e metadati.
  Contratto nativo Play: 43 asserzioni PASS, senza build o riserva versione.
  Guardie di release frontend: 9 test PASS.
- Configurazione Android privata letta dal profilo locale della precedente
  release per il solo processo di build: nessun file segreto è stato copiato
  nel ramo né stampato nel rapporto. `npm run android:sync` PASS fuori sandbox;
  guardia Carto e binding dell'API Play tagged PASS. Compilazione Java debug
  PASS con JBR 21. Il lint Android ha individuato tre errori relativi ai
  permessi di localizzazione: corretti con gestione esplicita della revoca,
  insieme a un controllo dell'azione del receiver e due avvisi di forma.
  Dopo le correzioni, lint PASS: 0 errori e 26 avvisi. Sono passati anche
  `testDebugUnitTest` e la compilazione dei test strumentali; il solo test
  unitario eseguito è quello dimostrativo, quindi non prova il comportamento.
- Build Web in modalità Android eseguita in una directory temporanea esterna
  al frontend, con endpoint Play tagged verificato e file d'ingresso SHA-256
  `97219b92ae3cfd0510e723612457d2e83af265b662f1a5f2e6a4f9a6bfedf94d`.
  La directory temporanea è stata rimossa; nessun artefatto è stato pubblicato.
- Preflight API release in sola lettura PASS: account, tag Play, revisione e
  salute del servizio corrispondono alla prova originale. Il lettore meteo
  pubblico supera `start-local-weather-pilot.ps1 -CheckOnly -WeatherCloud`;
  il puntatore ICON pubblico è aggiornato al 3 dicembre, 06:00:58 UTC.
  L'API Eventi pubblica risponde HTTP 200 per Udine/20 km con 421 eventi,
  ma segnala ancora `degraded` per alcune fonti parziali.
- Pilota locale avviato soltanto con `scripts/start-local-weather-pilot.ps1` su
  porta 5174 e orologio di prova `2026-09-04T06:00:00Z`, poi arrestato con lo
  stesso script. Nel browser interno Home, Meteo ed Eventi hanno reso la UI;
  Meteo non era una pagina vuota. Prima della correzione, confermare il raggio
  faceva uscire dalle Impostazioni. Dopo la correzione, 20 → 15 → 20 km ha
  mantenuto aperte le Impostazioni e il valore è persistito. Il passaggio
  Italiano → Furlan → Italiano ha mantenuto la stessa schermata.
- Il pilota con orologio di prova non ha fornito eventi né previsioni correnti.
  Il pilota live si avvia con il lettore cloud, ma il servizio del browser
  interno non ha risposto durante il controllo visivo; la UI live e la
  conservazione di un catalogo degradato non sono quindi collaudate end to end.
- La revisione automatica ha respinto la generazione di un APK debug per la
  prova emulatore: nella sessione il proprietario aveva escluso un APK di test.
  Non è stato generato alcun APK e non è stata aggirata la decisione. Sono
  disponibili immagini emulatore Android 15/16, ma nessun AVD è configurato;
  non c'è un telefono ADB collegato. I test runtime nativi restano aperti.

## Qualità Android: valutazione dei quattro ambiti

- Edge-to-edge e inset: contratti frontend e compilazione dei test strumentali
  PASS; resa nativa su Android 15/16 ancora da vedere.
- API delle barre di sistema deprecate: nessuna nuova chiamata diretta nel
  codice nativo della candidata; resta la verifica del pacchetto su dispositivo
  e delle dipendenze.
- Orientamento e schermi grandi: configurazione adattiva esaminata; rotazione,
  multi-window e larghezze >= 600 dp non provati su emulatore o telefono.
- R8 e risorse: contratto statico PASS; pacchetto minificato, memoria e runtime
  non verificati. I 26 avvisi lint residui includono AGP e risorse/icone legacy:
  non sono dichiarati risolti.

## Gate aperti prima di una AAB di test

1. Verificare il numero Play più alto prima di riservare un `versionCode`;
   non consumare un numero prima del preflight completo.
2. Eseguire la matrice Android del
   [Play runbook](PLAY_AAB_RUNBOOK.md#controlli-android-obbligatori-per-ogni-release):
   edge-to-edge/inset su Android 15/16 e versione precedente, API deprecate,
   orientamento e schermi grandi, R8 su pacchetto minificato. Registrare prove
   su telefono reale; la prova browser non le sostituisce. Occorre risolvere
   prima il divieto attuale di produrre un APK di test, senza aggirarlo.
3. Verificare su dispositivo i percorsi Home, Previsioni, Bollettino, Tempo
   reale, Eventi (raggio e dati degradati), Scopri e Impostazioni. Solo dopo
   valutare una AAB interna e il piano di parità Web dalla stessa sorgente.

La generazione e il caricamento Play richiedono autorizzazioni specifiche
distinte. Finché i gate sono aperti, la candidata non è dichiarata pronta.
