# Scopri: prima tranche di schede che raccontano — 18 dicembre 2026

## Criterio di priorità

Ho eseguito il selettore reale `pickDailyTradition` per tutti i giorni del 2026 e del 2027, senza meteo, come avviene in `DiscoverView`. Le frequenze sono identiche nei due anni. Sono **selezioni del modello**, non misure di visualizzazione degli utenti: il raggruppamento finale può sopprimere un doppione. Le sette schede sotto rappresentano 247 selezioni su 365; la scheda delle stelle contiene anche una regola temporale errata.

| Record | Selezioni/anno | Fonte nel volume 1894 | Diagnosi |
| --- | ---: | --- | --- |
| `ost-0027-marzo-aprile-annata` | 58 | p. 165, PDF 190 | La frase mostrata non restituisce il confronto tra detti sulla pioggia primaverile. |
| `ost-0054-almanacchi-lunari` | 51 | p. 3, PDF 28 | Il testo attuale parla dell'app stessa; la pagina ha invece un episodio del diario di Del Negro. |
| `ost-0049-annata-pioggia-gennaio` | 33 | p. 164, PDF 189 | La sintesi non racconta il diario del 1764 e i detti discordanti sul granaio. |
| `ost-0030-canicola-stagione` | 30 | p. 4, PDF 29 | La frase è vaga; Ostermann affianca due proverbi che si contraddicono. |
| `ost-0035-freddo-santi-temperatura` | 25 | pp. 29–30, PDF 54–55 | L'elenco dei santi nasconde una testimonianza che smentisce il proverbio. |
| `ost-0055-orione-sirio-pleiadi` | 25 | p. 6, PDF 31 | Unisce una scena invernale e un presagio del 21 luglio. Le stagioni esplicite `inverno` e `estate` lo rendono eleggibile in entrambe; il selettore ignora `all` quando sono presenti stagioni esplicite. |
| `ost-0010-luna-settembre` | 25 | p. 18, PDF 43 | Il testo non mostra l'episodio del diario del 1770 che lega settembre e aprile. |

I passi sono stati confrontati con l'OCR e con le immagini delle pagine 3, 4, 6, 18, 29, 30, 164 e 165 della [scansione del volume su Internet Archive](https://archive.org/details/lavitainfriuliu00ostegoog), corrispondenti alle pagine PDF 28, 29, 31, 43, 54, 55, 189 e 190. Sono stati consultati anche gli estratti già conservati in `frontend/src/data/ostermann/extracts.json`. Le grafie, gli anni e i nessi fattuali usati sotto sono leggibili sulle immagini. Queste restano **parafrasi italiane per la revisione**, non citazioni dell'originale; la verifica riguarda queste pagine e non tutto il catalogo.

## Proposte italiane, ancora fuori dall'app

### Marzo e aprile: la pioggia desiderata

Un antico proverbio augurava marzo asciutto, aprile bagnato e maggio temperato a chi aveva seminato. A Resiutta, un'altra voce chiedeva ad aprile una pioggia sottile. Le parole cambiano, ma la preoccupazione è la stessa: avere acqua senza perdere il raccolto.

**Scelta prima dell'uso:** decidere se mantenere l'intero intervallo marzo–aprile oppure concentrare la scheda su aprile.

### Il lunario e il diario di Sutrio

Il 14 febbraio 1772 il sacerdote Francesco Del Negro di Sutrio annotò che il cielo era nuvoloso e pioveva un poco. Ricordava la previsione dello Schiesone, un lunario stampato a Treviso, e si chiedeva se si sarebbe avverata. Nel diario restano fianco a fianco ciò che prometteva la carta e ciò che vedeva fuori.

**Scelta prima dell'uso:** l'episodio è datato 14 febbraio: la rotazione generica per 51 giorni potrebbe essere troppo ampia. Il termine «montanella» della fonte resta fuori dalla scheda finché il suo significato non è chiarito.

### Gennaio davanti al granaio

Nel 1764 Francesco Del Negro annotò che il bel tempo dei santi Vincenzo e Paolo annunciava, secondo un detto, un buon anno. Chi lavorava i campi guardava già al granaio mentre era ancora inverno. Sullo stesso foglio, freddo, fango e pioggia cambiano significato da un proverbio all'altro: cambia il segno, resta la speranza di riempire le scorte.

**Scelta prima dell'uso:** attribuire il detto al diario, non a tutti i paesi del Friuli.

### La Canicola che si contraddice

Fra luglio e agosto la Canicola era una soglia osservata con apprensione. Un proverbio diceva che, se fosse iniziata bagnata, avrebbe lasciato la stagione bagnata; se asciutta, asciutta. Nella pagina ne compare subito un altro che lo contraddice: la stessa estate poteva essere letta in due modi opposti.

**Scelta prima dell'uso:** mantenere la scheda culturale distinta dai consigli sanitari superati che compaiono nella stessa pagina.

### Quando San Mattia smentì il proverbio

Il proverbio di San Mattia voleva che il santo, il 24 febbraio, facesse arrivare il gelo se non lo trovava e lo sciogliesse se c'era già. Il 2 marzo 1785 Francesco Del Negro scrisse che quell'anno non era andata così: ghiaccio e neve restavano saldi. Nel diario conservò anche la smentita, non soltanto il detto.

**Scelta prima dell'uso:** la scheda narrativa è legata a San Mattia, non va ruotata per tutto gennaio e febbraio.

### Le stelle della filatrice

In Carnia la Cintura d'Orione era chiamata «Lis Macis». Un proverbio di gennaio misurava con quelle stelle il lavoro della filatrice: avrebbe filato finché fossero tramontate. I contadini cercavano «I Sièz», le Pleiadi, per riconoscere l'ora della notte. Dalla filatura ai campi, quelle stelle segnavano ore da riconoscere.

**Scelta prima dell'uso:** separare Sirio e il presagio del 21 luglio in una scheda estiva; limitare la scena della filatrice a gennaio, togliendo `estate`, `all` e l'ancora del 21 luglio. Un test deve impedire il ritorno della scheda invernale a giugno.

### La luna di settembre vista da aprile

Nel diario di Francesco Del Negro, il 22 aprile 1770 il tempo burrascoso non arrivava inatteso: il sacerdote ricordava che anche la luna di settembre era stata burrascosa. Un proverbio diceva che sette lunazioni successive le somigliassero. Sul foglio, il cielo d'aprile tornava a quello di settembre: due stagioni lontane si rispondevano.

**Scelta prima dell'uso:** chiarire se la scheda debba comparire a settembre, ad aprile o in entrambe le occasioni, senza confondere il giorno del diario con una ricorrenza annuale.

## Stato e passaggio nel catalogo

Nessuna di queste proposte sostituisce ora `appShort` o `text`. Tutti e sette i record Ostermann sono segnati `ready_draft` per l'italiano, mentre il contratto Scopri richiede approvazione IT e FUR. Il confronto con le immagini è completato per i fatti sopra riportati. Prima del passaggio nel catalogo servono: revisione narrativa italiana, traduzione e revisione friulana, regola temporale corretta, test del selettore e anteprima IT/FUR. La pagina di anteprima locale è una simulazione visiva della tranche, non una build dell'app.

La successiva [revisione IT/FUR e delle finestre](SCOPRI_NARRATIVE_IT_FUR_CALENDAR_REVIEW_20261218.md) registra otto bozze bilingui, le date proposte e i test. Mantiene separati i testi da approvare e la sola correzione di gennaio già applicata nel ramo.
