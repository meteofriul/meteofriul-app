# Scopri: inventario completo e lacune editoriali — 30 dicembre 2026

**Aggiornamento del 31 dicembre 2026.** La
[verifica per fonte](SCOPRI_WHY_SOURCE_REVIEW_20261231.md) ha corretto nel ramo
due «perché» selezionati (`why-003` e `why-205`) tramite overlay IT/FUR
separato dal catalogo storico. Restano **363 «perché» senza verifica puntuale**
e **411 blocchi Scopri** in totale. Sei «perché» fuori calendario sono stati
letti sulle fonti: nessuno è stato assegnato automaticamente a una data.
Le cifre 365/413 nelle sezioni datate 30 dicembre qui sotto descrivono lo stato
precedente a queste due correzioni.

## Aggiornamento del ramo dopo il primo audit

Il catalogo dei 69 proverbi riusati in «Si diceva che…» ha ora 69 spiegazioni
distinte, in italiano e friulano, in
`frontend/src/data/discover/traditionalSayingContexts.json`. Il lettore usa
questi testi senza modificare i proverbi originali né le loro finestre di
calendario. La revisione è **editoriale assistita**: il file dichiara
`independentHumanReview: false`; non è una certificazione linguistica di terzi.
Il test sulla vista reale verifica il corpo delle card in entrambe le lingue,
tutti gli 80 detti nei due anni di Pordenone e un campione di date per le quattro
province. L'anteprima locale su due giorni di giugno mostra la spiegazione IT/FUR.

Una seconda ricognizione degli import della vista ha trovato il catalogo
«I perché del Friûl», omesso dal primo CSV: 366 domande e risposte, una per
data. Il record `why-001` usa il testo sostitutivo di Palmanova, con controllo
assistito delle fonti; gli altri 365 recano soltanto una fonte nominale e il
catalogo stesso dichiara che non sono stati verificati singolarmente.
La [prima verifica puntuale delle fonti del 31 dicembre](SCOPRI_WHY_SOURCE_REVIEW_20261231.md)
esamina i sei record fuori calendario e tre affermazioni delicate già visibili;
documenta contraddizioni e correzioni necessarie senza attribuire approvazioni
premature ai record originali.
Il calendario ha 366 date ma 360 ID distinti: sei domande compaiono due volte,
sei non compaiono mai. Gli ID senza data sono `why-167`, `why-250`, `why-266`,
`why-272`, `why-286` e `why-298`. Non assegno loro nuove date senza leggere
le risposte e i giorni da sostituire.

L'inventario aggiornato contiene **2.597 record**. Il gate stretto trova
**413 blocchi distinti**: **365** «perché» con verifica della fonte aperta
(inclusi i sei non assegnati), **17** schede Ostermann con italiano in
`ready_draft` e **31** Consigli della terra senza fonte e revisione per voce.
I 69 detti inizialmente vuoti sono corretti nel ramo; la scoperta dei 366
«perché» rende il totale maggiore del primo audit, nonostante quella correzione.
Rimangono inoltre **121** Memorie segnalate per possibile testo formulare,
**95** proverbi dell'Almanacco con revisione linguistica aperta e **32** record
non pronti (14 Memorie, 10 proverbi, 2 profili del santo, 6 «perché» senza
data). I segnali delle
Memorie sono candidati da leggere, non 121 errori già dimostrati.
L'[inventario per record](SCOPRI_FULL_EDITORIAL_INVENTORY_20261230.csv) contiene
anche questi stati, con ID, testo, fonte e segnalazioni. Il lavoro non è chiuso:
la PR 101 resta in bozza, senza merge né pubblicazione Web/Android.

### Coda riconciliata con la vista

| Priorità | Insieme | Conteggio | Verifica necessaria |
| --- | --- | ---: | --- |
| 1 | «I perché del Friûl» | 365 | Confrontare ciascuna risposta IT/FUR con la fonte citata; 359 sono nel calendario, 6 non hanno data. Il solo `why-001` ha un controllo assistito registrato. |
| 2 | Ostermann | 17 | Rivedere testo e pagina del 1894 prima di approvare l'italiano; il catalogo locale non contiene la scansione delle pagine. |
| 3 | Consiglio della terra | 31 | Attribuire una fonte verificabile e uno stato per voce prima di farle passare il gate. |
| Lettura qualitativa | Memorie | 121 segnalate | Decidere per ciascuna se il testo racconta un fatto o presenta soltanto la rubrica; 14 ulteriori record sono non pronti. |
| Contratto Almanacco | Proverbi e santi | 95 + 2 | Completare revisione IT/FUR dei proverbi e fonte dei due profili; non sono conteggiati nei 413 blocchi di Scopri. |

Per dare un ordine alla lettura dei «perché», il CSV segnala **25** risposte
con parole assolute («unico», «sempre» ecc.) e **3** con lessico di salute o
cura. Sono indizi lessicali, non errori accertati; le due code possono
sovrapporsi. Nell'anteprima del 5 gennaio, per esempio, la risposta sul
Pignarûl cita un'«origine celtica» ma mostra soltanto la fonte nominale
«Tradizioni Popolari Friulane», senza URL o controllo per record. Questa è una
buona prima scheda da verificare, non una conclusione sulla sua falsità.

Le 17 schede Ostermann sono tutte presenti nel catalogo ma senza approvazione
IT. La pagina PDF dichiarata e lo stato ereditato dal catalogo sono:

| Stato fonte nel catalogo | Scheda e pagina PDF |
| --- | --- |
| `controllato` | `ost-0021` p. 96; `ost-0051` p. 608; `ost-0052` p. 609; `ost-0060` p. 87. |
| `controllato_parziale` | `ost-0003` p. 67; `ost-0015` p. 68; `ost-0016` p. 69; `ost-0017` p. 541; `ost-0018` p. 545; `ost-0020` p. 96; `ost-0036` p. 70; `ost-0037` p. 119; `ost-0038` p. 121; `ost-0040` p. 129; `ost-0047` p. 233; `ost-0056` p. 59; `ost-0058` p. 604. |

`ost-0050` resta nel file storico con italiano in bozza, ma è stato sostituito
in Scopri dalla scheda istituzionale di San Giorgio: il gate lo esclude dalla
vista e non lo confonde con una diciottesima scheda da approvare. Lo stato
`controllato` è un metadato preesistente, non una nuova lettura della pagina.
Il [volume del 1894](https://books.google.com/books?id=2tQVAAAAYAAJ) è
rintracciabile, ma le pagine specifiche non sono risultate accessibili in questa
sessione: non ho esteso né approvato i 17 racconti sulla base di un sommario.

Il lettore usa anche le fonti puntuali di `municipalityMilestoneSources.json`
quando un traguardo comunale non ne ha una propria: l'inventario ora applica
la stessa precedenza. Le immagini comunali e i file di ricerca non sono nuove
schede testuali; i loro crediti e le loro licenze richiedono un controllo
separato. L'inventario non equipara la presenza di un'etichetta fonte a una
verifica storica o agronomica.

### Verifiche dell'aggiornamento

- `npm test` nel frontend: 566 file superati, 5 saltati; 5.196 test superati,
  13 saltati. Comprende la rotazione IT/FUR di due anni a Pordenone e il
  campione delle quattro province. Non è una prova di lettura su Android reale.
- `npm run lint` e `npm run build` nel frontend: superati. Il warning noto
  sulla dimensione del chunk resta non bloccante.
- `python scripts/audit-scopri-editorial.py`: 2.597 righe. Con `--strict`
  termina ancora con codice 1 per **413** record, come previsto; il gate
  impedisce di chiamare chiusa la revisione.
- Anteprima locale in browser: detti IT/FUR del 23–24 giugno con corpo visibile;
  il 5 gennaio la scheda «I perché» espone una risposta e la sua fonte
  nominale. La pagina di revisione permette ora di aprire anche il «perché»
  associato alle due date mostrate.

Le sezioni seguenti documentano il **primo audit**, prima della correzione dei
69 detti e della scoperta dei 366 «perché». I numeri 2.231 e 117 e le card
senza spiegazione sono la baseline storica, non lo stato corrente.

## Stato e correzione del precedente esito

La dichiarazione di «chiusura editoriale» in
[`SCOPRI_EDITORIAL_CLOSURE_20261230.md`](SCOPRI_EDITORIAL_CLOSURE_20261230.md)
era troppo ampia. Quel controllo misurava la rotazione della vista pilota a
Pordenone nel 2026–2027 e la presenza dei testi di alcune rubriche. **Non
verificava che ogni detto avesse una spiegazione, non cercava istruzioni di
lavorazione nel corpo delle card, non copriva la qualità di tutte le Memorie,
né risolveva gli stati IT ancora in bozza.** Il ramo Scopri non è quindi
editorialmente pronto per il merge. La PR resta in bozza; la versione pubblica
dell'app non è cambiata.

L'[inventario per record](SCOPRI_FULL_EDITORIAL_INVENTORY_20261230.csv) è
generato da `python scripts/audit-scopri-editorial.py`. Al primo controllo
conteneva 2.231 righe, oggi 2.597:
testi IT/FUR, stati, fonte, file e segnali di attenzione. Include anche i
record non ancora pronti e il materiale dell'Almanacco usato o richiamato da
Scopri. `--strict` termina con codice 1 finché restano blocchi editoriali per
Scopri: al primo controllo segnalava **117 record distinti**. Il CSV è un inventario
strutturale, non una certificazione che 2.231 fonti esterne e traduzioni siano
state rilette indipendentemente una per una.

| Insieme | Record nel catalogo | Esito dell'inventario |
| --- | ---: | --- |
| Profili comunali | 215 | Testo IT/FUR e fonte presenti; tutti pronti secondo i metadati. |
| Traguardi comunali | 463 | Etichetta IT/FUR e fonte propria o ereditata presenti. |
| Memoria del giorno | 581 | 567 pronti; 366 date esatte coperte secondo il test di calendario. |
| «I perché del Friûl» | 366 | Catalogo convertito senza verifica per record; 360 ID distinti nelle 366 date e sei mai mostrati. |
| Archivio, Riti e Ostermann di Scopri | 116 | Testo IT/FUR presente, ma 17 Ostermann hanno ancora IT `ready_draft`. |
| «Si diceva che…» | 80 | 11 schede dedicate e 69 proverbi riusati dall'Almanacco. |
| Consigli della terra | 31 | 24 generali mensili, 6 condizionati al meteo, 1 generico; manca la provenienza per voce. |
| Profili del santo, nel calendario dell'Almanacco | 366 | 364 descrizioni curate; per il 30 marzo e il 12 aprile fonte e traduzione restano in revisione, quindi la card usa il solo nome come previsto dal contratto. |
| Proverbi dell'Almanacco | 379 | 369 selezionabili; 274 di questi hanno revisione IT/FUR `approved`. |

## Difetti accertati nella vista Scopri al primo controllo

1. **69 detti senza contesto.** I 69 record riusati da
   `traditionalSayingAlmanacReuse.json` non hanno un contesto. Il lettore
   `traditionalSayings.js` imposta inoltre `summary` a stringa vuota: compilare
   il solo descrittore non basterebbe a far comparire la spiegazione. Il
   componente mostra così solo la citazione. Tutti e 69 compaiono nella
   simulazione di Pordenone; 11 schede dedicate hanno un corpo. Il contratto
   descrive «Si diceva che…» come un detto *spiegato e contestualizzato*.
   L'audit precedente richiedeva soltanto il titolo dei detti, quindi non
   poteva rilevare questa lacuna. Aggiungere una frase generica uguale a tutte
   non la risolverebbe: ogni spiegazione deve interpretare proprio quel detto,
   conservare IT/FUR e distinguere la credenza dalla previsione attuale.
2. **Frase di lavorazione rimossa nel ramo.**
   `ost-0017-erbe-san-giovanni-unguento` compare nella rotazione e mostrava
   «Qui il tono deve restare storico…» con l'equivalente FUR. Le due frasi
   interne sono state tolte tramite una correzione di sola visualizzazione,
   senza modificare il catalogo storico vincolato da hash né aggiungere fatti
   non verificati.
   Il racconto resta breve: occorre controllare la pagina della fonte prima di
   estenderlo e approvare il testo IT/FUR. Il test della rotazione ora intercetta
   esplicitamente istruzioni editoriali come questa nelle card selezionate.
3. **17 schede Ostermann non soddisfano la regola di approvazione IT.** La
   selezione ammette `ready_it`/`archive_context` con FUR approvato; per 17
   schede senza racconto esteso approvato il catalogo conserva IT
   `ready_draft`. Dodici sono state realmente selezionate nel biennio a
   Pordenone. Il contratto richiede entrambe le lingue approvate. Occorre
   rivederle per record e coordinare regola, test e metadati: imporre subito
   un filtro rigido le farebbe sparire.
4. **31 Consigli della terra senza fonte e stato di revisione individuali.**
   Il filtro meteo ora evita che i sei consigli condizionati compaiano fuori
   contesto; restano però affermazioni pratiche prive di provenienza registrata
   per voce. I 24 consigli generali alternano due testi al mese, perciò la
   stessa frase ritorna spesso. La maggiore varietà deve seguire la verifica
   agronomica, non precederla.

Questi blocchi riguardano **117 record distinti**: 69 detti, 17 schede
Ostermann e 31 consigli. La scheda con la frase rimossa resta fra le 17 per
lo stato IT `ready_draft` e per la revisione della fonte da completare.

## Qualità da rivedere, senza bocciare automaticamente i record

- **Memoria del giorno:** un controllo lessicale trova 121 testi pronti con
  formule come «una memoria», «una voce» o «una traccia»; 41 testi pronti
  hanno meno di 20 parole nel corpo. I due gruppi si sovrappongono. La
  brevità non è da sola un errore: alcuni sono fatti completi, altri
  presentano la scheda invece di raccontare la persona o l'evento. Le righe
  sono marcate nel CSV per lettura una per una, con priorità alle 27
  `memory-copy-*` oggi pronte.
- **Repertorio dell'Almanacco, lavoro distinto:** le 369 voci selezionabili
  superano numericamente l'obiettivo di 366, ma solo 274 hanno entrambe le
  approvazioni registrate; 95 sono ancora aperte. Il calendario ha 33 date
  esplicite e usa la rotazione negli altri giorni. Questo non significa che
  Scopri sia vuoto: significa che l'obiettivo contrattuale di 366 proverbi
  distinti, approvati e assegnabili senza ripetizioni obbligate non è ancora
  dimostrato.
- **Profili del santo:** il 30 marzo e il 12 aprile non hanno ancora una
  descrizione approvata. Il fallback al nome evita un testo inventato, ma non
  chiude la ricerca della fonte e la revisione FUR.
- **Materiale futuro:** 29 record nel backlog Ostermann non sono letti dalla
  UI e nessuno è `readyForUi`. Sono materiale da esaminare, non 29 schede
  mancanti dal calendario attuale. Le 21 vecchie bozze narrative della tranche
  08 sono evidenza storica: molte sono poi confluite nelle revisioni approvate
  del ramo e non vanno contate di nuovo come 21 lacune correnti.
- **Ambito delle simulazioni:** 730 giorni, Pordenone, IT/FUR dimostrano che
  la vista ha almeno un racconto ogni giorno, 111 racconti distinti e 80
  detti distinti. Non dimostrano identica frequenza per gli altri 214 Comuni,
  qualità di ogni fonte, né fluidità nella WebView Android. I test su
  profili e date coprono struttura e selezione, non la lettura redazionale
  individuale.

## Ordine di lavoro e criterio di chiusura

1. Rivedere la pagina di Ostermann per `ost-0017` e scrivere un racconto IT/FUR
   più completo; la frase interna è già stata tolta e il controllo che la
   intercetta è stato aggiunto.
2. Per tutti gli 80 detti, registrare il testo effettivo in Scopri e la sua
   funzione. Scrivere e verificare un contesto specifico IT/FUR per i 69
   riusi; il controllo deve richiedere un corpo distinto dalla citazione.
3. Rileggere le 17 schede Ostermann con IT `ready_draft` sulle fonti e
   correggere testo, stato e test insieme. Verificare le 12 visibili a
   Pordenone e le altre possibili altrove; non perdere schede per un filtro.
4. Rileggere le 121 Memorie segnalate, annotando per ciascuna `tenere`,
   `riscrivere` o `fonte da verificare`; non allungare i fatti completi solo
   per raggiungere una soglia di parole.
5. Attribuire fonte e revisione ai 31 Consigli, poi valutare più alternative
   nei mesi che ripetono maggiormente la stessa istruzione.
6. Ripetere le simulazioni per luoghi delle quattro province, date, meteo e
   lingue; controllare in browser l'anteprima dei testi e poi la candidata
   Android secondo il runbook. La precedente simulazione Pordenone resta un
   caso, non la prova dell'intero territorio.

La revisione potrà essere dichiarata chiusa soltanto quando il gate
`python scripts/audit-scopri-editorial.py --strict` passerà, la coda delle
Memorie avrà una decisione per riga e la rotazione aggiornata non avrà
regressioni di copertura o traduzione. Restano separati l'eventuale merge,
la preparazione Web e ogni build o pubblicazione Android.

## Prove di questo controllo

- Generazione del CSV: 2.231 righe, identificativi e testi locali.
- Gate stretto: uscita 1 con 117 record bloccanti, come previsto.
- `scopriVisibleEditorialAudit.test.js` con `--configLoader native`: 2 test
  superati; l'output diagnostico conferma 69 detti riusati con corpo vuoto e
  la presenza di `ost-0017` nella vista simulata. Il test include ora le frasi
  di lavorazione fra quelle vietate.
- Il solo testo UI di `ost-0017` è stato corretto nel ramo tramite
  `discover/ostermannDisplayCorrections.json`; il catalogo storico resta
  identico e i test che ne verificano l'hash passano. Nessun selettore,
  app installata o servizio remoto è stato cambiato da questo controllo.
