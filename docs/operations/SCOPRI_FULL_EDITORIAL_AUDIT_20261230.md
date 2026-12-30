# Scopri: inventario completo e lacune editoriali — 30 dicembre 2026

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
generato da `python scripts/audit-scopri-editorial.py`. Contiene 2.231 righe:
testi IT/FUR, stati, fonte, file e segnali di attenzione. Include anche i
record non ancora pronti e il materiale dell'Almanacco usato o richiamato da
Scopri. `--strict` termina con codice 1 finché restano blocchi editoriali per
Scopri: oggi segnala **117 record distinti**. Il CSV è un inventario
strutturale, non una certificazione che 2.231 fonti esterne e traduzioni siano
state rilette indipendentemente una per una.

| Insieme | Record nel catalogo | Esito dell'inventario |
| --- | ---: | --- |
| Profili comunali | 215 | Testo IT/FUR e fonte presenti; tutti pronti secondo i metadati. |
| Traguardi comunali | 463 | Etichetta IT/FUR e fonte propria o ereditata presenti. |
| Memoria del giorno | 581 | 567 pronti; 366 date esatte coperte secondo il test di calendario. |
| Archivio, Riti e Ostermann di Scopri | 116 | Testo IT/FUR presente, ma 17 Ostermann hanno ancora IT `ready_draft`. |
| «Si diceva che…» | 80 | 11 schede dedicate e 69 proverbi riusati dall'Almanacco. |
| Consigli della terra | 31 | 24 generali mensili, 6 condizionati al meteo, 1 generico; manca la provenienza per voce. |
| Profili del santo, nel calendario dell'Almanacco | 366 | 364 descrizioni curate; per il 30 marzo e il 12 aprile fonte e traduzione restano in revisione, quindi la card usa il solo nome come previsto dal contratto. |
| Proverbi dell'Almanacco | 379 | 369 selezionabili; 274 di questi hanno revisione IT/FUR `approved`. |

## Difetti accertati nella vista Scopri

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
