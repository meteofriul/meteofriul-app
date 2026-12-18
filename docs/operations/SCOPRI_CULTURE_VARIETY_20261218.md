# Scopri: schede culturali e Almanacco — 18 dicembre 2026

## Audit

- Nell'esperienza definitiva, il riquadro Calendario della Home apre Scopri. La rotta autonoma `almanac` viene reindirizzata a Scopri: i contenuti dell'Almanacco compaiono lì, senza una quinta scheda principale.
- Il proverbio «Neve, pane e pioggia» ha già proverbio originale e spiegazione approvati in italiano e friulano. La presentazione precedente privilegiava il titolo editoriale e mostrava il proverbio dentro la spiegazione.
- La scheda dei casoni di Grado mostra la stagione «Tutto l'anno» pur essendo già nella sezione Tradizioni; è un'informazione ridondante, non un errore della fonte.
- «Orione, Sirio e le Pleiadi» ha un testo breve approvato. Il testo più lungo nel catalogo è ancora una bozza con controllo della fonte parziale: non è stato promosso.
- Il Consiglio della terra dispone di due testi esistenti per dicembre. Senza preferenze meteorologiche, la selezione mostrava sempre il primo per tutto il mese.

## Modifiche nel ramo `codex/scopri-culture-variety-20261218`

- Il proverbio documentato è reso come citazione, seguita dalla spiegazione già approvata. Il catalogo e i testi IT/FUR non cambiano.
- Le tradizioni non mostrano l'etichetta generica «Tutto l'anno»; le stagioni specifiche restano visibili.
- A parità di pertinenza meteorologica, i consigli della terra esistenti ruotano in base al giorno del mese. La pertinenza meteorologica mantiene la precedenza.

## Verifiche e limiti

- Suite frontend: 5.130 test superati, 13 saltati; lint e build superati. Warning di dimensione chunk già presente e non bloccante.
- Anteprima locale delle componenti Scopri reali, in italiano e friulano, aperta nel browser durante la revisione. È una pagina statica temporanea, non un rilascio Web né una prova dell'intera app.
- Il launcher del pilota sulla porta 5174 si è fermato perché lo snapshot ICON locale non copre le 12 ore future richieste. La verifica end to end della pagina nell'app pilota resta aperta.
- Nessuna modifica a Mercati, fonti, job, backend, versioni Android o servizi cloud. Nessun costo operativo aggiunto.
