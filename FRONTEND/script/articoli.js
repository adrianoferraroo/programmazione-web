/* Chiamata/collegamento al backend Express tramite la rotta GET /api/articoli */
const contenitoreArticoli = document.getElementById('lista-articoli');

if (contenitoreArticoli) {
    fetch('http://localhost:3000/api/articoli')
        .then(response => response.json()) // Conversione della risposta del server in formato JSON
        .then(articoli => {                // Riceviamo l'array degli articoli dal backend

            // Per ogni articolo ricevuto dal backend viene creata una "card HTML"
            articoli.forEach(articolo => {
                const card = document.createElement('div');

                card.innerHTML = `
                    <h3>${articolo.titolo}</h3>
                    <p>Tag: ${articolo.tag}</p>
                    <p>Trend score: ${articolo.trendScore}</p>
                    <p>${articolo.contenuto}</p>

                    <!-- Questo bottone salva l'id dell'articolo dentro data-id -->
                    <button class="btn-dettaglio-articolo" data-id="${articolo.id}">
                        Leggi articolo
                    </button>
                `;

                // Aggiungiamo la card al contenitore presente nella pagina
                contenitoreArticoli.appendChild(card);

                // Recuperiamo il bottone appena creato dentro la card
                const bottoneDettaglio = card.querySelector('.btn-dettaglio-articolo');

                // Quando clicchiamo il bottone, leggiamo l'id salvato in data-id
                bottoneDettaglio.addEventListener('click', () => {
                    const idArticolo = bottoneDettaglio.dataset.id;
                    caricaDettaglioArticolo(idArticolo);
                });
            });
        })
        .catch(error => {
            console.error('Errore nel caricamento articoli:', error);
        });
}

/* Chiamata al backend Express tramite la rotta GET /api/articoli/:id */
function caricaDettaglioArticolo(idArticolo) {
    const contenitoreDettaglio = document.getElementById('contenuto-dettaglio-articolo');

    if (!contenitoreDettaglio) {
        return;
    }

    // Chiediamo al backend un solo articolo, usando il suo id
    fetch(`http://localhost:3000/api/articoli/${idArticolo}`)
        .then(response => response.json()) // Convertiamo la risposta in JSON
        .then(articolo => {

            // Inseriamo nella pagina i dati dell'articolo scelto
            contenitoreDettaglio.innerHTML = `
                <h3>${articolo.titolo}</h3>
                <p>Tag: ${articolo.tag}</p>
                <p>Trend score: ${articolo.trendScore}</p>
                <p>${articolo.contenuto}</p>
            `;
        })
        .catch(error => {
            console.error('Errore nel caricamento dettaglio articolo:', error);
        });
}
