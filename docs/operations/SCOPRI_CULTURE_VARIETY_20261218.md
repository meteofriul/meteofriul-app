# Scopri: schede culturali e Almanacco — 18 dicembre 2026

## Audit

- Nell'esperienza definitiva, il riquadro Calendario della Home apre Scopri. La rotta autonoma `almanac` viene reindirizzata a Scopri: i contenuti dell'Almanacco compaiono lì, senza una quinta scheda principale.
- Il proverbio «Neve, pane e pioggia» ha già proverbio originale e spiegazione approvati in italiano e friulano. La presentazione precedente privilegiava il titolo editoriale e mostrava il proverbio dentro la spiegazione.
- La scheda dei casoni di Grado mostra la stagione «Tutto l'anno» pur essendo già nella sezione Tradizioni; è un'informazione ridondante, non un errore della fonte.
- «Orione, Sirio e le Pleiadi» mostra una sintesi molto breve. Il record Ostermann è segnato `ready_draft` per l'italiano e `approved` per il friulano; il controllo della fonte è parziale. Il testo più lungo non è stato promosso.
- Il Consiglio della terra dispone di due testi esistenti per dicembre. Senza preferenze meteorologiche, la selezione mostrava sempre il primo per tutto il mese.

## Modifiche nel ramo `codex/scopri-culture-variety-20261218`

- Il proverbio documentato è reso come citazione, seguita dalla spiegazione già approvata. Il catalogo e i testi IT/FUR non cambiano.
- La spiegazione dopo la citazione inizia con una maiuscola in entrambe le lingue.
- Le tradizioni non mostrano l'etichetta generica «Tutto l'anno»; le stagioni specifiche restano visibili.
- La rotazione dei consigli senza meteo è stata rimossa dopo l'audit: poteva mostrare un consiglio condizionato dalla neve senza conoscerne la presenza. Il consiglio generale del mese resta visibile; una condizione meteo corrispondente mantiene la precedenza quando è disponibile.
- L'[audit scheda per scheda](SCOPRI_EDITORIAL_CARD_AUDIT_20261218.md) e il suo [registro di 145 schede](SCOPRI_EDITORIAL_CARD_INVENTORY_20261218.csv) distinguono i testi già narrativi dai testi da verificare e riscrivere. Le nuove narrazioni sono soltanto bozze italiane nell'anteprima locale.

## Verifiche e limiti

- Suite frontend: 5.130 test superati, 13 saltati; lint e build superati. Warning di dimensione chunk già presente e non bloccante.
- Anteprima locale delle componenti Scopri reali, in italiano e friulano, aperta nel browser durante la revisione. È una pagina statica temporanea, non un rilascio Web né una prova dell'intera app.
- Il launcher del pilota sulla porta 5174 si è fermato perché lo snapshot ICON locale non copre le 12 ore future richieste. La verifica end to end della pagina nell'app pilota resta aperta.
- Nessuna modifica a Mercati, fonti, job, backend, versioni Android o servizi cloud. Nessun costo operativo aggiunto.
