# Candidata Web 0.1.15 allineata ad Android 300040 — 1° dicembre 2026

**Aggiornamento successivo del 1° dicembre:** la Web 0.1.15 è stata pubblicata
su `meteofriul.app` dopo l'autorizzazione del proprietario. Questa pagina
conserva la fotografia della fase `BuildOnly`; [deploy, prove e limiti
attuali](WEB_0.1.15_300040_DEPLOYMENT_20261201.md).

## Stato e identità

La Web pubblica su `meteofriul.app` serve ancora `main-D-Nry2Xb.js`, HTTP 200,
SHA-256 `c5ab69f0a4b63df56ea2254b60fcf829e91b30274632653f000962ac1aa010ca`:
è lo stesso asset della ricevuta del 23 ottobre. La candidata 0.1.15 preparata
qui **non è pubblicata**. La 300040 Android è disponibile nel test interno Play.
Il 1° dicembre il proprietario ha confermato che Meteo, Home, Eventi e Scopri
sono tornate visibili sul telefono; il codice installato non è stato letto
indipendentemente via ADB.

Il candidato `BuildOnly` è stato costruito dal commit
`bb80a93db922bcb92f514791617aed52fbd55f9b` del ramo
`codex/android-0.1.15-300039-events`. L'albero `frontend/` è
`0237486f251757af5df44bdc569d835d360ba34d`, identico al commit
`855404be1b5c9f0b2fef870141f853e83fc9e129` da cui il builder ha generato
l'AAB 300040. I commit successivi hanno aggiunto solo rapporti ed evidenze.
La versione frontend e Android è `0.1.15`.

## Cosa cambierebbe rispetto alla Web pubblica

La ricevuta della Web 0.1.14 indica la sorgente `1b0287c1`. Il confronto con
la sorgente frontend della 300040 interessa 53 file sotto `frontend/`, inclusi
test, dipendenze e configurazione Android. Le differenze visibili sulla Web
comprendono:

- raggio Eventi persistente da 5 a 50 km e ordinamento delle liste per distanza;
- correzione Meteo per temperature prossime a 0 °C, stati di caricamento CAMS
  e ritorno alle previsioni;
- navigazione durante lo scorrimento in Bollettino ed Eventi, badge di quota,
  contrasto radar, icona antenna e altezza della mappa Tempo reale;
- ritorno dalle Impostazioni con il tasto Indietro del browser, correzioni di
  alcuni testi friulani e spaziatura delle schede Home;
- conservazione dei programmi Pordenone Pensa nei dati Eventi.

La candidata allineata porta quindi il frontend 0.1.15 completo, non soltanto
la regolazione del raggio e la correzione Meteo. Mercati non è incluso.

Archivio locale ignorato da Git:
`release-artifacts/web-candidates/20261201-0.1.15-bb80a93d/`.
Contiene 506 file del pacchetto statico e `manifest.json` con gli SHA-256 di
ciascuno. SHA-256 del manifest:
`38dd53397059b38aef268642419ca6149820aca0c18c10d6556995866fb2af1a`.
Asset JavaScript principale: `main-BjL4m57t.js`. La copia e il ricalcolo
dei 506 hash sono passati. Nessun artifact Web è stato distribuito.

## Verifiche della candidata

- `scripts/deploy-cloudflare-app.ps1 -BuildOnly` è terminato con exit code 0.
  Ha verificato il tag API `play-b6fbe4d`, la revisione Cloud Run
  `meteofriul-api-00251-jow`, il digest e il commit backend attestato,
  il service worker, il binding API e CARTO.
  La build usa l'esperienza ufficiale, non la TEST o il pilot.
- Nell'anteprima statica locale servita da Vite si aprono Home, Meteo,
  Eventi, Scopri e Impostazioni. In Meteo rimangono intestazione, selettori,
  contenuto e navigazione anche nello stato «Previsioni non disponibili»;
  in Impostazioni è presente il raggio Eventi (20 km nella sessione).
  Il catalogo Eventi mostra lo stato di indisponibilità perché l'origine
  `127.0.0.1:5182` non è autorizzata dalle API: questo controllo verifica
  l'interfaccia, non i dati live dal pacchetto locale.
- Dall'origine `https://meteofriul.app`, letture HTTP in sola lettura agli
  endpoint usati dall'app hanno dato 200 e `Access-Control-Allow-Origin`
  corretto: puntatore ICON `weather/v1/icon2i/latest.json` (run 1° dicembre
  12:00 UTC, pubblicato alle 18:00 UTC), catalogo Eventi Udine con raggio
  20 km e coordinate del catalogo, Community reports. Sponsor catalog: 200,
  `enabled=false`, zero campagne, revisione 118.
- Una prima lettura del vecchio `/api/weather/bootstrap` ha dato 503. Il
  codice ufficiale 0.1.15 usa invece il data plane autonomo ICON/CAMS;
  l'endpoint effettivo ICON ha dato 200. Il vecchio 503 non è un difetto
  della candidata Web.
- La correzione del `RangeError` Meteo appartiene allo stesso albero frontend
  verificato dalla CI della [candidata Android 300040](https://github.com/meteofriul/meteofriul-app/actions/runs/46519081050).
  La riproduzione con payload ICON reale e la regressione numerica erano
  passate prima della AAB. Non sostituiscono il collaudo dopo il deploy Web.

## Pubblicazione e prove aperte

Il profilo Wrangler `meteofriul` esiste ma il token è scaduto e non è stato
riautenticato. Nessun profilo globale è stato modificato. Prima di ogni
deploy va verificato da workspace l'account ID
`b74cf20dd75712b35313b69c191c97d5` e il progetto Pages
`meteofriul-app-bcee09e`, conservando l'identità del deployment precedente.
La pubblicazione Web richiede autorizzazione distinta; la preparazione
`BuildOnly` non la implica.

La conferma visiva sul telefono riguarda le quattro schede indicate, non la
matrice completa di Android. Restano non verificati: il bundle Web sul dominio
pubblico con dati e cache reali, il passaggio da una sessione Web esistente a
una nuova, e Safari su un iPhone
reale in browser e Aggiungi a Home. La prova desktop locale non certifica
compatibilità iPhone. Nessuna promozione Play, pubblicazione Web, modifica
Cloudflare o invio di notifiche è stato eseguito.
