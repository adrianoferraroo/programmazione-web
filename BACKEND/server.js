const express = require('express'); //chiamata alla libreria express (ricerca della libreria)
const fs = require('fs');  // "Modulo nativo" di Node necessario a leggere file (chiave)
const app = express(); // creazione dell'istanza (server)
const PORT = 3000;   // porta di comunicazione 
app.use(express.json()); 
/* Middleware che analizza (parse) il corpo (body) delle richieste HTTP 
inviate in formato JSON, trasformandolo in un oggetto JavaScript disponibile in req.body*/


/*----------------------------------------------------------------------*/

// IMPORTANTE
// Middleware CORS: permette al frontend su Live Server di comunicare con il backend Express
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
});
/*-----------------------------------------------------------------------*/

// Rotta GET di controllo per verificare che il backend sia attivo (importante)
app.get('/api/status', (req, res) => {
    res.json({
        status: "ok",
        message: "Backend Travel World attivo"
    });
});

/*-------------------------------------------------------------------------*/

// Rotta GET per ottenere gli articoli in trend
app.get('/api/articoli/trending', (req, res) => {
    fs.readFile('./articoli.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Errore durante la lettura dei dati" });
        }
try {
    // Conversione contenuto del file da stringa JSON ad array JavaScript
    const articoli = JSON.parse(data);

    // Ordinamento degli articoli dal trendScore piu' alto al piu' basso
    // e selezione dei primi 10 risultati
    const articoliInTrend = articoli
        .sort((a, b) => {
            if (a.trendScore < b.trendScore) {
                return 1;
            }

            if (a.trendScore > b.trendScore) {
                return -1;
            }

            return 0;
        })
        .slice(0, 10);

    // Invio al client degli articoli ordinati per popolarita'
    res.json(articoliInTrend);
} catch (error) {
     res.status(500).json({ error: "Formato JSON non valido" });
        }
    });
});

/* VERSIONE PRECEDENTE (più compatta):
   
   .sort((a, b) => b.trendScore - a.trendScore)
   
   - Sfrutta il fatto che sottraendo il punteggio di 'a' da 'b' si ottiene 
     automaticamente un valore positivo, negativo o zero, rendendo il 
     confronto immediato in una sola riga.
*/
/*-------------------------------------------------------------------------*/


// Rotta GET per tutti gli articoli, con possibilita' di filtro tramite tag

/* Questa rotta serve sia per mostrare tutti gli articoli,
   sia per filtrare gli articoli collegati a una destinazione. (sono stati uniti)
   In questo modo posso usare la stessa rotta per la Home e per la sezione Destinazioni. */
app.get('/api/articoli', (req, res) => {
    fs.readFile('./articoli.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Errore durante la lettura dei dati" });
        }

        try {
            // Trasformiamo il contenuto del file JSON in un array JavaScript
            const articoli = JSON.parse(data);

            // Recuperiamo il valore del parametro tag dalla query string
            // Esempio: /api/articoli?tag=Giappone
            const tagRichiesto = req.query.tag;

            // Se il tag non viene passato, restituiamo tutti gli articoli
            if (!tagRichiesto) {
                return res.json(articoli);
            }

            // Se il tag viene passato, filtriamo gli articoli in base alla destinazione scelta
            const articoliFiltrati = articoli.filter(articolo =>
                articolo.tag.toLowerCase() === tagRichiesto.toLowerCase()
            );

            // Restituiamo al client solo gli articoli che corrispondono al tag richiesto
            res.json(articoliFiltrati);
        } catch (error) {
            res.status(500).json({ error: "Formato JSON non valido" });
        }
    });
});

/*-------------------------------------------------------------------------*/



// Rotta GET per un singolo articolo basato sull'ID
app.get('/api/articoli/:id', (req, res) => {
    // 1. Leggiamo il file JSON
    fs.readFile('./articoli.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Errore durante la lettura dei dati" });
        }

        const articoli = JSON.parse(data);
        
        // 2. Cerchiamo l'articolo usando l'ID passato nell'URL
        // Convertiamo req.params.id in numero perché nel JSON gli ID sono numeri
        const idRichiesto = parseInt(req.params.id); 
        const articolo = articoli.find(a => a.id === idRichiesto);

        // 3. Se non lo troviamo, rispondiamo con un errore 404
        if (!articolo) {
            return res.status(404).json({ error: "Articolo non trovato" });
        }

        // 4. Se lo troviamo, lo spediamo al client
        res.json(articolo);
    });
});

/*-------------------------------------------------------------------------*/

// Rotta GET per leggere tutti i commenti
app.get('/api/commenti', (req, res) => {
    // fs.readFile legge il file in modo asincrono (non blocca il server mentre cerca i dati)
    fs.readFile('./commenti.json', 'utf8', (err, data) => {
        // Se c'è un errore (es. file non trovato), restituisce un errore 500 al client
        if (err) return res.status(500).json({ error: "Errore lettura" });

        
        // res.json invia i dati al frontend formattati come oggetto JSON
        // JSON.parse trasforma la stringa di testo letta dal file in un vero array JavaScript
        res.json(JSON.parse(data));
    });
});

/*-------------------------------------------------------------------------*/

// Rotta POST per aggiungere un nuovo commento

/* aggiunta */
const path = require('path');
const filePath = path.join(__dirname, 'commenti.json');

app.post('/api/commenti', (req, res) => {

    // Recuperiamo il nuovo commento inviato dal frontend tramite il corpo della richiesta (req.body)
    const nuovoCommento = req.body; // I dati arrivano dal frontend

    fs.readFile('./commenti.json', 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: "Errore lettura" });

        const commenti = JSON.parse(data);
        // Assegniamo un nuovo ID in automatico
        nuovoCommento.id = commenti.length + 1;
        // Aggiungiamo il nuovo commento all'array
        commenti.push(nuovoCommento);

        // Salviamo tutto il file aggiornato
        fs.writeFile('./commenti.json', JSON.stringify(commenti, null, 2), (err) => {

            if (err) return res.status(500).json({ error: "Errore scrittura" });
            res.status(201).json(nuovoCommento); // Rispondiamo con il commento creato
        });
    });

});
/*-------------------------------------------------------------------------*/

// Avvio del server
app.listen(PORT, () => {
    console.log(`Server attivo su http://localhost:${PORT}`);
});


