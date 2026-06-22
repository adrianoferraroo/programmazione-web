# Travel World (idea del progetto)

Travel World e' una demo di piattaforma social dedicata agli articoli di blog di viaggio.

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
Blog in trend                =>  GET /api/articoli/trending
Destinazioni / filtri        =>  GET /api/articoli?tag=...
Commenti visibili            =>  GET /api/commenti                 
Nuovo commento               =>  POST /api/commenti                
Registrazione visitatore     =>  POST /api/utenti
Controllo backend            =>  GET /api/status

