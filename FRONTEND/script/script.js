/* Chiamata/collegamento al backend Express tramite la rotta GET /api/articoli */
fetch('http://localhost:3000/api/articoli')
    .then(response => response.json()) // Conversione della risposta del server in formato JSON
    .then(articoli => {                  // Riceviamo l'array degli articoli dal backend

        /*collegamento con "<section id="articoli">" del file index.html */
        const contenitore = document.getElementById('lista-articoli'); 

        // Per ogni articolo ricevuto dal backend viene creata una "card HTML" 
        articoli.forEach(articolo => {
            const card = document.createElement('div');

card.innerHTML = `
    <h3>${articolo.titolo}</h3>
    <p>Tag: ${articolo.tag}</p>
    <p>Trend score: ${articolo.trendScore}</p>
    <p>${articolo.contenuto}</p>

   <!-- Questo bottone salva l'id dell'articolo dentro data-id -->
    <!-- Quando lo clicchiamo useremo quell'id per chiedere il dettaglio al backend -->
    <button class="btn-dettaglio-articolo" data-id="${articolo.id}">
        Leggi articolo
    </button>
`;
            // Aggiungiamo la card al contenitore presente nella pagina
            contenitore.appendChild(card);

            // Recuperiamo il bottone appena creato dentro la card
const bottoneDettaglio = card.querySelector('.btn-dettaglio-articolo');

// Quando clicchiamo il bottone, leggiamo l'id salvato in data-id
bottoneDettaglio.addEventListener('click', () => {
    const idArticolo = bottoneDettaglio.dataset.id;

    // Con questo id chiamiamo la funzione che carica il singolo articolo
    caricaDettaglioArticolo(idArticolo);
});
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

    /*----------------------------------------------------------*/

    // Carica gli articoli in base al tag selezionato (es. Giappone)

/* Selezioniamo tutti i pulsanti delle destinazioni.
   Ogni pulsante ha un data-tag, ad esempio data-tag="Giappone".
   Quel valore viene usato per chiedere al backend solo gli articoli di quella destinazione. */
const pulsantiDestinazione = document.querySelectorAll('.btn-destinazione');

/* Collegamento con il contenitore HTML dove inseriremo gli articoli filtrati */
const contenitoreDestinazioni = document.getElementById('lista-articoli-destinazione');

/* Per ogni pulsante destinazione aggiungiamo un evento click */
pulsantiDestinazione.forEach(pulsante => {
    pulsante.addEventListener('click', () => {

        // Prendiamo il tag salvato nel pulsante cliccato
        // Esempio: se clicco Giappone, tagScelto diventa "Giappone"
        const tagScelto = pulsante.dataset.tag;

        // Prima di mostrare i nuovi risultati, svuotiamo il contenitore
        contenitoreDestinazioni.innerHTML = '';

        // Utilizziamo encodeURIComponent per gestire correttamente caratteri speciali nel tag (es. spazi o accenti)
        fetch(`http://localhost:3000/api/articoli?tag=${encodeURIComponent(tagScelto)}`)
            .then(response => response.json()) // Conversione della risposta in JSON
            .then(articoliFiltrati => {

                // Se non ci sono articoli per quel tag, mostriamo un messaggio
                if (articoliFiltrati.length === 0) {
                    contenitoreDestinazioni.innerHTML = '<p>Nessun articolo trovato per questa destinazione.</p>';
                    return;
                }

                // Per ogni articolo filtrato creiamo una card HTML
                articoliFiltrati.forEach(articolo => {
                    const card = document.createElement('div');

                    card.innerHTML = `
                        <h3>${articolo.titolo}</h3>
                        <p>Tag: ${articolo.tag}</p>
                        <p>Trend score: ${articolo.trendScore}</p>
                        <p>${articolo.contenuto}</p>
                    `;

                    contenitoreDestinazioni.appendChild(card);
                });
            })
            .catch(error => {
                console.error('Errore nel caricamento articoli per destinazione:', error);
            });
    });
});

/*-----------------------------------------------------------------------------*/

/* Chiamata al backend Express tramite la rotta POST /api/commenti */

/* Collegamento con il form HTML usato per inviare un nuovo commento */
const formCommento = document.getElementById('form-commento');

formCommento.addEventListener('submit', event => {
    // Evita che il form ricarichi la pagina automaticamente
    event.preventDefault();

    // Creiamo l'oggetto che verrà inviato al backend
    // I nomi articoloId, autore e testo devono corrispondere a quelli usati nel file commenti.json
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

/*----------------------------------------------------------------*/

/* Chiamata al backend Express tramite la rotta GET /api/status */

/* Questa fetch serve per controllare se il backend è acceso e risponde correttamente */
fetch('http://localhost:3000/api/status')
    .then(response => response.json()) // Convertiamo la risposta del backend in JSON
    .then(stato => {                   // Riceviamo l'oggetto mandato dal backend

        // Collegamento con il paragrafo HTML dove mostreremo il messaggio
        const messaggioBackend = document.getElementById('messaggio-backend');

        // Inseriamo nella pagina il messaggio ricevuto dal backend
        // Nel backend il messaggio si trova nella proprietà "message"
        messaggioBackend.textContent = stato.message;
    })
    .catch(error => {
        console.error('Errore nel controllo backend:', error);
    });
    /*----------------------------------------------------------------*/

/* Chiamata al backend Express tramite la rotta GET /api/articoli/:id */

/* Questa funzione riceve l'id di un articolo.
   Esempio: se riceve 1, farà una richiesta a /api/articoli/1 */
function caricaDettaglioArticolo(idArticolo) {

    // Chiediamo al backend un solo articolo, usando il suo id
    fetch(`http://localhost:3000/api/articoli/${idArticolo}`)
        .then(response => response.json()) // Convertiamo la risposta in JSON
        .then(articolo => {

            // Collegamento con il contenitore HTML dove mostreremo il dettaglio
            const contenitoreDettaglio = document.getElementById('contenuto-dettaglio-articolo');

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


/*----------------------------------------------------------------*/

/* Chiamata al backend Express tramite la rotta GET /api/commenti */

/* Questa funzione carica tutti i commenti gia presenti nel backend.
   La usiamo sia quando si apre la pagina, sia dopo aver inviato un nuovo commento. */
function caricaCommenti() {
    fetch('http://localhost:3000/api/commenti')
        .then(response => response.json()) // Convertiamo la risposta del backend in JSON
        .then(commenti => {                // Riceviamo l'array dei commenti dal backend

            // Collegamento con il contenitore HTML dove mostreremo i commenti
            const contenitoreCommenti = document.getElementById('lista-commenti');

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

/* Carichiamo i commenti appena la pagina viene aperta */
caricaCommenti();
