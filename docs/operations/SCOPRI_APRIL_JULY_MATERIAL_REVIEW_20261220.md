# Scopri: materiale distinto per aprile e luglio — 20 dicembre 2026

Il 29 dicembre le schede di Farra e Claut sono entrate nel catalogo del ramo locale di Scopri. Le prove del 20 dicembre fotografano lo stato precedente all'inserimento. [Verifica di Farra](#integrazione-di-farra-nel-ramo-scopri--29-dicembre-2026) · [Verifica di Claut](#integrazione-di-claut-nel-ramo-scopri--29-dicembre-2026).

## Fonti e differenza rispetto al catalogo

Alla data della prova, Farra, Coderno e Claut erano bozze IT/FUR in staging con stato `candidate`/`draft`.

| Mese | Racconto e prova | Confronto con ciò che esiste già |
| --- | --- | --- |
| Aprile | [Comune di Farra d'Isonzo, museo della civiltà contadina](https://www.comune.farradisonzo.go.it/it/cultura-14714/museo-di-documentazione-della-civilta-contadina-friulana-14715/sezioni-del-museo-25716/lallevamento-del-baco-da-seta-19747): le uova dei bachi, conservate al fresco, venivano fatte schiudere quando spuntavano le foglie di gelso in aprile. La pagina documenta il calore del letto, le prime settimane in cucina, le foglie preparate e i pasti anche notturni. La scheda è limitata al Goriziano descritto dalla fonte. | L'Archivio racconta il torcitoio settecentesco di Gorizia; Ostermann racconta il gelso dei fuochi di giugno; il profilo di Farra segnala il filatoio storico. La schiusa e il lavoro domestico sono un momento diverso del ciclo della seta. |
| Luglio | [Regione FVG, *Tiere Furlane* 28, pp. 47–50](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF28.pdf#page=48): un lato dell'acquasantiera di Santa Giuliana a Coderno conserva raffigurazioni di attrezzi agricoli. Lo studio collega mietitura e trebbiatura a giugno e luglio e segnala che l'identificazione di alcuni segni deteriorati è incerta. | La scheda dei Riti su Cjase Cocèl a Fagagna descrive una rievocazione museale della seconda domenica di luglio. Il nuovo testo tratta una testimonianza scolpita del primo Cinquecento e il lavoro storico, senza presentare la rievocazione come pratica antica uniforme. |
| Luglio–agosto | [Regione FVG, *Tiere Furlane* 25, pp. 32–33](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF25.pdf#page=33): lo studio sulla fienagione nelle valli del Friuli occidentale documenta un solo sfalcio nei prati non concimati tra il 10 luglio e il 20 agosto. Racconta attrezzi, lavoro familiare, asciugatura e raccolta del «fieno magro». | La scheda sull'alpeggio in Carnia spiega perché si accumulava fieno per l'inverno; questa segue la giornata di lavoro sui pendii di Claut. È diversa anche dalla mietitura del grano scolpita a Coderno. |

Il toponimo friulano di Coderno è **Coder** e quello di Farra d'Isonzo è **Fare**. Alla data della prova, i tre testi FUR erano ancora bozze. [Elenco regionale pubblicato da ARLeF](https://arlef.it/app/uploads/documenti/BUR_9_noLEGAL_TOPONIMI.pdf#page=168).

## Prova della rotazione

Il [test sul selettore reale](../../frontend/review/scopriSeasonalWindowSimulation.test.js) simula tutti i **730 giorni del 2026–2027** a Pordenone, in IT e FUR. I flag `approved` in [questo solo scenario di prova](../../frontend/review/scopriSeasonalScenario.js) rendono selezionabili le bozze temporaneamente, senza approvarle nel catalogo. Il confronto aggiunge le tre nuove bozze alle precedenti proposte di marzo e settembre.

| Misura nel biennio | Catalogo attuale | Marzo e settembre | Anche aprile e Coderno | Anche Claut |
| --- | ---: | ---: | ---: | ---: |
| Giorni con scheda e testo in entrambe le lingue | 730 | 730 | 730 | 730 |
| Schede distinte nell'Archivio | 62 | 64 | 66 | 67 |
| Stessa scheda in giorni consecutivi | 69 | 50 | 31 | 18 |
| Ritorno di una scheda vista nei sette giorni precedenti | 215 | 211 | 209 | 207 |
| Finestre mobili di sette giorni con al massimo tre schede distinte | 94 | 61 | 38 | 19 |
| Giorni in cui appare la bozza di aprile / Coderno / Claut | 0 / 0 / 0 | 0 / 0 / 0 | 18 / 2 / 0 | 18 / 2 / 18 |

Le finestre mobili si sovrappongono, quindi 19 non significa 19 settimane indipendenti. La bozza di aprile usa il mese documentato: nelle prove riduce da **18 a 0** le ripetizioni in giorni consecutivi di aprile. Il racconto di Coderno è classificato per **mese**, non come intervallo preciso: occupa soltanto due giorni nel biennio. La prova con un intervallo rigido **1–31 luglio** lo faceva comparire 34 giorni, aumentava le ripetizioni consecutive di luglio da 7 a 13 e le finestre povere di luglio da 15 a 19.

La fonte di Claut documenta **10 luglio – 20 agosto**. Usare l'intero intervallo nel selettore faceva apparire la scheda 32 giorni, con **221** ritorni entro sette giorni nel biennio. La finestra **21 luglio – 20 agosto è invece una scelta editoriale proposta**, dentro il periodo attestato: la scheda appare 18 giorni, i ritorni entro sette giorni scendono a **207**, e le finestre povere di luglio da **15 a 0**. Partire il 21 evita che una sola scheda occupi anche la prima metà di luglio; dal 21 si alterna con la Canicola. La Canicola resta nel suo periodo, ma passa da 15 a 7 apparizioni nel biennio: è un effetto da valutare editorialmente, non un errore nascosto.

Nessuna data esatta o festa mobile già selezionata cambia nello scenario. Il test confronta anche le sequenze IT e FUR, che restano uguali. Questa è una prova di selezione editoriale: non prova la qualità finale del friulano né il layout su dispositivi.

## Calendario, Sole e Luna: stato da riprendere

Nel pilota e nelle build definitive, [Calendario è in Scopri](../../frontend/src/features/discover/DiscoverView.jsx) e [Sole e Luna in Meteo](../../frontend/src/features/weather/WeatherEnvironmentOverview.jsx). La [Home](../../frontend/src/features/home/HomeQuickGrid.jsx) usa **«I perché del Friûl»** nello spazio dove il codice conserva la card Calendario come ripiego. Il [catalogo delle domande](../../frontend/src/data/discover/pilotWhyCatalog.json) ha 366 date programmate e il [test del catalogo](../../frontend/src/features/discover/pilotWhyContent.test.js) verifica la copertura bilingue di tutte le date: nell'uso normale la card Calendario non appare in Home. La vecchia rotta [Almanacco](../../frontend/src/features/almanac/AlmanacView.jsx) rimanda a Meteo e Scopri.

Il [contratto dei contenuti](../../ALMANAC_DISCOVER_CONTENT_CONTRACT.md) prevedeva data, santo e fase lunare nell'anteprima Home; questa previsione non descrive più la Home definitiva. La [mappa visiva corretta](../../frontend/review/calendar-sun-moon-layout.html) illustra le tre superfici attuali con dati esemplificativi, senza aggiungere una card alla Home. Se si vorrà tornare a Calendario o alla fase lunare in Home, servirà una decisione sulla loro posizione rispetto a «I perché del Friûl» e una prova della vera interfaccia in IT/FUR. L'anteprima precedente, che mostrava Calendario come card normale della Home, era errata ed è stata sostituita.

## Verifiche e limiti

### Rilettura puntuale del testo di Coderno

La [fonte regionale, pp. 47–49](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF28.pdf#page=48) descrive un **trebbiatoio con carrello** e avverte che l'identificazione di altre figure deteriorate non è sempre univoca. La bozza precedente attribuiva al carrello, da solo, la separazione dei chicchi dalle spighe: una funzione più specifica di quanto documentato. La frase IT/FUR in staging ora parla di una falce per il grano e di un attrezzo con carrello per la trebbiatura, lasciando incerti gli altri segni. La formulazione friulana resta una **bozza da rivedere linguisticamente**; questa correzione non ne certifica l'approvazione.

La rilettura della [fonte regionale su Claut, pp. 32–33 e 39](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF25.pdf#page=33) conferma l'intervallo attestato del 10 luglio–20 agosto per l'unico sfalcio nei prati non concimati e i mucchi serali contro la rugiada. La finestra di visualizzazione dal 21 luglio rimane una scelta editoriale della prova, non una data indicata dalla fonte. Non sono stati cambiati selettore, finestra o stato delle schede. Il test di simulazione sul biennio è passato dopo la modifica del solo testo; i conteggi della tabella restano validi.

Le fonti sono state confrontate con il catalogo esistente e con le finestre già presenti. [L'anteprima locale](../../frontend/review/scopri-new-material.html) mostra entrambe le lingue e il confronto per data senza scrivere nel catalogo; accetta anche `?card=review-july-carved-harvest` per aprire direttamente la bozza corretta. Il test mirato passa con `--configLoader native`; lint mirato e `git diff --check` passano. Restano necessari una revisione IT/FUR delle nuove schede e una decisione editoriale sulle finestre prima dell'integrazione. Il proprietario ha scelto di **mantenere la disposizione attuale di Scopri** e concentrare il lavoro sui testi e sulla rotazione: le prove di nuova navigazione restano soltanto in `frontend/review/`.

## Rilettura della bozza di Farra — 29 dicembre 2026

«Quando i bachi entravano in cucina» segue tre momenti del lavoro domestico. Con le prime foglie del gelso arrivava il momento di scaldare le uova. Il museo riferisce che si consigliava di spostarle nella parte più calda del letto, dove qualcuno aveva dormito. Dopo la schiusa i bachi passavano in una scatola fino alla fine della prima muta e nelle prime settimane trovavano caldo in cucina. Il museo documenta fino a otto pasti nelle 24 ore durante la prima settimana, anche di notte, e il contributo di bambini e anziani. La rilettura assistita dei due testi ha precisato la sequenza e il limite dei pasti. [Museo di Farra d'Isonzo](https://www.comune.farradisonzo.go.it/it/cultura-14714/museo-di-documentazione-della-civilta-contadina-friulana-14715/sezioni-del-museo-25716/lallevamento-del-baco-da-seta-19747).

La versione FUR segue gli stessi passaggi. Sono stati controllati *cavalîrs* e *morâr* nel quaderno ARLeF, *Fare* nell'elenco regionale e le forme *scjatule*, *mude*, *racuei* e *stâ daûr* nel dizionario. Il Consorzio Culturale del Monfalconese riscontra la preparazione delle foglie e descrive la bachicoltura a Farra tra aprile e maggio. La finestra `04-01..04-30` è la scelta editoriale per raccontare l'inizio dell'allevamento. Le due versioni rilette restano `draft`. [Quaderno ARLeF](https://arlef.it/app/uploads/materiali/pianura-e-costa-friulane-quaderno.pdf#page=51), [toponimi regionali](https://arlef.it/app/uploads/documenti/DPReg_Toponimi_ALLEGATO.pdf#page=4), [scatola](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=scatola), [muta](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=muta2), [raccogliere](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=raccogliere), [accudire](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=accudire), [Consorzio Culturale del Monfalconese](https://www.ccm.it/it/19347/La-Bachicoltura-a-Farra-d-Isonzo).

A Pordenone, nei 730 giorni del 2026–2027, l'aggiunta in memoria della sola scheda di Farra produce 18 apparizioni (8 nel 2026, 10 nel 2027). Cambiano 19 selezioni, tutte in aprile. Le ripetizioni consecutive di aprile passano da 18 a 0 e le finestre mobili di sette giorni con al massimo tre racconti distinti passano da 94 a 70 nel biennio. IT e FUR selezionano gli stessi ID, tutte le schede già visibili compaiono ancora almeno una volta e le selezioni per date esatte o mobili coincidono. Con le sei bozze stagionali rimane una finestra poco varia, che scende a zero aggiungendo anche il fine settimana del Maj in simulazione. [Prova di rotazione](../../frontend/review/scopriSeasonalWindowSimulation.test.js).

Prima dell'integrazione, il confronto del 2 aprile 2026 nel browser interno mostrava «Marzo e aprile: la pioggia desiderata» nel catalogo corrente e la scheda di Farra nello scenario con le bozze. La prova è stata eseguita in IT e FUR tramite `scripts/start-local-weather-pilot.ps1` sulla porta 5174. I tre test mirati, `npm run lint` e `git diff --check` sono passati.

## Integrazione di Farra nel ramo Scopri — 29 dicembre 2026

Dopo la verifica assistita e il via libera condizionato del proprietario, la scheda rivista IT/FUR è entrata nell'Archivio locale come `institutional-archive-farra-bachi-da-seta`, con finestra dal 1 al 30 aprile. Il testo arriva dalla revisione di Farra e il catalogo conserva il riferimento `review-april-silkworms`. Le altre proposte stagionali restano bozze e il fine settimana del Maj resta in simulazione. Stato di consegna locale sul ramo `codex/scopri-culture-variety-20261218`, senza pubblicazione Web o Android. [Record del catalogo](../../frontend/src/data/discover/institutionalArchive.json).

Nel catalogo effettivo del ramo, la simulazione di Pordenone sui 730 giorni del 2026–2027 dà **20 uscite** di Farra, 10 per anno. L'identificativo definitivo cambia l'ordine tra i candidati di pari priorità. Rispetto al catalogo precedente cambiano 20 giorni, tutti in aprile. Le ripetizioni consecutive registrate in aprile passano da 18 a 1 e le finestre di sette giorni con al massimo tre racconti distinti scendono da 94 a 70 nel biennio. Copertura IT/FUR completa, stessi identificativi nelle due lingue, nessun racconto precedente perso nel biennio e nessuna data esatta o mobile spostata. I 54 test mirati e `npm run lint` sono passati. [Prova di rotazione](../../frontend/review/scopriSeasonalWindowSimulation.test.js).

L'anteprima nel browser interno mostra il 1° aprile 2026 in IT e FUR. Prima dell'inserimento la selezione del giorno era Ostermann. Il catalogo del ramo seleziona Farra e mostra il testo rivisto con la fonte del museo. [Confronto nel pilota](http://127.0.0.1:5174/review/scopri-new-material.html?card=institutional-archive-farra-bachi-da-seta&date=2026-04-01).

## Integrazione di Claut nel ramo Scopri — 29 dicembre 2026

«Il fieno magro dei prati di Claut» segue il lavoro sui prati dalla partenza prima dell'alba alla seconda stesura al sole. Lucio Peressi documenta falce, *codèr* e *grìpia*, le corde per i fasci di fieno e i mucchi serali che proteggevano l'erba dalla rugiada. Il 10 luglio–20 agosto è il periodo che lo studio del 1962 attribuisce all'unico sfalcio nei prati non concimati. La scheda racconta il lavoro pratico in Val Cellina e si distingue dalla voce sull'alpeggio carnico, centrata sull'organizzazione del pascolo e sulle scorte. [*Tiere Furlane* 25, «La fienagione in Val Cellina», pp. 31–32](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF25.pdf#page=32) · [Asciugatura, p. 39](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF25.pdf#page=40).

La versione friulana usa *Claut*, toponimo ufficiale in friulano comune, e conserva due parole locali documentate nello studio, *codèr* e *grìpia*, spiegandole nel testo. Le rese *côt*, *uçâ*, *sparniçâ* e *rosade* sono state verificate sulle fonti. La rilettura IT/FUR è assistita, senza revisione umana indipendente. La scheda usa una parafrasi originale e riferimenti testuali. [Toponimi regionali](https://arlef.it/app/uploads/documenti/DPReg_Toponimi_ALLEGATO.pdf#page=25) · [Affilatura, p. 35](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF25.pdf#page=36) · [Dizionari de Lenghe Furlane, *sparniçâ*](https://dizionarifurlan.eu/headword/sparni%C3%A7%C3%A2) · [Materiali ARLeF, *rosade*](https://arlef.it/app/uploads/2020/12/dutparfurlan_lez-15-ita-def.pdf#page=8).

La scheda è entrata nel ramo locale come `institutional-archive-claut-fieno-magro`. La finestra editoriale scelta è **21 luglio–10 agosto**. Il confronto isola Claut nel catalogo con Farra, Magredis, San Giuseppe e settembre già inseriti e usa l'identificativo definitivo. [Record del catalogo](../../frontend/src/data/discover/institutionalArchive.json) · [Simulazione con il selettore reale](../../frontend/review/scopriSeasonalWindowSimulation.test.js).

| Misura a Pordenone sui 730 giorni del 2026–2027 | Prima di Claut | 10 luglio–20 agosto | 21 luglio–20 agosto | 21–31 luglio | 21 luglio–10 agosto scelto |
| --- | ---: | ---: | ---: | ---: | ---: |
| Apparizioni di Claut | 0 | 32 | 18 | 8 | 14 |
| Apparizioni della Canicola | 41 | 25 | 25 | 33 | 27 |
| Ripetizioni consecutive a luglio / agosto | 7 / 6 | 7 / 0 | 0 / 0 | 0 / 6 | 0 / 0 |
| Finestre mobili di sette giorni con al massimo tre racconti, iniziate a luglio / agosto | 15 / 4 | 7 / 0 | 0 / 0 | 0 / 4 | 0 / 0 |
| Stesse finestre, nell'intero biennio | 20 | 8 | 1 | 5 | 1 |

Le due opzioni che partono il 21 luglio e arrivano fino ad agosto hanno gli stessi conteggi per ripetizioni consecutive e finestre poco varie. La finestra scelta conserva due apparizioni in più della Canicola. Cambiano 14 selezioni, otto a luglio e sei ad agosto. Le due lingue hanno schede per tutti i giorni e selezionano gli stessi 67 racconti. Ogni storia già visibile nel biennio conserva almeno un'uscita e le ricorrenze esatte e mobili mantengono le proprie selezioni. La sola finestra poco varia rimasta inizia a maggio.

Nel browser interno il 22 luglio 2026 mostra Claut nel catalogo del ramo e la Canicola nel confronto con il catalogo precedente. Il 15 agosto 2026 mostra la Canicola in entrambi i cataloghi. L'anteprima è stata verificata in italiano e friulano nel pilota sulla porta `5174`. [Anteprima del 22 luglio 2026](http://127.0.0.1:5174/review/scopri-new-material.html?card=institutional-archive-claut-fieno-magro&date=2026-07-22).

Sono passati 61 test mirati e `npm run lint`. Il test con gli scenari storici ha superato il limite di 60 secondi al primo giro ed è passato con un margine di 90 secondi.
