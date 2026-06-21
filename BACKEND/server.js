const express = require('express'); //chiamata alla libreria express (ricerca della libreria)
const fs = require('fs');  // "Modulo nativo" di Node necessario a leggere file (chiave)
const app = express(); // creazione dell'istanza (server)
const PORT = 3000;   // porta di comunicazione 


/*-------------------------------------------------------------------------*/

app.use(express.json());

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

/*---------------------------------------------------------------------------*/

/* app.listen mette il server in ascolto sulla porta indicata, 
in attesa che arrivi una richiesta da parte del client. (il server è pronto) */
app.listen(PORT, () => {
    console.log(`Server attivo su http://localhost:${PORT}`); 
});


