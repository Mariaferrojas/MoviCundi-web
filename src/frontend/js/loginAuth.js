class LoginAuth {
  login(correo, contraseña) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    // Comparar correos en minúsculas y sin espacios
    const usuario = usuarios.find(
      u =>
        (u.correo || "").trim().toLowerCase() === correo.trim().toLowerCase() &&
        u.contraseña === contraseña
    );
    return usuario || null;
  }

  guardarSesion(usuario) {
    localStorage.setItem("usuario", JSON.stringify(usuario));
  }
}

// Uso en tu login.html:
const loginAuth = new LoginAuth();

document.querySelector("form")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const correo = document.querySelector('input[type="email"]').value;
  const contraseña = document.querySelector('input[type="password"]').value;
  const usuario = loginAuth.login(correo, contraseña);
  if (usuario) {
    loginAuth.guardarSesion(usuario);
    alert("¡Bienvenido!");
    window.location.href = "pagina-principal.html";
  } else {
    alert("Correo o contraseña incorrectos");
  }
});