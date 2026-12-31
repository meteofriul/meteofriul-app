# Scopri: ripetizione del Maj di Lucinico — 20 dicembre 2026

## Motivo della verifica

Nella simulazione dell'Archivio con le sei bozze stagionali ancora in revisione, rimane una sola finestra mobile di sette giorni con al massimo tre racconti distinti: **1–7 maggio 2026**. In quella settimana la scheda già pubblicata **«Il Maj di Lucinico, l'albero dei coscritti»** compare cinque volte. Compare nove volte nel biennio 2026–2027, ma non il **3 maggio 2026** né il **2 maggio 2027**, le prime domeniche di maggio di quei due anni. La selezione deriva dall'intervallo editoriale `04-30..05-07` e dalla cadenza del selettore: la scheda è eleggibile in quelle domeniche, ma può cedere il posto a un racconto di priorità temporale più ampia.

La [scheda etnografica delle Teche Friulane](https://www.techefriulane.it/bdi-iccd/lalbero-di-maggio-il-maj) registra l'occasione annuale come **prima domenica di maggio** e descrive il rilievo del **5–6 maggio 1973**, sabato e domenica. Il testo IT/FUR dell'app racconta esplicitamente quel rilievo storico. La finestra `30 aprile–7 maggio` era stata scelta per comprendere ogni possibile prima domenica e la vigilia, non come durata attestata del rito. [Motivazione della scelta precedente](SCOPRI_ARCHIVE_INTEGRATION_2026-08-30.md).

## Confronto in memoria

Il test usa `buildDiscoverViewModel` per tutti i 730 giorni del 2026–2027 in IT/FUR. Confronta la rotazione attuale con due ipotesi **solo di calendario**. Le altre sei bozze di Scopri restano presenti identicamente in tutti e tre gli scenari; non sono eleggibili nei giorni di maggio esaminati. Nessun testo del Maj, scheda pubblicata o regola runtime è cambiato.

| Misura nel biennio | Finestra attuale 30/4–7/5 | Prima domenica | Sabato e prima domenica |
| --- | ---: | ---: | ---: |
| Apparizioni del Maj | 9 | 2 | 4 |
| Prima domenica di maggio coperta in entrambi gli anni | No | Sì | Sì |
| Sabato precedente coperto in entrambi gli anni | Sì | No | Sì |
| Finestre di sette giorni con al massimo tre storie distinte | 1 | 0 | 0 |
| Ripetizioni in giorni consecutivi nell'intero biennio | 6 | 4 | 6 |
| Selezioni esatte o mobili preesistenti spostate | 0 | 0 | 0 |

Nell'ipotesi del fine settimana, le quattro date sono **2–3 maggio 2026** e **1–2 maggio 2027**. Le due ripetizioni consecutive del Maj sono volute: permettono di raccontare una pratica che la fonte documenta su due giorni. Il test verifica anche il caso in cui la prima domenica sia il **1° maggio**: nel 2033 il sabato precedente è il **30 aprile**. Nelle prove 2026–2033 il Maj è selezionato in entrambe le date calcolate.

Le altre ripetizioni consecutive nello scenario di partenza sono singole coppie: **Bacio delle Croci** (16–17 maggio 2026), **Orione, Sirio e Pleiadi** (1–2 gennaio 2027) e la bozza **«Dal campo alle scorte»** (9–10 settembre 2027). Non spiegano la settimana poco varia di maggio. La bozza di settembre resta fuori dall'app; Orione è un candidato a un controllo separato di tono e frequenza. Questa diagnosi non ne modifica le date.

La **prima domenica soltanto** è già rappresentabile con `nthWeekdayDates` nell'attuale selettore, ma perde la vigilia e lascia la storia visibile un solo giorno all'anno. L'ipotesi **sabato–domenica** corrisponde meglio al rilievo del 1973 e mantiene una presenza moderata. La prova la rappresenta con un record calcolato in memoria per ciascun anno; il catalogo statico attuale non dispone ancora di una regola per la coppia mobile. Non si può promuovere la simulazione scambiandola per una correzione già implementata.

## Anteprima e decisione proposta

L'[anteprima nel browser](http://127.0.0.1:5174/review/scopri-maj-window.html?date=2026-05-03) confronta, data per data e in IT/FUR, le schede dell'app attuale e quelle dell'ipotesi sabato–domenica. Il 3 maggio 2026 mostra la prima domenica oggi mancata; il 4 maggio rende visibile una ripetizione evitata. La pagina usa le stesse card di Scopri, ma è solo un ambiente di revisione.

**Raccomandazione:** tenere intatto il testo approvato del Maj e preparare una regola di calendario limitata al sabato prima della prima domenica di maggio e alla domenica stessa, con prove pluriennali su date, precedenze e lingue prima di portarla nell'app. Magredis e le altre storie nuove restano bozze. Nessuna modifica runtime, Web o Android è stata pubblicata.

Verifiche: `npx vitest --configLoader native run review/scopriSeasonalWindowSimulation.test.js`, `npm run lint`, risposta HTTP 200 della pagina e trasformazione Vite del modulo di anteprima.

## Aggiornamento locale del 30 dicembre 2026

La regola del Maj è ora nel **ramo Scopri locale**, non nell'app distribuita. Il catalogo seleziona la prima domenica di maggio e il sabato precedente tramite una regola relativa alla domenica. Quest'ultima gestisce anche il 30 aprile quando la prima domenica è il 1° maggio. Il testo IT/FUR già approvato e la fonte non cambiano. La scelta del sabato è una finestra editoriale: la fonte attesta la ricorrenza annuale nella prima domenica e documenta il rilievo su sabato e domenica nel 1973; non è un calendario di eventi correnti.

La simulazione 2026–2027 è stata ripetuta dopo l'inserimento locale delle nuove schede di marzo, aprile, luglio e settembre. Ricostruendo la vecchia finestra nel confronto, il Maj passa da **9 a 4 apparizioni**, copre le prime domeniche del 2026 e 2027, e l'unica settimana con al massimo tre racconti distinti passa da **1 a 0**. Le ricorrenze esatte e mobili preesistenti non vengono spostate. Il test copre anche il caso 2033, con sabato 30 aprile e domenica 1° maggio.

L'[anteprima aggiornata](http://127.0.0.1:5174/review/scopri-maj-window.html?date=2026-05-03) mostra **Prima** e **Ora sul ramo Scopri** nelle stesse card IT/FUR, senza cambiare disposizione. Il pilota locale è stato avviato con `scripts/start-local-weather-pilot.ps1` e l'orologio di prova `2026-09-04T21:00:00Z`, perché gli snapshot locali di settembre non coprono l'orologio reale di dicembre; la data del Maj resta selezionata esplicitamente nell'anteprima. Nessuna pubblicazione Web o Android.

Verifiche del 30 dicembre: 46 test mirati in 5 file, `npm run lint`, `npm run build`, `git diff --check` e lettura visiva dell'anteprima in entrambe le lingue. La build emette l'avviso preesistente sul chunk grande e sull'import di Almanacco; non segnala errori di compilazione.
