# Scopri: tono delle sei bozze e tranche a otto uscite — 19 dicembre 2026

## Stato e scelta

Questa revisione riguarda soltanto l'anteprima locale. I sei racconti delle [tranche 4](SCOPRI_FREQUENT_SHORT_NARRATIVES_TRANCHE04_20261219.md) e [5](SCOPRI_FREQUENT_SHORT_NARRATIVES_TRANCHE05_20261219.md) restano proposte IT/FUR; nessuna scheda del catalogo, finestra di calendario o regola di rotazione cambia. La simulazione 2026–2027 dà **otto uscite ciascuna** ad altre sette schede brevi. I loro 56 passaggi, sommati agli 84 delle prime sei bozze, rappresentano 140 delle 173 uscite biennali con testo breve. Sono scelte del selettore, non visite degli utenti.

## Rilettura del tono delle sei proposte precedenti

| Scheda | Esito della rilettura IT/FUR |
| --- | --- |
| Rane e vacche (`ost-0025`) | Apertura più diretta: canto della rana e cammino delle vacche prima della spiegazione. «Montanon» resta spiegato come acquazzone. |
| Stelle (`ost-0031`) | Conservata: tre segni distinti, stagione e attribuzione storica sono già chiari. |
| Tuono e grandine (`ost-0007`) | Tolta la formula generica «in poche righe»; la paura di perdere il raccolto ora dà il filo al racconto. |
| Carlina (`ost-0046`) | Conservata: nome locale, gesto del fiore e uso popolare hanno già una progressione concreta. |
| Colore della luna (`ost-0006`) | Conservata: i tre colori e il quarto giorno dopo il plenilunio restano leggibili come pronostici, senza fingere una previsione attuale. |
| Segni di grandine (`ost-0039`) | Tolta la chiusa metatestuale «una pagina mostra»; la scena ora parte da nubi, animali e fumo. |

La revisione di tono non è un'approvazione linguistica indipendente del friulano. I sei record restano `candidate` con entrambe le lingue `draft`.

## Sette schede a otto uscite

| Scheda | Scansione di *La vita in Friuli* | Materiale per il racconto |
| --- | --- | --- |
| Nubi (`ost-0001`) | PDF 100, stampa 75 | Forma, direzione e comparsa delle nubi; credenza sulle vette del Canin |
| Nomi del vento (`ost-0005`) | PDF 94, stampa 69 | Nomi generici, direzioni e rosa dei venti |
| Luna e lavori agricoli (`ost-0009`) | PDF 43, stampa 18 | Fieno, potatura, legna e lune di febbraio/agosto come credenze contadine |
| Primo martedì di luna (`ost-0014`) | PDF 49, stampa 24 | Due proverbi sul tempo dell'intera lunazione |
| Gallo e sole rosso (`ost-0023`) | PDF 101, stampa 76 | Gallo di Nodares nel diario del 1767, sole rosso e nebbia all'alba |
| Uccelli e burrasca (`ost-0053`) | PDF 110–111, stampa 85–86 | Anatre, gru, uccelli d'acqua, cornacchie e **allodole**: la frase inizia nella pagina precedente |
| Alcione (`ost-0057`) | PDF 299, stampa 274 | Alcione **ucciso e appeso** in casa; il presunto segnale delle penne è una credenza, non un dato meteorologico |

Sei nuovi record sono in [`ostermannFrequentNarrativeDraftsTranche06.json`](../../frontend/review/ostermannFrequentNarrativeDraftsTranche06.json). La bozza del lessico del vento era già in [`ostermannWinterCandidateDrafts.json`](../../frontend/review/ostermannWinterCandidateDrafts.json): è stata migliorata e riusata nell'anteprima, senza duplicarla. Tutti e sette hanno la stessa finestra `all` del catalogo. Il `sourceStatus` del catalogo non è stato ritoccato; per `ost-0001` è ancora `da_controllare`, benché la pagina sia stata controllata per questa bozza. Quel metadato va aggiornato soltanto insieme a un eventuale collegamento del testo approvato.

Le proposte distinguono sempre pronostico storico e meteo corrente. Nella scheda dell'alcione il dettaglio dell'uccello morto è esplicito perché la fonte lo rende indispensabile per capire l'usanza. Nella scheda degli uccelli sono **allodole**, non rondini, a cantare più del solito: la verifica della scansione ha evitato di trasportare un errore nella bozza.

Per il friulano sono stati controllati nel [Grant Dizionari](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=cornacchia) **çore** per cornacchia, [**craçâ**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=gracchiare), [**fumate**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=nebbia), [**martars**](https://lenghefurlane.eu/it/definizione/?diz=fur-it&leme=martars), [**grue**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=gru), [**fen**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=fieno) e [**cuinçâ lis vîts**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=potare1). Questi riscontri lessicali non sostituiscono la revisione completa IT/FUR prima dell'integrazione.

## Anteprima e verifiche

L'[anteprima Scopri](../../frontend/review/scopri-narrative.html) mette per prime le tredici proposte frequenti e permette di confrontare, per ogni lingua, la scheda corrente con la bozza. I file `frontend/review/` non sono importati dal runtime dell'app. Prima di collegare i testi al catalogo occorrono una lettura IT/FUR completa, la prova della rotazione con i racconti più lunghi e l'approvazione editoriale prevista dal [contratto Scopri](../../ALMANAC_DISCOVER_CONTENT_CONTRACT.md).

Verifiche locali del 19 dicembre: tredici bozze frequenti IT/FUR valide, nessun ID duplicato nei quattro file di proposte, pagine della nuova tranche confrontate con la scansione, `npm run lint` e `git diff --check` superati. L'anteprima nel browser interno è stata controllata in formato stretto su rane (IT), nubi (IT), luna e lavori agricoli (FUR) e alcione (IT/FUR). Non ho ripetuto build e suite completa dell'app: la modifica riguarda soltanto file di anteprima e questo rapporto.

Nessuna AAB, pubblicazione Web, modifica dei dati live o integrazione runtime è compresa in questa tranche.
