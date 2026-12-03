# Continuità del catalogo Eventi — 2 dicembre 2026

## Audit

- Il catalogo pubblico è un unico oggetto GCS sovrascritto con controllo della generazione. Un errore ammesso di una fonte conserva nel catalogo il suo lotto verificato, ma il reader corrente lo rende visibile solo per 48 ore. Gli eventi conclusi e le schede in revisione restano esclusi.
- La cache del dispositivo dura 48 ore. Una risposta API completa e degradata ma vuota sostituisce la cache: il vuoto può indicare che tutti i lotti sono scaduti, quindi non va trattato automaticamente come un guasto di trasporto.
- Il bucket `meteo-friul-weather-data` usa STANDARD, soft delete di 7 giorni e non aveva lifecycle prima di questo lavoro. Il prefisso `pilot/events/v1/archive/daily/` era vuoto.

## Modifiche preparate nel ramo

Ramo `codex/events-retention-72h-20261202`, partito da `main` `6456ae63ac7579b292093ab3423a251aecb3db85`.

1. Prima della scrittura del job ordinario, il publisher comprime l'esatta versione precedente del catalogo e la salva in un oggetto giornaliero immutabile. Il nome usa la data UTC di `attempted_at`. `if_generation_match=0` impedisce sovrascritture; metadati con generazione, SHA-256 e orario identificano la copia. Una rilettura decompressa verifica l'hash. Un errore d'archivio produce un log `ERROR` ma non impedisce la pubblicazione del catalogo verificato. Non è stato aggiunto un job né una scansione delle fonti.
2. L'API può mostrare per 72 ore dall'ultima verifica soltanto un lotto `stale` con errore di lettura ammesso. I lotti `fresh` e `partial` mantengono il limite di 48 ore. Errori di verifica non ammessi, eventi conclusi e schede escluse restano invisibili.
3. La cache locale ha un massimo di 72 ore, ma controlla anche l'orario originale della fonte: 72 ore per il lotto trattenuto, 48 per gli altri. Elimina gli eventi conclusi e non presenta una cache originariamente non vuota come un falso zero dopo che tutte le schede sono scadute. Il messaggio per le fonti trattenute indica fonte e data dell'ultima verifica, anche quando si leggono schede salvate offline.

## Policy Storage applicata

Il 2 dicembre è stata applicata e riletta una sola regola `Delete` con `age: 30` e `matchesPrefix: ["pilot/events/v1/archive/daily/"]`, registrata in [EVENTS_CATALOG_ARCHIVE_LIFECYCLE_30D.json](EVENTS_CATALOG_ARCHIVE_LIFECYCLE_30D.json). La metagenerazione del bucket è passata da 9 a 10. Soft delete è rimasto a 7 giorni. La regola non corrisponde al catalogo live, ai dati meteo o al prefisso QA. La [documentazione Google](https://docs.cloud.google.com/storage/docs/lifecycle) precisa che la cancellazione lifecycle è asincrona; i 30 giorni sono quindi una soglia di eleggibilità, non un'ora esatta di eliminazione. Dopo la cancellazione, soft delete può conservare la copia per altri 7 giorni.

## Verifiche

- Backend completo: 2.138 test passati, 1 saltato; `compileall` dei moduli modificati passato. Una prima corsa parallela aveva un'asserzione riferita alle vecchie 48 ore e un timeout di processo sotto carico; dopo l'aggiornamento dell'asserzione, la corsa completa isolata è verde.
- Frontend completo: 5.078 test passati, 13 saltati con quattro worker. Il primo tentativo senza limite aveva due worker non avviati; le prove mirate successive all'ultima modifica sono 65/65. `npm run lint` e `npm run build` passati. La macchina locale ha Node 24/npm 11, mentre il progetto prescrive Node 22.17.1/npm 10.9.2; la CI ha coperto questa differenza.
- CI remota sul commit di codice `dabeba37dac1cb3d9169b971fd82d82403f9abfa`: [run 46944310853](https://github.com/meteofriul/meteofriul-app/actions/runs/46944310853) verde in tutti e tre i job (`frontend`, `backend`, `hosting-preview-tool`) con la toolchain prevista. È stato avviato una volta via `workflow_dispatch`, perché l'apertura della PR in bozza non aveva prodotto check automatici.
- Storage QA: un solo archivio sintetico sotto `archive/qa/retention-*`, lettura compressa, confronto SHA-256, ripristino in un oggetto QA JSON e confronto dei byte. Esito positivo; entrambi gli oggetti QA sono stati eliminati. Il catalogo pubblico non è stato modificato.
- Readback pubblico dopo la policy: API `ready`, catalogo `degraded`, TurismoFVG `partial`, 419 eventi totali nel campione Udine/20 km; snapshot `2026-12-02T13:49:32.226122+01:00`. È una lettura dello stato attuale, non un test del codice ancora in ramo.
- Browser su telefono Android, 2 dicembre: pilot ufficiale del ramo sulla porta 5174, aperto via `adb reverse` senza installare APK. Home ed Eventi si caricano; Eventi mostra le schede salvate e l'ultima verifica di Magazzino delle Idee del 29 novembre. Il filtro Oggi mostra quattro schede, Weekend mostra almeno nove schede, e il dettaglio di un evento TurismoFVG si apre con data, luogo e fonte. Il pilot usa uno snapshot meteo del 4 settembre e un orologio meteo simulato perché il controllo del reader cloud ha respinto i dati correnti; questa prova riguarda l'interfaccia Eventi, non il meteo o l'app Android nativa. Non prova ancora la nuova conservazione nel backend pubblico.
- `git diff --check` passato. Nessuna AAB, installazione, Web publication o job pubblico eseguito per questo workstream.

## Promozione e distribuzione backend

- La [CI della PR 85](https://github.com/meteofriul/meteofriul-app/actions/runs/46954048574) è verde sui tre job. La PR è stata integrata in `main` con merge `978e2438742e7b4f11b0ec64f5a0b9b86d5acd1e`; anche la [CI di `main`](https://github.com/meteofriul/meteofriul-app/actions/runs/46956321288) è verde nei tre job, senza run duplicati attivi osservati.
- Dal commit della PR `2edd339429f715847f7381c3114ed093aadfd87c` è stato estratto il solo backend tracciato da Git (`git archive` SHA-256 `5418264CD4548FD6F672261061F9BA3CEEAC83C8200E1D6786617BF8D05ADFB9`). Il Dockerfile Eventi estratto è stato copiato alla radice del contesto. Una sola [Cloud Build `22eb6923-14dc-44be-863f-c07def6ea236`](https://console.cloud.google.com/cloud-build/builds;region=europe-west1/22eb6923-14dc-44be-863f-c07def6ea236?project=meteo-friul) è riuscita: digest `sha256:8cbcc402a463efea8a77364e4f390f9ac5c05227d27f0d14d8c9b01dda107c17`.
- Il lettore QA `meteofriul-events-00028-xad` ha ricevuto 0% del traffico e ha restituito, sullo stesso snapshot pubblico, 410 eventi a Udine/20 km, `degraded`, TurismoFVG `partial` e Galleria Spazzapan in pausa, uguali al lettore precedente. Comando, 1 CPU/256 MiB e account reader sono rimasti invariati. Dopo la CI di `main`, il traffico è passato al 100% sulla revisione `00028-xad`; `/health` risponde HTTP 200 e l'API conserva quei valori. Rollback del lettore: revisione `meteofriul-events-00026-qog`.
- Le sole immagini dei job `meteofriul-events-refresh` (generazione 54) e `meteofriul-events-conditional-recovery` (generazione 5) sono state aggiornate allo stesso digest. Entrambi conservano un task, zero retry, timeout 900 secondi, 1 CPU/1 GiB e l'account writer; il condizionale conserva il comando `--recover-turismofvg-if-stale`. Prima dell'aggiornamento non risultavano esecuzioni in corso. Gli Scheduler sono ancora `ENABLED` alle 04:00 e 06:00 UTC; nessuna corsa manuale è stata avviata. Rollback delle immagini job: `sha256:69bc2e86b59d49c85086ccd23ac2bb487faa37d5fb2af7d506e4b920ba112986`.
- Il catalogo pubblico è rimasto alla generazione `1796215921113020`, snapshot `2026-12-02T13:49:32.226122+01:00`. L'API risponde con 410 eventi nel campione Udine/20 km; questo deploy non ha raccolto nuovi eventi. Il job writer ha già sul bucket il ruolo `roles/storage.objectUser`, che include creazione e lettura degli oggetti.

Il conteggio 419 riportato nella lettura precedente e quello 410 del readback
di distribuzione non misurano una perdita del catalogo: la generazione è
identica, mentre la visibilità esclude gli eventi conclusi e le letture
non sono state eseguite allo stesso istante con un campione fissato.

## Stato e controlli aperti

Il backend è pubblico; il primo refresh ordinario con questa immagine è previsto il 3 dicembre alle 05:00 CET. Solo dopo quella corsa si potranno verificare nel cloud il log `events_catalog_archive`, l'oggetto giornaliero, generazione, hash e readback, e la risposta API successiva. Un eventuale errore d'archivio non blocca la pubblicazione del catalogo ma produce un log `ERROR` da indagare. La regola lifecycle limitata agli archivi è attiva. La nuova cache frontend resta nel sorgente: nessuna AAB, installazione, nuova Web publication o job pubblico manuale è stata eseguita per questo workstream. La prova nel browser del telefono non sostituisce la verifica dell'app Android nativa o di Safari/iPhone prima di una futura release UI.

**Seguito del 3 dicembre:** il primo refresh e il recupero condizionale sono
riusciti; l'archivio è stato creato e verificato, mentre Magazzino delle Idee
resta `stale`. Il piano precedente è conservato sopra come stato al 2 dicembre.
[Rapporto della prima corsa](EVENTS_FIRST_RUN_AUDIT_20261203.md).
