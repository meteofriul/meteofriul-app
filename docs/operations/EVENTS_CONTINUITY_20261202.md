# Continuità del catalogo Eventi — 2 dicembre 2026

## Motivo e confine

Un refresh incompleto di TurismoFVG il 2 dicembre ha lasciato nel catalogo
1.384 schede già verificate il 1° dicembre, ma il lettore pubblico ne ha
escluse tutte perché lo stato della fonte era `stale`. Lo stato del **tentativo**
era stato usato anche per decidere la visibilità dell'ultimo **lotto verificato**.
Una risposta API degradata e vuota può inoltre sostituire la cache locale
dell'app: la sola cache del telefono non è una protezione affidabile.

Questa correzione cambia la lettura del catalogo e la finestra dei ricontrolli
TurismoFVG. Non aggiunge job, slot Scheduler, tentativi automatici o richieste
da parte dell'app. Non modifica Mercati, Galleria Spazzapan o Teatro Verdi.

## Regola di disponibilità

- Un lotto `stale` conserva le schede dell'ultima acquisizione riuscita. L'API
  le serve solo se quell'acquisizione risale a non più di 48 ore e il nuovo
  tentativo è fallito per `incomplete_source`, timeout o errore di rete
  riconosciuto. Il tempo non riparte dal tentativo fallito.
- Un errore di verifica strutturale, una nuova fonte mai verificata, una data
  del lotto invalida o futura e una fonte in pausa non ricevono questo recupero.
  Anche da un lotto recuperato, l'API scarta gli eventi già conclusi e le
  schede senza data/località utilizzabile.
- `catalog_status` resta `degraded`, `source_status` resta `stale` e il tipo
  d'errore resta nei diagnostici. Il log esistente registra quante schede del
  lotto sono candidate alla visibilità e se sta servendo il lotto precedente;
  quel numero precede i filtri di data e distanza, quindi non è il conteggio
  mostrato a un singolo utente.
- Quando un lotto precedente è in uso, la pagina Eventi e l'anteprima Home
  usano il testo già tradotto per spiegare che alcune fonti sono incomplete,
  continuando a mostrare le schede presenti. Le sole schede `partial` non
  aggiungono questo avviso.

L'app conserva la regola di cache locale di 48 ore. Non si preserva una lista
locale contro una risposta vuota quando il server ha escluso schede per
scadenza, pausa o verifica fallita: farlo ripubblicherebbe dati non idonei.

## Tempo e costo

Il collector TurismoFVG riusa i dettagli con firma invariata. Prima tentava
anche un ricontrollo preventivo quando una prova aveva raggiunto metà della
propria durata ammessa. Ora, nel percorso ordinario a finestra di 45 giorni,
ricontrolla preventivamente le prove che scadranno entro la prossima corsa
giornaliera (24 ore): vicino 48 ore, lontano 96 ore, esclusioni 168 ore.
I dettagli mancanti hanno ancora precedenza. Questo evita alcune letture
anticipate per eventi lontani e non cambia la frequenza dei dettagli vicini.
Il risparmio reale va misurato sulle corse future; i €5,41 lordi osservati a
novembre riguardavano **tutti** i Cloud Run Jobs del progetto.

## Verifiche e limiti

I test simulano un refresh incompleto, timeout, eccezione di rete, verifica
strutturale fallita, fonte in pausa, evento concluso e scadenza del lotto;
verificano inoltre lo stato degradato e il testo dell'app. La verifica del
codice non dimostra l'esito nel cloud: occorrono lettura dell'immagine e della
revisione distribuite, risposta API e successiva corsa pianificata.

Il limite di 48 ore è deliberato: se la fonte rimane non verificabile più a
lungo, l'API smette di mostrare quel lotto. Il checkpoint dei dettagli viene
salvato alla conclusione del tentativo; un arresto forzato del processo prima
del salvataggio può ancora perdere il progresso dell'ultima corsa. Una
persistenza dopo ogni blocco richiede un protocollo separato di scrittura e
concorrenza, da provare prima di attivarlo per non compromettere il catalogo.

Verifiche locali: 820 test backend `test_pilot_*.py` riusciti (uno saltato),
`compileall` riuscito; 5.073 test frontend riusciti (13 saltati), poi 38 test
Eventi ripetuti dopo l'ultima variazione; lint e build Web riusciti. I test
backend eseguiti insieme alla suite frontend avevano registrato quattro
timeout di processo; la ripetizione a carico normale è riuscita. Non sono
state eseguite letture delle fonti né corse dei job durante questi test.

## Stato della distribuzione

Readback prima della distribuzione, 2 dicembre intorno alle 10:32 CET:
il reader `meteofriul-events` è alla generazione 25, con 100% del traffico
alla revisione `00024-vaz` e digest `sha256:fcf3a81c...`; il job ordinario
è alla generazione 51, digest `sha256:89cb3759...`; il condizionale è alla
generazione 2, digest `sha256:37360dfb...`. I job hanno timeout 900 secondi
e zero retry. Il campione API di Udine entro 20 km risponde HTTP 200 con
`total=91`, `catalog_status=degraded`, TurismoFVG `stale` per
`incomplete_source` e Galleria Spazzapan in pausa.

Codice verificato localmente e ramo pubblicato; PR e CI ancora da completare.
Nessun dato live o job è stato modificato da questa correzione. Dopo
l'eventuale distribuzione occorre rileggere digest, traffico, catalogo e
prima corsa pianificata prima di dichiarare il problema risolto nel cloud.
