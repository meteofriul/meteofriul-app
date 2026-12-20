# Scopri: materiale distinto per aprile e luglio — 20 dicembre 2026

## Fonti e differenza rispetto al catalogo

Le [tre nuove bozze IT/FUR](../../frontend/review/scopriNewMaterialDrafts.json) sono in staging `candidate`/`draft`. Non entrano nel catalogo né nella Web o nell'app Android.

| Mese | Racconto e prova | Confronto con ciò che esiste già |
| --- | --- | --- |
| Aprile | [Comune di Farra d'Isonzo, museo della civiltà contadina](https://www.comune.farradisonzo.go.it/it/cultura-14714/museo-di-documentazione-della-civilta-contadina-friulana-14715/sezioni-del-museo-25716/lallevamento-del-baco-da-seta-19747): le uova dei bachi, conservate al fresco, venivano fatte schiudere quando spuntavano le foglie di gelso in aprile. La pagina documenta il calore del letto, le prime settimane in cucina, le foglie preparate e i pasti anche notturni. La scheda è limitata al Goriziano descritto dalla fonte. | L'Archivio racconta il torcitoio settecentesco di Gorizia; Ostermann racconta il gelso dei fuochi di giugno; il profilo di Farra segnala il filatoio storico. La schiusa e il lavoro domestico sono un momento diverso del ciclo della seta. |
| Luglio | [Regione FVG, *Tiere Furlane* 28, pp. 47–50](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF28.pdf#page=48): un lato dell'acquasantiera di Santa Giuliana a Coderno conserva raffigurazioni di attrezzi agricoli. Lo studio collega mietitura e trebbiatura a giugno e luglio e segnala che l'identificazione di alcuni segni deteriorati è incerta. | La scheda dei Riti su Cjase Cocèl a Fagagna descrive una rievocazione museale della seconda domenica di luglio. Il nuovo testo tratta una testimonianza scolpita del primo Cinquecento e il lavoro storico, senza presentare la rievocazione come pratica antica uniforme. |
| Luglio–agosto | [Regione FVG, *Tiere Furlane* 25, pp. 32–33](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF25.pdf#page=33): lo studio sulla fienagione nelle valli del Friuli occidentale documenta un solo sfalcio nei prati non concimati tra il 10 luglio e il 20 agosto. Racconta attrezzi, lavoro familiare, asciugatura e raccolta del «fieno magro». | La scheda sull'alpeggio in Carnia spiega perché si accumulava fieno per l'inverno; questa segue la giornata di lavoro sui pendii di Claut. È diversa anche dalla mietitura del grano scolpita a Coderno. |

Il toponimo friulano di Coderno è **Coder** e quello di Farra d'Isonzo è **Fare** secondo l'[elenco regionale pubblicato da ARLeF](https://arlef.it/app/uploads/documenti/BUR_9_noLEGAL_TOPONIMI.pdf#page=168). I tre testi FUR restano bozze e richiedono revisione linguistica indipendente; le attestazioni di alcuni termini non equivalgono all'approvazione dell'intero testo.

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
