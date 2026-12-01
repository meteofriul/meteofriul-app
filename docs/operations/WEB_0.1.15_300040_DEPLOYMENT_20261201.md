# Web 0.1.15 pubblicata dalla sorgente Android 300040 — 1° dicembre 2026

## Stato e provenienza

Il proprietario ha autorizzato la pubblicazione Web dopo la preparazione
`BuildOnly`. Il 1° dicembre `https://meteofriul.app/` serve la Web **0.1.15**.
Il deploy Pages appartiene al progetto `meteofriul-app-bcee09e`, distinto dal
progetto della landing `meteofriul-site`. Prima del deploy, `npx wrangler
whoami` dal workspace e dal worktree ha confermato il profilo nominato
`meteofriul`, l'email `meteofriul@gmail.com` e l'account ID
`b74cf20dd75712b35313b69c191c97d5`. Il profilo globale non è stato
modificato.

| Voce | Identità verificata |
| --- | --- |
| Commit sorgente del deploy | `871545758d5e0915263d13cd62656fdbe6b4035b` sul ramo `codex/android-0.1.15-300039-events` |
| Albero `frontend/` | `0237486f251757af5df44bdc569d835d360ba34d`, identico alla sorgente AAB Android 300040 (`855404be1b5c9f0b2fef870141f853e83fc9e129`) |
| Archivio Web locale | `release-artifacts/web-candidates/20261201-0.1.15-bb80a93d/`, 506 file; SHA-256 `manifest.json`: `38dd53397059b38aef268642419ca6149820aca0c18c10d6556995866fb2af1a` |
| Deploy precedente | `a96afc59-b1c8-4c85-b146-377e57594690`, sorgente `1b0287c`, asset `main-D-Nry2Xb.js` |
| Nuovo deploy Pages | `d1e82885-5631-4585-b059-95ac1911423b`, URL immutabile `https://d1e82885.meteofriul-app-bcee09e.pages.dev`, branch Pages `main` |
| Dominio pubblico | `https://meteofriul.app/`, HTTP 200; SHA-256 HTML `8ab0ba25382a0cc2a4c7f213858085e16a0bb86e3fa225a8ce48f178cb59e173` |
| Asset principale pubblico | `/assets/main-BjL4m57t.js`, HTTP 200; SHA-256 `8247f53d0d3026aaae6aea4d1b69e09f9c0ce3465f020279d699cc9f0fb51470` |

Il deploy è stato eseguito con `scripts/deploy-cloudflare-app.ps1` dal worktree,
con il binding API ufficiale
`https://play-b6fbe4d---meteofriul-api-bx24xqvcda-ew.a.run.app/api`,
revisione `meteofriul-api-00251-jow`, commit backend
`e180b87abe5dac022034881ea4eb1ca60a0d4e78` e digest immagine
`sha256:5522b4cfc15076a9f93e838e3643b35e1aa5ad4ce0bf5bca4851997ea94c2ae8`.
Il controllo protetto ha dato exit code 0 e ha superato preflight API, versione,
Carto, service worker e binding runtime. Wrangler ha caricato 14 nuovi file;
490 erano già presenti. Un confronto indipendente ha trovato 506 file nella
build e nell'archivio, senza file mancanti né hash diversi. L'HTML e l'asset
JavaScript letti dal dominio pubblico corrispondono al manifesto archiviato.

## Prova sul dominio pubblico

Nel browser interno, sul dominio pubblico, si aprono Home, Meteo, Bollettino,
Tempo reale, Eventi, Scopri e Impostazioni. La scheda Meteo
mantiene la UI e mostra il run ICON del 1° dicembre alle 13:00, inclusa una
temperatura sotto zero (`-0,7 °C`) del caso prima problematico; le schede CAMS
aria e pollini sono popolate. Il bollettino ARPA/OSMER mostra mappa e testo.
Eventi carica il catalogo reale e Scopri le proprie schede. Il passaggio a
friulano/scuro e il ritorno a italiano/chiaro non hanno svuotato Meteo. La
pagina pubblica è stata ricaricata dopo questi controlli. Durante la prova
Tempo reale indicava «Radar temporaneamente non disponibile»: la disponibilità
del dato radar resta da ricontrollare, senza attribuirla a questo deploy.

In Impostazioni, il selettore del raggio era a 20 km. Cambiando la bozza con
freccia, clic su un numero e trascinamento nel browser, il pannello **è rimasto
aperto**. «Annulla» ha lasciato il valore salvato a 20 km anche dopo il reload.
Il codice chiude il pannello con Conferma, Annulla, Indietro o tocco esterno;
25 test mirati del componente passano. Questa prova non riproduce la chiusura
segnalata dal proprietario, ma non sostituisce un gesto sul telefono Android.
Il salvataggio di un nuovo raggio sul dominio pubblico non è stato provato in
questa sessione.

## Limiti e prossimi controlli

- Safari su iPhone reale, compreso Aggiungi a Home, non è stato verificato:
  non si dichiara ancora compatibilità iPhone completa.
- Il gesto sul selettore del raggio nel dispositivo Android del proprietario
  resta da riprodurre se il pannello continua a chiudersi prima di Conferma.
- Questo deploy cambia solo la Web. Android 300040 resta nel test interno;
  nessuna promozione Play è stata eseguita.
- Il commit distribuito è sul ramo release e non viene dichiarato integrato
  in `main` da questa pubblicazione.

La [preparazione precedente](WEB_0.1.15_300040_PREPARATION_20261201.md)
descrive lo stato prima del deploy e resta come evidenza datata.
