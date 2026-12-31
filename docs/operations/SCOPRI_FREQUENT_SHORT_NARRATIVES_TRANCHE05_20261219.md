# Scopri: quinta tranche, luna e grandine — 19 dicembre 2026

## Scelta e fonti

La [quarta tranche](SCOPRI_FREQUENT_SHORT_NARRATIVES_TRANCHE04_20261219.md) comprendeva tre schede con frequenza maggiore e la carlina, una delle tre a pari merito con 10 uscite nel calendario simulato 2026–2027. Questa tranche prepara le altre due a **10 uscite ciascuna**. Le sei bozze insieme riguardano 84 delle 173 uscite biennali in cui Scopri mostrerebbe ancora un testo breve. Il conteggio misura le scelte del selettore nel ramo, non visite degli utenti.

| Scheda | Pagine controllate sulla scansione di Ostermann 1894 | Materiale usato |
| --- | --- | --- |
| Colore della luna (`ost-0006`) | PDF 102, stampa 77 | Tre colori collegati a pioggia, vento e bel tempo; regola del quarto giorno dopo il plenilunio |
| Segni di grandine (`ost-0039`) | PDF 121–122, stampa 96–97 | Nubi color cenere, vacche e capre; fumo dei fuochi dell'Epifania |

Le proposte IT/FUR sono in [`ostermannFrequentNarrativeDraftsTranche05.json`](../../frontend/review/ostermannFrequentNarrativeDraftsTranche05.json), con stato `candidate`. Per la scheda della grandine la fonte stampata inizia a pagina 96 e prosegue a pagina 97: la vecchia scheda riporta solo 97 e un controllo ancora aperto. La bozza usa soltanto il passo sui segni, senza riprendere le credenze e i processi che seguono nella pagina. Il fumo dell'Epifania resta un presagio storico per l'intero anno; la finestra della scheda in app rimane primavera–estate.

## Lingua e collegamento

Per la terminologia friulana sono stati verificati **tampieste** nel [Grant Dizionari](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=grandine), **cjavre** per capra ([dizionario](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=capra)), **nasâ** per annusare ([dizionario](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=annusare)) ed **Epifanie** ([dizionario](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=epifania)). I testi restano bozze di revisione linguistica, anche dopo questi controlli lessicali.

L'[anteprima Scopri](../../frontend/review/scopri-narrative.html) mostra le sei proposte frequenti prima delle altre, con testo precedente e bozza IT/FUR. Nessuna bozza è importata dal catalogo runtime. Restano da verificare tono, traduzione completa e ripetizione percepita prima di un eventuale collegamento. Non sono state eseguite AAB, pubblicazioni Web o modifiche ai dati live.

Verifiche locali del 19 dicembre: sei bozze IT/FUR valide, tutte con pagina principale e stagione uguali al catalogo; `npm run lint` e `git diff --check` superati. Nel browser interno sono state lette entrambe le lingue per luna e grandine e controllata la resa mobile. Non ho ripetuto build e suite completa dell'app: la modifica riguarda soltanto file di anteprima e report.
