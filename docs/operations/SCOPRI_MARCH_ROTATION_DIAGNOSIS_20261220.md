# Scopri: dove si ripete l'Archivio a marzo — 20 dicembre 2026

## Ambito

Questa diagnosi usa il selettore reale di `buildDiscoverViewModel` per l'Archivio di Scopri a Pordenone, nei 730 giorni del 2026–2027. Confronta il catalogo attuale con lo scenario che comprende le cinque bozze stagionali ancora in `frontend/review/`. La prova assegna loro ammissibilità **solo in memoria**: non le approva, non modifica il catalogo e non riguarda la rotazione dell'Almanacco. I profili dei Comuni e la disposizione di Scopri restano invariati.

## Risultato per marzo

La scheda Ostermann [`ost-0027-marzo-aprile-annata`](../../frontend/src/data/ostermannCulturalDiscover.json) ha l'intervallo editoriale `03-01..04-30`. Il selettore dà precedenza alle schede con intervallo rispetto a quelle di mese o stagione e, quando ce n'è una sola in testa, la mostra per due giorni su tre. La bozza **«Marzo allungava la giornata»** ha invece la finestra proposta `03-19..03-31`, coerente con la soglia del 19 marzo descritta nella [fonte consultata](https://arlef.it/app/uploads/stampa-friulana/patrie_marccca7_2024_cerce.pdf#page=3). Prima del 19 non può alternarsi con la scheda Ostermann.

| Archivio di marzo | Catalogo attuale | Scenario con bozze |
| --- | ---: | ---: |
| Giorni 1–18 occupati da `ost-0027`, nel 2026 | 12 su 18 | 12 su 18 |
| Giorni 1–18 occupati da `ost-0027`, nel 2027 | 12 su 18 | 12 su 18 |
| Apparizioni di `ost-0027` in tutto marzo, biennio | 39 | 31 |
| Apparizioni della nuova bozza di marzo, biennio | 0 | 8, tutte dal 19 |
| Ripetizioni in giorni consecutivi a marzo, biennio | 18 | 12 |
| Finestre mobili di sette giorni con al massimo tre schede distinte, iniziate a marzo | 30 | 18 |

Le finestre mobili si sovrappongono: **18 non sono 18 settimane indipendenti**. Nel test dello scenario completo, le altre finestre poco varie sono una sola iniziata a maggio; il totale biennale rimane 19. Le selezioni IT/FUR coincidono e non ci sono giorni senza testo.

## Prova scartata: dare alla scheda Ostermann solo priorità mensile

Una seconda prova, sempre in memoria, ha tolto a `ost-0027` l'intervallo prioritario e l'ha mantenuta eleggibile nei mesi di marzo e aprile. Nessun identificativo è scomparso completamente nel biennio e le ricorrenze esatte o mobili non sono cambiate. Il risultato complessivo però peggiora:

| Misura nel biennio | Scenario con bozze | Ostermann a priorità mensile |
| --- | ---: | ---: |
| Finestre poco varie iniziate a marzo | 18 | 5 |
| Finestre poco varie iniziate ad aprile | 0 | 28 |
| Finestre poco varie totali | 19 | 34 |
| Ripetizioni in giorni consecutivi | 18 | 31 |
| Apparizioni di `ost-0027` a marzo e aprile | 51 | 4 |

La prova abbassa troppo la presenza della scheda e trasferisce la monotonia ad aprile. **Non è una modifica consigliata.** Il fatto che un ID compaia ancora quattro volte non equivale a conservarne una presenza utile. Non sono state ritoccate le finestre o la regola di selezione dell'app.

## Prossimo lavoro mirato

Per il periodo **1–18 marzo** serve valutare materiale distinto con una collocazione temporale sostenuta dalla fonte, oppure una regola di alternanza circoscritta che non penalizzi aprile. Prima di scegliere, occorre rivedere il testo di `ost-0027`: la [scheda di audit](SCOPRI_EDITORIAL_CARD_AUDIT_20261218.md) indica un controllo solo parziale della fonte. Qualunque alternativa va simulata sull'intero biennio, verificando copertura IT/FUR, ricorrenze esatte, schede che scompaiono e spostamento delle ripetizioni agli altri mesi.

La prova riproducibile è in [`scopriMarchRotationAudit.test.js`](../../frontend/review/scopriMarchRotationAudit.test.js). Nessun file runtime, rilascio Web o Android è stato modificato.
