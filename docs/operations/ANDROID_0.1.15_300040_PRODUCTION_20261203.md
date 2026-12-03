# Android 0.1.15/300040 — produzione Play del 3 dicembre 2026

## Stato osservato

La [panoramica Testa e rilascia](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/test-and-release)
mostrava **300040 (0.1.15) - Correzione Meteo** come ultima release di
produzione, con implementazione al **100%**. La Panoramica della pubblicazione
riportava il 3 dicembre come data dell'ultima pubblicazione e nessuna modifica
ancora pronta o in revisione.

Il [dettaglio dell'invio 15](https://play.google.com/console/u/0/developers/7317561924451916933/app/4972150571875270846/publishing/submission-activity/15/details)
riportava due modifiche pubblicate:

1. Produzione: avvio dell'implementazione completa della release 300040.
2. Scheda dello Store predefinita in italiano: modifica della descrizione
   completa. È un contenuto Store separato dal pacchetto Android.

L'invio è stato registrato alle 18:30 CET, approvato alle 18:41 CET e indicato
«in rete» alle 19:01 CET del 3 dicembre. La console ha notificato che gli
utenti dovrebbero vedere le modifiche subito, ma che può occorrere più tempo.
Non è stata generata una nuova AAB per questa pubblicazione: l'artefatto resta
quello [verificato nel test interno](ANDROID_0.1.15_300040_PREPARATION_20261130.md).

## Verifiche e limiti

Prima della pubblicazione, il [Galaxy A52/Android 14](ANDROID_0.1.15_300040_PHONE_CHECK_20261203.md)
con la 300040 Play aveva mostrato Home, Previsioni anche con temperature fra
−1 e 1 °C, Bollettino, Tempo reale, Eventi e Scopri. Il proprietario aveva
verificato che il raggio Eventi a 5 km persiste. CI della [PR 77](https://github.com/meteofriul/meteofriul-app/pull/77)
e di `main` erano verdi.

Al primo readback di produzione, la console riportava trattini per crash e
ANR della 300040: non sono un risultato di stabilità. La disponibilità
effettiva sui dispositivi degli utenti, incluso l'Oppo A96 segnalato,
non è stata ancora verificata. Android 15/16, tablet, matrice completa degli
insets/R8 e Safari/iPhone reale restano non verificati. La Web pubblica del
1° dicembre usa lo stesso albero frontend della AAB; nessun deploy Web è
stato eseguito in questo passaggio.
