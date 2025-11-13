// Toggle simple para el menú responsive
document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (toggle && navLinks) {
        toggle.addEventListener('click', function () {
            navLinks.classList.toggle('open');
            // actualizar aria-label
            const opened = navLinks.classList.contains('open');
            toggle.setAttribute('aria-label', opened ? 'Cerrar menú' : 'Abrir menú');
        });

        // Cerrar menú al hacer click en un enlace (útil en móviles)
        navLinks.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                navLinks.classList.remove('open');
            }
        });
    }

    // LÓGICA DEL CARRUSEL DE IMÁGENES
    const carouselContainer = document.getElementById('mainCarousel');
    if (carouselContainer) {
        const items = carouselContainer.querySelectorAll('.carousel-item');
        if (items.length >= 2) {
            let currentIndex = 0;

            function nextSlide() {
                // Oculta el slide actual
                items[currentIndex].classList.remove('active');

                // Calcula el índice del siguiente slide
                currentIndex = (currentIndex + 1) % items.length;

                // Muestra el siguiente slide
                items[currentIndex].classList.add('active');
            }

            // Cambia de slide cada 5 segundos (5000 ms)
            // Se asume que el primer elemento ya tiene la clase 'active' en el HTML
            setInterval(nextSlide, 1000);
        }
    }
});