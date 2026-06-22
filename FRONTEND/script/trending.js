/* Chiamata al backend Express tramite la rotta GET /api/articoli/trending */
const contenitoreTrend = document.getElementById('lista-articoli-trend');

if (contenitoreTrend) {
    fetch('http://localhost:3000/api/articoli/trending')
        .then(response => response.json()) // Conversione della risposta del server in formato JSON
        .then(articoliTrend => {           // Riceviamo l'array degli articoli ordinati per trendScore

            // Per ogni articolo in trend ricevuto dal backend viene creata una card HTML
            articoliTrend.forEach(articolo => {
                const card = document.createElement('div');

                // Nella card vengono inseriti i dati dell'articolo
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
}
