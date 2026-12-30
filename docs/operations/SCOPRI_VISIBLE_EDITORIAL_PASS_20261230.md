# Scopri: verifica delle schede visibili, 30 dicembre 2026

## Ambito e risultato

Questa passata misura la vista pilota Scopri, non soltanto il selettore dell'Almanacco. Il test `frontend/review/scopriVisibleEditorialAudit.test.js` ricostruisce per Pordenone, in italiano e friulano, tutti i 730 giorni del 2026–2027: unisce l'Archivio Scopri, i riti, la tradizione scelta dall'Almanacco, i detti e il Consiglio della terra. È una simulazione del calendario, non una misura delle visite degli utenti.

| Misura | Esito nel ramo |
| --- | ---: |
| Detti distinti effettivamente mostrati | 80 |
| Racconti distinti effettivamente mostrati | 111 |
| Consigli della terra distinti | 12 |
| Racconti Ostermann visibili sotto 20 parole in IT o FUR | 0 |
| Giorni con almeno un racconto ripetuto rispetto al giorno precedente | 164 / 730 |

Sono stati collegati **18 racconti Ostermann** con titolo e testo estesi in IT/FUR: quattro nella tranche 04 e quattordici nella tranche 05. I riassunti brevi dell'Almanacco rimangono tali. Gli archivi di bozze sotto `frontend/review/` non sono importati nel runtime. La vecchia scheda di San Giorgio (`ost-0050`), tratta da un contesto sloveno che non prova una tradizione di tutto il Friuli, viene sostituita nella vista Scopri dalla scheda locale su San Giorgio e San Marco; il catalogo storico condiviso non cambia.

## Controllo delle fonti e delle lingue

Le bozze delle tranche 05–08 erano state confrontate con le pagine indicate della scansione del volume di Ostermann (1894) nei rapporti editoriali del 19 dicembre. La fonte della prima neve è stata riletta: il detto sul mont Pinêt indica freddo *ovunque*, non soltanto sulla montagna; la bozza IT/FUR è stata corretta prima del collegamento. Il racconto di rane e vacche ora colloca la salita agli alpeggi a giugno e il ritorno a settembre, distinguendo la credenza storica dalle previsioni attuali. Per `ost-0001` il metadato runtime della verifica della fonte passa da `da_controllare` a `controllato_parziale`, coerentemente con la pagina usata per il racconto; lo snapshot originale resta invariato.

La revisione IT/FUR è **assistita e delegata dall'utente**, come indicato nei record. Non è una certificazione linguistica indipendente. Il test controlla la presenza di titoli e corpi in entrambe le lingue per ogni racconto mostrato e l'identità delle schede fra IT e FUR. I detti possono essere citazioni brevi complete e perciò non sono valutati con la soglia di lunghezza dei racconti.

## Ripetizioni ancora da risolvere

La stessa tradizione può comparire un giorno come scelta dell'Almanacco e il successivo come scelta dell'Archivio. Nella simulazione è frequente per `ost-0027` (39 adiacenze), `ost-0030` (21), `ost-0033` (17), `ost-0010` (15) e `ost-0055` (11). Un filtro limitato alla sola scelta dell'Almanacco è stato provato e poi scartato: riduceva **solo 1** dei 164 giorni, perché la ripetizione nasce spesso dall'alternanza dei due selettori. Prima di cambiare la rotazione occorre una selezione coordinata, simulata su due anni e confrontata con ricorrenze esatte e finestre stagionali.

Il Consiglio della terra mostra senza meteo contestuale un solo testo generale per mese, quindi i 12 testi tornano per 28–31 giorni consecutivi ogni anno. Le seconde voci del catalogo mensile sono talvolta condizionate a neve, pioggia o altre situazioni: ruotarle automaticamente senza quel contesto potrebbe rendere il consiglio sbagliato. Servono alternative generali IT/FUR per ogni mese o un contesto meteo attendibile prima di cambiare la scelta.

## Verifiche e stato

Anteprima locale: `http://127.0.0.1:5174/review/scopri-narrative.html`, avviata con `scripts/start-local-weather-pilot.ps1` e orologio coerente con lo snapshot locale. Verificati nel browser il confronto IT/FUR e la scheda della prima neve in formato stretto. L'anteprima è locale e non pubblicata.

`npm run lint` passato. La suite completa iniziale ha rilevato tre aspettative rimaste sui testi precedenti dell'Archivio meteo; i due test interessati sono stati aggiornati per leggere anche le nuove tranche e sono passati (16 test). La suite completa ripetuta ha dato **566 file e 5.192 test superati**, con 5 file e 13 test saltati; `npm run build` è passato. Restano gli avvisi già noti su dimensione del chunk e import dinamico dell'Almanacco, non relativi a questa passata. Il controllo su telefono Android reale resta la verifica finale prevista da `AGENTS.md` prima del merge. Nessuna AAB, installazione sul telefono o pubblicazione è stata eseguita.

## Seguito nello stesso ramo: rotazione e Consiglio della terra

L'Archivio Scopri e l'Almanacco continuano a scegliere dai rispettivi cataloghi. Nella vista pilota, la scelta del giorno precedente viene ora usata per cercare un altro racconto quando uno dei due selettori riproporrebbe lo stesso ID. Le ricorrenze esatte e mobili rimangono prioritarie; se manca un'alternativa temporalmente valida, il racconto originale rimane visibile. Il catalogo non viene ridotto. La prova di cambiare soltanto l'offset dell'Archivio aveva prodotto fra 163 e 177 giorni di ripetizione su 730: non risolveva l'alternanza dei selettori ed è stata scartata.

La nuova simulazione dei 730 giorni 2026–2027 per Pordenone, in IT e FUR, dà **80 giorni** con almeno un racconto ripetuto rispetto al giorno precedente, contro 164 prima dell'intervento. Nessun giorno resta senza racconto e gli ID visibili coincidono fra le due lingue. Le 80 ripetizioni residue includono racconti di finestre strette e riti che durano più giorni; questa correzione non promette una storia diversa ogni giorno. Il confronto usa la selezione non corretta del giorno precedente per tenere il calcolo locale e deterministico, quindi la misura va letta come simulazione della vista, non come cronologia individuale delle aperture dell'app.

Il Consiglio della terra ora alterna **due consigli generali per ciascun mese** in blocchi di sette giorni: 24 testi distinti nei due anni simulati, contro 12. Dove il secondo testo esistente richiedeva pioggia, temporale o neve, è stata aggiunta un'alternativa generale IT/FUR e il testo condizionale è mostrato soltanto quando il contesto meteo contiene il segnale corrispondente. I consigli condizionali riferiti a piogge o temporali passati sono stati riformulati per non presumere un evento già avvenuto. È stata rimossa anche l'affermazione non verificata secondo cui smuovere il terreno a settembre trattiene meglio la pioggia. La vista Scopri non passa meteo contestuale, quindi mostra soltanto i consigli generali.

Anteprima locale, con date e lingue selezionabili: `http://127.0.0.1:5174/review/scopri-rotation-earth.html`. È stata aperta nel browser interno e verificata visivamente in IT/FUR; non è una pubblicazione Web. La suite completa ha dato **566 file e 5.193 test superati** (5 file e 13 test saltati). `npm run lint` e `npm run build` sono passati. Restano solo gli avvisi di build preesistenti su chunk e import dinamico. La verifica su telefono Android reale rimane necessaria prima dell'integrazione in `main`; nessuna AAB o installazione è stata eseguita.
