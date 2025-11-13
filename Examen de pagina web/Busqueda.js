/* --- Búsqueda de prendas por categoría --- */
(function(){
  // Datos de ejemplo: en un proyecto real vendrían del servidor o localStorage
  const products = [
    { id:1, name: 'Camiseta básica blanca', category: 'camisetas', price: '12.99', image: 'https://down-mx.img.susercontent.com/file/81cffec198a603b8c1b47f12d500c184', gender: 'unisex' },
    { id:2, name: 'Pantalón vaquero', category: 'pantalones', price: '29.99', image: 'https://m.media-amazon.com/images/I/717H1QOqLeL._AC_UY1000_.jpg', gender: 'hombres' },
    { id:3, name: 'Chaqueta de cuero', category: 'chaquetas', price: '79.99', image: 'https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg', gender: 'unisex' },
    { id:4, name: 'Zapatillas running', category: 'zapatos', price: '49.99', image: 'https://images.pexels.com/photos/428333/pexels-photo-428333.jpeg', gender: 'unisex' },
    { id:5, name: 'Gorra negra', category: 'accesorios', price: '9.99', image: 'https://img.freepik.com/fotos-premium/accesorios-hombre-ponen-piso-madera_11304-11.jpg', gender: 'hombres' },
    { id:6, name: 'Camiseta deportiva', category: 'camisetas', price: '15.99', image: 'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg', gender: 'mujeres' },
    { id:7, name: 'Pantalón de tela', category: 'pantalones', price: '35.00', image: 'https://shendyvendy.com/cdn/shop/files/MARRONI_d15749a9-fdc3-41bd-824c-6e1ca520c218.jpg?v=1740767759&width=1214', gender: 'mujeres' }
  ];
  // gender filter state: null = no gender filter, 'hombres' or 'mujeres' to restrict
  let activeGender = null;

  const resultsEl = document.getElementById('results');
  const searchBtn = document.getElementById('searchBtn');
  const categorySelect = document.getElementById('categorySelect');

  if(!resultsEl || !searchBtn || !categorySelect) return;

  function renderItems(items){
    if(!items || items.length === 0){
      resultsEl.innerHTML = '<p class="no-results">No se encontraron prendas para esa categoría.</p>';
      return;
    }

    const html = items.map(p => `
      <div class="product">
        ${p.image ? `<img src="${p.image}" alt="${p.name}">` : ''}
        <h3>${p.name}</h3>
        <p class="meta">Categoría: ${p.category} — Precio: $${p.price}</p>
      </div>
    `).join('');

    resultsEl.innerHTML = html;
  }

  function doSearch(){
    const cat = (categorySelect.value || 'all').toLowerCase();
    // start with all products
    let results = products.slice();
    // filter by category if selected
    if(cat !== 'all'){
      results = results.filter(p => p.category.toLowerCase() === cat);
    }
    // if an active gender filter is set, include items that match it or are 'unisex'
    if(activeGender){
      results = results.filter(p => {
        const g = (p.gender || 'unisex').toLowerCase();
        return g === activeGender || g === 'unisex';
      });
    }
    renderItems(results);
  }

  // mostrar todo inicialmente
  renderItems(products);

  searchBtn.addEventListener('click', doSearch);
  categorySelect.addEventListener('change', doSearch);

  // Si hay enlaces de categoría en la página (las miniaturas), que al hacer clic
  // preseleccionen la categoría y ejecuten la búsqueda.
  const categoryLinks = document.querySelectorAll('.category-grid a[data-category]');
  if(categoryLinks && categoryLinks.length){
    categoryLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        // leer categoría desde el atributo data-category
        const cat = (link.dataset.category || 'all').toLowerCase();
        // actualizar el select y ejecutar búsqueda
        categorySelect.value = cat;
        // al elegir una categoría concreta desde la grilla, quitamos el filtro por género
        activeGender = null;
        // ejecutar búsqueda inmediatamente (el href="#search" hará el scroll)
        doSearch();
      });
    });
  }

  // Hacer clicables las tarjetas hero-card (Hombres / Mujeres)
  const heroCards = document.querySelectorAll('.hero-card[data-category]');
  if(heroCards && heroCards.length){
    heroCards.forEach(card => {
      const cat = (card.dataset.category || 'all').toLowerCase();
      card.addEventListener('click', (e) => {
        // si la tarjeta es 'hombres' o 'mujeres' aplicamos filtro por género
        if(cat === 'hombres' || cat === 'mujeres'){
          activeGender = cat;
        } else {
          activeGender = null;
        }
        // mostrar todos los productos de ese género (o todos si activeGender es null)
        categorySelect.value = 'all';
        doSearch();
        // desplazar al área de resultados
        const searchSection = document.getElementById('search');
        if(searchSection && searchSection.scrollIntoView) searchSection.scrollIntoView({behavior: 'smooth'});
      });
      // accesibilidad: Enter/Space activa la tarjeta
      card.addEventListener('keydown', (ev) => {
        if(ev.key === 'Enter' || ev.key === ' ') card.click();
      });
    });
  }

  // cuando se cambia el select de categoría, quitamos filtro por género (esperable)
  categorySelect.addEventListener('change', () => { activeGender = null; });

  // Soporte simple de hash en la URL para preseleccionar categorías
  // Ejemplos admitidos: #category=camisetas o #camisetas
  (function handleHash(){
    const raw = window.location.hash.replace('#','');
    if(!raw) return;
    let cat = null;
    if(raw.startsWith('category=')) cat = raw.split('=')[1];
    else if(['camisetas','pantalones','chaquetas','zapatos','accesorios','all'].includes(raw)) cat = raw;
    if(cat){
      categorySelect.value = cat;
      // pequeña demora para permitir que el navegador haga el scroll si viene con #search
      setTimeout(doSearch, 0);
    }
  })();
})();

// Código existente de Busqueda.js (mantén lo que ya tienes para la búsqueda)

// --- NUEVO: Funcionalidad para redirigir al tocar imágenes a carrito.html ---
document.addEventListener('DOMContentLoaded', function() {
    // Mapeo de productos: Asocia cada imagen con un ID de producto (basado en carrito.js)
    const productMap = {
        'https://m.media-amazon.com/images/I/717H1QOqLeL._AC_UY1000_.jpg': 2,  // Pantalones para hombre -> ID 2 (Pantalón Jeans)
        'https://down-mx.img.susercontent.com/file/81cffec198a603b8c1b47f12d500c184': 1,  // Camisas para hombre -> ID 1 (Camiseta Básica)
        'https://www.topwear.com/cdn/shop/files/208AP7C6_1600x.png?v=1721399746': 3,  // Ropa interior -> ID 3 (Chaqueta Deportiva)
        'https://shendyvendy.com/cdn/shop/files/MARRONI_d15749a9-fdc3-41bd-824c-6e1ca520c218.jpg?v=1740767759&width=1214': 4,  // Shores -> ID 4 (Zapatillas Urbanas)
        'https://img.freepik.com/fotos-premium/accesorios-hombre-ponen-piso-madera_11304-11.jpg': 5,  // Accesorios para hombres -> ID 5 (Gafas de Sol)
        'https://images.pexels.com/photos/428333/pexels-photo-428333.jpeg': 6,  // Unisex -> ID 6 (Bolso de Mano, o expande si necesitas más)
        'https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg': 2,  // Pantalones para mujer -> ID 2
        'https://images.pexels.com/photos/19090/pexels-photo.jpg': 1,  // Camisas para mujer -> ID 1
        'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg': 5,  // Bolsos -> ID 5
        'https://images.pexels.com/photos/834897/pexels-photo-834897.jpeg': 3,  // Ropa deportiva -> ID 3
        'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg': 5,  // Accesorios para mujer -> ID 5
        'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg': 5,  // Mochilas -> ID 5
        'https://images.pexels.com/photos/428333/pexels-photo-428333.jpeg': 4  // Shores para mujer -> ID 4
        // Agrega más si tienes productos adicionales
    };

    // Agrega event listeners a todas las imágenes dentro de enlaces
    const images = document.querySelectorAll('.category-grid a img, .big-cards .big-card img');
    images.forEach(img => {
        img.addEventListener('click', function(event) {
            event.preventDefault();  // Evita que se active el enlace original
            const src = img.src;
            const productId = productMap[src];
            if (productId) {
                window.location.href = `carrito.html?add=${productId}`;  // Redirige a carrito con el ID
            } else {
                console.warn('Producto no encontrado para la imagen:', src);
            }
        });
    });
});