# Centro di gestione: collegamenti preparati e spenti — 4 dicembre 2026

## Decisione del proprietario

Tutti i **nuovi** collegamenti dal pannello all'app restano spenti. Sponsor
deve restare spento. Le webcam già visibili nell'app restano operative, ma le
nuove modifiche dal pannello devono essere bloccate prima della prossima
attivazione del flusso di gestione. Ogni sezione si prepara in una fase
indipendente, senza includere Mercati, che resta in pausa. Nessun contenuto
del pannello deve comparire nell'app per effetto di una bozza, di un'anteprima,
di un salvataggio o del solo collegamento tecnico.

Questo documento descrive lo stato osservato nel codice e nel catalogo
pubblico, e definisce i blocchi necessari. Non equivale a un deploy né certifica
che i blocchi futuri siano già installati nel servizio in produzione.

Due blocchi lato API sono stati preparati il 4 dicembre in rami separati
`codex/panel-sponsor-lock-20261204` e
`codex/panel-webcam-write-lock-20261204`. I relativi test mirati sono verdi,
ma i blocchi **non sono distribuiti**. Fino alla distribuzione l'API online
mantiene le possibilità di scrittura osservate sotto.

La UI protetta è stata preparata nel repository esterno del pannello, ramo
`codex/panel-safe-readonly-20261204` dal commit online `6775705`. Tratta i
flag amministrativi mancanti come un blocco, mostra Sponsor spento e Webcam
in sola lettura e lascia visibili le informazioni già presenti. I suoi
217 test, lint e build sono verdi; la pagina Sponsor locale è stata osservata
nel browser. Non è distribuita. Il pannello online usa ancora due revisioni
API con tag (`sponsor-card-c3c2a80` e `webcams-bbbfdbb`): il blocco sul
servizio deve arrivare proprio alle revisioni che il pannello chiamerà.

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
| Sponsor | Il catalogo pubblico letto il 4 dicembre riporta `enabled:false`, revisione 118 e zero campagne pubbliche. L'app mostra card solo quando il catalogo è abilitato e valido. | Il pannello permette già di accendere l'interruttore generale con una conferma modale; `PUT /api/admin/promotions/state` può salvare `adsEnabled:true`. Serve una chiusura lato servizio prima di considerare Sponsor in pausa sicura. Nessuna accensione ora. |
| Webcam | Il pannello raggiunge l'API di gestione; i controlli modificano le anteprime pubbliche. Le webcam correnti rimangono disponibili. | Bloccare le nuove scritture amministrative sul servizio, mantenendo la lettura pubblica e lo stato già salvato. Una conferma nell'interfaccia da sola non è sufficiente. |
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
raggiunte tramite tag separati e non ricevono quella percentuale. Questo
permette una prova QA su nuovi tag senza spostare il traffico dell'app, ma
va verificato il costo della revisione e il binding del pannello prima del
deploy.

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
non è `true`, senza alterare la lettura pubblica. Prima di distribuirli,
correggere gli stati mostrati nel pannello e verificare che le richieste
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
Run e nessuna build cloud o Android. La build locale del pannello è passata.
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
È solo una sorgente di build. Nessuna immagine è stata costruita o distribuita;
il traffico Cloud Run ordinario resta al 100% sulla revisione
`meteofriul-api-play-b6fbe4d-001`. L'API attualmente chiamata dal pannello
non espone ancora i due blocchi nuovi: la Fase 0 non è conclusa online.
