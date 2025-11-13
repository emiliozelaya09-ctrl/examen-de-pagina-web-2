(function(){
  const form = document.getElementById('registerForm');
  if(!form) return;

  function loadUsers(){
    try{
      return JSON.parse(localStorage.getItem('users') || '[]');
    }catch(e){
      console.error('Error parsing users from localStorage', e);
      return [];
    }
  }


  console.info('Usuarios cargados en localStorage:', loadUsers());

  function saveUsers(users){
    localStorage.setItem('users', JSON.stringify(users));
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const email = (form.querySelector('#email') || {}).value?.trim();
    const password = (form.querySelector('#password') || {}).value || '';

    if(!email){
      alert('Por favor ingresa un correo.');
      return;
    }
    if(password.length < 6){
      alert('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    const users = loadUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if(exists){
      alert('Ese correo ya está registrado. Puedes iniciar sesión.');
      return;
    }

    const newUser = { email: email.toLowerCase(), password };
    users.push(newUser);
    saveUsers(users);

    // imprimir en consola el nuevo usuario y la lista actualizada
    console.log('Nuevo usuario registrado:', newUser);
    console.table(users);

    alert('Registro exitoso. Serás redirigido a iniciar sesión.');
    window.location.href = 'iniciar.html';
  });

  const pwd = form.querySelector('input[type="password"]');
  const showCheckbox = form.querySelector('.show-password');
  if(pwd && showCheckbox){
    showCheckbox.addEventListener('change', function(){
      pwd.type = this.checked ? 'text' : 'password';
    });
  }
})();
