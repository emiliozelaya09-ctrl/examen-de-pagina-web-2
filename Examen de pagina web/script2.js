

// script2.js - login (limpio)
(function(){
  const form = document.getElementById('loginForm');
  if(!form) return;

  function loadUsers(){
    try{ return JSON.parse(localStorage.getItem('users') || '[]'); }
    catch(e){ console.error(e); return [];
    }
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const email = (form.querySelector('#email') || {}).value?.trim();
    const password = (form.querySelector('#password') || {}).value || '';

    if(!email){ alert('Ingresa tu correo'); return; }
    if(!password){ alert('Ingresa tu contraseña'); return; }

    const users = loadUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if(!user){
      alert('Usuario no encontrado. Por favor regístrate.');
      return;
    }
    if(user.password !== password){
      alert('Contraseña incorrecta.');
      return;
    }

    localStorage.setItem('currentUser', JSON.stringify({ email: user.email }));
    alert('Inicio de sesión correcto. Bienvenido ' + user.email);
    // redirigir a home.html
    window.location.href = 'home.html';
  });

  // conectar checkbox existente .show-password para mostrar/ocultar contraseña
  const pwd = form.querySelector('input[type="password"]');
  const showCheckbox = form.querySelector('.show-password');
  if(pwd && showCheckbox){
    showCheckbox.addEventListener('change', function(){
      pwd.type = this.checked ? 'text' : 'password';
    });
  }
})();
