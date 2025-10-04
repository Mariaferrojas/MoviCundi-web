class RutasManager {
  constructor(usuario) {
    this.usuario = usuario;
  }

  obtenerRutas() {
    return JSON.parse(localStorage.getItem("rutas_" + this.usuario.correo) || "[]");
  }

  agregarRuta(texto) {
    const rutas = this.obtenerRutas();
    rutas.push(texto);
    localStorage.setItem("rutas_" + this.usuario.correo, JSON.stringify(rutas));
  }

  mostrarRutas(selector) {
    const lista = document.querySelector(selector);
    if (!lista) return;
    const rutas = this.obtenerRutas();
    lista.innerHTML = "";
    if (rutas.length === 0) {
      lista.innerHTML = "<div class='ruta-item'>No hay rutas aún.</div>";
    } else {
      rutas.forEach(r => {
        const div = document.createElement("div");
        div.className = "ruta-item";
        div.textContent = r;
        lista.appendChild(div);
      });
    }
  }
}

// Uso en tu pagina-principal.html:
const usuario = JSON.parse(localStorage.getItem("usuario") || "null");
if (!usuario) {
  alert("Debes iniciar sesión.");
  window.location.href = "login.html";
}

const rutasManager = new RutasManager(usuario);
rutasManager.mostrarRutas(".ruta-lista");

document.querySelector(".btn-nueva-ruta")?.addEventListener("click", function() {
  const texto = prompt("Escribe el nombre de la ruta:");
  if (texto && texto.trim()) {
    rutasManager.agregarRuta(texto.trim());
    rutasManager.mostrarRutas(".ruta-lista");
  }
});