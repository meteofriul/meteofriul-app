# Continuità del catalogo Eventi — 2 dicembre 2026

**Aggiornamento successivo:** TurismoFVG è stata recuperata nel catalogo
pubblico alle 13:49 CET, dopo PR 82, CI verde e una sola ripresa mirata.
Il lotto è `partial` con 1.494 schede verificate; restano altre fonti
`stale` e `catalog_status=degraded`.
[Evidenza del recupero](EVENTS_TURISMOFVG_BUDGET_20261202.md).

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

La [PR 80](https://github.com/meteofriul/meteofriul-app/pull/80) è stata aperta
dal ramo `codex/events-continuity-20261202`. I controlli CI backend, frontend
e hosting della revisione `f39dbe4f` sono riusciti. L'archivio del solo backend
estratto da quel commit ha SHA-256
`AD1F3F90BB4D81ADA5460DEDA43F89C774A41771AF45150D6BE311974DAD3DAB`.
Cloud Build `65cc00a6-0bbf-4308-9a7a-1c574925055f` è riuscita e ha prodotto
il digest immutabile
`sha256:ccd392e14dca00f7e0f44ee13d69ab084ee6a9c41599ff92aacbf648ce1d3b20`.

Il lettore QA `meteofriul-events-00026-qog` usa questo digest con **0% del
traffico ordinario**. La revisione pubblica `00024-vaz` conserva il 100%.
Le specifiche delle due revisioni sono identiche tranne l'immagine. Sullo
stesso snapshot `2026-12-02T07:39:08.047834+01:00`, entrambe rispondono
HTTP 200: entro 20 km da Udine il lettore pubblico mostra 91 eventi e quello
QA 375. Entrambi mantengono `catalog_status=degraded`, TurismoFVG `stale` per
`incomplete_source` e Galleria Spazzapan in pausa. Il confronto verifica la
regola di lettura sul catalogo reale; non prova ancora la prima corsa del job
con la nuova immagine.

Un primo tentativo di merge è stato respinto dalla revisione automatica perché
mancava il controllo pertinente su un dispositivo reale richiesto dalle
istruzioni del workspace. Il telefono è stato poi collegato. Sulla pilota
locale del **medesimo frontend della PR**, aperta nel browser del telefono
tramite `adb reverse` e con il solo proxy Eventi puntato alla revisione QA,
sono stati verificati Home con anteprima Eventi e avviso, scheda Eventi con
quattro appuntamenti odierni a Pordenone e dettaglio apribile di una scheda
TurismoFVG. Il proxy locale ha restituito `total=375` dallo stesso snapshot
QA. Non è stato installato alcun APK; la prova copre il flusso mobile Eventi
nel browser Android, non una nuova release nativa o iPhone.

Questa era la prova precedente al merge e alla distribuzione. L'esito
pubblico e la prima ripresa mirata sono registrati qui sotto.

## Distribuzione autorizzata ed esito

La PR 80 è stata integrata in `main` con merge
`6b4b1f6ab4ec4539e1570be9b53504cbf0e94092`; la
[CI di `main`](https://github.com/meteofriul/meteofriul-app/actions/runs/46863870588)
ha superato i tre controlli. Il backend dell'immagine QA corrisponde a
quello promosso. Il 2 dicembre, dopo autorizzazione distinta per i tre
passaggi, il traffico del lettore è passato al 100% sulla revisione
`meteofriul-events-00026-qog`. Il readback mostra il digest
`sha256:ccd392e14dca00f7e0f44ee13d69ab084ee6a9c41599ff92aacbf648ce1d3b20`.
L'immagine dei soli job `meteofriul-events-refresh` (generazione 52)
e `meteofriul-events-conditional-recovery` (generazione 3) è stata
aggiornata allo stesso digest. Timeout di task 900 secondi, zero retry,
risorse, argomenti, variabili e account di servizio sono rimasti
invariati; gli Scheduler restano abilitati alle 04:00 e 06:00 UTC.

Dopo aver verificato che nessuna esecuzione Eventi fosse in corso, è
stata avviata **una sola** ripresa manuale del solo TurismoFVG:
`meteofriul-events-refresh-mrttl`, argomenti `--source TurismoFVG`.
È iniziata alle 10:50:50 UTC ed è terminata alle 10:57:30 UTC con
`Completed=False`, `NonZeroExitCode` e senza retry. Il processo di
fonte ha esaurito i suoi 360 secondi; il publisher ha salvato
`last_attempt_error_type=timeout` e ha correttamente segnalato la
verifica della fonte fallita. Cloud Logging contiene l'esito strutturato
`event_source_verification` e il traceback. Il timeout esterno
termina il processo figlio prima che possa restituire diagnostica
di dettaglio: `last_attempt_pending_count=0` e verifica vuota
**non dimostrano** che i 90 dettagli pendenti del tentativo precedente
siano stati completati. Il checkpoint verificato e quello dell'ultimo
tentativo sono identici prima e dopo questa corsa; non risulta
progresso persistito. Non è stato lanciato un secondo tentativo.

Il catalogo Storage dopo la corsa è alla generazione
`1796209047069468`, con `attempted_at`
`2026-12-02T11:51:25.172335+01:00`. TurismoFVG resta `stale` e
conserva 1.384 schede verificate il
`2026-12-01T05:00:18.055757+01:00`.
Il servizio pubblico è HTTP 200 e serve il 100% dalla nuova
revisione; dopo il fallimento, il campione Udine/20 km mostrava
374 eventi e `catalog_status=degraded`. Il conteggio varia con
le date degli eventi. Il lotto TurismoFVG può restare visibile
fino alle `2026-12-03 05:00:18 CET`; l'ordinario parte alle
05:00 CET, quindi non va presunto che termini prima della scadenza.
La fonte non è recuperata e la continuità oltre questa finestra
non è garantita.

La successiva correzione deve fermare il lavoro di dettaglio
prima del limite esterno, restituire il checkpoint e verificare
che i blocchi avanzino con costo misurato. Il solo aumento di
timeout o i retry ciechi non risolvono la perdita del progresso.
La prima corsa pianificata con entrambe le immagini nuove resta
da verificare su esecuzione, Storage e API. Nessuna AAB o
pubblicazione Web/Android è stata eseguita.
