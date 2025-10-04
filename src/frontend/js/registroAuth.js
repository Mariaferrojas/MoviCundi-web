class RegistroAuth {
  correoExiste(correo) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    return usuarios.some(
      u => (u.correo || "").trim().toLowerCase() === correo.trim().toLowerCase()
    );
  }

  registrar(nombre, usuario, correo, contraseña) {
    if (this.correoExiste(correo)) {
      return false;
    }
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    usuarios.push({ nombre, usuario, correo: correo.trim().toLowerCase(), contraseña });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    return true;
  }
}

// Uso en tu registro.html:
const registroAuth = new RegistroAuth();

document.querySelector("form")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const nombre = document.querySelector('input[placeholder="Nombre"]').value.trim();
  const usuario = document.querySelector('input[placeholder="Usuario"]').value.trim();
  const correo = document.querySelector('input[placeholder="Correo Electronico"]').value.trim();
  const correoConfirm = document.querySelector('input[placeholder="Confirmacion correo"]').value.trim();
  const contraseña = document.querySelector('input[placeholder="Contraseña"]').value;

  if (correo.toLowerCase() !== correoConfirm.toLowerCase()) {
    alert("Los correos no coinciden.");
    return;
  }
  if (contraseña.length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres.");
    return;
  }
  if (!registroAuth.registrar(nombre, usuario, correo, contraseña)) {
    alert("El correo ya está registrado.");
    return;
  }
  alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
  window.location.href = "login.html";
});