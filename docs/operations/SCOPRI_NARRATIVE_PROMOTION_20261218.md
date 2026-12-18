# Scopri: verifica assistita e collegamento delle otto storie — 18 dicembre 2026

## Decisione e stato

Su richiesta del proprietario, la revisione delle sette schede Ostermann già presenti e della nuova scheda di Sirio è stata svolta dall'assistente. Il controllo ha confrontato i fatti con le immagini delle pagine originali della [scansione di *La vita in Friuli*](https://archive.org/details/lavitainfriuliu00ostegoog), la coerenza IT/FUR, le parole dubbie con i dizionari friulani e le finestre di calendario con il selettore reale. È una **revisione editoriale assistita delegata**, non una certificazione linguistica di ARLeF né una seconda lettura indipendente di un madrelingua. I record runtime riportano `reviewer: assistant` e `independentHumanReview: false` accanto ai due stati `approved`. Un'eventuale revisione professionale resta possibile prima di una futura pubblicazione.

Il catalogo storico [`ostermannCulturalDiscover.json`](../../frontend/src/data/ostermannCulturalDiscover.json) resta intatto per preservare la provenienza e l'hash del precedente audit. [`approvedOstermannNarratives.js`](../../frontend/src/domain/discover/approvedOstermannNarratives.js) applica le otto decisioni al calendario dell'Almanacco; Scopri riceve da quel calendario la tradizione quotidiana e mostra il `discoverStory` lungo. L'Almanacco continua a usare `appShort`. La selezione separata dell'Archivio Scopri conserva il catalogo precedente: cambiarne le date nello stesso intervento avrebbe tolto visibilità ad alcune schede istituzionali negli anni 2027 e 2030, come ha rilevato la suite completa. Se l'Archivio sceglie nello stesso giorno il medesimo record, Scopri preferisce il racconto lungo senza duplicare la scheda. La pagina di confronto locale resta fuori dalla build ordinaria. Nessuna AAB, Web app o dato pubblico è stato pubblicato da questo intervento.

## Verifica per scheda

| Scheda | Pagina del volume | Verifica e scelta | Finestra della tradizione quotidiana |
| --- | ---: | --- | --- |
| Marzo e aprile | 165 | Due detti, incluso quello di Resiutta, esprimono l'importanza della pioggia per il seminato. Il testo descrive la credenza senza attribuirle valore meteorologico. | 1 marzo–30 aprile |
| Lunario di Sutrio | 3 | Il diario del 14 febbraio 1772 riporta cielo nuvoloso e pioggia e **mette in dubbio** la previsione dello Schiesone. Corretto il testo precedente che lasciava aperta la domanda. | Solo 14 febbraio |
| Gennaio e il granaio | 164 | La nota del 1764 su Vincenzo e Paolo sta accanto ad altri detti in parte diversi. Il racconto ne mostra la tensione, senza fonderli in una regola unica. | 1–31 gennaio |
| Canicola | 4 | Nella stessa pagina compaiono proverbi fra loro contrari; entrambi sono descritti come letture popolari del tempo. | 21 luglio–31 agosto |
| San Mattia | 29–30 | Il diario del 2 marzo 1785 annota che il proverbio del 24 febbraio non si verificò: ghiaccio e neve restavano. La data del diario è un episodio storico, non una seconda ricorrenza annuale. | Solo 24 febbraio |
| Orione e Pleiadi | 6 | «Lis Macis» appartiene al proverbio di gennaio sulla filatrice; «I Sièz» servivano a orientarsi nelle ore notturne. L'episodio di Sirio è stato separato. | 1–31 gennaio |
| Luna di settembre | 18 | Il diario del 22 aprile 1770 richiama la luna del settembre precedente e il detto delle sette lunazioni. Aprile non diventa una ricorrenza della scheda. | 1–30 settembre |
| Sirio | 6 | Il 21 luglio la stella era osservata all'alba: nella credenza riportata, la nebbia preannunciava un anno piovoso. Il testo dichiara che non è una previsione odierna. | Solo 21 luglio |

Per il friulano sono stati corretti `al visave` nel senso errato di “avvisava”, la resa poco adatta di “smentita” e la descrizione del tramonto delle stelle. La forma `filandere` coincide con il proverbio storico ed è attestata come “filatrice”; il dizionario registra anche `filere` in altro uso, quindi la sostituzione è una scelta di fedeltà alla fonte, non la dichiarazione che `filere` sia inesistente. `fumate` per “nebbia” e `lâ a mont` per il tramonto sono attestati nei dizionari consultati. Riferimenti: [ARLeF SuperDizionari](https://superdizionari.arlef.it/?gui=it), [grafia ufficiale ARLeF](https://arlef.it/it/risorse/grafia-ufficiale/), [filandere](https://lenghefurlane.eu/it/definizione/?diz=fur-it&leme=filandere), [ricordarsi](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=ricordarsi), [nebbia](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=nebbia), [tramontare](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=tramontare).

## Verifiche

Il test di integrazione controlla che Scopri mostri davvero il racconto approvato in entrambe le lingue il 21 luglio e che l'Almanacco mantenga la sintesi. Il test annuale percorre tutti i giorni del 2026 e 2027: nessun giorno resta senza tradizione e ciascuna delle otto schede viene effettivamente selezionata almeno una volta. I test dei confini verificano che le tradizioni quotidiane non siano eleggibili fuori dalle date stabilite. La suite di copertura dell'Archivio verifica separatamente che le venti schede promosse restino visibili nell'arco dell'anno. La prova visiva locale si effettua nella [pagina di anteprima](../../frontend/review/scopri-narrative.html) e nel pilot su porta 5174; i risultati della sessione vanno annotati qui dopo l'esecuzione.

Esito del 18 dicembre: suite frontend completa **5.147 test superati, 13 saltati**, lint e build Web superati. La build ordinaria contiene i racconti approvati ma non `review/scopri-narrative.html`. Nel browser interno su porta 5174 sono state osservate le schede Orione/Pleiadi in IT e FUR e Sirio in FUR con il componente reale `PilotDiscoverCard`; testo, etichette stagionali e impaginazione sono leggibili nel viewport stretto. Questo è un controllo visivo della presentazione, non una prova su Android o iPhone.

## Limite della verifica

I dizionari confermano singole parole e grafie, non tutta la sintassi della prosa. Questa revisione assistita rende il ramo verificabile e abilita la prova in app, ma una lettura indipendente del friulano resta utile prima della promozione pubblica. Il prossimo passaggio tecnico è verificare CI e resa su dispositivo per il futuro rilascio, senza generare un'AAB in questa sessione.
