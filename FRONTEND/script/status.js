/* Chiamata al backend Express tramite la rotta GET /api/status */
const messaggioBackend = document.getElementById('messaggio-backend');

if (messaggioBackend) {
    fetch('http://localhost:3000/api/status')
        .then(response => response.json()) // Convertiamo la risposta del backend in JSON
        .then(stato => {                   // Riceviamo l'oggetto mandato dal backend

            // Inseriamo nella pagina il messaggio ricevuto dal backend
            messaggioBackend.textContent = stato.message;
        })
        .catch(error => {
            console.error('Errore nel controllo backend:', error);
        });
}
