# Scopo Della Demo

Lo scopo della demo e' mostrare il funzionamento essenziale di una piattaforma social dedicata agli articoli di blog di viaggio.

Il progetto si concentra sull'esperienza dell'utente visitatore. L'utente puo' navigare tra sezioni diverse, esplorare destinazioni, consultare articoli di blog "in trend", leggere contenuti e lasciare commenti.

Nella demo gli articoli sono creati manualmente per semplicita'. Ogni articolo viene pero' associato a uno o piu' tag, come continente, paese, citta' o tipologia di viaggio. In questo modo i contenuti possono essere collegati alla sezione Destinazioni e trovati tramite ricerca o filtri.

## Perche' Una Demo

La demo permette di presentare le idee principali del progetto senza implementare subito tutte le funzionalita' avanzate.

In questo modo il lavoro rimane realistico per i tempi dell'esame, ma mostra comunque una direzione progettuale chiara.

## Funzionalita' Dimostrate

- Navigazione tramite navbar.
- Ricerca di contenuti per destinazione.
- Filtri base per organizzare gli articoli di blog.
- Visualizzazione di articoli di blog in trend.
- Commenti e interazione tra utenti.
- Simulazione di registrazione visitatore.
- Backend con Express per fornire e ricevere dati.

## Limiti Consapevoli

Per garantire la coerenza dell'architettura e rispettare le tempistiche di consegna, alcune funzionalita' sono state implementate come prototipi o pianificate per le fasi di sviluppo successive.

### Sistema Di Autenticazione

La demo simula l'esperienza utente senza richiedere un login reale.

L'architettura del backend e' tuttavia pensata per poter integrare in futuro middleware di autenticazione standard, come JWT o sessioni, utili a gestire la sicurezza degli accessi.

### Gestione Dinamica Dei Ruoli

Il progetto prevede una distinzione logica tra visitatore e creatore di contenuti.

Nella versione attuale il focus e' posto sull'esperienza di esplorazione del visitatore. La dashboard per la creazione e la gestione degli articoli da parte dei blogger e' prevista come naturale estensione del progetto.

### Sezione Destinazioni

La sezione destinazioni e' attualmente pensata come interfaccia informativa e filtrabile.

La logica di ricerca e filtraggio e' predisposta per essere evoluta verso una mappa interattiva geolocalizzata, in cui l'utente potra' selezionare un continente, un paese o una citta' e visualizzare gli articoli collegati a quella specifica area.