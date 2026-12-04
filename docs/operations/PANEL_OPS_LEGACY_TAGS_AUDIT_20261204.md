# Centro di gestione: caricamento operativo e tag storici — 4 dicembre 2026

**Stato successivo:** i sei tag Sponsor/Webcam elencati sotto sono stati
rimossi nello stesso giorno. [Ritiro e verifiche](PANEL_LEGACY_TAGS_RETIREMENT_20261204.md).
La tabella e la raccomandazione finale descrivono lo stato prima del ritiro.

## «Da controllare»

La prima prova online dopo il deploy del pannello aveva mostrato «Controllo in
corso…» per oltre 15 secondi. Una seconda lettura autenticata nello stesso
giorno ha caricato la pagina senza modifiche al codice: pulsante di aggiornamento
abilitato, contatore 1, aggiornamento alle 13:41 CET e un avviso Eventi relativo
ad Azalea e Magazzino delle Idee. I log della revisione `ops-panel-v1`
mostrano risposte HTTP 200; nella finestra osservata le latenze delle richieste
erano 6,37, 4,08 e 1,55 secondi, e compare un avvio di istanza. La prova
precedente includeva una risposta a 10,47 secondi dopo un avvio di istanza.
Gli header CORS per il dominio Hosting consentono GET e Authorization.

**Esito:** il blocco non si riproduce nella seconda prova. Un avvio a freddo
può contribuire all'attesa, ma i dati non dimostrano che sia l'unica causa del
primo caricamento prolungato. Nessuna correzione o nuovo deploy è giustificato
da queste due prove. Se ricapita, acquisire nel medesimo tentativo tempi di
autenticazione, preflight, GET e rendering; valutare poi un limite di attesa
con errore e comando Riprova. L'avviso Eventi è un dato mostrato dal pannello,
non l'esito di un job eseguito in questo audit.

## URL del pannello attuale

Il codice pubblicato del pannello usa cinque tag del servizio
`meteofriul-api`: `sponsor-card-c3c2a80` e `webcams-bbbfdbb` sulla revisione
protetta `meteofriul-api-panelqa-f87d01e4`, `editorial-7a1f188a` per il
Consiglio, `events-sources-v1` per le fonti Eventi e `ops-panel-v1` per la
coda operativa. Mercati usa il servizio separato `meteofriul-markets` e resta
fuori da questo intervento. Il traffico ordinario di `meteofriul-api` resta
100% su `meteofriul-api-play-b6fbe4d-001`.

## Tag Sponsor e Webcam storici

| Tag ancora associato | Revisione | Riferimenti nel codice corrente | Log negli ultimi 30 giorni |
| --- | --- | --- | --- |
| `sponsor-metrics-20261011` | `meteofriul-api-00251-jow` | Nessuno | Nessuna richiesta trovata |
| `sponsor-bdde99b` | `meteofriul-api-notify-3c82c89a` | Nessuno | Nessuna richiesta trovata |
| `sponsor-f189fe1` | `meteofriul-api-sponsor-f189fe1` | Nessuno | Nessuna richiesta trovata |
| `sponsor-retention-23160005` | `meteofriul-api-00251-jow` | Nessuno | Nessuna richiesta trovata |
| `webcamrel-6854b10` | `meteofriul-api-webcamrel-6854b10` | Nessuno | Nessuna richiesta trovata |
| `webcamsp-bbbfdbb` | `meteofriul-api-webcamsp-bbbfdbb` | Nessuno | Nessuna richiesta trovata |

Il filtro dei log è stato validato con `sponsor-card-c3c2a80`, che restituisce
richieste del 4 dicembre. Nessuno dei sei tag compare nei sorgenti runtime
`backend/`, `frontend/`, `scripts/`, `contracts/` e `android/` della sorgente
app verificata, né in `src/` del pannello pubblicato. Non compaiono negli URI
dei 13 Cloud Scheduler Job o nelle configurazioni dei 16 Cloud Run Job della
regione `europe-west1`. Le relative revisioni non hanno un valore `minScale`
configurato. Il solo mantenimento dei tag non evidenzia quindi istanze minime
pagate; una richiesta diretta può comunque avviare un'istanza.

**Limite:** l'assenza di log nella finestra interrogata e di riferimenti nei
componenti controllati non prova che nessun utente o strumento esterno conosca
quegli URL. Le revisioni usano immagini precedenti e non hanno i due nuovi
flag configurati; non è stata tentata alcuna scrittura live per stabilire se
accettino ancora comandi amministrativi. Gli URL rimangono raggiungibili.

## Decisione consigliata

Preparare la rimozione dei sei tag storici come modifica separata, con elenco
esatto, verifica di eventuali client esterni e lettura dei log appena prima
dell'operazione. Conservare i cinque tag usati dal pannello e il routing
ordinario. Rileggere subito i cinque collegamenti e il 100% del traffico app
dopo la rimozione. Questo audit non ha rimosso tag, eseguito job, cambiato
flag o pubblicato app e pannello.
