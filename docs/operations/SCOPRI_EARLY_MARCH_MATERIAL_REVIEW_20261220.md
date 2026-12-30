# Scopri: un racconto distinto per il 1–18 marzo — 20 dicembre 2026

Il 29 dicembre Magredis è entrata nell'Archivio del ramo Scopri. [Decisione e verifica del catalogo](#integrazione-di-magredis-nel-ramo-scopri--29-dicembre-2026).

## Fonte e proposta

L'[archivio ERPAC](https://patrimonioculturale.regione.fvg.it/percorso-tematico/?s_id=822765) documenta nella chiesa di San Pietro a Magredis di Povoletto un ciclo integro dei dodici mesi, dipinto nel tardo Quattrocento. La scena di **marzo** rappresenta la potatura della vigna. [*Tiere Furlane* 27, p. 52](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF27.pdf#page=53) descrive anche la vite sostenuta da un albero vivo, i vimini per legare i tralci e una figura che **sembra** preparare talee. Questa incertezza è conservata nel testo.

La bozza **«Marzo sul muro di Magredis»** racconta un oggetto e gesti precisi. È distinta dal proverbio meteorologico `ost-0027-marzo-aprile-annata` e dalla bozza sul calendario rurale di San Giuseppe, che comincia il 19 marzo. Non attribuisce all'affresco una data storica della potatura. Le fonti documentano **marzo**, non i giorni 1–18: `03-01..03-18` è una collocazione editoriale proposta per alternare i racconti nella parte più ripetitiva del mese.

I testi IT/FUR sono in `frontend/review/scopriNewMaterialDrafts.json`, marcati **draft**. Il 20 dicembre è stato rivisto il tono. La rilettura assistita dei due testi del 29 dicembre è riportata più sotto.

## Revisione del testo

La prima stesura chiudeva con una spiegazione cautelativa della data dentro il racconto. La seconda lascia questa precisazione nella nota editoriale e descrive invece la scena: potatore, lama ricurva, vimini alla cintura, donna che **sembra** preparare talee. [*Tiere Furlane*](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF27.pdf#page=53) distingue esplicitamente la lama dalle forbici e conserva l'incertezza sulle talee. Il titolo IT/FUR è ora «Marzo sul muro di Magredis» / «Març sul mûr di Magredis».

Nel friulano sono stati corretti due termini della prima stesura: il [dizionario Italiano–Friulano](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=vite1) dà **cuinçâ une vît** per “potare una vite”; per “cintura” indica [**cinture**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=cintura). *Taleis* è attestato nella [pagina friulana ripresa da ARLeF](https://arlef.it/app/uploads/stampa-friulana/20171025_vita_cattolica_25.10.2017_p33_pagjine_furlane.pdf#page=1). Questa verifica lessicale non sostituisce una lettura completa da parte di un revisore friulanofono; lo stato resta **draft**.

## Prova della rotazione

La prova usa `buildDiscoverViewModel`, lo stesso selettore dell'app, per l'Archivio di Scopri a Pordenone, in italiano e friulano, in tutti i **730 giorni del 2026–2027**. Le bozze stagionali sono rese ammissibili solo nella memoria del test e dell'anteprima; l'app attuale continua a usare il catalogo pubblicato. Il confronto sotto parte dallo scenario delle cinque bozze già in esame (`hayTrial`) e vi aggiunge soltanto Magredis.

| Misura nel biennio | Cinque bozze | Con Magredis |
| --- | ---: | ---: |
| Apparizioni di Magredis, tutte fra 1 e 18 marzo | 0 | 12 |
| Apparizioni di `ost-0027` nell'intero marzo | 31 | 19 |
| Apparizioni di `ost-0027` in aprile | 20 | 20 |
| Ripetizioni in giorni consecutivi a marzo | 12 | 0 |
| Ripetizioni in giorni consecutivi, biennio intero | 18 | 6 |
| Finestre mobili di sette giorni con al massimo tre schede distinte, iniziate a marzo | 18 | 0 |
| Finestre poco varie nel biennio, tutti i mesi | 19 | 1 |
| Giorni senza scheda o senza testo IT/FUR | 0 | 0 |

Le finestre mobili si sovrappongono e non sono settimane indipendenti. La scheda Magredis compare in entrambi gli anni, nessun identificativo che era visibile nello scenario precedente scompare del tutto e nessuna ricorrenza esatta o mobile cambia selezione. Il 19 marzo conserva la medesima selezione dello scenario precedente. Il risultato è favorevole **nella simulazione**, ma dipende dall'approvazione dei testi IT/FUR e della finestra editoriale; non equivale a una modifica dell'app.

### Perché fermarsi al 18 marzo

È stata provata anche una finestra per **tutto marzo** con lo stesso testo e lo stesso selettore. Coprire altri giorni non migliora la varietà misurata: entrambi gli scenari hanno zero ripetizioni consecutive a marzo e una sola finestra poco varia nel biennio. La finestra lunga porta Magredis da 12 a 18 apparizioni, ma riduce la presenza della storia su San Giuseppe da **8 a 5** giorni e quella di `ost-0027` da **19 a 16** giorni nell'intero marzo. La scelta `1–18 marzo` risolve il tratto ripetitivo senza togliere spazio alla storia distinta che comincia il 19. È una **raccomandazione editoriale**, non una pretesa cronologica ricavata dalla fonte.

## Revisione in browser

L'[anteprima locale](http://127.0.0.1:5174/review/scopri-new-material.html?card=review-march-magredis-vine&date=2026-03-09) mostra IT/FUR, fonte e la scheda effettivamente scelta il 9 marzo nel catalogo attuale e nello scenario. Il campo data permette di verificare altri giorni fino al 2027. Va avviata tramite `scripts/start-local-weather-pilot.ps1` sulla porta 5174.

Verifiche eseguite: `npx vitest --configLoader native run review/scopriSeasonalWindowSimulation.test.js`, `npm run lint`, risposta HTTP 200 e trasformazione Vite dell'anteprima. Nessuna pubblicazione Web o Android.

## Rilettura e prova a partire dal catalogo con Farra — 29 dicembre 2026

Il racconto ora apre con il potatore sulla scala e chiama per nome la roncola. La vite cresce appoggiata a un albero vivo e il potatore porta i vimini alla cintura. La preparazione delle talee rimane una lettura possibile del gesto della donna. Il passaggio che descrive la scena è a pagina 52 della rivista, corrispondente alla pagina 53 del PDF. [*Tiere Furlane* 27, p. 52](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF27.pdf#page=53), [*Tiere Furlane* 28, p. 49](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF28.pdf#page=50), [Quaderno ISPRA, p. 101](https://www.isprambiente.gov.it/files/pubblicazioni/quaderni/natura-e-biodiversita/files/quaderno_6_2014.pdf#page=103).

Nella rilettura FUR sono stati verificati *roncee* per l'attrezzo, *mac* per il mazzo, *vidiçons* per i tralci sulla vite e *Paulêt* come toponimo di Povoletto. La vite si appoggia all'albero, come nel testo IT. La scheda è in bozza IT/FUR. [Roncola](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=roncola), [mazzo](https://lenghefurlane.eu/definizion/?diz=it-fur&leme=mazzo1), [tralcio](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=tralcio), [toponimi regionali](https://arlef.it/app/uploads/documenti/BUR_9_noLEGAL_TOPONIMI.pdf#page=141).

Su Pordenone, nei 730 giorni del 2026–2027, l'aggiunta in memoria della sola bozza di Magredis al catalogo con Farra cambia 12 selezioni, tutte fra il 1° e il 18 marzo. In ciascun anno Magredis prende sei dei dodici giorni che in quella finestra andavano a Ostermann. Le ripetizioni consecutive di marzo passano da 18 a 6 e le finestre mobili di sette giorni iniziate a marzo con al massimo tre racconti distinti passano da 28 a 4. Le due lingue hanno copertura completa e selezioni coincidenti. Le ricorrenze esatte e mobili e la presenza nel biennio delle schede già visibili sono confermate. La finestra del 1–18 marzo conserva spazio per la proposta di San Giuseppe dal 19. [Prova di rotazione](../../frontend/review/scopriSeasonalWindowSimulation.test.js).

Prima dell'integrazione è stato verificato nel browser interno il 9 marzo 2026 in IT e FUR. Il catalogo con Farra selezionava Ostermann e la prova con la sola bozza di Magredis selezionava l'affresco. Sono passati i tre test mirati, lint sui file di revisione e `git diff --check`.

## Integrazione di Magredis nel ramo Scopri — 29 dicembre 2026

Con la decisione editoriale delegata, la scheda IT/FUR è entrata nell'Archivio locale come `institutional-archive-magredis-potatura-vite`. Il testo è quello riletto e il riferimento alla candidatura è `review-march-magredis-vine`. La fonte assegna la scena a marzo. La collocazione **1–18 marzo** serve a variare il tratto iniziale del mese e lascia spazio al racconto di San Giuseppe dal 19, in bozza al momento di questa prova. [Record del catalogo](../../frontend/src/data/discover/institutionalArchive.json), [successiva integrazione di San Giuseppe](SCOPRI_SEASONAL_WINDOW_SIMULATION_20261219.md#san-giuseppe-dopo-linserimento-di-magredis--29-dicembre-2026).

Il confronto usa l'identificativo definitivo, la stessa priorità e il selettore dell'Archivio a Pordenone sui 730 giorni del 2026–2027. Le finestre sono mobili e si sovrappongono.

| Misura nel biennio | Catalogo prima di Magredis | Dal 1° al 18 marzo | Tutto marzo |
| --- | ---: | ---: | ---: |
| Apparizioni di Magredis nel catalogo | 0 | 12 | 19 |
| Ripetizioni consecutive di marzo nel catalogo | 18 | 6 | 0 |
| Finestre di sette giorni iniziate a marzo con al massimo tre racconti, nel catalogo | 28 | 6 | 0 |
| Apparizioni di San Giuseppe nello scenario che aggiunge le altre bozze stagionali | — | 8 | 5 |
| Finestre iniziate a marzo con al massimo tre racconti nello scenario con le altre bozze stagionali | — | 0 | 0 |

Con il solo inserimento di Magredis il mese intero elimina le ripetizioni residue. La finestra breve mantiene sei giorni ripetuti nel biennio e contiene la frequenza dello stesso affresco. Nella prova con le altre bozze, entrambe azzerano le finestre di marzo con al massimo tre racconti e quella breve lascia a San Giuseppe tre uscite in più. Il catalogo scelto cambia 12 date, tutte entro il 18 marzo, e mantiene le schede già visibili e le date esatte o mobili. IT e FUR mostrano gli stessi identificativi su tutti i 730 giorni. L'identificativo definitivo modifica l'ordine tra record di pari priorità e quindi alcuni giorni di uscita rispetto alla bozza. [Prova di rotazione](../../frontend/review/scopriSeasonalWindowSimulation.test.js).

Nel pilota, tramite `scripts/start-local-weather-pilot.ps1` sulla porta 5174, il 2 marzo 2026 mostra Magredis nel catalogo IT/FUR e Ostermann nel confronto senza la scheda. Il 19 marzo 2026 mostra la stessa scelta prima e dopo l'inserimento. Sono passati 55 test mirati, lint e `git diff --check`. L'integrazione è locale sul ramo Scopri. [Anteprima del catalogo](http://127.0.0.1:5174/review/scopri-new-material.html?card=institutional-archive-magredis-potatura-vite&date=2026-03-02).
