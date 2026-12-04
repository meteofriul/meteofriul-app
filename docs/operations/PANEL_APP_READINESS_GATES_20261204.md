# Centro di gestione: collegamenti preparati e spenti — 4 dicembre 2026

## Decisione del proprietario

Tutti i **nuovi** collegamenti dal pannello all'app restano spenti. Sponsor
deve restare spento. Le webcam già visibili nell'app restano operative, ma le
nuove modifiche dal pannello devono essere bloccate prima della prossima
attivazione del flusso di gestione. Ogni sezione si prepara in una fase
indipendente, senza includere Mercati, che resta in pausa. Nessun contenuto
del pannello deve comparire nell'app per effetto di una bozza, di un'anteprima,
di un salvataggio o del solo collegamento tecnico.

Le due protezioni API delle PR [#93 Sponsor](https://github.com/meteofriul/meteofriul-app/pull/93)
e [#94 Webcam](https://github.com/meteofriul/meteofriul-app/pull/94) sono
integrate nel `main` dell'app a `4d78005a886f9755fbae32477d83af09e8332fb6`;
la [CI main](https://github.com/meteofriul/meteofriul-app/actions/runs/47327444573)
è verde. Il backend approvato coincide con l'immagine QA combinata
`sha256:370ddebd07b92df4057c19fc52d15cbf8c002e34fa6a426dd5acf84fc6db8d61`.
I tag operativi del pannello `sponsor-card-c3c2a80` e `webcams-bbbfdbb`
puntano ora alla revisione protetta `meteofriul-api-panelqa-f87d01e4`.
Il traffico ordinario dell'app resta 100% sulla revisione Play precedente.
Entrambi i flag di attivazione sono assenti e quindi spenti.

La UI protetta è distribuita sul solo Hosting `meteofriul-inserzioni`,
versione `44e8ab7a535d2878`, dalla build funzionale `4a33209` del ramo
[`codex/panel-safe-readonly-live-20261204`](https://github.com/meteofriul/meteofriul-inserzioni/pull/7).
Questo ramo parte dal commit `469e810`, che riproduce i file della release
Hosting del 23 novembre. La vecchia [PR pannello #6](https://github.com/meteofriul/meteofriul-inserzioni/pull/6)
partiva da codice dell'8 novembre: è stata chiusa e non distribuita. Il ramo
Mercati e le schede Mercati non sono stati modificati. I 234 test del pannello,
lint e build sono verdi; il repository del pannello non ha un workflow CI.

## Stato verificato

| Sezione | Stato attuale | Punto da chiudere prima di usarla |
| --- | --- | --- |
| Sponsor | Catalogo pubblico `enabled:false`, revisione 118 e zero campagne; API e UI impediscono l'accensione. La prova autenticata online mostra OFF e interruttore disabilitato. | Definire e verificare la doppia conferma prima di un'eventuale accensione futura, con autorizzazione distinta. |
| Webcam | Le 35 webcam pubbliche restano leggibili (30 anteprime ON, 5 solo fonte); API e UI bloccano nuove modifiche. | Progettare la conferma e verificare permessi e readback prima di abilitare scritture future. |
| Eventi manuali | Il pannello conserva bozze locali e anteprime. Il catalogo dell'app è letto dai servizi Eventi esistenti. | Manca un percorso di pubblicazione manuale approvato. Definire validazione, revisione e inserimento senza sostituire i lotti raccolti dalle fonti. |
| Consiglio del giorno | Nel pannello esistono bozza, conferma e pubblicazione separati. La pubblicazione è bloccata dal servizio editoriale; il lettore Home si trova in un ramo app non integrato in `main`. | Completare il contratto di lettura e l'anteprima fedele alla Home, con interruttore remoto spento per impostazione iniziale. Il flag di build dell'esperimento precedente non dà un'accensione remota. |
| Scopri | Le future schede editoriali non hanno un canale pubblico pronto. La vista attuale del pannello include Mercati. | Progettare solo i futuri contenuti Scopri in una fase propria; non toccare Mercati né farlo entrare per trascinamento nel rilascio. |

La Panoramica del pannello distingue ora «Pubblicazione spenta» per Sponsor
e «Sola lettura» per Webcam. La presenza di un'API non prova la pubblicazione.

Lettura pubblica sui due tag ora chiamati dal pannello il 4 dicembre: Sponsor
`enabled:false`, revisione 118, zero campagne; Webcam `ok:true`, 35 schede,
30 con anteprima. Il servizio Cloud Run
`meteofriul-api` manda il 100% del traffico ordinario alla revisione
`meteofriul-api-play-b6fbe4d-001`; le revisioni Sponsor e Webcam sono
raggiunte tramite tag separati e non ricevono quella percentuale. Nessuna
nuova build Web/Android o AAB è stata prodotta per questo collegamento.

## Procedura comune per una futura attivazione

1. **Prepara e rivedi.** Salva una bozza separata dal dato pubblico e mostra
   l'anteprima usando le stesse regole di resa dell'app. Confermare il
   contenuto fissa una revisione immutabile. Modificarlo richiede una nuova
   conferma; la bozza non modifica l'app.
2. **Autorizza il collegamento.** Dopo i test di quella sezione, abilita in
   modo esplicito il suo canale lato servizio, spento per impostazione
   iniziale. È un'operazione distinta dalla conferma del contenuto e richiede
   verifica dell'identità, della revisione e del perimetro della sezione.
3. **Pubblica con una seconda conferma.** Mostra la revisione esatta, la
   collocazione, l'intervallo e l'effetto visibile nell'app; conferma
   separatamente la pubblicazione. Il servizio ricontrolla permessi,
   revisione, validità e conflitti prima della scrittura. La risposta deve
   riportare la nuova revisione; in caso di timeout o esito incerto si
   rilegge lo stato prima di riprovare, senza duplicare la pubblicazione.
4. **Verifica e ritira.** Confronta stato amministrativo, endpoint pubblico e
   app Web/Android. Deve esserci un comando di ritiro indipendente che
   ripristina il contenuto precedente o il comportamento automatico previsto.

I passaggi 1 e 3 sono due conferme umane distinte; il passaggio 2 è il
blocco tecnico del canale. Disabilitare un pulsante nel browser non è un
blocco: il servizio deve negare la pubblicazione finché il canale è spento.
Le pubblicazioni delle sezioni sono indipendenti; abilitare Consiglio non
abilita Eventi, Sponsor o Scopri.

## Sequenza di lavoro e criteri di uscita

**Fase 0 — chiusure e semantica: distribuita.** Il servizio restituisce un
catalogo Sponsor vuoto quando `PROMOTIONS_PUBLICATION_ENABLED` non è `true` e
rifiuta l'accensione. Rifiuta le scritture Webcam quando
`WEBCAM_ADMIN_WRITES_ENABLED` non è `true`, senza alterare la lettura pubblica.
La UI mostra gli stati spento e sola lettura. I flag restano spenti; i test
verificano HTTP 423 e revisione invariata, mentre la prova live è stata solo
in lettura. L'attivazione futura richiede una decisione distinta.

**Fase 1 — Consiglio del giorno.** Integrare il lettore Home in un ramo da
`main`, con interruttore remoto inizialmente OFF, fallback al consiglio
automatico e precedenza delle allerte ufficiali. Confrontare l'anteprima del
pannello con la Home reale in italiano e friulano, Web e Android. Provare
bozza, conferma, pubblicazione negata a canale spento, ritiro e riavvio.
Accensione solo dopo revisione separata del pannello e del servizio.
La preparazione locale del lettore e del servizio è descritta nel
[rapporto della fase 1](EDITORIAL_HOME_READINESS_20261204.md); il confronto
visivo e la prova sui dispositivi restano aperti.

**Fase 2 — Eventi manuali.** Portare le bozze su un servizio con revisioni,
deduplicazione e conflitti espliciti. La pubblicazione si aggiunge al
catalogo Eventi senza cancellare o riscrivere gli eventi raccolti; catalogo
precedente e lotti delle fonti restano leggibili se la nuova via fallisce.
Confrontare le schede con quelle native dell'app.

**Fase 3 — Scopri editoriale.** Definire tipi di card, posizione e durata;
provare il fallback stagionale quando il canale è spento, scaduto o
irraggiungibile. Mercati resta fuori da questa fase.

**Fase 4 — Sponsor.** Solo quando richiesto dal proprietario, verificare
contratti, prenotazioni, privacy e anteprime; richiedere attivazione del
canale e pubblicazione in due operazioni distinte. Confermare dal catalogo
pubblico la visibilità reale e misurare il tempo di spegnimento nelle cache
dell'app e dell'API. Fino a quel momento il catalogo rimane disabilitato.

Ogni fase ha ramo `codex/` distinto, test del contratto e della resa, prova
su app reale quando pertinente e report del readback. Le autorizzazioni per
build Android, deploy Web/API e pubblicazione Play restano separate.

## Design

Il pannello usa già la famiglia visiva blu, bianco e azzurro dell'app. Le
anteprime devono riprodurre le schede dell'app, compresi icone, spaziature,
stati vuoti e testo; oggi l'anteprima Consiglio non coincide completamente
con la Sintesi pubblicata. La pagina iniziale del pannello deve comunicare
per ogni sezione uno stato semplice e verificato dal servizio:
**Bozze**, **Pronta ma spenta**, **Sola lettura**, **Attiva** o **Errore**.
Un colore o un badge non può sostituire la conferma esplicita né suggerire
che una bozza sia già nell'app.

## Verifiche e confini della distribuzione

Audit di codice e lettura dei cataloghi Sponsor e Webcam pubblici; nessun
controllo amministrativo mutativo, nessun job Cloud Run e nessuna build
Android. Una sola build Cloud Build e una sola revisione Cloud Run sono state
eseguite. I due tag API esistenti sono stati riassociati alla revisione
protetta; è stato distribuito il solo Hosting esterno del pannello. L'app Web,
Android e Play non sono stati distribuiti. Il pannello online deriva da un
ramo esterno che include lavoro Mercati precedente; il diff di questa
distribuzione non modifica quel lavoro e non lo porta nel `main` dell'app.

Verifiche locali dei blocchi: 34 test Sponsor/contratto e 13 test Webcam/API
superati; i 47 test combinati e `compileall` sono passati nel ramo QA
`codex/panel-api-gates-qa-20261204`, derivato dalle due PR. La suite backend
completa nel ramo Webcam ha eseguito 2.144 test con due errori XML nel test di
sicurezza, coerenti con la versione `lxml 5.4.0` globale invece della `6.1.0`
prescritta dal progetto. La CI remota delle PR ha invece superato anche la
suite backend completa nell'ambiente previsto.

L'archivio QA del backend deriva dal commit
`f87d01e45a15e960d753eb7e3dec1e647716bf47`: 194 file tracciati e 194
file estratti, SHA-256
`048F9F680105F1697D5B466B6131267DECD29D88902604F2DE9EC600AC74E543`.
La build Cloud Build `6c59ec8e-43ab-414f-bea8-e91cac9954e8` è riuscita in
39 secondi. Ha prodotto l'immagine con digest
`sha256:370ddebd07b92df4057c19fc52d15cbf8c002e34fa6a426dd5acf84fc6db8d61`.
La revisione `meteofriul-api-panelqa-f87d01e4` è pronta sul tag
`panel-gates-qa-20261204`, serve lo **0%** del traffico ordinario e non ha
istanze minime configurate. Il traffico Cloud Run ordinario resta al 100%
sulla revisione `meteofriul-api-play-b6fbe4d-001`.

La revisione QA è ora anche la più recente del servizio: una futura operazione
`--to-latest` non deve essere usata come scorciatoia di promozione. Qualsiasi
rollout successivo deve nominare esplicitamente immagine, revisione e quota di
traffico e rileggere il routing subito dopo.

Sui tag operativi dopo il cutover, Sponsor è `enabled:false`, revisione 118 e
zero campagne, come sull'API precedente. Le 35 webcam hanno gli stessi campi
pubblici e gli stessi identificativi dell'API precedente; 30 conservano
l'immagine. Entrambe le API
amministrative rispondono alla richiesta CORS dal dominio del pannello e
rifiutano una lettura anonima con HTTP 401. Nelle due ore esaminate non sono
comparsi log di gravità `ERROR` per la revisione QA. Entrambi i flag sono
assenti nella configurazione della revisione, quindi valgono i default spenti.

Una prova locale e una prova online del pannello, con login Firebase
autorizzato, hanno letto gli stati amministrativi: Sponsor «Pubblicazione
spenta» con interruttore disabilitato; Webcam «Sola lettura», 30 anteprime ON
e 5 «solo fonte», con tutti i 30 comandi Sospendi disabilitati. Il viewport
mobile 390×844 è stato controllato. Il token non è stato copiato né registrato.
Nessuna richiesta PUT è stata inviata. I rifiuti HTTP 423 e la revisione
invariata sono stati provati nei test locali e nella CI, non con una scrittura
amministrativa live.

## Identità dell'artefatto e controlli aperti

Il solo Hosting `meteofriul-inserzioni` serve la versione
`44e8ab7a535d2878`, rilasciata il 4 dicembre alle 13:02 CET. Gli SHA-256
online di `index.html`, `sw.js`, JavaScript e CSS principali coincidono con la
build locale del commit funzionale `4a33209`; CSP Report-Only presente e URL
dei tag invariati. Il pannello conserva le sezioni preesistenti e la
Panoramica. La rotta «Da controllare» si apre, ma nella prova online è rimasta
su «Controllo in corso…» oltre 15 secondi; i log del tag operativo mostrano
risposte HTTP 200, senza chiudere la diagnosi sul browser. Eventi e Scopri
mostravano ancora lo stato iniziale di caricamento nella lettura immediata.
Una seconda prova autenticata ha poi caricato la pagina e il contatore; il
primo ritardo non ha una causa unica confermata. Eventi e Scopri non sono
stati ricollaudati in modo completo. [Audit successivo](PANEL_OPS_LEGACY_TAGS_AUDIT_20261204.md).

Il tag `panel-gates-qa-20261204` resta sulla stessa revisione protetta, allo
0% del traffico ordinario. I vecchi mapping erano Sponsor →
`meteofriul-api-card-c3c2a80` e Webcam →
`meteofriul-api-webcams-bbbfdbb`; ripristinarli riaprirebbe le scritture e
non è un rollback automatico sicuro. Altri tag storici a vecchie revisioni
restavano raggiungibili tramite URL propri: i sei tag Sponsor/Webcam storici
sono stati inventariati nell'audit successivo e poi rimossi con
[verifica dedicata](PANEL_LEGACY_TAGS_RETIREMENT_20261204.md). Nessuna sezione
è stata accesa.
