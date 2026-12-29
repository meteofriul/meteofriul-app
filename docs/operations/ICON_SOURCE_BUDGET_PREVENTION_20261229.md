# ICON: prevenzione dei blocchi per ciclo fuori budget — 29 dicembre 2026

## Diagnosi verificata

Il 26 dicembre alle 18:00 UTC, i job FVG e nazionale hanno reclamato il ciclo
`20261226T120000Z` prima di conoscerne la dimensione. Il primo file selezionato
superava il limite per file del lettore; l'acquisizione si è interrotta senza
checkpoint e la fence è passata a `manual_review`. Ogni slot successivo legge
la stessa fence e fallisce senza una nuova acquisizione.

La lettura dei 14 indici pubblici, senza scaricare GRIB, ha misurato il ciclo
`2026122612` a 1.786.349.490 byte complessivi, con un massimo di 128.590.503
byte. I limiti attuali sono 1.310.720.000 byte complessivi e 104.857.600 per
file. La [directory T_2M](https://meteohub.agenziaitaliameteo.it/nwp/ICON-2I_SURFACE_PRESSURE_LEVELS/2026122612/T_2M/)
indica 128.587.839 byte; una richiesta HEAD ha confermato il `Content-Length`.
Il ciclo `2026122900` misura 1.145.725.156 byte negli indici e rientra in
entrambi i limiti. Questa è una differenza dei cicli osservati, non una prova
che ogni ciclo futuro sarà piccolo.

## Modifica preparata nel ramo

Prima del claim, entrambi i percorsi automatici ICON leggono con HEAD il
`Content-Length` dei 14 file già selezionati dalle directory pubbliche. Non
scaricano corpi GRIB. La lettura delle directory conserva un tetto separato di
4 MiB per FVG; il budget complessivo include anche quei pochi byte. I normali
controlli di dimensione restano attivi durante il trasferimento effettivo.

Se un singolo file o il totale supera il rispettivo limite, il job registra
`observed_bytes`, `limit_bytes`, componente e ciclo, senza URL o payload. La
prova dello slot è `pending`: **non crea `active.json`, né un claim di
acquisizione**. Una finestra successiva può selezionare un ciclo nuovo. I
limiti di download non sono stati aumentati, così un ciclo da 1,79 GB non
provoca un trasferimento costoso solo per scoprire che è fuori policy.

Un cambio di file fra HEAD e GET, un checkpoint incompleto, un errore di
qualità o una pubblicazione non verificata continuano a fallire chiusi. Non
sono classificati come semplici dimensioni fuori budget.

## Verifiche svolte

- 184 test offline su lettore, recupero, worker nazionale e worker Cloud
  superati; dopo l'ultima modifica al lettore, ripetuti 145 test su lettore,
  recupero e worker nazionale, tutti superati.
- Prova pubblica con sole directory e HEAD: `2026122612` classificato
  `icon_source_file_size_exceeded` con 128.587.839 contro 104.857.600 byte;
  `2026122900` accettato con 1.145.737.623 byte compresi i metadati.
- I due adapter di discovery, FVG e nazionale, hanno restituito `2026122900`
  nella stessa prova in sola lettura. Non sono stati avviati job Cloud.

## Stato operativo e passaggi ancora necessari

Questa modifica è **solo nel ramo locale**. Non ha riparato le fence già in
`manual_review`: i record del 26 dicembre non contengono una prova durevole
del tipo di errore, quindi un nuovo binario non deve cancellarli né ignorarli
automaticamente. Per l'incidente attuale serve una transizione una tantum
con prova di assenza di checkpoint, puntatore pubblico verificato, nessun
writer concorrente, record immutabile e CAS sulla generazione della fence.
Il [protocollo nazionale precedente](ICON_MANUAL_REVIEW_OPERATOR_DESIGN_20261125.md)
è un riferimento, ma non copre FVG e richiede una verifica delle condizioni
attuali. Non basta distribuire la nuova immagine.

Prima di un cutover pubblico: CI della PR, inventario delle immagini e dei
writer, prova isolata del percorso di recupero per entrambi i prodotti,
verifica di Storage/HTTP e del monitor di freschezza. Valutare poi il costo e
il rumore delle policy; `pending` per un ciclo fuori budget segnala un dato
ancora non aggiornato e non deve diventare un falso successo.
