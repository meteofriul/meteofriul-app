# Scopri: terza tranche Ostermann — 19 dicembre 2026

## Ambito e metodo

Questa tranche rivede altre dieci schede del catalogo Ostermann originale. Insieme alle prime due tranche, **27 originali su 63** hanno un racconto bilingue rivisto; **36 originali** restano da esaminare. Sirio è una scheda nuova e non entra nel denominatore. Le schede dei comuni e Mercati restano fuori ambito.

I fatti sono stati confrontati con le immagini della scansione dell'edizione 1894 di *La vita in Friuli*, non solo con l'OCR. Le pagine qui indicate sono quelle stampate nel volume. I testi distinguono episodi attestati, proverbi e leggende da fatti meteorologici attuali. La revisione IT/FUR è assistita e registrata nei record con `reviewer: assistant` e `independentHumanReview: false`: la consultazione del dizionario per alcuni lemmi non certifica l'intera prosa friulana.

## Schede verificate

| ID | Pagina stampata | Controllo sul volume e nuova storia | Percorso e finestra conservati |
| --- | ---: | --- | --- |
| `ost-0042-vespe-neve-inverno` | 106, confronto 167 | Del Negro annota nel 1762 il presagio vespe/neve; nel 1778 lega le vespe a vino e vendemmia. Il racconto distingue le due letture e la scheda della seconda tranche dedicata al vino. | Archivio; estate e inverno, secondo la policy meteo esistente. |
| `ost-0061-giornate-dei-santi` | 32 | San Tomas, Natale e San Giovanni misuravano i cambiamenti di luce nei detti; Ostermann osserva che il massimo estivo cade tre giorni prima di San Giovanni. | Almanacco e Archivio; inverno ed estate. |
| `ost-0022-bissaboga-trombe-vento` | 73 | Due cronache, del 1741 e del 1798, descrivono episodi distinti con le forme «bissabova» e «bissaboga». Il testo evita una classificazione meteo moderna dedotta solo dal nome. | Almanacco e Archivio; estate. |
| `ost-0063-erbe-nomi-buona-stagione` | 209 | I nomi delle piante conducono al racconto tradizionale del lupino durante la fuga in Egitto. Nessun uso popolare è presentato come consiglio odierno. | Almanacco e Archivio; primavera ed estate. |
| `ost-0026-pioggia-grandine-streghe` | 81 | Una donna viene accusata dopo la grandine per aver lavato una scopa; anche i campi della sua famiglia erano stati colpiti e un medico interviene contro la superstizione. | Archivio; primavera ed estate, secondo la policy meteo esistente. |
| `ost-0048-palle-neve-slitte` | 649 | Il divieto udinese del febbraio 1348 prevedeva cinquanta denari di multa; le slitte descritte sono sia gioco dei ragazzi sia mezzo per fieno e legna. | Archivio; inverno, secondo la policy meteo esistente. |
| `ost-0004-san-giovanni` | 213 | Le frasche secche di gelso alimentavano i fuochi delle vigilie di San Giovanni e San Pietro; la diffusione del gelso è collegata al paesaggio rurale. | Riti; 23–29 giugno. |
| `ost-0013-luna-uccelli-bucato` | 21 | Due note di Del Negro, 1775 e 1785, mostrano che la luna di settembre fu usata per spiegare catture scarse anche in circostanze opposte. | Archivio; nel calendario simulato ricorre in settembre–novembre. |
| `ost-0034-san-giovanni-sant-egidio` | 38 | La nota del 24 ottobre 1775 smentisce il presagio di pioggia annotato il 1° settembre: l'autunno era stato bello, asciutto e caldo. | Almanacco e Archivio; solo 24 giugno e 1° settembre. |
| `ost-0029-natale-pasqua-fieno` | 168 | Due proverbi legavano il fieno alla luna di Natale e alla pioggia di Pasqua; il diario del 1779 conserva un raccolto abbondante contro le attese. | Almanacco e Archivio; Natale e Pasqua mobile. |

Le storie e le pagine sono in [`ostermannNarrativeReviewTranche03.json`](../../frontend/src/data/ostermannNarrativeReviewTranche03.json). L'[overlay runtime](../../frontend/src/domain/discover/approvedOstermannNarratives.js) aggiunge titolo e racconto alle schede selezionate, conservando il catalogo storico e le finestre. Per le tre schede già ricollocate dalla policy meteo nell'Archivio, il testo nuovo segue quel percorso senza riportarle nelle previsioni. L'[anteprima locale](../../frontend/review/scopri-narrative.html) confronta il prima e il dopo in IT e FUR.

La consultazione lessicale ha incluso *cinccent*, *gjal*, *scove* e *lûs* nel [dizionario Lenghe Furlane](https://lenghefurlane.eu/it/). La scelta di evitare una traduzione letterale di «smentito» è stata verificata con la [voce relativa](https://lenghefurlane.eu/it/definizione/?diz=it-fur&leme=smentire). La [scansione del volume](https://archive.org/details/lavitainfriuliu00ostegoog) è il riferimento per i fatti storici.

## Verifiche e limiti

Il test mirato controlla dieci ID unici, le pagine sorgente, IT/FUR, il gate di revisione assistita e l'immutabilità delle finestre. Il selettore reale sceglie tutti e dieci gli ID almeno una volta nel 2026–2027; i tre percorsi Almanacco, Archivio e Riti restituiscono i testi lunghi in entrambe le lingue. Sono verificati i confini delle feste e la Pasqua mobile. Per la scheda degli uccelli il biennio di prova non seleziona mesi fuori settembre–novembre. I test delle schede meteo assicurano che l'Archivio mostri i nuovi testi senza cambiare la policy.

La [verifica della frequenza della scheda generale della luna](SCOPRI_LUNA_FREQUENCY_AUDIT_20261219.md) (`ost-0002`) ha distinto 98 selezioni nell'Almanacco e 5 nell'Archivio nel biennio simulato. Il problema è concentrato nei mesi con poche storie quotidiane alternative: qui non sono stati modificati pesi, priorità o rotazioni.

Controlli del 19 dicembre: **5.162 test frontend superati, 13 saltati**; lint e build Web locale superati. Il test mirato della tranche ha sei casi verdi; altri test mirati coprono la policy meteo dell'Archivio e la sua integrazione visiva. Nel browser interno su porta 5174 sono stati osservati il racconto della grandine in FUR e quello delle palle di neve in IT, anche a larghezza mobile: testi, fonte ed etichette sono leggibili e non troncati. `frontend/dist/review/scopri-narrative.html` è assente: l'anteprima non entra nella build ordinaria. La build presenta l'avviso preesistente sul chunk principale; non è stata fatta una prova Android o iPhone.

Questa tranche non autorizza PR, build Android, caricamenti Play o pubblicazione Web.
