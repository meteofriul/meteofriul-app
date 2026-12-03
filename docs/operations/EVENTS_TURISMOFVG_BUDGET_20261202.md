# TurismoFVG: chiusura dei blocchi entro il budget — 2 dicembre 2026

## Evidenza che motiva la correzione

La ripresa mirata `meteofriul-events-refresh-mrttl` del 2 dicembre
ha esaurito i 360 secondi concessi al processo TurismoFVG. Il job ha
registrato `timeout` e ha mantenuto le 1.384 schede già verificate,
ma il checkpoint dell'ultimo tentativo non è avanzato. Il contatore
`last_attempt_pending_count=0` proviene dal risultato sintetico del
timeout: non documenta il completamento dei 90 dettagli pendenti
nel tentativo precedente. [Readback pubblico](EVENTS_CONTINUITY_20261202.md).

Il ciclo esistente poteva iniziare un blocco di 48 pagine fino a 20
secondi prima del proprio limite interno. Le pagine sono lette in
tre ondate da 16; ciascuna richiesta può fare un secondo tentativo
per errore temporaneo. Il limite esterno di 360 secondi poteva
quindi interrompere il processo prima della restituzione del blocco
e del salvataggio del checkpoint. I log della corsa `mrttl` non
registrano in quale fase si trovasse il lettore al timeout: questa
è una causa plausibile basata sul codice, non una fase osservata.

## Modifica preparata

Nel ramo `codex/events-turismofvg-budget-20261202`, nato dal `main`
successivo alla PR 81, il lettore smette di avviare nuovi blocchi
di dettaglio quando restano meno di 90 secondi del proprio budget
di 335 secondi. Tra 90 e 179 secondi usa blocchi di 16 pagine;
da 180 secondi in su può usare i blocchi di 48 già previsti.
Anche i controlli di salute su singole pagine rispettano il margine.
Un'interruzione per budget restituisce `incomplete_source` con i
dettagli già acquisiti e il checkpoint: non pubblica un lotto
incompleto come fresco.

I log strutturati registrano inizio, calendario, inventario, blocchi
di dettagli e fase storica con soli conteggi e tempo residuo, senza
URL, dati personali o payload delle pagine. Questo permette di
distinguere un futuro blocco nella raccolta dell'inventario da uno
nei dettagli. Numero di job, Scheduler, timeout di task, retry,
concorrenza massima di 16 letture, policy, TTL di 48 ore e regole
di pubblicazione rimangono invariati. Il risparmio di tempo o denaro
non è ancora misurato; lo scopo verificabile è evitare letture finali
che il processo padre non può ricevere.

## Verifiche locali della prima revisione

Un test con orologio simulato fa durare il primo blocco 260 secondi:
il lettore conserva il dettaglio verificato, lascia uno pendente,
segnala `budget_reserve` e salva un checkpoint decodificabile.
Passano 821 test backend `test_pilot_*.py` (uno saltato), incluso
il gruppo di 25 test di isolamento della fonte; `compileall` e
`git diff --check` passano. Queste prove sono precedenti al
collaudo QA descritto sotto.

## Collaudo Cloud isolato della prima revisione

L'immagine QA è stata costruita dal commit `388624c7c3fb775717cbe991d16d92c52dbab6a6`.
L'archivio Git del solo backend ha SHA-256
`D2D098A1D9E51B905097A07AC28C0D71052C91E863AF93406CD037828803AE78`.
La Cloud Build [`b1e2b69d-dae6-4398-a1b6-8aab013b53ce`](https://console.cloud.google.com/cloud-build/builds/b1e2b69d-dae6-4398-a1b6-8aab013b53ce?project=meteo-friul)
è riuscita, inclusi i test del Dockerfile, e ha prodotto
`sha256:e52432c17fb46a73a92061cc6d66f4fa16f3fae111231ee61f83e8d296da29ef`.

Il catalogo pubblico alla generazione `1796209047069468` è stato
copiato nella chiave QA
`pilot/events/qa/turismofvg-budget-388624c7-b1e2b69d-20261202/catalog.json`.
Le copie iniziali avevano 3.469.068 byte e lo stesso MD5 e CRC32C.
Il job temporaneo aveva solo quella chiave, il digest QA, un task,
zero retry, timeout di task 900 secondi e nessuno Scheduler.
Nessun job Eventi era in corso all'avvio.

L'unica esecuzione QA `meteofriul-events-turismo-budget-qa-20261202-tc5fv`
è iniziata alle 12:01:43 UTC e si è conclusa alle 12:06:11 UTC
con `Completed=False` e `NonZeroExitCode`. Non è stato un timeout
del processo padre: il nuovo lettore ha restituito
`incomplete_source` e il catalogo QA è stato salvato alla
generazione `1796213167381392`. I log di fase registrano
1.798 schede di calendario in 251 pagine; dopo l'inventario
restavano **86,8 secondi** del budget interno di 335. Il controllo
contava 1.521 URL, 1.351 risultati riutilizzati e 170 pendenti.
Non compare alcun `detail_batch_completed`: in questa corsa
non è stata letta una nuova pagina di dettaglio. Il checkpoint
del tentativo QA ha zero nuovi risultati rispetto al precedente;
il checkpoint verificato e le 1.384 schede già pubblicate
nella copia sono rimasti intatti.

Solo il lotto TurismoFVG differisce fra catalogo QA e pubblico.
Il catalogo pubblico è rimasto alla generazione `1796209047069468`;
l'API pubblica ha risposto HTTP 200, `catalog_status=degraded` e
374 eventi nel campione Udine/20 km. Il job QA temporaneo è stato
eliminato; la copia QA e i log restano come evidenza. La prima
revisione ha evitato di perdere il checkpoint per timeout forzato,
ma **non ha recuperato la fonte**: il costo dominante osservato
è la verifica di calendario e inventario prima dei dettagli.

## Seconda modifica preparata dopo il QA

Lo stesso ramo ora concede fino a **780 secondi** al solo processo
TurismoFVG quando viene selezionato con `--source TurismoFVG` o
dal job di ripresa condizionale; il lettore interno usa al massimo
755 secondi. Il ciclo ordinario con le altre fonti resta a
360/335 secondi e conserva il tetto complessivo di 875 secondi.
Non cambiano timeout di task di 900 secondi, un task, zero retry,
Scheduler, frequenza, numero massimo di 16 letture concorrenti,
gate di verifica o TTL delle schede. Una ripresa sana esce
appena termina; il costo massimo di una ripresa ancora lenta
può crescere di sette minuti rispetto al limite precedente.
Non è stato misurato un risparmio economico.

I 72 test mirati e tutti gli **824 test backend `test_pilot_*.py`**
(uno saltato) passano; `compileall` e `git diff --check` passano.
I test verificano che il budget lungo sia ammesso soltanto per
TurismoFVG come fonte singola e sia assegnato alla ripresa mirata
o condizionale, lasciando invariato l'ordinario.

## Secondo collaudo Cloud isolato

La CI della [PR 82](https://github.com/meteofriul/meteofriul-app/pull/82)
è verde sul commit `d69609c3baa89b0659cc07cc61d294eb85201c23`:
backend, frontend e `hosting-preview-tool` passano. L'archivio Git
del solo backend ha SHA-256
`E81ADF46EBE5711CF6FBDBD5BC9C5440E5C3B5E1EBD732C7EDF6550E6B3D437B`.
La Cloud Build [`2be9f4c5-86c9-4f79-bfaf-d653361a474d`](https://console.cloud.google.com/cloud-build/builds;region=europe-west1/2be9f4c5-86c9-4f79-bfaf-d653361a474d?project=meteo-friul)
è riuscita e ha prodotto il digest QA
`sha256:69bc2e86b59d49c85086ccd23ac2bb487faa37d5fb2af7d506e4b920ba112986`.

È stata riusata **solo** la chiave QA del primo collaudo, alla
generazione iniziale `1796213167381392`. Il job temporaneo
`meteofriul-events-turismo-budget-qa2-20261202` aveva il digest QA,
un task, una sola esecuzione, zero retry, 1 CPU/1 GiB, timeout di
task di 900 secondi e nessuno Scheduler. I job Eventi pubblici
non avevano esecuzioni in corso all'avvio.

L'esecuzione
[`meteofriul-events-turismo-budget-qa2-20261202-fc46w`](https://console.cloud.google.com/run/jobs/executions/details/europe-west1/meteofriul-events-turismo-budget-qa2-20261202-fc46w?project=meteo-friul)
è iniziata alle 12:25:27 UTC e si è conclusa alle 12:27:58 UTC con
`Completed=True`, in circa 2 minuti e mezzo. Le 251 pagine di
calendario hanno richiesto circa 60 secondi; l'inventario era pronto
dopo circa 67 secondi, contro circa 248 nel primo QA: la velocità
della fonte varia. L'inventario
aveva 1.521 URL, di cui 1.351 già verificati e 170 pendenti. Il
lettore ha chiuso tutti i dettagli con `pending=0`,
`source_complete=true`, `within_budget=true`, `failed_reads=0` e
`stop_reason=complete`; il checkpoint QA è stato salvato alla
generazione `1796214475631193`.

Il lotto TurismoFVG della copia QA è passato da `stale` con 1.384
schede verificate il 1° dicembre a `partial` con **1.489 schede**
verificate il 2 dicembre alle 13:26 CET. `partial` è il risultato
corretto: la verifica segnala ancora 16 casi da rivedere e 22
elementi in quarantena, che non sono stati promossi a schede valide.
Fra le 15 fonti, solo il lotto TurismoFVG ha cambiato stato, data
o numero di schede. Questa prova dimostra un recupero completo
dell'inventario in QA, non un recupero già avvenuto nel pubblico.

Al termine del solo QA, il job temporaneo è stato eliminato e il readback mostrava soltanto
`meteofriul-events-refresh` e
`meteofriul-events-conditional-recovery`. Il catalogo pubblico è
rimasto alla generazione `1796209047069468`, con TurismoFVG ancora
`stale`; il digest dei job pubblici e lo Scheduler non sono stati
modificati. La PR 82 era ancora aperta. Non sono stati generati AAB né
artefatti Web/Android. Il singolo esito QA non garantisce la durata
di ogni corsa futura e il budget massimo più lungo può aumentare
il costo di una ripresa lenta; il costo effettivo non è stato
ancora ricavato dalla fatturazione.

## Promozione e recupero pubblico

La PR 82 è stata unita in `main` al commit
`6e6cd604e8d7e6490385fe70ec83928cba6c17f7` dopo CI verde.
Anche la [CI di `main`](https://github.com/meteofriul/meteofriul-app/actions/runs/46883794460)
è verde nei tre job previsti; non risultavano corse duplicate attive.
Le immagini dei soli job `meteofriul-events-refresh` (generazione 53)
e `meteofriul-events-conditional-recovery` (generazione 4) sono state
aggiornate al digest collaudato
`sha256:69bc2e86b59d49c85086ccd23ac2bb487faa37d5fb2af7d506e4b920ba112986`.
Il readback conferma chiave pubblica invariata, un task, zero retry,
timeout di 900 secondi, 1 CPU/1 GiB e lo stesso account di servizio.
Scheduler è ancora abilitato alle 04:00 e 06:00 UTC giornaliere.
Il lettore pubblico e gli artefatti Web/Android non sono cambiati.

Una sola ripresa pubblica mirata, l'esecuzione
[`meteofriul-events-refresh-mcm95`](https://console.cloud.google.com/run/jobs/executions/details/europe-west1/meteofriul-events-refresh-mcm95?project=meteo-friul),
è iniziata alle 12:49:04 UTC e si è conclusa alle 12:52:03 UTC con
`Completed=True`. I log di fase indicano 1.525 risultati di dettaglio
verificati e zero pendenti. Il catalogo pubblico è passato dalla
generazione `1796209047069468` alla `1796215921113020`.
TurismoFVG è passato da `stale` con 1.384 schede del 1° dicembre a
`partial` con **1.494 schede** verificate oggi alle 13:49 CET:
`source_complete=true`, `within_budget=true`, `failed_reads=0`.
Restano 15 casi da rivedere e 21 elementi in quarantena; sono
esclusi dalle schede valide. Fra le 15 fonti solo TurismoFVG ha
cambiato stato, data o numero di schede.

L'API pubblica ha risposto HTTP 200: nel campione Udine/20 km il
totale è passato da 374 a **410** e `source_status.TurismoFVG`
da `stale` a `partial`. I campioni Pordenone e Trieste, entrambi
entro 20 km, mostrano rispettivamente 278 e 310 eventi con
TurismoFVG `partial`. `catalog_status=degraded` resta corretto:
altre fonti, fra cui Barcolana e Magazzino delle Idee, sono ancora
`stale`. Il recupero TurismoFVG non risolve quelle fonti.

Una lettura futura può ancora superare il budget se la fonte
rallenta: fra i due QA la preparazione dell'inventario è durata
circa 248 e 67 secondi. Il ciclo ordinario conserva il limite
breve; la ripresa condizionale ha il limite lungo solo quando
TurismoFVG richiede recupero. Non sono stati aggiunti retry o
job pianificati. Il costo fatturato di build ed esecuzioni non è
ancora disponibile in questo rapporto; la sola corsa pubblica
è durata circa tre minuti. Non è stato necessario un rollback.
