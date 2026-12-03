# Prossima candidata Android 0.1.15 — preparazione del 3 dicembre 2026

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
la [CI della revisione `e9727c6e`](https://github.com/meteofriul/meteofriul-app/actions/runs/47117563072)
è verde nei tre job backend, frontend e `hosting-preview-tool`. Il job di
hosting ha completato la sincronizzazione Android per i propri contratti con
l'ambiente CI; non costituisce una build Play né una prova runtime.

Questa è **preparazione del sorgente**. Il `versionCode` nel ramo è ancora
`300036`, ereditato da `main`: nessun nuovo numero è stato riservato. Non è
stata generata né caricata una AAB; nessun APK è stato installato, nessuna
Web è stata pubblicata e nessun servizio/job è stato modificato. Il proprietario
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
- Pilota locale avviato soltanto con `scripts/start-local-weather-pilot.ps1` su
  porta 5174 e orologio di prova `2026-09-04T06:00:00Z`, poi arrestato con lo
  stesso script. Nel browser interno Home, Meteo ed Eventi hanno reso la UI;
  Meteo non era una pagina vuota. Prima della correzione, confermare il raggio
  faceva uscire dalle Impostazioni. Dopo la correzione, 20 → 15 → 20 km ha
  mantenuto aperte le Impostazioni e il valore è persistito. Il passaggio
  Italiano → Furlan → Italiano ha mantenuto la stessa schermata.
- Il controllo live del pilota ha rifiutato il reader meteo corrente per la
  sua guardia di freschezza/conformità; lo snapshot offline di settembre non
  copre la data odierna. Il pilota con orologio di prova non ha fornito eventi
  né previsioni correnti. Perciò le schede Eventi, i dati Meteo live e la
  conservazione di un catalogo degradato non sono stati collaudati end to end
  in questo passaggio.
- `npm run android:sync`, eseguito fuori sandbox come prescritto, si è fermato
  alla guardia iniziale `carto_basemap_api_key_missing`: il nuovo worktree non
  ha la configurazione locale privata. Non è arrivato alla compilazione nativa
  e non ha prodotto un pacchetto Android. Non si introduce una chiave fittizia
  per superare il controllo.

## Gate aperti prima di una AAB di test

1. Preparare nel worktree la configurazione privata prevista dal runbook;
   verificare endpoint API tagged, chiave Carto, servizi e numero Play più alto
   senza stampare segreti né consumare un `versionCode` prima del preflight.
2. Eseguire compilazione nativa e matrice Android del
   [Play runbook](PLAY_AAB_RUNBOOK.md#controlli-android-obbligatori-per-ogni-release):
   edge-to-edge/inset su Android 15/16 e versione precedente, API deprecate,
   orientamento e schermi grandi, R8 su pacchetto minificato. Registrare prove
   su telefono reale; la prova browser non le sostituisce.
3. Verificare su dispositivo i percorsi Home, Previsioni, Bollettino, Tempo
   reale, Eventi (raggio e dati degradati), Scopri e Impostazioni. Solo dopo
   valutare una AAB interna e il piano di parità Web dalla stessa sorgente.

La generazione e il caricamento Play richiedono autorizzazioni specifiche
distinte. Finché i gate sono aperti, la candidata non è dichiarata pronta.
