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

## Decisione e prossima verifica

**Nessuna modifica della rotazione ora.** Il calo ipotetico da 98 a 40 è promettente, ma due dei tre racconti aggiunti contraddirebbero la decisione editoriale che li limita all'Archivio. Prima di spostarli occorre valutare esplicitamente se i loro nuovi testi storici giustificano l'ingresso nell'Almanacco, rivedere IT/FUR e simulare anche con i contesti meteo previsti. Un cambiamento successivo dovrà verificare la copertura quotidiana, le date specifiche, la distribuzione mensile e le serie consecutive, includendo marzo. Questo rapporto non approva automaticamente la promozione delle bozze.

Riferimento precedente: [frequenza della scheda generale della luna](SCOPRI_LUNA_FREQUENCY_AUDIT_20261219.md). Nessuna AAB, pubblicazione Web o modifica di dati live è stata eseguita.
