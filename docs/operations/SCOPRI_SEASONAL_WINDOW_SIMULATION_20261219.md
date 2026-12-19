# Scopri: revisione delle finestre di marzo e settembre — 19 dicembre 2026

## Testi e limiti delle fonti

Le [bozze IT/FUR](../../frontend/review/scopriNewMaterialDrafts.json) sono state confrontate con le pagine originali, senza aggiungere fatti non presenti nelle fonti:

- **Marzo:** [*La Patrie dal Friûl*, marzo 2024, pagina stampata 7 / PDF p. 3](https://arlef.it/app/uploads/stampa-friulana/patrie_marccca7_2024_cerce.pdf#page=3) documenta il 19 marzo come soglia dei lavori, la preparazione nei cortili, il lavoro in orti e vigneti e il prolungamento della giornata fino a sera. `03-19..03-31` è una **finestra editoriale proposta**: il 19 è attestato; il 31 delimita il mese descritto, non una scadenza dichiarata dalla fonte. La scheda non deve occupare la ricorrenza esatta del 19 se l'Archivio ha già una voce più specifica.
- **Settembre:** [*La Vita Cattolica*, 18 settembre 2024, p. 31](https://arlef.it/app/uploads/stampa-friulana/vc_18-09-2024.pdf#page=1) descrive vendemmia e altri raccolti, la lavorazione nei cortili e le scorte in cantine e granai. `09-01..09-30` traduce nel selettore il **mese** trattato dalla fonte. Non significa che la scheda debba uscire ogni giorno.

La resa IT è fedele ai fatti riportati; la resa FUR è stata ricontrollata contro il lessico delle due pagine ma non ha una revisione linguistica indipendente. Entrambe restano `candidate` e `draft`, senza approvazione editoriale.

## Prova del selettore reale, solo in memoria

Il [test riproducibile](../../frontend/review/scopriSeasonalWindowSimulation.test.js) passa i record ipotetici a `buildDiscoverViewModel`, senza modificare il catalogo. Simula l'Archivio di Scopri per tutti i **730 giorni del 2026–2027** a Pordenone, in IT e FUR. I flag di ammissibilità usati dalla [prova](../../frontend/review/scopriSeasonalScenario.js) sono temporanei: servono soltanto a far valutare le bozze al selettore.

| Misura nel biennio | Catalogo attuale | Solo mese / 19 marzo | Finestre proposte |
| --- | ---: | ---: | ---: |
| Giorni con scheda e testo in IT/FUR | 730 | 730 | 730 |
| Schede distinte nell'Archivio | 62 | 64 | 64 |
| Giorni in cui esce la nuova scheda di marzo | 0 | 3 | 8 |
| Giorni in cui esce la nuova scheda di settembre | 0 | 2 | 17 |
| Stessa scheda in giorni consecutivi | 69 | 69 | 50 |
| Ritorno di una scheda vista nei sette giorni precedenti | 215 | 220 | 211 |
| Finestre mobili di sette giorni con al massimo tre schede distinte | 94 | 93 | 61 |

Le **61 finestre si sovrappongono**; non sono 61 settimane indipendenti. Con le finestre proposte si distribuiscono così: marzo 19, aprile 22, maggio 1, luglio 15, agosto 4, settembre 0. I ritorni consecutivi di marzo scendono da 18 a 12 e quelli di settembre da 14 a 1. Le ricorrenze esatte e mobili già presenti conservano le proprie selezioni nei due anni; il 19 marzo, in particolare, continua a mostrare le schede precedenti. La proposta di marzo appare per esempio il 21, 24 e 27 marzo 2026; quella di settembre il 5, 11 e 14 settembre 2026.

La prova mostra un **miglioramento parziale**. Il solo mese non basta perché l'intervallo già presente ha priorità e prende quasi tutti i giorni. La finestra `19–31 marzo` evita di anticipare prima del 19 un racconto che cita quella soglia; `1–30 settembre` mette il racconto dei lavori sullo stesso livello del racconto della luna, senza cancellarlo. Aprile e luglio restano deboli: questi due testi non risolvono da soli la rotazione dell'intero Archivio.

L'[anteprima locale](../../frontend/review/scopri-new-material.html) permette di scegliere una data del biennio e confrontare la scheda dell'Archivio attuale con quella dello scenario, in italiano o friulano. Non è un'anteprima di una build pubblicata.

## Verifiche e stato

Il test mirato è passato con limite di **20 secondi** perché le tre simulazioni complete in entrambe le lingue richiedono circa sette secondi; il primo tentativo aveva superato il limite standard di cinque secondi pur avendo prodotto le misure. Lint mirato e controllo del diff sono passati. Nessun catalogo runtime, versione, servizio, Web pubblicata o pacchetto Android è stato modificato.

Prima dell'integrazione servono revisione finale IT/FUR delle due schede e una decisione sulla regola editoriale delle finestre; poi va ripetuto il controllo nel ramo dell'app. Il materiale per aprile e luglio richiede un lavoro distinto.
