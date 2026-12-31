# Scopri: verifica redazionale scheda per scheda — 18 dicembre 2026

## Ambito e metodo

Questa verifica riguarda le schede redazionali che possono arrivare a «Si diceva che…», «Tradizioni del Friûl» e «Consiglio della terra» nell'esperienza definitiva. I profili dei Comuni e le notizie di «Memoria del giorno» sono esclusi, come concordato. L'[inventario per singola scheda](SCOPRI_EDITORIAL_CARD_INVENTORY_20261218.csv) contiene 145 righe con testo mostrato, lunghezza, fonte e stato delle lingue.

Sono stati letti i cataloghi e i selettori dell'app. Ogni riga del registro indica il testo visibile e un giudizio sul suo valore narrativo; 61 formulazioni distinguono problemi e azioni, mentre i testi già concreti sono segnalati come tali. Il passo sulla Cintura d'Orione, Sirio e Pleiadi è stato confrontato con l'OCR dell'edizione 1894 disponibile presso [Internet Archive](https://archive.org/details/lavitainfriuliu00ostegoog) (p. 6) e con lo [studio di Paola Capponi](https://repozytorium.uwb.edu.pl/jspui/bitstream/11320/4243/1/Dialog-2.pdf#page=192). Non è stata ripetuta la verifica delle pagine originali di tutte le altre fonti: i loro stati in catalogo restano evidenza storica, non una nuova certificazione.

## Diagnosi

| Gruppo | Schede | Cosa appare | Esito |
| --- | ---: | --- | --- |
| Ostermann 1894, Almanacco | 40 | `appShort`, 5–11 parole (media 7,9) | Tutte troppo brevi per raccontare. Esiste `text` più lungo, ma non basta mostrarlo automaticamente: 35 fonti sono segnate `controllato_parziale`, 2 recuperate con OCR, 1 controllata su immagine e 2 ancora da controllare. |
| Ostermann 1894, altri filoni | 23 | `text`, circa 27–45 parole | Otto fonti segnate `controllato`, 15 parziali. Due testi contengono istruzioni di lavorazione interna (`ost-0013`, `ost-0017`) e non dovrebbero essere trattati come narrazione finale. |
| Archivio istituzionale | 29 | Testo completo, 29–47 parole | Tutte marcate fonte controllata e IT/FUR approvati. Molte hanno già un oggetto, un gesto e un luogo precisi; non richiedono un allungamento generalizzato. |
| Riti istituzionali | 17 | Testo completo, 25–41 parole | Tutte marcate fonte controllata e IT/FUR approvati. Restano da sorvegliare le voci legate a un anno o a una celebrazione specifica per non presentarle come programma corrente. |
| «Si diceva che…» | 11 | Detto e contesto, 9–22 parole | IT/FUR approvati. La brevità è coerente con la rubrica, ma alcune spiegazioni (es. San Macario, Epifania) ripetono quasi soltanto il detto. |
| «Consiglio della terra» | 24 + 1 generico | Due frasi per mese, una visibile al giorno | Non risultano fonte né stato di revisione per singolo consiglio. Scopri non passa il meteo alla selezione; la rotazione per data poteva mostrare «Se nevica» senza sapere se nevica. |

**Contratto da riallineare:** tutti i 63 record Ostermann hanno `languageStatus.it = ready_draft` e `fur = approved`, mentre il [contratto Scopri](../../ALMANAC_DISCOVER_CONTENT_CONTRACT.md) richiede approvazione IT e FUR prima della pubblicazione. Il selettore corrente usa `editorialStatus` e controlla FUR, ma non richiede `it = approved`. Applicare subito un blocco rigido toglierebbe tutte queste schede: prima serve una revisione per record e una migrazione controllata.

## Quattro schede mostrate il 18 dicembre

| Scheda | Verifica | Azione |
| --- | --- | --- |
| «Neve, pane e pioggia» | Il detto originale compare a p. 105 dell'edizione 1894; il catalogo ha IT/FUR approvati. La citazione ora è distinta dalla spiegazione. | Tenere la citazione. Una spiegazione più narrativa può aggiungere chi leggeva la neve come promessa di raccolto, senza trasformare il detto in previsione meteorologica. |
| «La porta dei casoni guardava a Ovest» | Fonte istituzionale segnata controllata; il testo racconta materiali, stanza, focolare e orientamento. | Tenere il testo. È un buon modello di densità narrativa; rimuovere «Tutto l'anno» era sufficiente. |
| «Orione, Sirio e le Pleiadi» | La scheda mostra soltanto «Le stelle come calendario notturno». La fonte racconta invece la Cintura d'Orione nella filatura carnica, le Pleiadi per riconoscere l'ora e Sirio all'alba del 21 luglio. | Riscrivere con questi dettagli, distinguendo credenza da astronomia e valutando due schede stagionali invece di tre episodi compressi in una. Fonte verificata sull'OCR; controllo dell'immagine e copy IT/FUR ancora necessari. |
| «Consiglio della terra» | La frase sulla neve è condizionata ma poteva comparire per sola rotazione, senza meteo. Il consiglio di cantina resta generico. | Rimossa la rotazione senza meteo nel ramo. Preparare consigli che spieghino il motivo del gesto, con fonte e condizioni di applicazione; servono più di due contenuti per mese per una vera varietà. |

## Esempi di narrazione per la revisione, non pubblicati

**Cielo d'inverno, bozza IT.** In Carnia la Cintura d'Orione era chiamata «Lis Macis». Un proverbio di gennaio misurava con quelle stelle il lavoro della filatrice: avrebbe filato finché fossero tramontate. I contadini cercavano «I Sièz», le Pleiadi, per riconoscere l'ora della notte. Il cielo diventava così un orologio del lavoro e dei campi, secondo le testimonianze raccolte da Ostermann.

**Cielo d'estate, ipotesi separata.** La stessa pagina racconta Sirio, «Stele di Betlem», osservata all'alba del 21 luglio come presagio dell'annata. È una credenza riferita alla Canicola, non una previsione scientifica; richiede una scheda con stagione e testo IT/FUR propri.

**Cantina, bozza IT.** Dicembre è il momento di controllare le scorte. Osserva le cassette e l'aria del locale: temperatura, umidità e ventilazione influenzano la conservazione, ma frutta e ortaggi diversi hanno esigenze diverse. Un prodotto che inizia a deteriorarsi va separato dagli altri. La base tecnica è documentata dalla [University of Minnesota Extension](https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/harvesting-and-storing-home-garden-vegetables) e dalla [University of Maine Extension](https://extension.umaine.edu/publications/4135e/).

Le bozze mostrano il criterio richiesto: una scena o un oggetto concreto, un'azione comprensibile e il suo contesto. La scheda invernale dovrebbe concentrarsi su Orione e Pleiadi; Sirio appartiene alla Canicola di luglio e merita una scheda estiva propria. Le bozze non sostituiscono le copie approvate, non hanno ancora FUR rivisto e non sono entrate nel catalogo dell'app.

## Priorità

1. **Subito:** evitare consigli condizionati senza meteo; correggere le due schede Ostermann con linguaggio di lavorazione interna.
2. **Prima tranche narrativa:** verificare la pagina originale e riscrivere, una alla volta, le schede del cielo e dei lavori stagionali che l'utente incontra più spesso; completare IT/FUR prima della pubblicazione.
3. **Dopo:** estendere il metodo alle altre schede Ostermann e ai 24 consigli mensili, registrando fonte, ambito geografico, condizione meteo e data di revisione. Mantenere le 46 schede istituzionali già articolate, intervenendo solo dove emerge un difetto concreto.

La [prima tranche narrativa](SCOPRI_NARRATIVE_FIRST_TRANCHE_20261218.md) misura la frequenza del selettore e propone sette testi italiani basati su episodi del volume. Sono bozze da rivedere, non nuove copie approvate.

Nessun catalogo, release o dato pubblico è stato cambiato da questo audit.

## Verifiche del ramo

- 145 righe e 145 identificativi unici nel registro; nessuna valutazione vuota.
- Suite frontend: 5.130 test superati e 13 saltati; lint e build superati.
- La bozza italiana è stata osservata nel browser interno come pagina statica temporanea. La verifica end to end della pagina nell'app pilota resta aperta per il controllo di freschezza dello snapshot ICON locale.
