const express = require('express'); //chiamata alla libreria express (ricerca della libreria)
const fs = require('fs');  // "Modulo nativo" di Node necessario a leggere file (chiave)
const app = express(); // creazione dell'istanza (server)
const PORT = 3000;   // porta di comunicazione 
app.use(express.json()); /* Middleware che analizza (parse) il corpo delle richieste 
                            in arrivo in formato JSON e lo rende disponibile in req.body*/

/*-------------------------------------------------------------------------*/
// Rotta GET per ottenere gli articoli in trend
app.get('/api/articoli/trending', (req, res) => {
    // Leggiamo tutti gli articoli dal file JSON usato come database della demo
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
                .sort((a, b) => b.trendScore - a.trendScore)
                .slice(0, 10);

            // Invio al client degli articoli ordinati per popolarita'
            res.json(articoliInTrend);
        } catch (error) {
            res.status(500).json({ error: "Formato JSON non valido" });
        }
    });
});

/*-------------------------------------------------------------------------*/


// Rotta GET per tutti gli articoli (gestione delle richieste)
app.get('/api/articoli', (req, res) => {
    fs.readFile('./articoli.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Errore durante la lettura dei dati" });
        }
        res.json(JSON.parse(data)); /* Conversione testo del file in un oggetto JSON
                                        (apre il testo e lo legge - parsing)*/
    });
});
/*---------------------------------------------------------------------*/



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

/*---------------------------------------------------------------------------*/

// 1. GET: Legge i commenti (provenienti dal file json)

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

// 2. POST: Aggiunge un nuovo commento

app.post('/api/commenti', (req, res) => {


    // 1. Recuperiamo il nuovo commento inviato dal frontend tramite il corpo della richiesta (req.body)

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



/* app.listen mette il server in ascolto sulla porta indicata, 
in attesa che arrivi una richiesta da parte del client. (il server è pronto) */
app.listen(PORT, () => {
    console.log(`Server attivo su http://localhost:${PORT}`); 
});


