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

## Verifiche e limiti

Un test con orologio simulato fa durare il primo blocco 260 secondi:
il lettore conserva il dettaglio verificato, lascia uno pendente,
segnala `budget_reserve` e salva un checkpoint decodificabile.
Passano 821 test backend `test_pilot_*.py` (uno saltato), incluso
il gruppo di 25 test di isolamento della fonte; `compileall` e
`git diff --check` passano. Nessuna lettura live di TurismoFVG
né esecuzione cloud è stata avviata per questa modifica.

Il limite dei blocchi non garantisce da solo che la fonte torni
`fresh`: calendario, sitemap o verifica storica possono ancora
consumare troppo tempo, e il catalogo resta `degraded` finché il
gate completo non riesce. Serve un collaudo isolato dell'immagine,
seguito da una decisione distinta sulla distribuzione dei job.
Fino a quel momento il codice di questo ramo non è attivo nel cloud;
non sono stati generati artefatti Web/Android o AAB.
