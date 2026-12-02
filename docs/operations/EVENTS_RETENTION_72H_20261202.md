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

## Stato e controlli aperti

Il codice non è ancora nel runtime pubblico. La PR 85 è in bozza; la prova nel browser del telefono è passata, ma resta la verifica dell'app Android nativa se si decide di includere questa UI in una release. Il rilascio coordinato di backend e frontend è separato da questa prova. Dopo il primo job ordinario con il nuovo codice, controllare il log `events_catalog_archive`, la generazione e l'hash della copia, il conteggio API e una risposta `degraded` con data di verifica. Se l'archivio fallisce, il catalogo resta pubblicabile ma il log `ERROR` richiede intervento. La regola lifecycle è già attiva e non ha oggetti giornalieri da eliminare al momento della sua applicazione.
