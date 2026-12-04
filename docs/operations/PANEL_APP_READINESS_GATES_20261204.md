# Centro di gestione: collegamenti preparati e spenti — 4 dicembre 2026

## Decisione del proprietario

Tutti i **nuovi** collegamenti dal pannello all'app restano spenti. Sponsor
deve restare spento. Le webcam già visibili nell'app restano operative, ma le
nuove modifiche dal pannello devono essere bloccate prima della prossima
attivazione del flusso di gestione. Ogni sezione si prepara in una fase
indipendente, senza includere Mercati, che resta in pausa. Nessun contenuto
del pannello deve comparire nell'app per effetto di una bozza, di un'anteprima,
di un salvataggio o del solo collegamento tecnico.

Questo documento descrive lo stato osservato nel codice, nei cataloghi
pubblici e nella revisione QA con tag, e definisce i blocchi necessari. La
revisione QA non equivale al collegamento del pannello né a un rilascio
dell'app.

Due blocchi lato API sono stati preparati il 4 dicembre in rami separati
`codex/panel-sponsor-lock-20261204` e
`codex/panel-webcam-write-lock-20261204`. I relativi test mirati sono verdi.
Una loro immagine combinata è distribuita solo sul tag QA a traffico ordinario
zero. Le vecchie API chiamate dal pannello restano quelle osservate sotto.

La UI protetta è stata preparata nel repository esterno del pannello, ramo
`codex/panel-safe-readonly-20261204` dal commit online `6775705`. Tratta i
flag amministrativi mancanti come un blocco, mostra Sponsor spento e Webcam
in sola lettura e lascia visibili le informazioni già presenti. I suoi
217 test, lint e build sono verdi; la pagina Sponsor locale è stata osservata
nel browser. Non è distribuita. Il pannello online usa ancora due revisioni
API con tag (`sponsor-card-c3c2a80` e `webcams-bbbfdbb`): prima di usarlo,
il binding deve passare alla nuova API verificata e l'interfaccia protetta
deve essere distribuita, con controllo separato.

PR bozza aperte: [Sponsor 93](https://github.com/meteofriul/meteofriul-app/pull/93),
[Webcam 94](https://github.com/meteofriul/meteofriul-app/pull/94) e
[UI pannello 6](https://github.com/meteofriul/meteofriul-inserzioni/pull/6)
contro il ramo online del pannello. Sono proposte di revisione, non merge.
Le CI delle due PR API sono completamente verdi al controllo del 4 dicembre:
`backend`, `frontend` e `hosting-preview-tool` in entrambe le PR. Il pannello
non ha un workflow CI nel suo repository; la sua verifica resta locale.

## Stato verificato

| Sezione | Stato attuale | Punto da chiudere prima di usarla |
| --- | --- | --- |
| Sponsor | Il catalogo pubblico letto il 4 dicembre riporta `enabled:false`, revisione 118 e zero campagne pubbliche. L'app mostra card solo quando il catalogo è abilitato e valido. | Il pannello permette ancora di accendere l'interruttore generale tramite la vecchia API. Collegare la UI protetta a una revisione con il blocco server, dopo la prova amministrativa. Nessuna accensione ora. |
| Webcam | Il pannello raggiunge ancora la vecchia API di gestione; i controlli possono modificare le anteprime pubbliche. Le webcam correnti rimangono disponibili. | Collegare la UI protetta a una revisione che blocchi le nuove scritture, mantenendo la lettura pubblica e lo stato già salvato. Una conferma nell'interfaccia da sola non è sufficiente. |
| Eventi manuali | Il pannello conserva bozze locali e anteprime. Il catalogo dell'app è letto dai servizi Eventi esistenti. | Manca un percorso di pubblicazione manuale approvato. Definire validazione, revisione e inserimento senza sostituire i lotti raccolti dalle fonti. |
| Consiglio del giorno | Nel pannello esistono bozza, conferma e pubblicazione separati. La pubblicazione è bloccata dal servizio editoriale; il lettore Home si trova in un ramo app non integrato in `main`. | Completare il contratto di lettura e l'anteprima fedele alla Home, con interruttore remoto spento per impostazione iniziale. Il flag di build dell'esperimento precedente non dà un'accensione remota. |
| Scopri | Le future schede editoriali non hanno un canale pubblico pronto. La vista attuale del pannello include Mercati. | Progettare solo i futuri contenuti Scopri in una fase propria; non toccare Mercati né farlo entrare per trascinamento nel rilascio. |

Il badge «Collegato con l'App» nel pannello indica che un'API risponde; non
certifica che una sezione sia pubblicata. Per Sponsor e Webcam la dicitura
attuale può far credere che le due cose coincidano. Prima dell'uso operativo
il pannello deve distinguere chiaramente **accesso**, **sola lettura** e
**pubblicazione attiva**.

Lettura pubblica sulle due revisioni attualmente chiamate dal pannello il
4 dicembre: Sponsor `enabled:false`, revisione 118, zero campagne; Webcam
`ok:true`, 35 schede, 30 con anteprima. Il servizio Cloud Run
`meteofriul-api` manda il 100% del traffico ordinario alla revisione
`meteofriul-api-play-b6fbe4d-001`; le revisioni Sponsor e Webcam sono
raggiunte tramite tag separati e non ricevono quella percentuale. La prova QA
con un nuovo tag non ha spostato il traffico dell'app. Il pannello online non
è stato collegato al tag QA.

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

**Fase 0 — chiusure e semantica.** Mantenere Sponsor OFF. I due blocchi server
sono preparati nei rami sopra: il primo restituisce un catalogo Sponsor vuoto
quando `PROMOTIONS_PUBLICATION_ENABLED` non è `true` e rifiuta l'accensione;
il secondo rifiuta le scritture Webcam quando `WEBCAM_ADMIN_WRITES_ENABLED`
non è `true`, senza alterare la lettura pubblica. Prima di collegarli al
pannello, correggere gli stati mostrati nell'interfaccia e verificare che le richieste
bloccate non cambino revisione né endpoint pubblico. I flag sono spenti per
impostazione iniziale; l'attivazione futura richiede una decisione distinta.

**Fase 1 — Consiglio del giorno.** Integrare il lettore Home in un ramo da
`main`, con interruttore remoto inizialmente OFF, fallback al consiglio
automatico e precedenza delle allerte ufficiali. Confrontare l'anteprima del
pannello con la Home reale in italiano e friulano, Web e Android. Provare
bozza, conferma, pubblicazione negata a canale spento, ritiro e riavvio.
Accensione solo dopo revisione separata del pannello e del servizio.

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

## Confini della verifica odierna

Audit di codice e lettura dei cataloghi Sponsor e Webcam pubblici; nessun
controllo amministrativo mutativo, nessuna pubblicazione, nessun job Cloud
Run e nessuna build Android. Una sola build Cloud Build e una sola revisione
Cloud Run QA con tag sono state eseguite. La build locale del pannello è passata.
Il pannello online deriva da un ramo esterno che include lavoro
Mercati: non è stato modificato né portato automaticamente nel `main` di
questo repository.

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

Sul tag QA, Sponsor è `enabled:false`, revisione 118 e zero campagne, come
sull'API precedente. Le 35 webcam hanno gli stessi campi pubblici e gli stessi
identificativi dell'API precedente; 30 conservano l'immagine. Entrambe le API
amministrative rispondono alla richiesta CORS dal dominio del pannello e
rifiutano una lettura anonima con HTTP 401. Nelle due ore esaminate non sono
comparsi log di gravità `ERROR` per la revisione QA. Entrambi i flag sono
assenti nella configurazione della revisione, quindi valgono i default spenti.

Una prova locale del pannello, con login Firebase autorizzato e proxy verso il
tag QA, ha letto gli stati amministrativi: Sponsor «Pubblicazione spenta» con
interruttore disabilitato; Webcam «Sola lettura», 30 anteprime ON e 5 «solo
fonte», con comandi di modifica disabilitati. Il token non è stato copiato né
registrato. Nessuna richiesta PUT è stata inviata. I rifiuti HTTP 423 e la
revisione invariata sono stati provati nei test locali e nella CI, non con una
scrittura amministrativa live.

## Collegamento preparato, non applicato

Il pannello online continua a chiamare `sponsor-card-c3c2a80` sulla revisione
`meteofriul-api-card-c3c2a80` e `webcams-bbbfdbb` sulla revisione
`meteofriul-api-webcams-bbbfdbb`. Entrambi i tag servono lo 0% del traffico
ordinario e continuano ad accettare le scritture previste dal vecchio codice.
Il tag QA punta a `meteofriul-api-panelqa-f87d01e4`, anch'esso allo 0%.

Per il cutover, prima portare le PR 93 e 94 in `main` secondo i gate del
repository e confrontare il backend approvato con l'archivio della build QA.
Se coincidono, riassociare **insieme** i due tag esistenti alla revisione
protetta, senza cambiare la quota del 100% sulla revisione Play. In questo
modo il pannello mantiene gli URL già configurati e non richiede una nuova
eccezione CSP. Rileggere subito entrambi gli stati amministrativi, il
catalogo Sponsor e tutte le webcam. Solo dopo distribuire la UI protetta
della PR pannello 6 e ripetere la prova in browser. Se il backend approvato
non coincide, costruire un'immagine dal commit approvato e ripetere la QA
prima di muovere i tag. I vecchi mapping sono registrati sopra per il piano
di ripristino; ripristinarli riaprirebbe le scritture e quindi non è un
rollback automatico sicuro.

L'API attualmente chiamata dal pannello non espone ancora i due blocchi
nuovi: la Fase 0 non è conclusa online. Nessun tag operativo, Hosting, Web o
Android è stato modificato da questa preparazione.
