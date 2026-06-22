// Carica gli articoli in base al tag selezionato (es. Giappone)

/* Selezioniamo tutti i pulsanti delle destinazioni.
   Ogni pulsante ha un data-tag, ad esempio data-tag="Giappone".
   Quel valore viene usato per chiedere al backend solo gli articoli di quella destinazione. */
const pulsantiDestinazione = document.querySelectorAll('.btn-destinazione');

/* Collegamento con il contenitore HTML dove inseriremo gli articoli filtrati */
const contenitoreDestinazioni = document.getElementById('lista-articoli-destinazione');

if (contenitoreDestinazioni && pulsantiDestinazione.length > 0) {
    /* Per ogni pulsante destinazione aggiungiamo un evento click */
    pulsantiDestinazione.forEach(pulsante => {
        pulsante.addEventListener('click', () => {

            // Prendiamo il tag salvato nel pulsante cliccato
            const tagScelto = pulsante.dataset.tag;

            // Prima di mostrare i nuovi risultati, svuotiamo il contenitore
            contenitoreDestinazioni.innerHTML = '';

            // Utilizziamo encodeURIComponent per gestire correttamente caratteri speciali nel tag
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
}
