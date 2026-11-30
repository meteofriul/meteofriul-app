# Correzione Meteo, AAB 0.1.15 / 300040 — 30 novembre 2026

## Ambito e autorizzazione

Il proprietario ha autorizzato la generazione e il caricamento della 300040
nel solo test interno Play per riprovare la scheda Meteo sul telefono. La
promozione in produzione, il Web e l'installazione diretta via ADB non sono
compresi. La 300039 resta l'artefatto difettoso già nel test interno.

Il ramo `codex/android-0.1.15-300039-events` mantiene lo stesso workstream.
La correzione è nel commit `53dd6f50`; il `versionCode 300040` è nel commit
`855404be1b5c9f0b2fef870141f853e83fc9e129`, sorgente esatta della AAB.
`versionName` rimane `0.1.15`. Mercati è fuori ambito.

## Preflight, build e identità

- Sul telefono, la 300039 mostra Home ma svuota Meteo anche dopo riavvio e
  pulizia cache. Il payload ICON pubblico del 30 novembre ha riprodotto il
  `RangeError` nel formato dei valori fra −1 e 1 °C. La regressione e la
  vista completa con payload reale passano dopo il fix. Suite frontend:
  5.117 test passati, 13 saltati; lint, build e
  [CI del fix](https://github.com/meteofriul/meteofriul-app/actions/runs/46514826093)
  verdi. Questo non sostituisce la nuova prova sul telefono.
- `frontend/node_modules` è fisica. La build Web preliminare in modalità
  Android è passata in una directory temporanea, con API tagged
  `play-b6fbe4d`, Community ufficiale, binding e guardia Carto validati.
  I controlli Cloud Run hanno confermato revisione `meteofriul-api-00251-jow`,
  digest e commit backend attestato. Push TTL e Community TTL live risultano
  `ready=true`, `blockingCount=0`.
- Play mostrava massimo 300039. Il ledger immutabile contava 66 record e
  passava l'audit; i due controlli di versione hanno accettato 300040 prima
  della riserva. Bundletool 1.18.3, firma Play, Firebase, JBR e SDK erano
  presenti e verificati.
- Il builder protetto ha creato riserva, manifesto `built-not-uploaded`, AAB
  firmata e mapping. Gradle ha concluso `BUILD SUCCESSFUL`; i controlli
  finali del builder riportano configurazione nativa e risorse valide.
  L'AAB archiviata è `release-artifacts/android-play/meteofriul-300040-0.1.15.aab`,
  SHA-256 `5860c84e352ab82e7a4b8acc13a795bee50f6f5357b011a09f110485150421c1`.
  Il mapping ha SHA-256
  `1578fd6e78e3f27ea18a568673e571bf6e602f88a7d9bf349a1f34300307e6ff`.
  Il certificato upload coincide con l'ultima accettazione Play:
  `338c051587d62cdad6f9bd38eaa1e793d3da2d6c30c4270f8450a93a6ecec3b4`.
  I simboli nativi transitivi non sono disponibili, come nella 300039.

## Verifiche ancora aperte

Manifesto e riserva devono essere salvati nel ledger, poi serve CI verde sulla
sorgente 300040 e l'accettazione dell'AAB esatta nel test interno. Il test
critico è Meteo sul telefono aggiornato via Play, con temperatura che prima
mandava in errore la vista. Restano aperte le prove runtime del runbook su
inset/edge-to-edge, API barre deprecate, schermi grandi e R8/plugin minificati.
La Web richiede nuova preparazione e prove browser/Safari autorizzate; nessun
deploy Web è incluso.
