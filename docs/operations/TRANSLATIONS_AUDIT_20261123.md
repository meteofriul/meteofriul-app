# Audit delle traduzioni dell'app — 23 novembre 2026

## Audit

Base: `origin/main` al commit `61ca8e5e`. Sono stati esaminati i percorsi Home, Meteo (Previsioni, Bollettino e Tempo Reale), Eventi, Scopri, località e impostazioni, con le copie e i modelli che alimentano la UI. Il ramo Mercati, le schede Mercati e le anteprime di laboratorio sono esclusi. L'analisi è statica: non attesta una prova su telefono o Safari.

L'interfaccia seleziona `it` o `fur`, salva la preferenza e aggiorna l'attributo `lang` del documento. Le otto famiglie di copy in `frontend/src/copy/` hanno chiavi e segnaposto IT/FUR corrispondenti, tranne 14 percorsi ridondanti in `confirmationActions` di Tempo Reale: in friulano il componente ricade sulla voce `unknown`, già tradotta. Questa asimmetria non produce una stringa italiana nella UI corrente.

I 109 record Scopri pubblicabili nel controllo di copertura hanno stato FUR approvato. Nell'Almanacco, 364 dei 366 profili dei santi hanno descrizioni curate in entrambe le lingue; le due descrizioni FUR ancora in revisione non vengono mostrate. I testi ufficiali OSMER possono restare in italiano e sono segnalati come tali nell'interfaccia friulana.

| Priorità | Incongruenza rilevata | Esito |
| --- | --- | --- |
| Alta | Le azioni per correggere o sostituire una segnalazione nella mappa Community erano scritte direttamente in italiano, anche con `fur` attivo. | Corretta nel ramo dedicato usando le copie già disponibili. |
| Media | Il credito dello sfondo radar e l'etichetta accessibile dei filtri Eventi erano fissi in italiano. | Corretti con etichette IT/FUR. |
| Media | Mancavano accenti in etichette visibili di località, stati Home e messaggi del Bollettino e delle webcam. | Corretti usando grafie già presenti nel progetto. |
| Bassa | La mappa illustrata del Bollettino mostra `Carnia`, `Tarvisiano` e `Laguna` anche in friulano. | Scelta cartografica/editoriale aperta; non modificata. |
| Bassa | La struttura `confirmationActions` di Tempo Reale non è simmetrica; il credito `translationCredit` del Bollettino è italiano ma non viene renderizzato. | Nessuna variazione funzionale necessaria ora. |

## Modifiche

Ramo `codex/translation-audit-fixes-20261123`, creato dal `main` remoto sopra indicato. Le modifiche riguardano solo stringhe localizzate, la dipendenza di aggiornamento del credito radar e i test pertinenti. Non cambiano i contenuti editoriali, le schede Mercati o le regole di selezione della lingua.

## Verifiche

- Test mirati iniziali: 134 passati in 6 file.
- Suite completa prima degli ultimi ritocchi ortografici: 5.073 test passati, 13 saltati; 552 file passati, 5 saltati, con `--maxWorkers=2`. La prima esecuzione parallela al lint aveva terminato con l'uscita inattesa di un worker, senza asserzioni fallite.
- Dopo gli ultimi ritocchi: 164 test mirati passati in 7 file, lint completo e build Web locale superati. Restano gli avvisi preesistenti su dimensione del chunk e import dinamico dell'Almanacco.
- Pubblicazione Web, build Android, installazione e verifiche su dispositivo: non eseguite.
