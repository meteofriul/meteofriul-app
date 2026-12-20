# Scopri: un racconto distinto per il 1–18 marzo — 20 dicembre 2026

## Fonte e proposta

L'[archivio ERPAC](https://patrimonioculturale.regione.fvg.it/percorso-tematico/?s_id=822765) documenta nella chiesa di San Pietro a Magredis di Povoletto un ciclo integro dei dodici mesi, dipinto nel tardo Quattrocento. La scena di **marzo** rappresenta la potatura della vigna. [*Tiere Furlane* 27, p. 53](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF27.pdf#page=53) descrive anche la vite sostenuta da un albero vivo, i vimini per legare i tralci e una figura che **sembra** preparare talee. Questa incertezza è conservata nel testo.

La bozza **«Marzo dipinto nella vigna di Magredis»** racconta un oggetto e gesti precisi. È distinta dal proverbio meteorologico `ost-0027-marzo-aprile-annata` e dalla bozza sul calendario rurale di San Giuseppe, che comincia il 19 marzo. Non attribuisce all'affresco una data storica della potatura. Le fonti documentano **marzo**, non i giorni 1–18: `03-01..03-18` è una collocazione editoriale proposta per alternare i racconti nella parte più ripetitiva del mese.

I testi IT/FUR sono in `frontend/review/scopriNewMaterialDrafts.json`, marcati **draft**. Il friulano e il tono richiedono revisione prima di qualunque approvazione. Non sono state importate immagini. Non sono state modificate schede pubblicate, regole di selezione o layout.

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

## Revisione in browser

L'[anteprima locale](http://127.0.0.1:5174/review/scopri-new-material.html?card=review-march-magredis-vine&date=2026-03-09) mostra IT/FUR, fonte e la scheda effettivamente scelta il 9 marzo nel catalogo attuale e nello scenario. Il campo data permette di verificare altri giorni fino al 2027. Va avviata tramite `scripts/start-local-weather-pilot.ps1` sulla porta 5174.

Verifiche eseguite: `npx vitest --configLoader native run review/scopriSeasonalWindowSimulation.test.js`, `npm run lint`, risposta HTTP 200 e trasformazione Vite dell'anteprima. Nessuna pubblicazione Web o Android.
