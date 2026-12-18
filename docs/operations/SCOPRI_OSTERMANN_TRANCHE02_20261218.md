# Scopri: seconda tranche Ostermann — 18 dicembre 2026

## Ambito e metodo

Sono state riviste dieci delle 63 schede del catalogo Ostermann originale, scelte in base alle selezioni del calendario 2026–2027 e alla varietà delle rubriche. La prima tranche aveva rivisto sette originali e aggiunto la scheda di Sirio: **17 originali su 63** hanno ora un racconto bilingue rivisto; **46 originali** restano da esaminare. Le schede dei comuni e Mercati sono fuori ambito.

Il confronto dei fatti è stato fatto con le immagini della scansione di *La vita in Friuli* (edizione 1894) conservata nel progetto, non soltanto con l'OCR. Le pagine indicate sotto sono le pagine stampate del volume. I testi moderni parafrasano l'opera e presentano i pronostici come credenze storiche, senza offrirli come previsioni meteo o consigli agricoli. È una revisione IT/FUR assistita delegata dall'utente, registrata con `reviewer: assistant` e `independentHumanReview: false`: il confronto di termini con il dizionario non certifica l'intera prosa friulana.

## Schede verificate

| ID | Pagina | Cosa racconta ora, verificato sul volume | Finestra e percorso |
| --- | ---: | --- | --- |
| `ost-0002-luna-lunari` | 15 | Ostermann ironizza sui danni agricoli attribuiti alla luna e sulla presunta differenza fra lunario stampato e novilunio osservato. | Tutto l'anno; Almanacco e Archivio. |
| `ost-0011-luna-semine` | 19 | Nuova luna per il foraggio, ultimo quarto per ortaggi e fiori, luna calante per le patate: sono prescrizioni popolari distinte. | Primavera–estate; Almanacco e Archivio. |
| `ost-0012-luna-maiale` | 19–20 | L'aneddoto dei salami senza sale mostra un errore in cucina imputato alla luna. | Autunno–primavera; Almanacco e Archivio. |
| `ost-0019-luna-vendemmia-vino` | 19 | Dopo il plenilunio erano collocati vendemmia, pigiatura e svinatura; si temeva il travaso nel primo quarto. | Estate–autunno; Almanacco e Archivio. |
| `ost-0028-santi-vigna-vendemmia` | 167 | Nel diario del settembre 1778 Del Negro annota vespe, danni a un alveare e la credenza che molte vespe annunciassero vino forte e buona vendemmia. Il nuovo testo si concentra su questo episodio, distinguendosi dai detti sui santi della scheda 0032. | Estate–autunno; Almanacco e Archivio. |
| `ost-0044-arcobaleno-san-marco` | 115–116 | Una donna della campagna di Gemona correva con due secchi per raccogliere i colori dell'arcobaleno; i colori del primo arco primaverile erano letti come presagi dei raccolti. | Primavera–estate; Almanacco e Archivio. |
| `ost-0032-santi-estivi-vendemmie` | 35 | San Bartolomeo era collegato al tempo delle vendemmie; nelle stesse pagine Del Negro registra proverbi sui quaranta giorni di pioggia che non si avverarono. | 10 agosto–9 settembre; Almanacco e Archivio. |
| `ost-0062-nebbia-linguaggio-tempo` | 74 | Il proverbio delle tre nebbie convive con presagi contrari; Del Negro, l'8 marzo 1782, lascia aperta la verifica di una previsione sui temporali di giugno. | Primavera, autunno, inverno; Archivio. |
| `ost-0024-monti-col-cappello` | 79 | Le nubi sulle cime fanno «mettere il cappello» ai monti; falce e rastrello legano l'immagine al lavoro nei prati. La fonte elenca vari nomi locali dei monti. | Primavera–autunno; Archivio, come da policy meteo già approvata. |
| `ost-0033-mesais-calende` | 36 | Sei ultimi giorni dell'anno e sei primi del nuovo; la stessa pagina registra varianti slave e del *Contadinèl*. | 26 dicembre–6 gennaio; Riti. |

Le dieci revisioni sono in [`ostermannNarrativeReviewTranche02.json`](../../frontend/src/data/ostermannNarrativeReviewTranche02.json). L'overlay in [`approvedOstermannNarratives.js`](../../frontend/src/domain/discover/approvedOstermannNarratives.js) aggiunge solo i racconti: **nessuna finestra o regola di selezione della seconda tranche è stata cambiata**. Questo vincolo è importante per `ost-0024`: la policy Scopri lo sposta già dalla categoria meteo all'Archivio; riapplicare il valore storico `weather` lo rimetterebbe nel percorso errato. Il test copre esplicitamente questa condizione.

Per il friulano sono stati verificati alcuni lemmi a rischio di calco o grafia: *semine*, *vieri di lune*, *salam*, *sele*, *falç/falcet*, *ristiel*, *jespe*, *bôç* e *mîl*. Riferimenti: [scansione del volume](https://archive.org/details/lavitainfriuliu00ostegoog), [dizionario per «semina»](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=semina1), [«luna calante»](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=luna+calante), [«secchio»](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=secchio), [«rastrello»](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=rastrello), [«alveare»](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=alveare), [«vespa»](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=vespa).

## Verifiche e limiti

Il test mirato collega i dieci ID alle pagine del catalogo, controlla entrambe le versioni e verifica che le finestre originarie restino identiche. Il selettore reale li sceglie tutti almeno una volta nel 2026–2027; i tre percorsi, Almanacco, Archivio e Riti, restituiscono i testi lunghi in entrambe le lingue. La pagina locale [`scopri-narrative.html`](../../frontend/review/scopri-narrative.html) mostra il prima e il dopo per tutte le dieci schede. Nel browser interno sono state osservate le schede dei salami in italiano e friulano e le *mesais* in friulano nel viewport stretto; il testo è leggibile e non tagliato. La pagina di confronto non è parte della build ordinaria.

Il conto di selezione è un conteggio di **giorni simulati**, non di visualizzazioni degli utenti: la scheda generale della luna (`ost-0002`) occupa 103 posizioni fra Almanacco e Archivio nei due anni; seguono salami 89, semine 78, arcobaleno 75, vespe/vendemmia 73 e vino/luna 70. Il testo nuovo rende quelle apparizioni più utili, ma non risolve la frequenza eccessiva della scheda generale. Modificare la rotazione richiede una tranche distinta dopo aver rivisto i contenuti restanti, per evitare vuoti o spostamenti non intenzionali. Anche `ost-0042` parla di vespe, ma di un diverso presagio (neve invernale): nella prossima tranche va verificato se le due schede restino utilmente distinte.

Controlli del 18 dicembre: suite frontend completa **5.155 test superati e 13 saltati** (prima dell'aggiunta del test mirato sui confini); il test mirato finale ha **5 casi superati**, inclusi i confini del 10 agosto–9 settembre e del 26 dicembre–6 gennaio. Lint completo, lint mirato dopo le ultime modifiche e build Web ordinaria sono superati. `frontend/dist/review/scopri-narrative.html` non esiste: la pagina di confronto resta fuori dall'artefatto. La build riporta il preesistente avviso sulle dimensioni del chunk principale, che non è parte di questa revisione editoriale.

Questa tranche non autorizza PR, build Android, caricamenti Play o pubblicazione Web.
