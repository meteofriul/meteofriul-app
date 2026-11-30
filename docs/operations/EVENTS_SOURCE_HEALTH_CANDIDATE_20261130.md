# Eventi: esito del ciclo e salute delle fonti — candidato del 30 novembre 2026

## Perimetro

Ramo `codex/events-source-health-20261130`, creato da `origin/main` `1eb0d4ad`.
La proposta riguarda il job ordinario Eventi e una policy di allarme per fonte.
Il checkout Mercati, le schede Teatro Verdi Pordenone, gli adapter delle fonti,
il frontend, Web e Android non sono modificati. Galleria Spazzapan è già
disabilitata nel controllo online dal 19 novembre e non viene riattivata.

Il worker pubblico non è ancora stato aggiornato. La policy per fonte è stata
attivata e riletta dopo il collaudo QA; il codice pubblico precedente non
emette ancora il nuovo evento. Il recupero di Magazzino descritto sotto
riguarda la sola copia QA, non il catalogo pubblico.

## Comportamento candidato

- Le fonti attive continuano a essere raccolte sequenzialmente in processi
  isolati, con i budget esistenti. I lotti `stale`/`unavailable` non sono
  esposti dal lettore pubblico; le altre fonti conservano i dati verificati.
- Se il ciclo ordinario salva il catalogo ma una fonte resta non verificata,
  Cloud Run termina con successo **per il ciclo** e produce, dopo il salvataggio,
  un solo `event_sources_unavailable` con tutti i nomi interessati. Il log
  contiene per ciascuna fonte stato, tipo di errore e date, senza URL di
  dettaglio. Produce anche il
  riepilogo `event_source_verification` già esistente.
- Una fonte assente dal risultato o con stato sconosciuto continua a far
  fallire il job. Fallimenti di Storage e del monitor annuale mantengono
  l'esito fallito. Anche i tentativi mirati e il recupero condizionale
  TurismoFVG mantengono l'esito fallito se la fonte resta non verificata.
- Il monitor annuale TurismoFVG non viene eseguito contro una fonte `stale`:
  registra `unverified/source_unavailable`; l'allarme della fonte porta la
  causa primaria. I monitor candidati Palazzo Attems/GiroFVG restano separati.
- La nuova policy `events-sources-unavailable` filtra il log del job ordinario,
  estrae la lista dei nomi e invia al massimo una notifica per ciclo; il limite
  configurato è un'ora tra notifiche della policy. Le fonti in pausa non
  compaiono nel riepilogo. La policy non misura da sola la
  freschezza dell'API né una ripresa riuscita.

## Sequenza di attivazione necessaria

1. Test locali, diff, CI della PR, build QA, copia separata del catalogo e
   singola esecuzione cloud sono stati completati come registrato sotto.
   Il fallimento del salvataggio senza falso log è coperto dal test offline;
   non è stato provocato su Storage QA. Non esiste un'API QA separata puntata
   alla copia: la visibilità è verificata solo dal gate e dal catalogo letto.
2. La nuova policy per fonte è stata applicata e riletta `unchanged` prima di
   cambiare l'immagine del job ordinario. Il codice pubblico precedente non
   produce il nuovo evento, quindi le segnalazioni esistenti restano attive.
3. Dopo l'aggiornamento di questo rapporto e un nuovo controllo del diff,
   aggiornare la sola immagine del job
   ordinario con il digest già collaudato. Non cambiare Scheduler, IAM, limiti,
   chiave del catalogo, job condizionale o app.
4. Controllare il primo ciclo reale: esecuzione, log, generazione del catalogo,
   stati delle 15 fonti, API pubblica e comportamento delle policy. Non
   indurre un guasto del provider per provocare una mail; la consegna su un
   futuro errore reale resta una verifica aperta.

## Limiti espliciti

- `events-refresh-last-success` usa la metrica Cloud Run del nome job: una
  corsa manuale riuscita sullo stesso job può chiudere l'incidente anche senza
  un ciclo ordinario completo. La documentazione della policy lo segnala;
  non va usata da sola per certificare la freschezza.
- Il recupero automatico limitato resta attivo **solo per TurismoFVG**. Per
  Magazzino delle Idee e altre fonti transitorie questa proposta aggiunge
  diagnosi per fonte, ma non un retry automatico. Estenderlo richiede un
  disegno separato con claim, budget, concorrenza e prove su un catalogo QA;
  non si deve ampliare in silenzio l'esistente job condizionale.
- Teatro Verdi Pordenone (117 pagine in revisione il 30 novembre) è un tema
  distinto di estrazione e qualità, rinviato dal proprietario.

## Verifiche locali

- `python -m unittest tests.test_pilot_cloud -q`: 42 test superati.
- `pwsh -NoProfile -File scripts/production-job-operations.contract.tests.ps1`:
  superato dopo l'aggiunta della policy e del controllo dell'estrattore.
- `python -m compileall -q app/events/pilot_cloud.py tests/test_pilot_cloud.py`:
  superato.
- Suite backend completa: 2.122 test, due fallimenti in
  `test_dependency_security.LxmlSecurityTests` (`iterparse` e
  `ETCompatXMLParser`) con `lxml` globale, già osservati sul baseline senza
  la modifica Eventi il 27 novembre. Non riguardano i file modificati, ma la
  suite locale non può essere dichiarata verde.

## Prove cloud isolate del 30 novembre

- La [CI della PR 73](https://github.com/meteofriul/meteofriul-app/actions/runs/46402776398)
  è verde per backend, frontend e strumenti di anteprima hosting sul commit
  `8cf7a3db458ad465be926af9af4078d16b58ac87`.
- L'archivio `git archive` del solo backend ha SHA-256
  `1E9B83042B227F0246160D7D6BF9B8287CE1A2B69B3E00EEA261131DECB18287`.
  Cloud Build `4596a375-38ef-4968-8072-4816aac2ecae` è riuscito con tag
  unico; digest immutabile
  `sha256:89cb375905a547215ab3299046e7ce2329c170c49420d3f0d627779f80837da4`.
- Il catalogo pubblico generazione `1796011802368066` è stato copiato nella
  sola chiave `pilot/events/qa/source-health-8cf7a3db-20261130/catalog.json`
  con precondizione di non sovrascrittura: stessa dimensione e stesso MD5
  iniziali. La singola esecuzione QA
  `meteofriul-events-source-health-qa-20261130-tjbv4` è terminata
  `Completed=True` in 11 minuti e 22 secondi; la copia è passata alla
  generazione `1796036509289883`, mentre il pubblico è rimasto
  `1796011802368066`.
- Nel catalogo QA Magazzino delle Idee è `fresh` con zero eventi (fonte
  verificata senza eventi futuri) e il log `event_source_recovered` registra
  il recupero della copia. TurismoFVG è `partial` con 1.380 schede e 16 in
  revisione. Galleria Spazzapan resta in pausa. Teatro Verdi Pordenone è
  `stale` con `adapter_exception/ValueError`; le 117 pagine in revisione
  precedenti non diventano schede visibili. Il nuovo log
  `event_sources_unavailable` nomina esattamente Teatro Verdi Pordenone,
  dopo la scrittura QA; questo dimostra il percorso di un ciclo completato
  con una fonte non verificata, senza alterarne il lettore.
- La policy `events-sources-unavailable` è stata creata con `Apply` e riletta
  con `Audit` come `unchanged/ready=true` sul canale email operativo.
  La consegna di una futura email reale non è ancora osservata.
- Il job QA temporaneo è stato eliminato dopo il readback; la copia del
  catalogo e i log restano come evidenza della prova.

Il job pubblico, Scheduler, IAM e app Web/Android restano invariati a questa
fase. Il job QA temporaneo non aveva Scheduler.
