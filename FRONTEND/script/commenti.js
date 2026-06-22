/* Chiamata al backend Express tramite la rotta GET /api/commenti e POST /api/commenti */

/* Collegamento con il form HTML usato per inviare un nuovo commento */
const formCommento = document.getElementById('form-commento');

/* Questa funzione carica tutti i commenti gia presenti nel backend.
   La usiamo sia quando si apre la pagina, sia dopo aver inviato un nuovo commento. */
function caricaCommenti() {
    const contenitoreCommenti = document.getElementById('lista-commenti');

    if (!contenitoreCommenti) {
        return;
    }

    fetch('http://localhost:3000/api/commenti')
        .then(response => response.json()) // Convertiamo la risposta del backend in JSON
        .then(commenti => {                // Riceviamo l'array dei commenti dal backend

            // Svuotiamo il contenitore per evitare commenti duplicati
            contenitoreCommenti.innerHTML = '';

            // Per ogni commento ricevuto creiamo una piccola card HTML
            commenti.forEach(commento => {
                const card = document.createElement('div');

                card.innerHTML = `
                    <h3>${commento.autore}</h3>
                    <p>Articolo ID: ${commento.articoloId}</p>
                    <p>${commento.testo}</p>
                `;

                contenitoreCommenti.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Errore nel caricamento commenti:', error);
        });
}

if (formCommento) {
    formCommento.addEventListener('submit', event => {
        // Evita che il form ricarichi la pagina automaticamente
        event.preventDefault();

        // Creiamo l'oggetto che verra' inviato al backend
        const nuovoCommento = {
            articoloId: parseInt(document.getElementById('commento-articolo-id').value),
            autore: document.getElementById('commento-autore').value,
            testo: document.getElementById('commento-testo').value
        };

        // Invio del nuovo commento al backend
        fetch('http://localhost:3000/api/commenti', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(nuovoCommento)
        })
            .then(response => response.json()) // Conversione della risposta in JSON
            .then(commentoCreato => {
                console.log('Commento creato:', commentoCreato);

                // Puliamo i campi del form dopo l'invio
                formCommento.reset();

                // Ricarichiamo la lista commenti per mostrare anche quello appena inserito
                caricaCommenti();
            })
            .catch(error => {
                console.error('Errore durante invio commento:', error);
            });
    });

    /* Carichiamo i commenti appena la pagina viene aperta */
    caricaCommenti();
}
