# Scopri: dove servono nuovi racconti — 19 dicembre 2026

## Correzione del perimetro

Il [rapporto della tranche 08](SCOPRI_FREQUENT_SHORT_NARRATIVES_TRANCHE08_20261219.md) simulava `pickDailyTradition`, cioè l'**Almanacco**. La sezione **Archivio e tradizioni di Scopri** usa invece `buildDiscoverViewModel` e `pickDiscoverTemporalRecord`. Le frequenze dei due rapporti non vanno sommate né scambiate. Per il [contratto dei contenuti](../../ALMANAC_DISCOVER_CONTENT_CONTRACT.md), l'Almanacco mantiene il testo breve; Scopri può mostrare `discoverStory` lungo dopo approvazione IT/FUR.

## Rotazione effettiva di Scopri

Ho simulato la scheda dell'Archivio di Scopri per tutti i **730 giorni del 2026–2027**, in italiano e friulano, con la località Pordenone come nell'anteprima. Sono selezioni teoriche del codice sul ramo, non visualizzazioni degli utenti né una misura della versione pubblicata. Il [test riproducibile](../../frontend/review/scopriArchiveRotationResearch.test.js) usa il view model effettivo.

| Misura | Esito |
| --- | ---: |
| Giorni con scheda e testo in entrambe le lingue | 730 / 730 |
| Schede distinte scelte | 62 |
| Ripetizioni in giorni consecutivi | 69 |
| Giorni in cui torna una scheda apparsa nei sette giorni precedenti | 215 |
| Finestre mobili di sette giorni con solo tre schede distinte | 94 |

Le 94 finestre **si sovrappongono**: non sono 94 settimane indipendenti. Si concentrano in marzo (30), aprile (22), luglio (15), agosto (4) e settembre (22); una cade in maggio. Le schede che tornano subito più spesso sono `ost-0027` marzo/aprile (36 ritorni consecutivi), `ost-0010` luna di settembre (14) e `ost-0030` Canicola (13). Nel biennio compaiono rispettivamente 76, 33 e 41 volte.

Fra le **21 bozze** della tranche precedente, soltanto cinque ID entrano almeno una volta nell'Archivio Scopri simulato (`ost-0009`, `ost-0020`, `ost-0050`, `ost-0005`, `ost-0056`), per **18 giorni complessivi**. Le altre bozze riguardano soprattutto schede meteo della rotazione dell'Almanacco: non vanno presentate come soluzione alla ripetitività di Scopri.

## Ricerca di materiale non duplicato

L'[inventario Ostermann](../../frontend/src/data/ostermann/sourceCatalog.json) seleziona 63 pagine prioritarie e quasi tutte sono già rappresentate nel catalogo o in schede vicine. Fra le cinque pagine non collegate direttamente a un record, la 58 è marcata `do_not_publish`, la 107 e la 538 sono contesto d'archivio delicato, la 146 sugli aloni è vicina a schede già presenti, e la 105 è contigua al materiale dei proverbi di primavera. Rileggerle può migliorare una scheda, ma non offre da sola tre nuovi filoni per i mesi deboli.

Ho trovato invece questi **filoni da vagliare**, senza copiarne i testi o creare ancora schede:

| Priorità | Periodo e racconto possibile | Fonte e distinzione rispetto all'app | Limite prima di inserirlo |
| --- | --- | --- | --- |
| Alta | **Marzo: dal lume ai lavori all'aperto.** Intorno a San Giuseppe il lavoro nei campi si allungava fino a sera; la fonte descrive attrezzi preparati nei cortili, orti, vigna e cantina. | [*La Patrie dal Friûl*, marzo 2024, pagina stampata 7, PDF p. 3](https://arlef.it/app/uploads/stampa-friulana/patrie_marccca7_2024_cerce.pdf#page=3). È vita quotidiana e lavoro, distinta dal proverbio su marzo asciutto e aprile bagnato. | Il 19 marzo è attestato; una finestra di più settimane sarebbe una scelta editoriale da motivare, non una data scritta dalla fonte. |
| Alta | **Dal 16 luglio al 15 agosto: chiamare la pioggia.** Il periodo fra le due feste mariane era ricordato per il timore della siccità; la fonte racconta processioni e altri gesti di richiesta della pioggia. | [*La Vita Cattolica*, pagina friulana del 27 luglio 2022](https://arlef.it/app/uploads/stampa-friulana/vc_27-07_pagjine-furlane-pag-29.pdf#page=1). Il gesto collettivo è diverso dalla Canicola e dalle schede sulla grandine. | È un rito storico, non un consiglio sul meteo. Se collocato in **Riti** anziché in **Archivio**, arricchisce Scopri ma non riduce i ritorni della scheda Canicola nell'Archivio. |
| Alta | **Settembre: dal raccolto alla cantina.** La fonte descrive vendemmia e altri prodotti che passavano da colline e campi a cortili, cantine e granai. | [*La Vita Cattolica*, pagina friulana del 18 settembre 2024](https://arlef.it/app/uploads/stampa-friulana/vc_18-09-2024.pdf#page=1). La scena del lavoro e delle scorte è distinta dai presagi della luna di settembre e dai santi della vendemmia già in catalogo. | Va verificato che il testo finale non diventi un'altra scheda generica sulla vigna. La fonte parla del mese, ma non prescrive una frequenza giornaliera. |
| Correzione della tranche precedente | **San Giorgio e San Marco come soglia dei lavori primaverili.** | [*La Vita Cattolica*, pagina friulana del 17 aprile 2024](https://arlef.it/app/uploads/stampa-friulana/16_-_17-04-2024_vc-33.pdf#page=1) dà un contesto friulano preciso. Può sostituire la bozza `ost-0050`, la cui pagina Ostermann riguarda una tradizione slovena. | È una sostituzione di fonte e tema da rivedere in IT/FUR, non una correzione lessicale della bozza esistente. |

Come materiale di profondità per l'Archivio, l'[ERPAC descrive il Museo della vita contadina Diogene Penzi](https://erpac.regione.fvg.it/media/files/ERPAC/attachment/regolamento_dei_Musei_gestiti_dallEnte_regionale_per_il_patrimonio_culturale.pdf#page=9), con oggetti e attività su fienagione, latte, tessitura e vitivinicoltura. Sono piste per racconti concreti, ma senza una finestra stagionale documentata diventerebbero schede generali e il selettore attuale le mostrerebbe poco nei mesi dominati dagli intervalli.

## Cosa risolve la ricerca e cosa resta tecnico

La ricerca può portare **storie diverse per tema e voce** e correggere San Giorgio. Da sola non garantisce una rotazione migliore: Scopri dà precedenza alle schede con intervallo di date; marzo/aprile, Canicola e luna di settembre occupano così molti giorni anche quando esistono altre schede. Una proposta sensata è scrivere e verificare **tre bozze** (marzo, luglio, settembre), assegnare sezione e finestra solo dopo controllo della fonte, quindi ripetere la simulazione dell'Archivio. Se i ritorni restano alti, andrà rivista la precedenza degli intervalli con un test comparativo. Nessuna nuova fonte va collegata all'app direttamente da questa ricerca.

Nessun catalogo runtime, versione, servizio o pubblicazione è stato modificato.

## Bozze preparate in anteprima

I tre filoni marzo, luglio e settembre e la correzione San Giorgio/San Marco hanno ora [testi IT/FUR in staging](../../frontend/review/scopriNewMaterialDrafts.json), leggibili nell'[anteprima locale](../../frontend/review/scopri-new-material.html). Le quattro fonti indicate sopra sono state riaperte e i passaggi citati sono stati confrontati prima della stesura. I testi sono parafrasi originali, non trascrizioni delle pagine. La lettura del friulano è assistita e richiede ancora una revisione linguistica indipendente.

La proposta di luglio ha una finestra documentata, **16 luglio–15 agosto**, e una collocazione coerente in **Riti**: aggiunge un racconto pertinente, ma non cambia la ripetizione dell'Archivio. Per luglio resta quindi da cercare materiale distinto per l'Archivio. Per marzo e settembre le fonti parlano di un mese o di una soglia, non fissano quanti giorni consecutivi mostrare la scheda. San Giorgio/San Marco è una **sostituzione di tema e fonte** della bozza `ost-0050`, non un'approvazione del record esistente.

L'anteprima non collega le proposte al catalogo, non cambia le finestre di selezione e non costituisce una simulazione di miglioramento della rotazione. Dopo la revisione IT/FUR andranno confrontate le settimane ripetitive con e senza le nuove schede, prima di proporre modifiche al selettore.

**Verifica successiva:** la [simulazione delle finestre di marzo e settembre](SCOPRI_SEASONAL_WINDOW_SIMULATION_20261219.md) confronta tre scenari sul selettore effettivo, sempre senza cambiare il catalogo runtime. Le finestre proposte sono visibili anche nell'anteprima locale.
