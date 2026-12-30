# Scopri: revisione delle finestre di marzo e settembre — 19 dicembre 2026

Il 29 dicembre i racconti di San Giuseppe e delle scorte di settembre sono entrati nell'Archivio del ramo locale di Scopri. [Verifica di marzo](#san-giuseppe-dopo-linserimento-di-magredis--29-dicembre-2026) e [verifica di settembre](#dal-campo-alle-scorte-nel-ramo-scopri--29-dicembre-2026).

## Testi e limiti delle fonti

Nella prova del 19 dicembre, le bozze IT/FUR sono state confrontate con le pagine originali.

- **Marzo:** [*La Patrie dal Friûl*, marzo 2024, pagina stampata 7 / PDF p. 3](https://arlef.it/app/uploads/stampa-friulana/patrie_marccca7_2024_cerce.pdf#page=3) documenta il 19 marzo come soglia dei lavori, la preparazione nei cortili, il lavoro in orti e vigneti e il prolungamento della giornata fino a sera. `03-19..03-31` è una **finestra editoriale proposta**: il 19 è attestato; il 31 delimita il mese descritto, non una scadenza dichiarata dalla fonte. La scheda non deve occupare la ricorrenza esatta del 19 se l'Archivio ha già una voce più specifica.
- **Settembre:** [*La Vita Cattolica*, 18 settembre 2024, p. 31](https://arlef.it/app/uploads/stampa-friulana/vc_18-09-2024.pdf#page=1) descrive vendemmia e altri raccolti, la lavorazione nei cortili e le scorte in cantine e granai. `09-01..09-30` traduce nel selettore il **mese** trattato dalla fonte. Non significa che la scheda debba uscire ogni giorno.

Alla data della prova, entrambe le versioni erano candidate. La rilettura friulana si era basata sul lessico delle due pagine.

## Prova del selettore reale, solo in memoria

Il [test riproducibile](../../frontend/review/scopriSeasonalWindowSimulation.test.js) passa i record ipotetici a `buildDiscoverViewModel`, senza modificare il catalogo. Simula l'Archivio di Scopri per tutti i **730 giorni del 2026–2027** a Pordenone, in IT e FUR. I flag di ammissibilità usati dalla [prova](../../frontend/review/scopriSeasonalScenario.js) sono temporanei: servono soltanto a far valutare le bozze al selettore.

| Misura nel biennio | Catalogo al 19 dicembre | Solo mese / 19 marzo | Finestre proposte |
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

Alla data della prova restavano da completare la revisione finale IT/FUR, la scelta delle finestre e la verifica nel ramo dell'app. Il materiale per aprile e luglio era trattato a parte.

## San Giuseppe dopo l'inserimento di Magredis — 29 dicembre 2026

«Quando si spegnevano i lumi» racconta un cambio di orari nella tradizione rurale friulana descritta da Mario Martinis. Il lunario ricorda carri e attrezzi preparati nei cortili, le donne che trapiantavano nell'orto piantine seminate al riparo e il lavoro nei campi che durava fino a sera. Il racconto si chiude con i lumi spenti delle veglie d'inverno. La fonte tratta San Giuseppe come una delle soglie della primavera. Il testo descrive quella tradizione senza indicare una decorrenza generale o una prassi odierna. [*La Patrie dal Friûl*, «Lunari di març»](https://www.lapatriedalfriul.org/lunari-di-marc/), [edizione a stampa, p. 7](https://arlef.it/app/uploads/stampa-friulana/patrie_marccca7_2024_cerce.pdf#page=3).

La rilettura IT/FUR ha mantenuto la stessa sequenza nelle due lingue e ha verificato *argagns*, *straplantâ* e *distudâ*. Il 19 marzo viene dal lunario e il termine del mese delimita la proposta per l'Archivio. La scheda è distinta dalla potatura nell'affresco di Magredis e dal presagio primaverile di Ostermann. [Attrezzo](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=attrezzo), [trapiantare](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=trapiantare), [spegnere](https://lenghefurlane.eu/definizion/?diz=it-fur&leme=spegnere).

La scheda è integrata sul ramo locale in IT/FUR come `institutional-archive-san-giuseppe-lumi` con la finestra **19–31 marzo**. A Pordenone, nei 730 giorni del 2026–2027, il selettore del catalogo restituisce questi risultati. [Record del catalogo](../../frontend/src/data/discover/institutionalArchive.json), [prova di rotazione](../../frontend/review/scopriSeasonalWindowSimulation.test.js).

| Misura nel biennio | Prima di San Giuseppe | Solo 19 marzo con priorità di data esatta | Finestra 19–31 marzo scelta |
| --- | ---: | ---: | ---: |
| Apparizioni di San Giuseppe | 0 | 2 | 7 |
| Ripetizioni consecutive di marzo | 6 | 5 | 0 |
| Finestre mobili iniziate a marzo con al massimo tre racconti in sette giorni | 6 | 4 | 0 |
| Stesse finestre, nell'intero biennio | 48 | 46 | 42 |

La finestra scelta cambia sette selezioni, tutte nella seconda metà di marzo. Il 19 marzo 2026 conserva la storia del lupino. Il 19 marzo 2027 San Giuseppe prende il posto di Ostermann nella rotazione ordinaria del giorno. Il racconto di Ostermann sulla pioggia rimane presente nel mese. Le schede già visibili continuano a comparire e le ricorrenze esatte e mobili mantengono le proprie selezioni. IT e FUR scelgono la stessa sequenza. A marzo rimangono sei uscite di Magredis per ciascun anno. Le 42 finestre con al massimo tre racconti sono concentrate in settembre (22), luglio (15), agosto (4) e maggio (1). Le finestre sono mobili e si sovrappongono.

Il browser interno ha mostrato San Giuseppe il 19 marzo 2027 in IT e FUR e ha confermato il lupino il 19 marzo 2026. Sono passati lint e 57 test mirati. Il test annuale dell'Archivio ha superato la soglia di cinque secondi nella suite parallela ed è passato nella ripetizione isolata con `--testTimeout 15000`. Il ramo resta locale. [Anteprima del pilota](http://127.0.0.1:5174/review/scopri-new-material.html?card=institutional-archive-san-giuseppe-lumi&date=2027-03-19).

## Dal campo alle scorte nel ramo Scopri — 29 dicembre 2026

La rubrica di Mario Martinis collega il passaggio all'autunno alla raccolta di frutta, patate e mais, al lavoro nei cortili e alle scorte per l'inverno. Il percorso del museo Cjase Cocèl a Fagagna documenta il granaio, la macinatura dei chicchi a pietra e la preparazione della polenta sul fogolâr. La scheda segue il mais dopo la raccolta. A settembre questo aggiunge un racconto sulla conservazione e sulla cucina accanto alle schede su luna e vendemmia. La trebbiatura di Fagagna già nel catalogo racconta una rievocazione di luglio. [*La Vita Cattolica*, «Tradizions furlanis dal mês», 18 settembre 2024, p. 31](https://arlef.it/app/uploads/stampa-friulana/vc_18-09-2024.pdf#page=1), [museo Cjase Cocèl, «Il ciclo del mais»](https://www.museocjasecocel.it/percorsi-didattici/il-ciclo-del-mais_39).

La rilettura ha allineato i fatti nelle due versioni e verificato *curtîi*, *scortis*, *blave*, *granâr*, *mulin*, *masenâ* e il toponimo *Feagne*. La decisione editoriale per il ramo locale è delegata. La verifica del friulano è assistita e manca una rilettura umana indipendente. Il testo è originale e la scheda è testuale. [Toponimi in friulano comune](https://arlef.it/app/uploads/documenti/DPReg_Toponimi_ALLEGATO.pdf#page=88), [materiali ARLeF sulla cucina friulana](https://arlef.it/app/uploads/materiali/lenghe-e-culture_3.pdf#page=43), [uso di *mulin* e *masenâ*](https://www.friulinelmondo.com/wp-content/uploads/2024/03/SLN-PDF.pdf#page=14).

Il catalogo usa `institutional-archive-settembre-scorte` con la finestra editoriale **1–30 settembre**. Il confronto isola la scheda e usa lo stesso identificativo e la stessa priorità nelle tre opzioni. Su Pordenone, il selettore reale produce queste misure. [Record del catalogo](../../frontend/src/data/discover/institutionalArchive.json), [prova 2026–2027](../../frontend/review/scopriSeasonalWindowSimulation.test.js).

| Misura sui 730 giorni | Prima della scheda | Solo mese stagionale | 16–30 settembre | 1–30 settembre scelto |
| --- | ---: | ---: | ---: | ---: |
| Apparizioni della scheda | 0 | 4 | 10 | 17 |
| Ripetizioni consecutive a settembre | 14 | 14 | 4 | 1 |
| Finestre mobili iniziate a settembre con al massimo tre racconti in sette giorni | 22 | 21 | 2 | 0 |
| Stesse finestre, nell'intero biennio | 42 | 41 | 22 | 20 |

La finestra scelta cambia 20 selezioni, tutte a settembre. «Dal campo alle scorte» esce otto volte nel 2026 e nove nel 2027. La scheda di Ostermann sulla luna di settembre passa da 33 a 17 apparizioni. Tutti i racconti già visibili nel biennio continuano a comparire e ogni ricorrenza esatta o mobile mantiene la sua selezione. L'Archivio è popolato per tutti i giorni in IT e FUR, con la stessa sequenza e 66 racconti distinti. Le finestre mobili si sovrappongono.

Nel browser interno, il 5 settembre 2026 mostra la nuova scheda selezionata dal ramo locale in entrambe le lingue. La stessa pagina mostra «San Bartolomeo e l'autunno atteso» dal catalogo precedente. Sono passati lint e 59 test mirati. [Anteprima IT/FUR nel pilota locale](http://127.0.0.1:5174/review/scopri-new-material.html?card=institutional-archive-settembre-scorte&date=2026-09-05).
