# Scopri: tono delle sette proposte e tranche a sette/sei uscite — 19 dicembre 2026

## Ambito

Rilettura delle sette proposte della [tranche precedente](SCOPRI_FREQUENT_SHORT_NARRATIVES_TRANCHE06_20261219.md) nell'anteprima locale e tre nuove bozze IT/FUR. Il selettore dell'Almanacco, il catalogo runtime, le finestre di calendario e i dati live non cambiano. Le frequenze derivano dalla simulazione del calendario 2026–2027, non da visualizzazioni degli utenti.

## Tono delle sette proposte già visibili

| Scheda | Esito |
| --- | --- |
| Nubi sul Canin (`ost-0001`) | Conservata: distingue osservazione delle nubi e credenza locale, con un luogo preciso. |
| Luna e lavori agricoli (`ost-0009`) | Conservata: fieno, vigna e legna sono esempi concreti; la chiusa avverte che non sono istruzioni agricole attuali. |
| Primo martedì di luna (`ost-0014`) | Conservata: i due proverbi sono leggibili come voci della tradizione, non come previsione. |
| Gallo di Nodares (`ost-0023`) | Reso più fluido il passaggio dal diario ai segni del sole; tolta la formula «la pagina passa». |
| Uccelli e burrasca (`ost-0053`) | L'elenco ora diventa una scena di costa e mattina, conservando cornacchie e allodole della fonte. |
| Alcione (`ost-0057`) | Tolta la spiegazione metatestuale finale; resta esplicito che l'uccello appeso era morto. |
| Nomi del vento (`ost-0005`) | La chiusa ora racconta le differenze fra soffio, raffica e direzione, senza parlare del meteo odierno. |

Tutte restano `candidate` con IT e FUR `draft`. Questa rilettura di tono non equivale a revisione friulana indipendente.

## Nuova tranche

Tre schede brevi del calendario simulato compaiono sette o sei volte. Sono state lette sulla scansione di *La vita in Friuli* prima di scrivere [`ostermannFrequentNarrativeDraftsTranche07.json`](../../frontend/review/ostermannFrequentNarrativeDraftsTranche07.json).

| Scheda | Uscite / 730 | Fonte controllata | Scelta narrativa |
| --- | ---: | --- | --- |
| Tre soli (`ost-0059`) | 7 | PDF 145–146, stampa 120–121 | La cronaca del 5 aprile 1532 e il proverbio sul mattino sono distinti; gli aloni lunari della pagina seguente non vengono aggiunti allo stesso racconto. |
| Arcobaleno e tempo (`ost-0045`) | 6 | PDF 140–141, stampa 115–116 | Il diario di Del Negro registra vento dopo l'arco del 27 maggio 1762 e pioggia dopo quello del 9 giugno. Il contrasto evita di ripetere la scheda sul primo arcobaleno di primavera (`ost-0044`). |
| Prima neve al piano (`ost-0043`) | 6 | PDF 131–133, stampa 106–108 | Il racconto confronta il proverbio sulla prima neve in pianura con il mont Pinêt. Non riprende la credenza sulle valanghe: la pagina stessa ne mette in dubbio l'efficacia e non sarebbe appropriato presentarla come consiglio pratico. |

Le tre proposte mantengono le stagioni del catalogo: `all` per tre soli e arcobaleno, `inverno` per la prima neve. Sommate alle tredici proposte frequenti già in anteprima, coprono 159 delle 173 uscite biennali in cui il selettore sceglierebbe ancora un testo breve. Le altre cinque schede brevi hanno frequenze 4, 4, 2, 2 e 2; una di quelle a 2 uscite ha già una bozza invernale separata.

Per la terminologia friulana, il [Grant Dizionari](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=arcobaleno) conferma **arc di sant Marc** per arcobaleno; le voci [**nêf**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=neve), [**mont**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=montagna) e [**croniche**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=cronaca) sono state confrontate con le nuove bozze. Questi controlli lessicali non approvano l'intero testo FUR.

## Anteprima e verifiche

L'[anteprima Scopri](../../frontend/review/scopri-narrative.html) mette per prime sedici proposte e mostra per ciascuna la scheda attuale e la bozza, in italiano o friulano. Le tre nuove proposte non sono importate dall'app. Prima del collegamento al catalogo occorrono la lettura IT/FUR completa, la prova della rotazione con i racconti estesi e l'approvazione prevista dal [contratto Scopri](../../ALMANAC_DISCOVER_CONTENT_CONTRACT.md).

Verifiche locali del 19 dicembre: lette nell'anteprima entrambe le lingue di tutte le sette schede della tranche precedente e delle tre nuove. Il controllo JSON su cinque file di proposte ha trovato 19 ID unici, testi IT/FUR presenti e stagioni uguali al catalogo. `npm run lint` e `git diff --check` sono passati. La resa stretta nel browser interno è stata controllata per le tre nuove schede, anche in friulano; nessun troncamento osservato. Non è stata ripetuta la build dell'app, perché i cambiamenti sono limitati alle bozze e all'anteprima.

Nessuna AAB, pubblicazione Web, modifica dei dati live o integrazione runtime è compresa in questa tranche.
