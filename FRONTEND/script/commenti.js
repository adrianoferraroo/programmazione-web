/* FRONTEND/script/commenti.js */
const formCommento = document.getElementById('form-commento');

function caricaCommenti() {
    const contenitoreCommenti = document.getElementById('lista-commenti');
    if (!contenitoreCommenti) return;

    fetch('http://localhost:3000/api/commenti')
        .then(response => response.json())
        .then(commenti => {
            contenitoreCommenti.innerHTML = '';
            // Ora che il backend manda un array, il forEach funzionerà
            commenti.forEach(commento => {
                const card = document.createElement('div');
                card.innerHTML = `<h3>${commento.autore}</h3><p>${commento.testo}</p>`;
                contenitoreCommenti.appendChild(card);
            });
        })
        .catch(err => console.error("Errore nel frontend:", err));
}

if (formCommento) {
    formCommento.addEventListener('submit', event => {
        event.preventDefault();
        const nuovoCommento = {
            autore: document.getElementById('commento-autore').value,
            testo: document.getElementById('commento-testo').value
        };
        fetch('http://localhost:3000/api/commenti', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuovoCommento)
        })
        .then(() => {
            formCommento.reset();
            caricaCommenti();
        });
    });
}
caricaCommenti();