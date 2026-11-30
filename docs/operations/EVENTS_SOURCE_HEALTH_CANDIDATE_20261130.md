# Eventi: esito del ciclo e salute delle fonti — candidato del 30 novembre 2026

## Perimetro

Ramo `codex/events-source-health-20261130`, creato da `origin/main` `1eb0d4ad`.
La proposta riguarda il job ordinario Eventi e una policy di allarme per fonte.
Il checkout Mercati, le schede Teatro Verdi Pordenone, gli adapter delle fonti,
il frontend, Web e Android non sono modificati. Galleria Spazzapan è già
disabilitata nel controllo online dal 19 novembre e non viene riattivata.

Questo documento descrive **codice candidato**: non attesta un deploy, un
nuovo allarme attivo o un recupero della fonte Magazzino delle Idee.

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

1. Completare test locali, diff e CI su PR. Eseguire un collaudo QA con chiave
   catalogo separata: una fonte fallita e una riuscita, verifica di salvataggio,
   log con tutti i nomi, esito del job, fonti visibili nell'API QA. Provare anche
   fallimento del salvataggio senza falso log `event_sources_unavailable`.
2. Applicare e rileggere **solo** la nuova policy per fonte prima di cambiare
   l'immagine del job ordinario. La policy non riceve log dal codice corrente,
   quindi questa sequenza non nasconde le segnalazioni esistenti.
3. Solo dopo il readback della policy, aggiornare la sola immagine del job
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

Non ci sono ancora prove cloud QA, readback di policy o distribuzione del
worker per questo candidato.
