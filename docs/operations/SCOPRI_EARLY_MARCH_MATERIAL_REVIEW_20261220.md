# Scopri: un racconto distinto per il 1–18 marzo — 20 dicembre 2026

## Fonte e proposta

L'[archivio ERPAC](https://patrimonioculturale.regione.fvg.it/percorso-tematico/?s_id=822765) documenta nella chiesa di San Pietro a Magredis di Povoletto un ciclo integro dei dodici mesi, dipinto nel tardo Quattrocento. La scena di **marzo** rappresenta la potatura della vigna. [*Tiere Furlane* 27, p. 53](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF27.pdf#page=53) descrive anche la vite sostenuta da un albero vivo, i vimini per legare i tralci e una figura che **sembra** preparare talee. Questa incertezza è conservata nel testo.

La bozza **«Marzo sul muro di Magredis»** racconta un oggetto e gesti precisi. È distinta dal proverbio meteorologico `ost-0027-marzo-aprile-annata` e dalla bozza sul calendario rurale di San Giuseppe, che comincia il 19 marzo. Non attribuisce all'affresco una data storica della potatura. Le fonti documentano **marzo**, non i giorni 1–18: `03-01..03-18` è una collocazione editoriale proposta per alternare i racconti nella parte più ripetitiva del mese.

I testi IT/FUR sono in `frontend/review/scopriNewMaterialDrafts.json`, marcati **draft**. Il tono è stato rivisto; una lettura friulanofona completa è ancora richiesta prima dell'approvazione. Non sono state importate immagini. Non sono state modificate schede pubblicate, regole di selezione o layout.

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
