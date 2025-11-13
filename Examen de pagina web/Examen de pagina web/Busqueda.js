/* --- Búsqueda de prendas por categoría --- */
(function(){
  // Datos de ejemplo: en un proyecto real vendrían del servidor o localStorage
  const products = [
    { id:1, name: 'Camiseta básica blanca', category: 'camisetas', price: '12.99', image: 'https://img01.ztat.net/article/spp-media-p1/0fc56b9056fd4db9875b43c102320391/cc97532f7e564d18bfe19cb013dccb9e.jpg?imwidth=1800', gender: 'unisex' },
    { id:2, name: 'Pantalón vaquero', category: 'pantalones', price: '29.99', image: 'https://img.bestdealplus.com/ae04/kf/He3f25287b84a4d1f810018334e8fdeefI.jpg', gender: 'hombres' },
  { id:3, name: 'Chaqueta de cuero', category: 'chaquetas', price: '79.99', image: 'https://gw.alicdn.com/imgextra/O1CN01l5B2CZ1G6TdVQhFw6_!!6000000000573-0-yinhe.jpg_540x540.jpg', gender: 'unisex' },
    { id:4, name: 'Zapatillas running', category: 'zapatos', price: '49.99', image: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/6c9bee45-9b41-4b38-997a-1c056e2797db/NIKE+VOMERO+PREMIUM.png', gender: 'unisex' },
    { id:5, name: 'Gorra negra', category: 'accesorios', price: '9.99', image: 'https://i.pinimg.com/1200x/78/9e/b3/789eb37cc52e2f116034c7b054dadff6.jpg', gender: 'hombres' },
    { id:6, name: 'Camiseta deportiva', category: 'camisetas', price: '15.99', image: 'https://images-na.ssl-images-amazon.com/images/I/71nykOlQFxL._AC_UL375_SR375,375_.jpg', gender: 'mujeres' },
    { id:7, name: 'Pantalón de tela', category: 'pantalones', price: '35.00', image: 'https://www.bolf.es/hpeciai/406e3b823f33d521406d1ca96638b6ca/spa_pl_Pantalon-de-tela-para-mujer-gris-Bolf-8274-94791_3.jpg', gender: 'mujeres' },

    // Nuevos productos añadidos
  { id:8, name: 'Camisa casual de cuadros', category: 'camisetas', price: '18.50', image: 'https://m.media-amazon.com/images/I/71GyszgygrL._AC_UY1000_.jpg', gender: 'hombres' },
  { id:9, name: 'Camiseta básica negra', category: 'camisetas', price: '10.99', image: 'https://www.shutterstock.com/image-illustration/simple-black-tshirt-displayed-front-600nw-2555793723.jpg', gender: 'unisex' },
  { id:10, name: 'Camiseta estampada mujer', category: 'camisetas', price: '16.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShmx8FDUoG6PwqKyTD63detmnrN57mhNBcQXuuBbMA3StlpxEpA2fK8y0Z4ImlEtV3GOk&usqp=CAU', gender: 'mujeres' },
  { id:11, name: 'Pantalón chino', category: 'pantalones', price: '39.99', image: 'https://i.pinimg.com/736x/ca/0c/93/ca0c936292d12ecd4eac8d856c6a51b3.jpg', gender: 'hombres' },
  { id:12, name: 'Pantalón corto veraniego', category: 'pantalones', price: '22.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnJ3ph3ULVQuyQqC9zfIPjmwBXk2k5qhVTnw&s', gender: 'mujeres' },
  { id:13, name: 'Bolso bandolera', category: 'accesorios', price: '24.99', image: 'https://static.e-stradivarius.net/assets/public/02a5/6451/8283481b8bb3/cb635da13e5e/00555611440-a3/00555611440-a3.jpg?ts=1729504212997&w=1082&f=auto', gender: 'mujeres' },
  { id:14, name: 'Cinturón de cuero', category: 'accesorios', price: '14.99', image: 'https://i.ebayimg.com/images/g/pv0AAOSwxZhnKApG/s-l1200.png', gender: 'hombres' },
    { id:15, name: 'Zapatillas casual unisex', category: 'zapatos', price: '44.99', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlxW0zihqH9wSmjfVIn3YS9S4nLYu7oyqC2g&s', gender: 'unisex' }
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
        ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : ''}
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

