# Consiglio del giorno: preparazione del lettore Home — 4 dicembre 2026

Questa fase prepara il collegamento tecnico futuro. Non rivede né amplia i
contenuti redazionali e non accende il canale pubblico.

## Audit

Il pannello operativo conserva tre passaggi distinti: salvataggio della bozza,
conferma del contenuto e pubblicazione. Quest'ultima è bloccata dal servizio
editoriale quando `EDITORIAL_PUBLICATION_ENABLED` non è `true`; il flag è spento
per impostazione iniziale. Il lettore Home del precedente ramo editoriale era
invece vincolato a `VITE_EDITORIAL_ADVICE_ENABLED`, un flag di build. Il `main`
dell'app non conteneva ancora né il lettore né le rotte editoriali.

L'anteprima nel pannello riproduce titolo, testo, tipo e scheda Sintesi, ma non
è ancora identica alla Home attuale: la Home include anche l'icona meteo a lato
e usa i colori e le misure correnti. Il pannello offre per ora testo editoriale
solo in italiano. Questa fase non introduce copie friulane non revisionate.
La correzione dell'anteprima è ora nella
[PR pannello #8](https://github.com/meteofriul/meteofriul-inserzioni/pull/8),
in bozza e basata sul ramo del pannello già in uso; non è distribuita.

## Modifiche preparate nel ramo

Il ramo `codex/editorial-home-readiness-20261204` parte dal `main`
`d601a08f8be7f93781f8ae2c943c23ad9ebc1939`. Riporta il servizio editoriale
già preparato, con autenticazione e ruolo dedicato, revisioni, controllo degli
intervalli, conferma vincolata al contenuto e ritiro. Il canale resta spento per
default: in tale stato la rotta pubblica restituisce `item: null` senza leggere
Firestore e la rotta di pubblicazione rifiuta l'operazione.

La Home legge una risposta che dichiari esplicitamente
`publicationEnabled: true` e un contenuto pubblicato valido. In mancanza di
questi requisiti, per errore o per timeout, rimane il consiglio meteo automatico.
Una notifica ufficiale continua ad avere precedenza. In friulano resta il
consiglio automatico finché il pannello non consentirà un testo FUR revisionato.
Il testo editoriale occupa soltanto il riquadro del consiglio, lasciando intatta
la sintesi OSMER. Il lettore non richiede una nuova build per accendere il
canale dopo una futura release approvata: il servizio decide da remoto.

Per limitare il traffico, il lettore interroga l'API all'apertura della Home e
ogni 15 minuti mentre la pagina è visibile, oltre che al ritorno in primo piano.
La risposta pubblica può restare nella cache del browser per 5 minuti; la
richiesta scade dopo 4 secondi. Questi limiti comportano un ritardo massimo
operativo da misurare per attivazioni e ritiri. A canale spento le richieste
restano possibili, ma non producono letture Firestore. Nessun job è stato
aggiunto.

## Verifiche locali

- Backend editoriale: 10 test superati, compreso il canale spento senza lettura
  Firestore. Un test HTTP locale copre salvataggio, conferma, rifiuto della
  pubblicazione a canale spento senza avanzamento della revisione e ritiro
  dopo una pubblicazione simulata solo in memoria. `compileall` superato.
- Frontend mirato: 8 test superati per contratto, Home, precedenza allerta e
  riattivazione del lettore.
- Frontend completo: 5.131 test superati, 13 saltati; lint e build Web superati.
  L'ambiente locale ha Node 24.22.1 e npm 11.19.1, mentre il progetto prescrive
  Node 22.17.1 e npm 10.9.2: la CI deve confermare la toolchain prescritta.
- Backend completo: 2.173 test superati, 2 saltati, 2 falliti nel test di
  sicurezza XML. I due fallimenti sono dovuti a `lxml 5.4.0` globale: il
  progetto prescrive `lxml 6.1.0` in `backend/requirements-dev.txt`. La prima
  raccolta aveva richiesto `PYTHONPATH=.;tests` per gli import tra moduli test.
- La [CI della PR app #98](https://github.com/meteofriul/meteofriul-app/actions/runs/47346854729)
  è verde sul ramo prima del test HTTP aggiuntivo: frontend, backend e controllo
  Hosting preview sono tutti riusciti. Il nuovo commit richiede la propria CI.
- Pannello: 234 test, lint e build superati. Anteprima vuota e con messaggio
  multilinea osservate nel browser interno a 390×844 nella prova visiva;
  nessun account reale o comando di pubblicazione è stato usato.
- Prova browser locale con servizio e archivio solo in memoria, autenticazione
  simulata e canale spento: una bozza è stata salvata, confermata in un secondo
  passaggio e ritrovata in `Pronti 1` dopo il ricaricamento. `Pubblicate 0` e il
  comando di pubblicazione disabilitato. I servizi locali sono stati fermati e
  le pagine temporanee di prova rimosse; nessun dato live è stato coinvolto.

## Verifiche ancora necessarie

I rami non sono distribuiti. Occorrono prova visiva della Home candidata su Web
e Android, confronto finale con l'anteprima, verifica con autenticazione reale
del ciclo bozza/conferma/rifiuto del publish/ritiro/riavvio, quindi i gate di
release e le
autorizzazioni distinte per API, Web, Android e Play. In FUR è stato verificato
il fallback nel test, non un contenuto editoriale tradotto. Nessuna AAB,
installazione sul telefono, modifica a Mercati, job o dato live è stata
eseguita. Il servizio pubblico corrente non serve ancora il nuovo lettore.
