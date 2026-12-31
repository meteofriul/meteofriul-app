# Scopri: ultime cinque schede brevi e simulazione dei racconti estesi — 19 dicembre 2026

**Precisazione successiva:** la simulazione numerica qui sotto usa il selettore dell'**Almanacco** (`pickDailyTradition`) e sostituisce i testi brevi solo in memoria. Non misura la rotazione dell'Archivio **Scopri**, che segue un selettore diverso. Il [controllo successivo](SCOPRI_ARCHIVE_MATERIAL_RESEARCH_20261219.md) misura la sezione Scopri effettiva. Le 21 bozze di questa serie non sono tutte visibili nella rotazione quotidiana di Scopri.

## Ambito

Questa tranche chiude la stesura delle **21 proposte IT/FUR** per le schede ancora brevi selezionate nel calendario dell'Almanacco 2026–2027. Quattro bozze sono nuove in [`ostermannFrequentNarrativeDraftsTranche08.json`](../../frontend/review/ostermannFrequentNarrativeDraftsTranche08.json); la quinta, Candelora, era già in [`ostermannWinterCandidateDrafts.json`](../../frontend/review/ostermannWinterCandidateDrafts.json) ed è stata ricontrollata sulla pagina originale. Restano tutte `candidate` e `draft`: i testi, le finestre e la selezione dell'app non cambiano. Mercati e dati live non sono interessati.

## Fonte e scelte delle cinque schede

Le pagine sono quelle di *La vita in Friuli* di Ostermann (edizione 1894), scansione conservata nella documentazione locale del progetto. Il numero PDF e quello stampato differiscono di 25 pagine.

| Scheda | Uscite / 730 | Fonte verificata | Scelta per il racconto |
| --- | ---: | --- | --- |
| Cerchi nel cielo (`ost-0008`) | 4 | PDF 96–97, stampa 71–72 | Sole, stelle, luna e vento formano una scena di osservazione; le inferenze restano credenze storiche, non previsioni attuali. |
| La neve attesa nei campi (`ost-0041`) | 4 | PDF 130–131, stampa 105–106 | Accosta la neve desiderata per i raccolti all'umidità che entrava nelle scarpe. Evita il proverbio sul pane, già visibile in «Si diceva che…». |
| Il vento durante il Passio (`ost-0020`) | 2 | PDF 96, stampa 71 | Concentra il racconto sul vento ascoltato durante la liturgia delle Palme. La fonte dice «in alcuni paesi», senza nominarli. |
| Il pascolo di San Giorgio (`ost-0050`) | 2 | PDF 608, stampa 583 | Restituisce la scena di animali, pastori e fronde verdi. **Ostermann la presenta nel contesto delle tradizioni slave, citando Musoni sugli Sloveni**: la fonte non basta per attribuirla a tutto il Friuli. Serve una decisione sull'ambito territoriale prima della promozione. |
| La Candelora e l'inverno che tornava (`ost-0056`) | 2 | PDF 59, stampa 34 | La bozza preesistente mantiene vicini Candelora e San Biagio e mostra che i due detti non erano una previsione coerente. |

Per il friulano sono stati confrontati nel [Grant Dizionari](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=alone1) **cercli** per l'alone astronomico e [**pastôr**](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=pastore) per il pastore. I controlli lessicali e la lettura assistita non equivalgono a una revisione linguistica indipendente.

## Simulazione dell'intero calendario

Il test [`scopriExtendedRotation.test.js`](../../frontend/review/scopriExtendedRotation.test.js) usa il selettore effettivo su tutti i 730 giorni del 2026–2027. Alla selezione **sovrappone solo in memoria** il testo di queste 21 bozze; per le altre schede usa i racconti estesi già approvati nel ramo. Ripete la selezione con una sequenza mista di sereno, pioggia, vento e neve. Questa è una prova editoriale ipotetica: l'Almanacco installato continua a privilegiare `appShort` finché non viene deciso e implementato il collegamento dei testi estesi.

| Misura | Esito |
| --- | ---: |
| Giorni coperti con testo esteso IT/FUR | 730 / 730 |
| Racconti distinti selezionati | 41 |
| Uscite delle 21 proposte ancora da approvare | 173 |
| Uscite di racconti già approvati | 557 |
| Giorni senza testo esteso nella simulazione | 0 |
| Stessa scheda in due giorni consecutivi | 1: `ost-0012` il 28 febbraio e 1 marzo 2026 |
| Giorni in cui torna una scheda apparsa nei sette giorni precedenti | 466 / 730 |
| Giorni in cui torna una scheda apparsa nei trenta giorni precedenti | 544 / 730 |
| Minimo di schede diverse in una finestra di sette giorni | 3 |

Le cinque schede più ricorrenti sono `ost-0002` (74 uscite), `ost-0012` (63), `ost-0011` (62), `ost-0044` (59) e `ost-0027` (58). Il meteo simulato non modifica la sequenza. Le ricorrenze del 2 febbraio, 24 giugno, 21 luglio e 25 dicembre selezionano gli ID previsti in entrambi gli anni.

La scheda degli aloni (`ost-0008`) compare anche il 3 marzo 2026 e il 2 marzo 2027: nel catalogo ha sia `inverno` sia `all`, perciò la finestra effettiva non è solo invernale. L'anteprima la indica come «Tutto l'anno»; prima dell'integrazione conviene rendere univoco quel metadato nel catalogo, senza restringere la finestra per errore.

**Lettura del risultato:** aver allungato i testi elimina le giornate con un racconto scarno nello scenario simulato, ma non elimina la ripetizione del *medesimo* racconto. Il limite è soprattutto nella distribuzione del selettore e nelle finestre che ammettono poche schede in certe settimane. La frequenza sopra è una misura del calendario simulato, non di esposizioni reali degli utenti. Prima di proporre modifiche alla rotazione conviene esaminare le settimane con tre soli racconti e simulare un limite di ricomparsa senza perdere i giorni speciali né escludere le schede stagionali.

## Stato e prossima decisione

L'[anteprima Scopri](../../frontend/review/scopri-narrative.html) mette per prime tutte e 21 le proposte, affiancate alle schede attuali, in italiano e friulano. Richiedono lettura finale IT/FUR e approvazione secondo il [contratto Scopri](../../ALMANAC_DISCOVER_CONTENT_CONTRACT.md). Per San Giorgio va prima chiarito se il catalogo debba includere la tradizione slovena riportata da Ostermann o se la scheda debba restare fuori dalla rotazione.

Verifiche locali del 19 dicembre: il test di simulazione e i quattro test esistenti della rotazione sono passati; `npm run lint`, controllo JSON e `git diff --check` sono passati. Nel browser interno su porta 5174 sono state aperte tutte e cinque le schede in IT e FUR nella vista stretta: testi e titoli presenti, senza scorrimento orizzontale. La pagina è stata lasciata visibile sulla prima nuova proposta. Non è stata eseguita una build dell'app, perché le modifiche sono limitate a bozze, anteprima e test di simulazione.

La prova non genera APK o AAB, non pubblica la Web e non altera il catalogo runtime.
