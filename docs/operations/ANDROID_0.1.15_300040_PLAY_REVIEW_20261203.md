# Android 0.1.15/300040 — revisione Play del 3 dicembre 2026

## Identità e verifiche

- La [PR 77](https://github.com/meteofriul/meteofriul-app/pull/77) è stata
  integrata in `main` con il merge `b1605cff085ba1765dfe65dd795c94465ca9581a`.
  La [CI della PR](https://github.com/meteofriul/meteofriul-app/actions/runs/47160422749)
  e la [CI di main](https://github.com/meteofriul/meteofriul-app/actions/runs/47161887401)
  hanno superato i tre job previsti; non risultavano esecuzioni duplicate attive
  al controllo.
- La AAB 0.1.15/300040 già accettata nel test interno deriva dal commit
  `855404be1b5c9f0b2fef870141f853e83fc9e129` e ha SHA-256
  `5860c84e352ab82e7a4b8acc13a795bee50f6f5357b011a09f110485150421c1`.
  Non è stata generata una nuova AAB per la produzione.
- Il [controllo sul Galaxy A52/Android 14](ANDROID_0.1.15_300040_PHONE_CHECK_20261203.md)
  ha visto Home, Previsioni anche con temperature fra −1 e 1 °C, Bollettino,
  Tempo reale, Eventi e Scopri. Il proprietario ha verificato la persistenza
  del raggio Eventi a 5 km. Nessuna installazione via USB.

## Stato della distribuzione

- La release 300040 al 100% è stata inviata alla revisione Google Play il
  3 dicembre. Alle 18:34 CET la Panoramica della pubblicazione la mostrava
  ancora in «Modifiche in fase di revisione».
- La produzione Play resta 300038. La pubblicazione gestita è attiva: dopo
  l'eventuale approvazione Google occorrerà verificare che la sola release
  300040 sia pronta, quindi pubblicarla con il comando finale.
- Nella stessa panoramica è pronta per la pubblicazione **una modifica
  separata** alla descrizione completa della scheda italiana dello Store.
  Non è stata pubblicata né inclusa nella revisione della release. Il pulsante
  «Pubblica 1 modifica» osservato alle 18:34 CET riguarda quella descrizione,
  non la 300040.
- La Web pubblica del 1° dicembre usa lo stesso albero frontend della AAB;
  non è stato eseguito un nuovo deploy Web in questo passaggio.

## Controlli aperti

Android 15/16, tablet, matrice completa insets/R8 e Safari/iPhone reale non
sono stati verificati in questa prova. Il proprietario ha chiesto di lasciare
da parte l'emulatore per il controllo della 300040. L'avviso Play sui simboli
nativi mancanti non impediva l'invio della release; la compatibilità dei
dispositivi non mostrava perdite. La suite backend locale aveva due errori nei
test XML con `lxml 5.4.0` globale invece della versione prescritta `6.1.0`;
la CI backend con le dipendenze del progetto è verde.
