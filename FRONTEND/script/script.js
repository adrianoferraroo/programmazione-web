/**/

/* Chiamata/collegamento al backend Express tramite la rotta GET /api/articoli */
fetch('http://localhost:3000/api/articoli')
    .then(response => response.json()) // Conversione della risposta del server in formato JSON
    .then(articoli => {                  // Riceviamo l'array degli articoli dal backend

        /*collegamento con "<section id="articoli">" del file index.html */
        const contenitore = document.getElementById('lista-articoli'); 

        // Per ogni articolo ricevuto dal backend viene creata una "card HTML" 
        articoli.forEach(articolo => {
            const card = document.createElement('div');

            // Nella card venogno inseriti i dati dell'articolo
            card.innerHTML = `
                <h3>${articolo.titolo}</h3>
                <p>Tag: ${articolo.tag}</p>
                <p>Trend score: ${articolo.trendScore}</p>
                <p>${articolo.contenuto}</p>
            `;

            // Aggiungiamo la card al contenitore presente nella pagina
            contenitore.appendChild(card);
        });
    })
    .catch(error => {
        console.error('Errore nel caricamento articoli:', error);
    });

/*----------------------------------------------------------------*/

/* Chiamata al backend Express tramite la rotta GET /api/articoli/trending */
fetch('http://localhost:3000/api/articoli/trending')
    .then(response => response.json()) // Conversione della risposta del server in formato JSON
    .then(articoliTrend => {           // Riceviamo l'array degli articoli ordinati per trendScore

        // Collegamento con il contenitore HTML dedicato agli articoli in trend
        const contenitoreTrend = document.getElementById('lista-articoli-trend');

        // Per ogni articolo in trend ricevuto dal backend viene creata una card HTML
        articoliTrend.forEach(articolo => {
            const card = document.createElement('div');

            // Nella card vengono inseriti i dati principali dell'articolo
            card.innerHTML = `
                <h3>${articolo.titolo}</h3>
                <p>Tag: ${articolo.tag}</p>
                <p>Trend score: ${articolo.trendScore}</p>
                <p>${articolo.contenuto}</p>
            `;

            // Aggiungiamo la card al contenitore della sezione trend
            contenitoreTrend.appendChild(card);
        });
    })
    .catch(error => {
        console.error('Errore nel caricamento articoli in trend:', error);
    });