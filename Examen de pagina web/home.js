// Toggle simple para el menú responsive
document.addEventListener('DOMContentLoaded', function () {
	const toggle = document.querySelector('.nav-toggle');
	const navLinks = document.querySelector('.nav-links');

	if (!toggle || !navLinks) return;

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
});

