# Almanacco: rotazione delle tradizioni nel ramo Scopri — 19 dicembre 2026

## Motivo e perimetro

La [diagnosi precedente](SCOPRI_WINTER_ROTATION_SCENARIO_20261219.md) aveva trovato una scheda ripetuta fino a 28 giorni a marzo e, con un contesto sintetico di neve continua, fino a 81 giorni per una scheda su aloni e neve. Inoltre tag generici come `pioggia` potevano attivare racconti su pareli, animali o aloni che il dato meteo dell'app **non osserva**. La correzione riguarda solo la scelta della tradizione quotidiana dell'Almanacco in [`almanacData.js`](../../frontend/src/domain/almanac/almanacData.js). Il catalogo originale Ostermann, i testi IT/FUR, le finestre di data dei record, Scopri e Mercati non sono modificati.

## Regola proposta nel ramo

1. Una data esatta o festa mobile conserva sempre la precedenza.
2. Un intervallo ampio, come marzo–aprile, usa **un giorno su due**; gli altri giorni mostrano una scheda pertinente al periodo o un racconto storico. La finestra originale non viene cancellata né accorciata.
3. I record con `recurrence: weather` entrano in una **rotazione storica stagionale**, circa un giorno su quattro. Il loro tag resta nel catalogo, ma non viene usato per dedurre che oggi si siano visti aloni, tre soli, animali o altri segni popolari. Le schede con stagione esplicita restano in quella stagione anche se il record contiene anche `all`.
4. Le altre schede continuano a usare la selezione già esistente. Nessun record viene eliminato o trasferito in un'altra sezione.

La simulazione ha escluso una prima variante che alternava tutte le fasce temporali: riduceva le serie ma faceva salire la luna generale da 98 a **196** selezioni senza meteo. La regola qui proposta mantiene la frequenza sotto il valore precedente.

## Verifica su 2026–2027

| Misura | Regola precedente | Regola proposta |
| --- | ---: | ---: |
| Giorni senza scheda, su 730 | 0 | **0** |
| Serie consecutiva massima senza meteo | 28 | **2** |
| Serie massima con neve sintetica continua | 81 | **2** |
| Luna generale, senza meteo | 98 | **74** |
| Schede Almanacco eleggibili scelte almeno una volta nel biennio senza meteo | 21 su 41 | **41 su 41** |

Le stesse 730 scelte sono state ottenute passando al selettore nessun meteo, sereno, pioggia, vento, neve e un ciclo misto: è una verifica intenzionale che il meteo non attivi credenze storiche. Le 179 selezioni dei racconti ex `weather` fanno parte della rotazione, non di un'osservazione locale. Nei primi 14 giorni di marzo 2027, la scheda marzo–aprile compare 7 volte anziché dominare l'intero periodo; un test controlla la varietà della stessa finestra sia nel 2026 sia nel 2027. Sono stati controllati in entrambi gli anni il **2 febbraio** (Candelora), **24 giugno** (San Giovanni), **21 luglio** (Sirio) e **25 dicembre** (fieno): mantengono le rispettive schede. L'[anteprima locale](../../frontend/review/almanac-rotation.html) consente di scegliere data, condizione sintetica e lingua e mostra i 14 giorni successivi.

Questi numeri descrivono calendari simulati, non visualizzazioni reali. Con la regola precedente, i 21 record scelti nel caso senza meteo non erano l'intero repertorio; la nuova rotazione riusa materiale già presente senza aggiungere le quattro bozze narrative ancora da approvare.

Controllo dei testi mostrati in Scopri: tra le 41 schede Almanacco eleggibili, **20** hanno un racconto esteso IT/FUR associato (19 record originali più Sirio), mentre **21** usano ancora la frase `appShort` in Scopri. Il testo `text` originale di queste ultime rimane nel catalogo e non viene perso, ma il componente Scopri mostra il breve finché non esiste una revisione narrativa approvata per entrambe le lingue. L'anteprima locale ora applica la stessa precedenza e indica se la data scelta mostra un racconto esteso o il solo testo breve; la prima versione dell'anteprima mostrava erroneamente sempre `appShort`, anche per le schede già revisionate. Questa correzione riguarda solo l'anteprima.

## Limite da chiudere prima della promozione

La nuova rotazione può far vedere più spesso record storici già presenti nell'Almanacco. Ho confrontato `ost-0001-nubi-pioggia` con la scansione PDF pagina 100 (pagina stampata 75) e `ost-0039-segni-grandine` con le pagine PDF 121–122 (stampate 96–97): i temi descritti nei testi moderni sono presenti nelle pagine indicate. Il catalogo conserva i precedenti `sourceStatus` e le note di revisione perché questo controllo puntuale della fonte non approva automaticamente la redazione IT/FUR. Il test dimostra che **i record non si perdono**, ma non certifica la loro correttezza editoriale. Prima di promuovere questo ramo all'app ufficiale resta da registrare la revisione editoriale dei record ora più visibili, oppure definire un'esclusione temporanea esplicita, mantenendoli nel catalogo. Anche le bozze IT/FUR delle quattro candidate restano fuori dal runtime.

La verifica automatica della rotazione è in [`almanacTraditionRotation.test.js`](../../frontend/src/domain/almanac/almanacTraditionRotation.test.js): copertura, serie, date esatte, indipendenza dal meteo, visibilità dei record e rispetto delle stagioni. Nessuna AAB, pubblicazione Web o modifica di dati live fa parte di questo passaggio.

Verifiche locali finali del 19 dicembre: `npm test` nel frontend (559 file passati, 5 saltati; 5.166 test passati, 13 saltati), `npm run lint`, `npm run build` e `git diff --check` superati. Il build conserva gli avvisi già presenti per la dimensione del chunk e l'import dinamico dell'Almanacco; non sono un esito di runtime. Nell'anteprima del browser interno ho confrontato i 14 giorni di marzo con e senza pioggia (stessa sequenza) e controllato la visualizzazione IT/FUR. Non è stato eseguito un test su dispositivo o una pubblicazione.

La successiva [quarta tranche di bozze narrative](SCOPRI_FREQUENT_SHORT_NARRATIVES_TRANCHE04_20261219.md) parte dalle quattro schede brevi più frequenti. Resta in anteprima e non modifica il selettore qui verificato.
