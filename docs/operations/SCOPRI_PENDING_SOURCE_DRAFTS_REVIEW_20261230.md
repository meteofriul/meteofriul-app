# Scopri: verifica delle proposte ancora fuori dal catalogo — 30 dicembre 2026

Questa verifica riguarda le tre nuove proposte conservate in
[`scopriNewMaterialDrafts.json`](../../frontend/review/scopriNewMaterialDrafts.json).
Le sezioni fino a «Confine dell'inventario» documentano la verifica **prima**
dell'integrazione. Il 30 dicembre, dopo il controllo delegato dei testi IT/FUR,
le tre schede sono state aggiunte al catalogo del ramo Scopri; lo stato attuale
è precisato in fondo al documento. La disposizione di Scopri resta invariata.

| Proposta | Verifica della fonte e del racconto | Esito prima dell'integrazione |
| --- | --- | --- |
| **Coderno, la mietitura scolpita nella pietra** | [*Tiere Furlane* 28, pp. 47–50](https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/agricoltura-foreste/tiere-furlane/allegati/TF28.pdf#page=48) documenta le figure sul piedistallo di Santa Giuliana, la falce, il trebbiatoio con carrello e l'incertezza su alcuni segni deteriorati. Lo studio colloca mietitura e trebbiatura in giugno e luglio. La scheda è distinta dalla rievocazione di Fagagna già nel catalogo. *Coder* è il [toponimo ufficiale friulano](https://arlef.it/app/uploads/documenti/DPReg_Toponimi_ALLEGATO.pdf#page=154). | La rilettura IT/FUR distingue gli attrezzi fisici dalle loro figure sulla pietra e riporta il passaggio alle mietitrebbie negli anni Sessanta. La proposta usa i due mesi documentati. **Resta bozza**: manca una lettura linguistica indipendente. |
| **Quando si chiamava la pioggia** | [Mario Martinis, *La Vita Cattolica*, 27 luglio 2022, p. 29](https://arlef.it/app/uploads/stampa-friulana/vc_27-07_pagjine-furlane-pag-29.pdf#page=1) descrive il periodo fra 16 luglio e 15 agosto, messe, novene e processioni, anche spontanee, durante la siccità. La scheda parla di una pratica e di una paura storiche, senza presentare il rito come previsione meteorologica. | La proposta ora compare in **Riti** solo il 16 luglio e il 15 agosto, le due date che delimitano il periodo nella fonte. Sono richiami editoriali al racconto, non date attribuite a una specifica processione. **Resta bozza IT/FUR**. |
| **San Giorgio e San Marco** | La [pagina friulana de *La Vita Cattolica*, 17 aprile 2024, p. 29](https://arlef.it/app/uploads/stampa-friulana/16_-_17-04-2024_vc-33.pdf#page=1) tratta il 23 e il 25 aprile, pascoli, Rogazione maggiore e la frittata con salame nel Friuli occidentale. È una base locale più pertinente del racconto `ost-0050-san-giorgio-primavera` presente nel catalogo, che cita una scena collocata da Ostermann in un contesto sloveno. | Corretti in staging `di soreli a mont` e `fertaie`. La proposta sostituisce la selezione del **23 aprile**, mentre il 25 resta visibile la Rogazione del Matajur nella sezione Riti. **Resta bozza IT/FUR**. |

## Prova di rotazione per Coderno

Il [test sul selettore reale](../../frontend/review/scopriSeasonalWindowSimulation.test.js)
confronta il catalogo del ramo con la sola scheda di Coderno aggiunta in memoria.
Simula tutti i 730 giorni del 2026–2027 per Pordenone, nelle due lingue.

| Regola di Coderno | Apparizioni nel biennio | Effetto osservato |
| --- | ---: | --- |
| Solo luglio, precedente proposta | 2 | Una presenza per anno, molto marginale. |
| Giugno e luglio, proposta rivista | 6 | 4 uscite in giugno e 2 in luglio; nessuna selezione per ricorrenza esatta o mobile spostata; ogni racconto già visibile resta presente nel biennio. Nessuna ripetizione consecutiva di luglio e nessuna finestra mobile di sette giorni con al massimo tre racconti distinti. |
| Finestra rigida 1–20 luglio, controprova | 26 | Produce 12 ripetizioni consecutive di luglio e 18 finestre poco varie: è scartata. |

Le sei date della proposta rivista sono 4, 28 giugno e 23 luglio 2026; 3, 27
giugno e 22 luglio 2027. IT e FUR selezionano gli stessi identificativi.
Questi conteggi riguardano il catalogo **locale del ramo** al 30 dicembre, non
una versione pubblicata. La simulazione non certifica la qualità linguistica.

L'[anteprima nel pilota](http://127.0.0.1:5174/review/scopri-new-material.html?card=review-july-carved-harvest)
mostra il confronto con il catalogo del ramo e il comando IT/FUR.
Il menu «Scheda» permette di leggere anche le altre due proposte e confrontare
le rispettive selezioni nella data indicata.

## Rilettura linguistica assistita e prova con le tre proposte

La precedente frase di Coderno «il piedistallo conserva gli attrezzi» poteva
fare pensare a oggetti materiali: la fonte parla di figure incise. Il testo
ora distingue le figure dagli attrezzi rappresentati. Per il friulano sono
stati riscontrati nella fonte regionale *sesule*, *batidure* e *imprescj*;
[*cjaruç*](https://www2.ung.si/~jezik/furlanscina/Furlanska_slovnica_2008_Janez_Erat.pdf#page=28)
per il carretto nella grammatica friulana; e
[*mietitrebie*](https://www.techefriulane.it/download.aspx?s=DTMI_RTIYIlDKL8dZZ-nAxY-EcuhNkwzkOXi_6ZhH_CEjjisVaqkWBGEWRcgKLod0#page=157)
per la macchina moderna in un testo agricolo. La rilettura è assistita; `languageStatus`
resta `draft` in entrambe le lingue.

Il [confronto sul selettore reale](../../frontend/review/scopriPendingDraftPlacement.test.js)
ha misurato prima le proposte separatamente, poi tutte insieme, a Pordenone
nei 730 giorni del 2026–2027:

| Proposta di collocazione | Uscite nei due anni | Decisione di prova |
| --- | ---: | --- |
| Pioggia in Riti per tutto il 16 luglio–15 agosto | 58, con una sequenza massima di 15 giorni | Scartata: la sezione diventerebbe ripetitiva. |
| Pioggia in Archivio con mesi luglio e agosto | 4 isolati, ma due a fine agosto | Scartata: quei due giorni sono fuori dal periodo documentato. |
| Pioggia in Riti il 16 luglio e il 15 agosto | 4 isolati, solo nelle date di confine documentate | Proposta mantenuta in staging. Non rimuove riti già selezionati. |
| San Giorgio e San Marco al posto del vecchio racconto il 23 aprile | 2, una per anno | Proposta mantenuta in staging. Il 25 aprile la Rogazione del Matajur resta nella sezione Riti; non compaiono due racconti sulla Rogazione nella stessa giornata. |

Con le **tre proposte insieme** Coderno appare sei volte nell'Archivio, il
racconto della pioggia quattro volte nei Riti e San Giorgio/San Marco due volte
nell'Archivio. IT e FUR selezionano gli stessi identificativi. Nessuna
ricorrenza esatta o mobile precedente cambia, tranne la sostituzione voluta
del racconto di San Giorgio; ogni altra storia dell'Archivio già visibile nel
biennio rimane presente. I flag di approvazione usati dal test esistono solo
nello scenario in memoria e non approvano le bozze nel catalogo.

## Confine dell'inventario

Nei file di revisione Ostermann restano anche **23 testi alternativi** marcati
`candidate`/`draft`. I loro 23 identificativi esistono già nella raccolta
[`ostermannCulturalDiscover.json`](../../frontend/src/data/ostermannCulturalDiscover.json):
sono proposte di riscrittura di schede esistenti, non 23 nuove schede da
aggiungere. Il caso `ost-0050-san-giorgio-primavera` si collega alla proposta
San Giorgio e San Marco qui sopra. Quelle riscritture hanno un percorso di
revisione distinto e non sono state promosse con questa prova. Il
[resoconto della tranche 08](SCOPRI_FREQUENT_SHORT_NARRATIVES_TRANCHE08_20261219.md)
documenta 21 riscritture brevi ancora fuori dal testo runtime e segnala anche
il metadato ambiguo della scheda degli aloni (`ost-0008`): `inverno` e `all`
convivono nel catalogo. Va chiarito prima di integrare quella riscrittura.

## Esito della verifica prima dell'integrazione

Le tre proposte hanno ora testo e collocazione **verificati in bozza**, senza
approvazione linguistica indipendente. Prima di promuoverle occorre una lettura
finale IT/FUR nell'anteprima. Nessuna pubblicazione è stata eseguita.

## Verifiche del ramo

La suite frontend completa ha superato **5.188 test** (13 saltati), oltre a
`npm run lint`, `npm run build` e `git diff --check`. Durante la verifica sono
stati riallineati i controlli d'inventario ai cinque racconti già approvati e
presenti nel ramo, passando da 109 a 114 schede curate visibili. I test delle
prime tre tranche d'archivio continuano a confrontare gli hash dei cataloghi
storici: normalizzano soltanto la successiva correzione della ricorrenza del
Maj al primo fine settimana di maggio. Il test di rotazione biennale ha un
limite di tempo esplicito di 30 secondi per tollerare il carico della suite,
senza cambiare le sue asserzioni.

Il ramo `codex/scopri-culture-variety-20261218` è stato poi riallineato senza
conflitti con `main` (`ddca1fd0`). Il merge non ha cambiato file frontend;
dopo il merge, i cinque gruppi di test mirati a collocazione, finestre e
catalogo hanno superato **48 test**. Questa è una verifica del ramo locale,
non un'integrazione in `main` o una pubblicazione dell'app.

## Integrazione nel catalogo del ramo — 30 dicembre 2026

Su richiesta del proprietario, la lettura finale IT/FUR è stata svolta in
modo **assistito** sulle tre fonti: lo studio di Giovanni Puppatti per Coderno
e le due pagine in friulano di Mario Martinis per pioggia e San Giorgio.
Questa delega consente l'approvazione editoriale nel ramo, ma non equivale a
certificazione linguistica indipendente o approvazione frase per frase.
`languageStatus` è `approved` per le due lingue e
`languageReview.fur.independentHumanReview` è `false` in ciascun record.

| Scheda nel catalogo locale | Regola | Separazione preservata |
| --- | --- | --- |
| `institutional-archive-coderno-mietitura-pilacorte` | Mesi giugno e luglio nell'Archivio; priorità 10. Nel catalogo reale compare sei volte nel 2026–2027, tre per anno. | La priorità 9 della prima integrazione dava soltanto tre uscite; la prova della priorità 10 ripristina le sei uscite della simulazione, senza perdere altri racconti o spostare date protette. |
| `institutional-ritual-pioggia-tra-madonis` | Riti il 16 luglio e il 15 agosto. | Sono richiami al periodo storico, non il programma di processioni nelle due date. La scheda non riempie la sezione negli altri giorni. |
| `institutional-archive-san-giorgio-san-marco` | Archivio il 23 aprile. | La precedente selezione `ost-0050-san-giorgio-primavera` è esclusa **solo da Scopri**. Il catalogo Ostermann condiviso resta intatto; il 25 aprile resta alla Rogazione del Matajur nella sezione Riti. |

Il [confronto nel browser](http://127.0.0.1:5174/review/scopri-new-material.html?card=review-july-carved-harvest)
ora legge i **record reali del ramo**, con selezione IT/FUR, fonte e data.
I vecchi scenari restano nei test come confronto storico prima/dopo; non sono
la sorgente usata dall'app. Nessuna Web o versione Android è stata pubblicata.

Dopo l'integrazione locale, la suite frontend completa ha superato **5.189
test** (13 saltati); anche `npm run lint`, `npm run build` e i controlli mirati
sono passati. Al momento del controllo `adb devices -l` non mostrava
dispositivi collegati. La verifica su telefono e la CI della PR restano
passaggi separati prima di un eventuale merge in `main`.
