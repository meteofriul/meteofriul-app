# APK locale e prove emulatore — 3 dicembre 2026

## Ambito e artefatto

Su autorizzazione del proprietario è stato generato **solo un APK locale** per
prove sugli emulatori. Nessun APK è stato installato sul telefono reale; non
sono stati generati AAB, riservati nuovi codici versione, caricati file su
Play o pubblicati servizi/Web. Il ramo è
`codex/android-0.1.15-next-test-candidate-20261203`, commit
`c7d521076db45c870df79d75444ed752eb4e062e`.

Il builder `scripts/build-android-local-weather-pilot.ps1` è stato eseguito
fuori sandbox con `-Minified -WeatherCloud -CommunityPilot` e API Play tagged.
La configurazione Carto privata è stata letta solo dalla precedente area di
release e passata al processo; non è stata copiata nel ramo né stampata.
Il primo preflight ha fermato la build perché mancava il flag
`-CommunityPilot` richiesto per il binding Community; dopo la correzione del
comando, il builder ha completato. Nessuna versione Play è stata consumata.

| Proprietà | Valore |
| --- | --- |
| Pacchetto | `com.meteofriul.app.localpilot` (TEST, distinto dall'app Play) |
| Versione | `0.1.15-local-pilot-r8-pr1.3`, codice ereditato `300036` |
| Build | `localPilot`, minificata, `debuggable=false` |
| File locale | `frontend/android/app/build/outputs/apk/localPilot/app-localPilot.apk` |
| SHA-256 | `95a8af83ed14f67d5830063658c078e67fb201bb240bea1170abf6f8a93b55e9` |

Il pacchetto TEST consente un controllo nativo minificato, ma non è l'AAB
ufficiale e non prova l'installazione o gli aggiornamenti da Play.

## Risultati separati per sistema

Il solo Android Emulator è stato aggiornato dalla versione 36.5.11 alla
37.3.10 dopo crash dell'AVD Windows; i file del progetto e la toolchain
Gradle non sono cambiati. Due AVD Pixel 7 Google Play x86_64 sono stati
creati nella `.tmp` del ramo e avviati con grafica software. L'APK è stato
installato soltanto sul seriale `emulator-5554` dopo aver verificato la
versione Android.

| Ambiente | Osservazione | Esito |
| --- | --- | --- |
| Android 16, API 36 | Home e Meteo visibili; Previsioni mostra temperatura e schede, Bollettino mostra mappa/testo, Tempo reale mostra mappa e controlli. | PASS limitato ai percorsi osservati. |
| Android 15, API 35 | Dopo un avvio freddo lento la Home e la scelta lingua sono diventate visibili. All'inizio compariva solo lo sfondo; `uiautomator` trovava già i controlli WebView e i log riportavano cache Chromium e limiti delle tile grafiche. L'emulatore è uscito prima della prova Meteo. | INCOMPLETO; la schermata iniziale vuota non è prova di un bug dell'app. |
| Android 13/14 | Nessuna immagine di sistema precedente era installata; il catalogo SDK non ha risposto durante la ricerca. | NON VERIFICATO. |

Il raggio Eventi, IT/FUR, schermi grandi, riavvio a freddo della scheda Meteo
e installazione di aggiornamento dell'app Play non sono stati completati in
questa prova. Il riavvio successivo dell'AVD Android 16 è rimasto fermo
sull'avvio; i processi dedicati sono stati chiusi. Non si amplia il risultato
PASS alle prove rimaste aperte. I log grezzi degli emulatori restano solo
nella `.tmp` ignorata, senza entrare nel commit.

## Segnalazione Meteo e canali Play

Una segnalazione del 3 dicembre da Oppo A96/Android 13 riferisce Home/Eventi
funzionanti e Meteo vuota con sfondo celeste. La lettura in Play Console del
3 dicembre mostra **300038 in produzione** (dal 27 ottobre) e **300040 nel
solo test interno** (dal 30 novembre); 300039 non è attiva. Le due release
portano entrambe il nome `0.1.15`, quindi quel nome non distingue il codice
installato. La sorgente della 300038 (`7130c28a`) contiene la regola di
`Intl.NumberFormat` che può impostare `minimumFractionDigits=1` con
`maximumFractionDigits=0` per una temperatura fra 0 e 1 °C. La 300040
(`855404be`) corregge quella regola. Questo spiega in modo plausibile la
segnalazione su una 300038 pubblica, ma non prova che l'Oppo abbia proprio
quel codice o che non esistano altre cause.

La panoramica delle release in Play Console è stata letta in sola lettura;
il [verbale 300040](https://github.com/meteofriul/meteofriul-app/blob/codex/android-0.1.15-300039-events/docs/operations/ANDROID_0.1.15_300040_PREPARATION_20261130.md)
documenta la correzione e la prova sul telefono del proprietario. La Web
`meteofriul.app` ha la sorgente corretta della 300040 secondo il rapporto di
pubblicazione del 1° dicembre, ma non sostituisce la verifica Android 13.

## Passi aperti

Identificare il codice versione installato sull'Oppo e confermare il canale
di distribuzione. Eseguire la matrice Android rimasta aperta su un ambiente
stabile, compreso Android 13/14 e i flussi Eventi/raggio. Chiedere
autorizzazione distinta prima di qualsiasi installazione sul telefono reale,
nuova AAB, caricamento Play o promozione in produzione.
