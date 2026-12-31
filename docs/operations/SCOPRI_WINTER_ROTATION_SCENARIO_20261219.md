# Scopri: racconti non lunari e prova di rotazione — 19 dicembre 2026

## Perimetro

Dopo tre tranche di revisione narrativa, **36 dei 63 record Ostermann** restavano senza nuova scheda. Ho esaminato i candidati pertinenti a febbraio e dicembre nel [catalogo originale](../../frontend/src/data/ostermannCulturalDiscover.json), nelle regole di [Almanacco](../../frontend/src/domain/almanac/almanacData.js) e nella [decisione sui racconti meteo](../../frontend/src/data/discover/weatherContextReview.json). Ho confrontato i passi nel volume locale *La vita in Friuli* (edizione 1894) con le scansioni: pagine stampate 34, 62, 69 e 71. I testi di confronto IT/FUR sono **bozze di anteprima**, non contenuti approvati o collegati all'app.

## Candidati scelti

| Record | Fonte e motivo | Stato attuale | Ipotesi provata |
| --- | --- | --- | --- |
| `ost-0060-ore-del-giorno` | p. 62: i nomi delle ore e le campane che segnavano il tempo; racconto di vita quotidiana valido anche d'inverno. | Scheda breve, non scelta nel quotidiano con la regola attuale. | Almanacco tutto l'anno. |
| `ost-0005-lessico-venti` | p. 69: nomi friulani del vento e venti distinti per provenienza; racconto di lingua, senza descrivere il meteo attuale. | Ammesso **solo nell'Archivio Scopri** dalla decisione precedente. | Almanacco tutto l'anno **solo nella simulazione**. |
| `ost-0021-segni-animali-vento` | p. 71: comportamenti di corvi, galline, allodole e anatre raccolti come segni popolari; va raccontato come memoria, non come previsione. | Ammesso **solo nell'Archivio Scopri** dalla decisione precedente. | Almanacco tutto l'anno **solo nella simulazione**. |
| `ost-0056-candelora-inverno` | p. 34: detti della Candelora e di San Biagio; occasione per ampliare il racconto di una data precisa. | Già selezionabile il **2 febbraio**; non aumenta la varietà negli altri giorni. | Nuovo testo in anteprima, **nessuna modifica alla rotazione**. |

Le [quattro bozze](../../frontend/review/ostermannWinterCandidateDrafts.json) sono visibili, accanto ai testi attuali, nell'[anteprima locale](../../frontend/review/scopri-narrative.html). La bozza friulana richiede ancora controllo linguistico indipendente. Non ho scelto la scheda su neve e raccolti (`ost-0041`), già vicina al proverbio «Sotto la neve pane»; né i testi su aloni e valanghe (`ost-0008`, `ost-0043`), che richiedono un inquadramento ulteriore per non sembrare osservazioni o avvisi attuali.

## Simulazione, prima di cambiare regole

Ho eseguito il selettore reale `pickDailyTradition` per **ogni giorno del 2026 e 2027, 730 giorni**, senza tag meteo. Un test locale temporaneo ha applicato ai soli scenari le tre ipotesi annuali con priorità 6; non ha modificato catalogo, manifest, app o backend. I risultati misurano selezioni teoriche giornaliere, **non** visualizzazioni degli utenti.

| Scenario cumulativo | Luna generale | Ore | Lessico vento | Segni animali | Luna/maiale | Storie distinte | Giorni vuoti |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Regole attuali | **98** | 0 | 0 | 0 | 52 | 21 | 0 |
| + Ore del giorno | 66 | 66 | 0 | 0 | 40 | 22 | 0 |
| + Lessico del vento | 54 | 54 | 50 | 0 | 26 | 23 | 0 |
| + Segni degli animali | **40** | 42 | 42 | 46 | 22 | 24 | 0 |

Nell'ultimo scenario le 40 selezioni della luna generale si distribuiscono così: febbraio 6, ottobre 10, novembre 10, dicembre 14. Le date specifiche controllate mantengono la precedenza: **2 febbraio** Candelora e **25 dicembre** fieno, in entrambi gli anni. La ripetizione consecutiva massima resta però **28 giorni**, per la scheda `ost-0027-marzo-aprile-annata` a marzo: aggiungere candidati invernali non risolve questo problema distinto.

## Secondo controllo: testi IT/FUR

Ho rivisto le quattro bozze contro le scansioni, oltre all'OCR: le ore e i segnali delle campane a p. 62, il lessico del vento a p. 69, gli animali a p. 71, Candelora e San Biagio a p. 34. Nei testi ho tolto il tramonto del sabato, non necessario per raccontare il segnale di festa; ho distinto i nomi generici del vento da quelli di direzione; ho precisato che i comportamenti animali erano **indizi del vento nella tradizione**; ho mantenuto Candelora il 2 febbraio e San Biagio il giorno dopo. Le chiuse distinguono il racconto storico dal meteo osservato oggi. Ho controllato alcuni lemmi con [ARLeF](https://arlef.it/it/lingua-e-cultura/lingua/) (`siet`, `buere`) e il [dizionario Lenghe Furlane](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=allodola) (`lodule`), oltre alla locuzione [«invezit di»](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=invece). Sono controlli puntuali: **IT/FUR restano bozze**, senza revisione linguistica indipendente o approvazione per l'app.

## Secondo controllo: meteo e marzo

Un test locale temporaneo ha ripercorso i 730 giorni con il selettore reale, usando **contesti sintetici**: nessun meteo; sempre sereno, pioggia, vento oppure neve; un ciclo di queste quattro condizioni; e un ciclo con un giorno senza meteo ogni cinque. Sono prove di comportamento, non una serie meteorologica reale. Tutti gli scenari hanno restituito una scheda in ogni giorno e hanno conservato il 2 febbraio (Candelora) e il 25 dicembre (fieno) in entrambi gli anni.

| Ipotesi | Luna generale senza meteo | Luna generale nel ciclo misto | Serie massima di marzo senza meteo | Scheda marzo/aprile nei 62 giorni di marzo |
| --- | ---: | ---: | ---: | ---: |
| Regole attuali | 98 | 20 | **28** | 59 |
| Tre candidate annuali, priorità 6 | 40 | 4 | **28** | 59 |
| Solo priorità della scheda marzo/aprile da 9 a 6 | 98 | 20 | **28** | 59 |
| Marzo/aprile come mesi, stessa priorità 9 | 98 | 20 | **19** | 45 |
| Marzo/aprile come mesi e priorità 6 | 112 | 22 | **1** | 12 |
| Tre candidate + marzo/aprile come mesi e priorità 6 | 48 | 6 | **1** | 6 |

Per «come mesi» il test ha rimosso l'intervallo `03-01..04-30`, impostato marzo e aprile come mesi e consentito entrambe le parti di marzo; è una **variante sperimentale di metadati**, non un cambiamento approvato. Abbassare soltanto la priorità non riduce la serie, perché l'intervallo ha un rango temporale superiore. La soluzione mensile bilanciata interrompe la serie di marzo, ma nel biennio senza meteo porta le selezioni della luna generale da 98 a 112; con le tre candidate passano da 40 a 48. Senza meteo, la serie massima dell'intero calendario diventa **21 giorni a settembre**, quindi il solo marzo non esaurisce il problema.

Con meteo disponibile in tutti i giorni sintetici, la luna generale appare **zero volte** sia prima sia dopo le tre candidate: il selettore sceglie prima un record con tag meteo compatibile. Le candidate annuali, quindi, non migliorano quella parte dell'esperienza. Il caso estremo di neve sintetica continua mostra **81 giorni consecutivi** di `ost-0008-vento-aloni-neve`, invariati nelle ipotesi provate. Non è una previsione di 81 giorni di neve; segnala che un singolo tag può dominare a lungo e che la [policy dell'Archivio Scopri](../../frontend/src/data/discover/weatherContextReview.json) non modifica automaticamente l'eleggibilità meteo dell'Almanacco.

## Decisione dopo i due controlli

**Nessuna modifica del catalogo o della rotazione dell'app in questo passaggio.** `ost-0060` è una candidata coerente per l'Almanacco, ma il selettore la nasconderebbe nei giorni con tag meteo. `ost-0005` e `ost-0021` restano nell'Archivio, secondo la policy attuale; `ost-0056` conserva la data esatta. La nuova copy rimane nell'anteprima. Promuovere tutte e tre le candidate sulla base del solo calo 98→40 sarebbe prematuro.

Il prossimo intervento tecnico utile è progettare una rotazione che alterni racconti meteorologici e generali senza trasformare tag generici in osservazioni non possedute, e che limiti la dominanza di un intervallo esteso come marzo/aprile. Va simulata di nuovo su tutte le stagioni e verificata contro la fonte prima di entrare nell'app. I risultati qui registrati non approvano automaticamente le bozze IT/FUR né il cambio di policy.

Verifiche del 19 dicembre: simulazione temporanea superata con copertura dei 730 giorni e precedenza delle date precise in tutti gli scenari; file diagnostico rimosso dopo aver registrato i risultati. JSON delle quattro bozze valido, IT e FUR presenti in tutte. Anteprima mobile verificata nel browser interno per le quattro schede, senza troncamenti osservati; `npm run lint`, `npm run build` e `git diff --check` superati. L'anteprima non è inclusa in `frontend/dist`.

Riferimento precedente: [frequenza della scheda generale della luna](SCOPRI_LUNA_FREQUENCY_AUDIT_20261219.md). Nessuna AAB, pubblicazione Web o modifica di dati live è stata eseguita.

La successiva [correzione della rotazione nel ramo Scopri](SCOPRI_ALMANAC_ROTATION_CHANGE_20261219.md) è documentata separatamente; le misure e la decisione qui sopra descrivono lo stato di questa diagnosi, prima della correzione.
