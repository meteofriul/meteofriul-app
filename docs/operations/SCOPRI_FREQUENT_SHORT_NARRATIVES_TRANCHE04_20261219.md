# Scopri: quarta tranche, schede brevi frequenti — 19 dicembre 2026

## Scelta della tranche

La simulazione della [rotazione Almanacco 2026–2027](SCOPRI_ALMANAC_ROTATION_CHANGE_20261219.md) ha selezionato 41 schede in 730 giorni. Venti dispongono già di un racconto esteso IT/FUR; 21 usano ancora la frase breve in Scopri. Ho contato le uscite effettive di queste ultime con il selettore del ramo, senza dati meteo. Le quattro scelte coprono **64 delle 173** uscite di schede ancora brevi nel biennio. Al quarto posto ci sono tre record a pari merito con 10 uscite: ho scelto la carlina per includere una pianta con una fonte breve e chiara, lasciando colore della luna e segni di grandine alla tranche successiva.

| Scheda | Uscite / 730 | Fonte controllata sulla scansione | Spunto documentato |
| --- | ---: | --- | --- |
| Rane e vacche (`ost-0025`) | 24 | Ostermann 1894, PDF 104, stampa 79 | Canto della rana, vacche dirette o di ritorno dai monti, «montanon» |
| Stelle e burrasca (`ost-0031`) | 16 | PDF 33, stampa 8 | Pallore delle stelle, levante estivo, luminosità autunnale |
| Tuoni e grandine (`ost-0007`) | 14 | PDF 126, stampa 101 | Detti sul tuono, gesto rituale tardivo, grandine di maggio |
| Carlina (`ost-0046`) | 10 | PDF 227, stampa 202 | «Jerbe da ploe», fiori che si chiudono con notte e umidità |

I testi IT/FUR sono in [`ostermannFrequentNarrativeDrafts.json`](../../frontend/review/ostermannFrequentNarrativeDrafts.json). Sono **bozze di anteprima**, non record approvati. Nessuna finestra di calendario, scheda del catalogo, `appShort` o selettore viene modificato. La proposta riprende la pagina storica in prosa nuova e presenta i pronostici popolari come credenze documentate, senza dedurre segni osservati dal meteo corrente. I quattro testi conservano l'attribuzione a Ostermann 1894.

## Controlli prima del collegamento

L'[anteprima Scopri](../../frontend/review/scopri-narrative.html) mostra il prima e il dopo e permette di cambiare IT/FUR. Per integrare le schede occorre rivedere la resa friulana, controllare che ogni frase rimanga sostenuta dalla pagina indicata e verificare sul calendario che il racconto più lungo non crei ripetizioni sgradevoli. Il termine storico «montanon» è lasciato nella forma della fonte: non gli è stata attribuita una definizione meteorologica moderna. La revisione delle quattro proposte non cambia la scelta di data delle schede né la frase breve dell'Almanacco.

Verifiche locali: JSON valido; per tutti e quattro i record, pagina stampata e stagioni corrispondono al catalogo; lint del file di anteprima e `git diff --check` superati. Anteprima aperta nel browser interno, con confronto della versione precedente e della proposta in IT/FUR, controllo visivo mobile e lettura dei quattro testi friulani. La suite completa e una build dell'app non sono state ripetute perché questa tranche aggiunge soltanto bozze isolate dall'app e una pagina di revisione.

Nessuna AAB, pubblicazione Web, modifica di dati live o integrazione runtime è stata eseguita.
