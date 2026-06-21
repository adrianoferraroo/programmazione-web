const express = require('express');
const fs = require('fs'); // Modulo nativo di Node per leggere file
const app = express();
const PORT = 3000;

app.use(express.json());

// Rotta GET per tutti gli articoli
app.get('/api/articoli', (req, res) => {
    fs.readFile('./articoli.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Errore durante la lettura dei dati" });
        }
        res.json(JSON.parse(data)); // Converte il testo del file in un oggetto JSON
    });
});

app.listen(PORT, () => {
    console.log(`Server attivo su http://localhost:${PORT}`);
});