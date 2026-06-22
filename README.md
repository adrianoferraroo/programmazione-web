# Adventure On The Road (idea del progetto)

Adventure On The Road e' una demo di piattaforma social dedicata agli articoli di blog di viaggio.

L'idea e' quella di creare un progetto scalabile: una prima versione semplice e funzionante, pensata per rispettare i tempi e i requisiti dell'esame, ma progettata in modo da poter essere ampliata in futuro.

La demo non ha l'obiettivo di implementare tutte le funzionalita' complesse di un vero social network, come autenticazione completa, dashboard autore, algoritmo di trending reale o mappa geolocalizzata avanzata.

Queste funzionalita' vengono invece presentate come possibili evoluzioni future del progetto. La versione attuale si concentra sulle basi: navigazione, consultazione degli articoli, ricerca tramite tag, destinazioni, commenti e interazioni essenziali dell'utente visitatore.

Quando si parla di progetto scalabile, si intende quindi la possibilita' di mantenere una struttura semplice, ordinata e in linea con quanto previsto dall'esame, mostrando pero' anche una visione piu' ampia del prodotto.

Il progetto viene presentato come MVP, cioe' Minimum Viable Product: una versione iniziale, semplice ma funzionante, utile a dimostrare le funzionalita' principali e a lasciare spazio a sviluppi successivi.

## Obiettivo

Realizzare un sito ordinato, navigabile e interattivo, con attenzione particolare a:

- struttura chiara delle pagine;
- esperienza utente visitatore;
- ricerca e filtri per destinazioni;
- articoli di blog collegati alle destinazioni tramite tag;
- sezione articoli in evidenza o in trend;
- sezione commenti;
- registrazione visitatore semplificata;
- backend con Node.js ed Express;
- uso corretto di HTML, CSS e JavaScript;
- commit Git chiari durante lo sviluppo.

## Struttura Della Documentazione (appunti)

La documentazione e' divisa in due parti principali:

- `PROGETTO_BASE`: descrive la demo realizzata per l'esame.
- `IDEA_FUTURA`: descrive le possibili evoluzioni del progetto.

Questa divisione permette di distinguere cio' che viene effettivamente implementato da cio' che rappresenta la visione futura della piattaforma.

## Documentazione

- `PROGETTO_BASE/readme.md`: caratteristiche della demo da realizzare.
- `PROGETTO_BASE/scopo.md`: scopo della demo e limiti consapevoli.
- `IDEA_FUTURA/scopofuturo.md`: visione futura e funzionalita' avanzate.

## Da Dove Iniziare

1. Definire i dati principali in JSON: articoli, destinazioni, host e commenti.
2. Creare il backend Express con le prime rotte API.
3. Creare la home con navbar, video hero e sezioni principali.
4. Aggiungere ricerca e filtri basati sui tag degli articoli.
5. Aggiungere una sezione articoli in evidenza o in trend.
6. Aggiungere commenti e registrazione visitatore semplificata.
7. Rifinire stile, responsive e presentazione finale.

## Rotte architettura REST


Home / Articoli              =>  GET /api/articoli                 (done)
Pagina dell'articolo         =>  GET /api/articoli/:id             (done)
Articoli in trend            =>  GET /api/articoli/trending        (done)
Destinazioni / filtri        =>  GET /api/articoli?tag=...         (done)
Commenti visibili            =>  GET /api/commenti                 (done)
Nuovo commento               =>  POST /api/commenti                (done)
Registrazione visitatore     =>  POST /api/utenti
Controllo backend            =>  GET /api/status                   (done)



## Logica Delle Rotte (in breve)

### Home / Articoli - GET /api/articoli

Questa rotta legge il file `articoli.json` e restituisce tutti gli articoli presenti nella demo.  
Viene usata dalla home page per mostrare i contenuti principali del sito.

### Pagina Dell'Articolo - GET /api/articoli/:id

Questa rotta permette di recuperare un singolo articolo tramite il suo `id`.  
Il backend legge tutti gli articoli, cerca quello con l'id richiesto nell'URL e lo restituisce al client.  
Se l'articolo non esiste, viene restituito un errore `404`.

### Articoli In Trend - GET /api/articoli/trending

Questa rotta legge gli articoli e li ordina in base al campo `trendScore`.  
Gli articoli con punteggio piu' alto vengono mostrati per primi, simulando una sezione di contenuti in trend.

### Destinazioni / Filtri - GET /api/articoli?tag=...

Questa rotta usa la stessa struttura di `GET /api/articoli`, ma permette di filtrare i risultati tramite un tag.  
Per esempio, cercando `?tag=Giappone`, il backend restituisce solo gli articoli collegati a quella destinazione.

### Commenti Visibili - GET /api/commenti

Questa rotta legge il file `commenti.json` e restituisce tutti i commenti salvati.  
Viene usata per mostrare nella pagina i commenti lasciati dai visitatori.

### Nuovo Commento - POST /api/commenti

Questa rotta riceve un nuovo commento dal frontend tramite `req.body`.  
Il backend legge i commenti esistenti, aggiunge il nuovo commento, assegna un id e riscrive il file `commenti.json`.

### Registrazione Visitatore - POST /api/utenti

Questa rotta e' prevista come sviluppo successivo.  
Servira' per simulare la registrazione di un visitatore e salvare i dati in un file JSON dedicato.

### Controllo Backend - GET /api/status

Questa rotta serve per verificare che il server Express sia attivo.  
Restituisce una risposta semplice in formato JSON, utile per controllare rapidamente il funzionamento del backend.


### Siti d'ispirazione
- https://theworldtravelguy.com/
- https://www.worldpackers.com/