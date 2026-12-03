# Android 0.1.15 / 300040 — prova sul telefono del 3 dicembre 2026

## Identità e perimetro

- La lettura ADB del Galaxy A52 (Android 14, schermo 1080 × 2400) conferma `com.meteofriul.app`, `versionCode 300040`, `versionName 0.1.15`. L'app era già installata da Play: nessun APK o AAB è stato installato via USB.
- L'AAB archiviata `release-artifacts/android-play/meteofriul-300040-0.1.15.aab` conserva SHA-256 `5860c84e352ab82e7a4b8acc13a795bee50f6f5357b011a09f110485150421c1` e deriva da `855404be1b5c9f0b2fef870141f853e83fc9e129`.
- Al controllo Play, 300040 è disponibile nel test interno. In produzione resta 300038; la bozza 300040 è predisposta al 100%, ma non inviata. La convalida mostra un solo avviso non bloccante sui simboli di debug delle librerie native e nessuna perdita di dispositivi supportati rispetto alla release pubblica.

## Risultati osservati

| Percorso | Esito limitato alla prova svolta |
| --- | --- |
| Home | Scheda, dati locali e anteprima Eventi visibili. |
| Meteo / Previsioni | Interfaccia e dati ICON visibili; i valori −0,7 °C e +0,5 °C sono formattati senza svuotare la pagina. |
| Meteo / Bollettino | Mappa e testo OSMER visibili. |
| Meteo / Tempo reale | Mappa Carto, controlli, dock e attribuzione visibili; la pagina indica che non ci sono segnalazioni recenti. Nessun invio eseguito. |
| Eventi | Lista Oggi e schede pubbliche visibili. Il proprietario ha scelto 5 km nelle Impostazioni e confermato che il menu rimane utilizzabile e il valore resta salvato alla riapertura. |
| Scopri | Almanacco, scheda territoriale e navigazione visibili. |
| Ripresa | Dopo Home di Android e ritorno nell'app, Previsioni resta visibile con i dati. |

Il processo dell'app era attivo alla fine della prova. Nelle 688 righe recenti dei suoi log non sono comparsi `RangeError`, eccezioni non gestite, crash Android o `config.xml is missing`. Questo filtro non equivale a un audit completo dei log.

Le sette schermate sono conservate **solo localmente**, fuori Git, in `release-artifacts/android-play/qa-300040-20261203/`. I file temporanei usati per acquisirle sono stati rimossi dal telefono; nessun contenuto è stato inviato a terzi.

## Altri controlli e limiti

I 19 test mirati a barre di sistema, safe area e layout, i 9 test di guardia release e i contratti R8 sono passati il 3 dicembre nel ramo della candidata. Il precedente verbale documenta build, suite completa, CI e accettazione Play.

Dopo l'integrazione locale del `main` corrente nel ramo, la suite frontend ha superato 5.126 test (13 saltati); lint e build Web sono passati. La compilazione Python è passata. La suite backend locale ha eseguito 2.143 test con **due fallimenti** nel controllo dei parser XML di `lxml`: l'interprete globale usa `lxml 5.4.0`, mentre `backend/requirements-dev.txt` prescrive `6.1.0`. Il risultato locale non è verde e va confrontato con la CI della PR nell'ambiente previsto prima del merge. Non cambiare la dipendenza per questo solo esito ambientale.

Questa è una prova mirata sul telefono Android 14. Restano **non verificati** su questa candidata: Android 15/16, tablet e multi-window, cutout/gesti/tre tasti e temi in tutta la matrice, rotazione del telefono, tastiera, permessi, notifiche, aggiornamento conservativo da 300038, riavvio a freddo e tutti i percorsi dei plugin R8. Il proprietario ha chiesto di lasciare da parte l'emulatore in questo controllo. Non trasformare questi casi in PASS. Safari/iPhone reale resta separato dalla prova Android. La sorgente della 300040 non è ancora integrata in `main` al momento di questa registrazione.
