// Seleziono la galleria della sezione History
const historyGallery = document.querySelector('.history-gallery');

// Controllo che la galleria esista nella pagina prima di usare JavaScript
if (historyGallery) {
    // Seleziono gli elementi principali dello slider
    const sliderTrack = document.querySelector('.history-slider-track');
    const slides = document.querySelectorAll('.history-slider-track img');
    const prevButton = document.querySelector('.history-slider-prev');
    const nextButton = document.querySelector('.history-slider-next');
    const dotsContainer = document.querySelector('.history-slider-dots');

    // Questa variabile indica quale immagine e' visibile in questo momento
    let currentSlide = 0;

    // Creo i pallini in base al numero di immagini presenti nello slider
    slides.forEach((slide, index) => {
        const dot = document.createElement('button');

        dot.classList.add('history-slider-dot');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Mostra foto ${index + 1}`);

        // Quando clicco su un pallino, mostro l'immagine corrispondente
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide();
        });

        dotsContainer.appendChild(dot);
    });

    // Seleziono tutti i pallini creati da JavaScript
    const dots = document.querySelectorAll('.history-slider-dot');

    // Questa funzione aggiorna lo slider e mostra l'immagine corretta
    function showSlide() {
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Tolgo la classe active da tutti i pallini
        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Aggiungo la classe active solo al pallino dell'immagine visibile
        dots[currentSlide].classList.add('active');
    }

    // Pulsante per andare alla foto successiva
    nextButton.addEventListener('click', () => {
        currentSlide++;

        // Se arrivo dopo l'ultima immagine, torno alla prima
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide();
    });

    // Pulsante per tornare alla foto precedente
    prevButton.addEventListener('click', () => {
        currentSlide--;

        // Se vado prima della prima immagine, passo all'ultima
        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        showSlide();
    });

    // Ogni 3,5 secondi lo slider passa automaticamente alla foto successiva
    setInterval(() => {
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide();
    }, 3500);

    // Mostro la prima immagine appena la pagina viene caricata
    showSlide();
}
