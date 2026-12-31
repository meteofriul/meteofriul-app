# Scopri: frequenza della scheda generale della luna — 19 dicembre 2026

## Domanda e perimetro

La scheda `ost-0002-luna-lunari` appare troppo spesso? Il controllo usa il selettore reale dell'Almanacco e dell'Archivio Scopri, giorno per giorno nel **2026 e nel 2027** (730 giorni). È una simulazione senza dati meteo, non una misura delle aperture dell'app o delle visualizzazioni degli utenti. I testi della [terza tranche](SCOPRI_OSTERMANN_TRANCHE03_20261219.md) sono già presenti nel ramo, ma nessuna regola di rotazione viene cambiata da questo audit.

## Risultato

| Percorso | Selezioni della scheda in 730 giorni | Causa osservata |
| --- | ---: | --- |
| Almanacco, tradizione quotidiana | **98** | Il selettore privilegia le schede legate al periodo. Quando queste sono poche, la scheda valida tutto l'anno rientra regolarmente nel piccolo gruppo di rotazione. |
| Archivio Scopri | **5** | Il selettore ha un catalogo più ampio e alterna schede istituzionali e Ostermann; qui la luna generale è rara. |
| Totale delle due posizioni | **103** | Somma delle selezioni, non numero di utenti né necessariamente di giorni unici. |

Le 98 apparizioni quotidiane si concentrano in **febbraio (28), ottobre (20), novembre (20) e dicembre (30)**, sommando i due anni. Nel campione del 1° febbraio e del 1° dicembre, l'Almanacco senza meteo ha soltanto due schede eleggibili: `ost-0002-luna-lunari` e `ost-0012-luna-maiale`. In ottobre e novembre si aggiungono `ost-0019-luna-vendemmia-vino` e `ost-0028-santi-vigna-vendemmia`. La prima e la seconda tranche hanno già rivisto questi racconti, ma il gruppo resta piccolo e sbilanciato sul tema lunare. Il selettore in [`almanacData.js`](../../frontend/src/domain/almanac/almanacData.js) usa l'eleggibilità temporale e un gruppo ristretto per priorità; il selettore dell'[Archivio](../../frontend/src/domain/discover/discoverTemporalSelection.js) ha un'altra rotazione.

## Decisione per il ramo corrente

**Nessuna riduzione della frequenza ora.** Escludere la scheda generale nei mesi scoperti porterebbe l'altra scheda lunare a occupare ancora più giorni, peggiorando la varietà. Ridurne solo la priorità senza nuovi candidati non costruirebbe un repertorio alternativo. La soluzione è preparare e verificare racconti non lunari eleggibili in febbraio, ottobre, novembre e dicembre; poi simulare il calendario prima e dopo un'eventuale modifica mirata della rotazione. Il confronto dovrà controllare la copertura di ogni giorno, la precedenza delle date precise, le ripetizioni consecutive e il numero di storie distinte, in IT e FUR.

Per l'Archivio, una prova di sola diagnosi senza `ost-0002` nel catalogo ha trovato un'altra scheda in tutti i 730 giorni; nei cinque giorni interessati sono state scelte due volte una storia sull'alpeggio invernale, due volte i casoni di Grado e una volta i caffè storici di Trieste. Questo dimostra che l'Archivio non dipende da quella scheda per la copertura; non giustifica da solo un cambiamento del catalogo.

Il conteggio diagnostico è stato eseguito con un test locale temporaneo, poi rimosso; la suite ordinaria usa il selettore reale ed è rimasta verde. Il comportamento con tag meteo disponibili può differire dalla simulazione senza meteo. Nessuna AAB o pubblicazione è stata eseguita.

La successiva [selezione di racconti non lunari e simulazione invernale](SCOPRI_WINTER_ROTATION_SCENARIO_20261219.md) confronta tre ipotesi progressive senza cambiare la rotazione dell'app.
