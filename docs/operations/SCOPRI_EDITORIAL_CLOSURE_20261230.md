# Scopri: chiusura editoriale assistita del catalogo, 30 dicembre 2026

> **Rettifica del 30 dicembre:** questa chiusura riguardava la rotazione
> Pordenone e un insieme limitato di controlli testuali. L'
> [inventario completo successivo](SCOPRI_FULL_EDITORIAL_AUDIT_20261230.md)
> ha trovato lacune editoriali reali; il ramo non va considerato pronto per
> il merge finché non vengono risolte e verificate.

## Decisione

La revisione editoriale del **catalogo attualmente selezionato nella vista pilota Scopri** è chiusa nel ramo `codex/scopri-culture-variety-20261218`. I testi restano una revisione assistita IT/FUR, non una certificazione linguistica indipendente. Il ramo non è ancora integrato in `main`: la prova tecnica su telefono Android reale resta separata e necessaria prima della promozione. Nessuna AAB, installazione, Web o app pubblica è stata modificata da questa passata.

La simulazione ricostruisce 730 giorni del 2026–2027 per Pordenone, in entrambe le lingue, attraverso la selezione effettiva di Archivio, Almanacco, detti e Consiglio della terra. Non rappresenta la distribuzione reale delle visite né tutti i luoghi possibili.

| Controllo | Esito |
| --- | ---: |
| Detti distinti mostrati | 80 |
| Racconti distinti mostrati | 111 |
| Consigli generali della terra distinti | 24 |
| Giorni senza racconto | 0 / 730 |
| ID diversi fra italiano e friulano | 0 |
| Titoli/corpi mancanti, segnaposto o testi IT/FUR identici | 0 |
| Racconti Ostermann sotto 20 parole in una delle due lingue | 0 |
| Giorni con almeno un racconto ripetuto rispetto al precedente | 42 / 730 |

## Rotazione

La vista pilota ricostruisce dall'inizio della settimana civile le scelte dei giorni precedenti prima di scegliere il racconto odierno. Questo rende coerente il controllo della ripetizione tra Archivio e Almanacco senza eliminare schede dal catalogo. Non aggiunge richieste di rete o job: usa i cataloghi locali. Rimane da verificare la fluidità di questa ricostruzione sul telefono reale.

Delle 42 adiacenze residue, 36 dipendono da riti pertinenti per più giorni, come le Calende o San Giovanni; 2 dalla stessa festa nell'intervallo tra vigilia e ricorrenza. Le altre 4 cadono al confine tra due settimane civili. Evitarle richiederebbe ricostruire anche la settimana precedente a ogni apertura per un vantaggio di quattro giorni su 730; non lo facciamo in questa passata. La rotazione conserva la precedenza delle ricorrenze datate e delle finestre stagionali.

## Testi e fonti

La lettura manuale delle schede corte visibili ha distinto i racconti veramente scarni dalle schede brevi ma complete. Tre testi d'archivio sono stati ampliati in IT/FUR, mantenendo titolo, periodo, fonte e identificativo:

| Scheda | Dettaglio ora raccontato | Fonte |
| --- | --- | --- |
| Cartoline di Lignano | Chi le spediva e il contrasto con le gite domenicali dei bagnanti friulani | [ERPAC FVG](https://patrimonioculturale.regione.fvg.it/percorso-tematico/?s_id=597660) |
| Pettini di Andreis | I pettini nel contesto della ricostruzione domestica del museo | [Parco Dolomiti Friulane](https://www.parcodolomitifriulane.it/i-paesi-del-parco/andreis/) |
| Racconti delle Teche Friulane | Il passaggio dalla voce alla trascrizione e la ricerca per zona o informatore | [Teche Friulane](https://www.techefriulane.it/biblioteca-digitale/racconti-popolari) |

Le ghiacciaie del Carso sono già spiegate con funzione, epoca e stato dei manufatti, secondo il [manuale comunale, p. 53](https://comune.duino-aurisina.ts.it/media/files/032001/attachment/Living_Landscape_Manuale_per_la_gestione_ed_il_recupero_del_paesaggio_cult..._Carso.pdf). La scheda dei doni invernali rimane un confronto fra usanze distinte, coerente con la [ricerca sulle pratiche rituali, p. 11](https://www.techefriulane.it/download.aspx?s=DTMI_RTIYIlDKL8dZZ-nAyiX4ZvYu5Ez070oPw4_k-ji0MZ4kLGLSCpaweH1CD5k0). La scheda sui caffè di Trieste è una panoramica della pluralità dei luoghi documentati dal [Comune di Trieste](https://itinerari.comune.trieste.it/caffe-storici/); aggiungere un solo caffè avrebbe cambiato il tema della scheda. Nessuna di queste tre viene allungata solo per superare una soglia di parole.

Il Consiglio della terra conserva due alternative generali per mese, alternate settimanalmente. Il secondo testo di aprile è ora distinto dal primo: invita a etichettare le piantine trapiantate, anziché ripetere il tema della protezione primaverile. I consigli condizionati restano legati a segnali meteo attendibili.

Le bozze originarie di ricerca e le loro impronte storiche non sono state riscritte: `archiveEditorialRevisions.json` registra le tre revisioni e il test confronta il testo runtime con le nuove impronte. L'ortografia e la sintassi FUR sono state controllate con i riferimenti già nel catalogo e, per i nuovi termini, con esempi ARLeF. Non attribuiamo la nuova formulazione a una revisione professionale o a un'approvazione frase per frase dell'utente.

## Anteprime e verifica

- [Racconti rivisti, IT/FUR](http://127.0.0.1:5174/review/scopri-editorial-closure.html): confronto dei tre testi ampliati e delle tre schede confermate, con le card dell'app.
- [Rotazione e Consiglio della terra](http://127.0.0.1:5174/review/scopri-rotation-earth.html): date e lingua selezionabili; mostra due giorni consecutivi della selezione reale.

Le anteprime sono servite solo dal pilota locale su porta 5174; quella dei racconti è stata aperta nel browser interno e letta in IT/FUR. La suite frontend completa ha superato **566 file e 5.194 test** (5 file e 13 test saltati); `npm run lint` e `npm run build` sono passati. La build mantiene gli avvisi già noti su dimensione del chunk e import dinamico dell'Almanacco. L'esito CI e la prova nel browser del telefono sono annotati qui sotto. La chiusura editoriale non equivale a rilascio o validazione Android.

## Prova successiva nel browser di un telefono reale

Il 30 dicembre, sul commit `24f4faeb`, il pilota locale è stato aperto su un Samsung SM-A525F con Android 14 e schermo 1080 × 2400 nel browser Brave, tramite USB e `adb reverse tcp:5174 tcp:5174`. Il server `http://127.0.0.1:5174/` rispondeva 200. Non è stato installato alcun APK.

La pagina di anteprima delle schede riviste è risultata leggibile in italiano. Nella vista pilota Scopri sono stati osservati calendario, racconto del giorno, scheda comunale, detto, tradizioni, archivio e Consiglio della terra; si è potuto scorrere fino in fondo senza testo irraggiungibile. Il cambio lingua dalle Impostazioni ha mostrato le corrispondenti sezioni e schede in FUR, inclusi il racconto delle Teche Friulane e il Consiglio della terra. I tap e gli scorrimenti osservati hanno risposto senza una schermata vuota o un blocco; non è stata misurata una latenza numerica.

Il profilo locale ha mostrato Meteo ed Eventi non disponibili nella Home: questa prova era circoscritta a Scopri e non qualifica i relativi servizi. Il browser del telefono verifica resa e interazione del frontend su quel dispositivo; **non** verifica WebView Android, APK minificato, bridge nativo, edge-to-edge o Play. La simulazione di 730 giorni resta un controllo automatico della rotazione, non una prova manuale di ogni data sul telefono. La CI della PR sul commit `24f4faeb` è passata con tre job verdi.
