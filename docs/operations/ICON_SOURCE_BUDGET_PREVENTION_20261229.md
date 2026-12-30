# ICON: prevenzione dei blocchi per ciclo fuori budget — 29 dicembre 2026

## Diagnosi verificata

Il 26 dicembre alle 18:00 UTC, i job FVG e nazionale hanno reclamato il ciclo
`20261226T120000Z` prima di conoscerne la dimensione. Il primo file selezionato
superava il limite per file del lettore; l'acquisizione si è interrotta senza
checkpoint e la fence è passata a `manual_review`. Ogni slot successivo legge
la stessa fence e fallisce senza una nuova acquisizione.

La lettura dei 14 indici pubblici, senza scaricare GRIB, ha misurato il ciclo
`2026122612` a 1.786.349.490 byte complessivi, con un massimo di 128.590.503
byte. I limiti attuali sono 1.310.720.000 byte complessivi e 104.857.600 per
file. La [directory T_2M](https://meteohub.agenziaitaliameteo.it/nwp/ICON-2I_SURFACE_PRESSURE_LEVELS/2026122612/T_2M/)
indica 128.587.839 byte; una richiesta HEAD ha confermato il `Content-Length`.
Il ciclo `2026122900` misura 1.145.725.156 byte negli indici e rientra in
entrambi i limiti. Questa è una differenza dei cicli osservati, non una prova
che ogni ciclo futuro sarà piccolo.

Un controllo successivo, sempre con sole directory e HEAD, ha classificato
anche i cicli serali `2026122712` e `2026122812` entro budget, entrambi a
1.177.010.157 byte inclusi i metadati letti. Il fuori budget del 26 non
risulta quindi sistematico nei tre cicli serali osservati; non è stata
verificata l'identità dei payload GRIB.

## Modifica preparata nel ramo

Prima del claim, entrambi i percorsi automatici ICON leggono con HEAD il
`Content-Length` dei 14 file già selezionati dalle directory pubbliche. Non
scaricano corpi GRIB. La lettura delle directory conserva un tetto separato di
4 MiB per FVG; il budget complessivo include anche quei pochi byte. I normali
controlli di dimensione restano attivi durante il trasferimento effettivo.

Se un singolo file o il totale supera il rispettivo limite, il job registra
`observed_bytes`, `limit_bytes`, componente e ciclo, senza URL o payload. La
prova dello slot è `pending`: **non crea `active.json`, né un claim di
acquisizione**. Una finestra successiva può selezionare un ciclo nuovo. I
limiti di download non sono stati aumentati, così un ciclo da 1,79 GB non
provoca un trasferimento costoso solo per scoprire che è fuori policy.

Un cambio di file fra HEAD e GET, un checkpoint incompleto, un errore di
qualità o una pubblicazione non verificata continuano a fallire chiusi. Non
sono classificati come semplici dimensioni fuori budget.

## Verifiche svolte

- 184 test offline su lettore, recupero, worker nazionale e worker Cloud
  superati; dopo l'ultima modifica al lettore, ripetuti 145 test su lettore,
  recupero e worker nazionale, tutti superati.
- Prova pubblica con sole directory e HEAD: `2026122612` classificato
  `icon_source_file_size_exceeded` con 128.587.839 contro 104.857.600 byte;
  `2026122900` accettato con 1.145.737.623 byte compresi i metadati.
- I due adapter di discovery, FVG e nazionale, hanno restituito `2026122900`
  nella stessa prova in sola lettura. Non sono stati avviati job Cloud.
- Dopo l'aggiunta dell'operatore FVG, **213 test offline** sul lettore,
  recupero, operatori, worker e contratto runtime sono passati. Le prove
  includono interruzioni prima del CAS, risposte perse e rifiuto di prove
  incomplete o di una fence cambiata.
- L'ispezione FVG isolata nel Cloud ha verificato la fence `manual_review` e il
  puntatore pubblico. Provisioning e letture autenticate possono consumare
  oltre un minuto fra le guardie: la prima versione avrebbe considerato scaduta la prova
  dei writer durante la stessa esecuzione. La prova ora deve essere fresca
  all'ingresso (60 secondi); il medesimo operatore può riutilizzarla per non
  oltre 30 minuti, mentre Scheduler, immagini ed esecuzioni vengono riletti a
  ogni controllo. I test rifiutano una prova inizialmente vecchia, modificata
  o oltre la durata massima.

## Recupero live del 29 dicembre

La [PR 99](https://github.com/meteofriul/meteofriul-app/pull/99) porta il
commit sorgente `45a1bff1859758ef41bb777be6ee5dc905bc2f94`; la sua CI
`52503546599` ha superato backend, frontend e hosting. Due Cloud Build finali
dal medesimo archivio del commit hanno terminato con `SUCCESS`:

| Prodotto | Build | Digest distribuito |
|---|---|---|
| FVG | `09f996f9-ba7d-4960-94e7-fc6c73d54384` | `sha256:9c0ffded2586e1d3e3756d472871daaf542c853e621fa1d607ddde65fc0375c9` |
| Nazionale | `a57bf12f-55ac-46be-979f-1cb1cb191f19` | `sha256:8c3dfe9f13d72ba8fc20dc0d7fc207ec6771113e095102703f38c8762cb239e9` |

Lo staging conteneva 224 file tratti con `git archive` dal commit, SHA-256
`ab374289fec2ad4b3db0e13eef09a574402f7bc65e5bc71b6e12eae94dae21cb`.
Le due build precedenti, dal
commit `ac0a2b33`, non sono rimaste distribuite dopo il cutover finale.

Durante la manutenzione i due Scheduler ICON erano in pausa e non c'erano
esecuzioni ordinarie attive. I template dei job preesistenti sono stati
salvati e confrontati: oltre a immagine e marker `WEATHER_SOURCE_COMMIT`,
comando, altre variabili, identità, memoria, timeout e retry sono rimasti
uguali. L'operatore FVG era un job separato, senza Scheduler, un task, retry 0,
timeout 1800 s e comando predefinito `--help`. La sua identità ha
`storage.objectUser` solo su `pilot/state/icon-recovery/v1/fvg/` e
`storage.objectViewer` su `pilot/state/dispatch/icon/` e
`pilot/weather/v1/icon2i/`; nessun ruolo sui due bucket interi.

La sola esecuzione operatore FVG `meteofriul-icon-budget-operator-chk6g` ha
verificato claim, assenza di checkpoint/manifest e puntatore pubblico. Ha
registrato un incidente immutabile con `icon_source_file_size_exceeded`,
128.587.839 byte osservati contro 104.857.600 consentiti; il CAS ha riportato
la fence al ciclo pubblico già verificato `20261226T000000Z`, senza scaricare
GRIB. La sola corsa ordinaria FVG `meteofriul-icon-xzmvt` ha poi acquisito,
validato e pubblicato `20261229T000000Z`. Per questa prova il retry era
temporaneamente 0 ed è stato ripristinato a 2. Fence `completed`, revisione
FVG 215, puntatore Storage/HTTP identico nei byte, manifest HTTP di 36.111
byte con SHA-256 `b68e5372955db140d2a8b0a28ceaaa8567415e44ee6403414da7f99768a38a88`,
scheda di Pordenone HTTP 200 sul nuovo ciclo.

Dopo il readback sono stati rimossi il job operatore FVG temporaneo e i tre
binding concessi alla sua identità sulle cartelle FVG. Le cartelle e gli
oggetti di stato e incidente restano leggibili secondo i permessi ordinari;
l'operatore nazionale preesistente non è stato eliminato.

L'operatore nazionale ha usato il
[protocollo esistente](ICON_MANUAL_REVIEW_OPERATOR_DESIGN_20261125.md).
L'ispezione ha trovato solo l'intent del ciclo fallito, senza mapping,
preparazione o manifest. La sola esecuzione
`meteofriul-national-icon-operator-ff9h7`, con retry 0, ha acquisito e
pubblicato `20261229T000000Z`. La fence è `completed` e il puntatore Storage
è alla revisione 183. Il servizio HTTP espone per contratto una proiezione
senza `revision`, `previous` e `published_at`: tutti i campi condivisi
coincidono; manifest HTTP con SHA-256
`086d1084266985ddf015adcb6f33819027da2e8dd55df67fd779624d175e24f2`
conforme al descrittore; la risoluzione
di Udine torna sul nuovo ciclo. I due Scheduler sono stati riattivati con il
cron originale `0 6,7,8,10,18,19,20,22 * * *` in UTC.

Una prova manuale del job nazionale ordinario alle 11:22 UTC, fuori dalle
finestre previste, ha terminato con `pending / outside_recovery_window` e
exit 1. È un rifiuto del calendario, non un nuovo errore della fonte; la
fence è rimasta `completed` e il puntatore alla revisione 183 sul ciclo del
29 dicembre. Questa esecuzione non dimostra il comportamento del prossimo
slot ordinario e non va ripetuta fuori finestra.

Un'esecuzione manuale del job di freschezza senza argomenti ha mostrato solo
`--help`: non ha prodotto una valutazione. Lo slot ordinario delle **11:40
UTC**, esecuzione `meteofriul-icon2i-freshness-mgnd5`, ha invece concluso con
`complete=true`, `check_state=0`, `critical_active=0`, nessuna causa e
telemetria `confirmed` per **entrambi** i prodotti sul ciclo
`20261229T000000Z`. Questa è la prova di rientro del monitor di freschezza;
gli incidenti Monitoring possono chiudersi con un ritardo rispetto al punto
confermato. La policy di successo del job nazionale ordinario resta un
controllo distinto: il prossimo suo slot valido è alle 18:00 UTC. La corsa
fuori finestra delle 11:22 non costituisce un successo di quel job.

La modifica previene il blocco da **cicli sorgente fuori budget**; altri
guasti ambigui continuano correttamente a richiedere revisione. Un `pending`
indica dati non ancora aggiornati, non un successo fittizio.
