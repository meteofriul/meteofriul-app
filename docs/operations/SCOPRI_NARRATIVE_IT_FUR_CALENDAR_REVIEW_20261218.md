# Scopri: revisione IT/FUR e finestre narrative — 18 dicembre 2026

## Stato e perimetro

Questa tranche riguarda sette schede dell'Almanacco Ostermann scelte per frequenza nel selettore e una nuova proposta dedicata a Sirio. Le copie bilingui e le date candidate sono in [`ostermannNarrativeReview.json`](../../frontend/src/data/ostermannNarrativeReview.json), che **non è importato dall'app**. L'italiano è una bozza da approvare; il friulano è una proposta da sottoporre a revisione linguistica. Gli stati `review_draft` e `pending_human_review` non equivalgono a `approved`.

Le copie ancora visibili agli utenti restano quelle di `ostermannCulturalDiscover.json`. L'unica correzione già applicata **nel ramo** è la finestra di «Gennaio e il granaio»: in esecuzione finisce il 31 gennaio anziché il 28 febbraio. Il suo testo corrente parla esplicitamente di gennaio, quindi la restrizione non introduce una contraddizione. Il catalogo originale rimane intatto perché un audit precedente ne conserva l'hash; la regola condivisa [`ostermannCalendarCorrections.js`](../../frontend/src/domain/discover/ostermannCalendarCorrections.js) applica una sola modifica ad Almanacco e Scopri. Nessuna AAB, Web app o dato pubblico è stato pubblicato da questo lavoro.

## Verifica dei testi

I fatti delle proposte italiane sono stati confrontati con le immagini delle pp. 3, 4, 6, 18, 29–30, 164–165 della [scansione di *La vita in Friuli* (1894)](https://archive.org/details/lavitainfriuliu00ostegoog), come descritto nella [prima tranche](SCOPRI_NARRATIVE_FIRST_TRANCHE_20261218.md). Le versioni italiane sono parafrasi: distinguono il diario e i proverbi dalla meteorologia attuale, attribuiscono gli episodi a Del Negro quando la pagina lo consente e non trasformano un presagio in una previsione scientifica. Per Sirio è stata ricavata una scheda autonoma dalla p. 6.

La versione friulana riprende, dove possibile, lessico e grafie già presenti nel catalogo; [SuperDizionari ARLeF](https://superdizionari.arlef.it/?gui=it) e la [grafia ufficiale ARLeF](https://arlef.it/it/risorse/grafia-ufficiale/) sono i riferimenti per la revisione, **non una certificazione automatica della prosa**. Prima di proporre la sostituzione nell'app occorre controllare in particolare i tempi verbali, i nomi locali, «filere», la resa del tramonto delle stelle, «Stele di Betlem» e il lessico del diario. Le forme riportate tra virgolette dalla fonte storica vanno verificate sull'originale e mantenute riconoscibili, senza presentarle come grafia moderna approvata.

## Finestre di calendario

| Scheda | Oggi nell'app | Proposta con nuovo racconto | Motivo |
| --- | --- | --- | --- |
| Marzo e aprile | 1 marzo–30 aprile | invariata | La pagina confronta marzo, aprile e maggio; il racconto riguarda la primavera. |
| Lunario di Sutrio | tutti i giorni | 14 febbraio | Il diario citato è datato 14 febbraio 1772. |
| Gennaio e il granaio | 1 gennaio–28 febbraio nel catalogo originale | 1–31 gennaio, **già corretto nel ramo con una regola condivisa** | Sia il testo corrente sia il nuovo racconto sono centrati su gennaio. |
| Canicola | 21 luglio–31 agosto | invariata | Il racconto riguarda la fase estiva, senza renderla una previsione odierna. |
| San Mattia | 6 gennaio–24 febbraio | 24 febbraio | Il nuovo racconto è sul proverbio del santo e sulla smentita annotata il 2 marzo 1785. Il giorno del diario non è una ricorrenza annuale. |
| Orione e Pleiadi | inverno ed estate, più ancora 21 luglio | 1–31 gennaio | Il proverbio della filatrice è presentato come proverbio di gennaio. La parte estiva non appartiene alla stessa scena. |
| Luna di settembre | 1–30 settembre | invariata | L'osservazione del 22 aprile 1770 spiega il detto, ma non crea una ricorrenza annuale in aprile. |
| Sirio | incluso nella scheda mista | 21 luglio, scheda autonoma | La p. 6 lega l'osservazione di Sirio all'alba di quel giorno. |

Il selettore elimina `all` quando una scheda dichiara anche stagioni esplicite: la vecchia scheda di Orione è eleggibile in inverno e in estate, non tutti i giorni. La proposta elimina l'ambiguità separando gennaio e 21 luglio. Anche per lunario e San Mattia, le finestre nuove saranno trasferite al catalogo solo insieme alle rispettive copie approvate: restringere le date mantenendo i vecchi testi generici toglierebbe contenuti senza dare il racconto concordato.

## Verifiche e passaggio successivo

[`ostermannNarrativeReview.test.js`](../../frontend/src/domain/almanac/ostermannNarrativeReview.test.js) prova i confini di tutti gli otto calendari candidati, l'esclusione delle due scene stellari dalla stagione sbagliata, la separazione fra bozze e catalogo, la correzione di gennaio già applicata e la presenza di almeno una tradizione ogni giorno del 2026 e 2027 dopo una sostituzione simulata. L'ultimo controllo verifica la disponibilità di candidati temporali, non il layout finale né la qualità della rotazione. Serve una prova nell'app pilota dopo la futura integrazione.

Verifiche locali del ramo: 5.142 test frontend superati, 13 saltati; lint e build Web superati. L'anteprima locale IT/FUR è stata osservata nel browser interno come simulazione di revisione. Non equivale alla prova dell'app pilota, che richiede l'integrazione delle copie approvate.

**Prima del passaggio nell'app:** approvare il testo IT, far rivedere la versione FUR, assegnare alla scheda autonoma di Sirio i metadati editoriali completi e ripetere i test sul catalogo reale. Il contratto [`ALMANAC_DISCOVER_CONTENT_CONTRACT.md`](../../ALMANAC_DISCOVER_CONTENT_CONTRACT.md) richiede l'approvazione di entrambe le lingue per la pubblicazione.
