const usuario = JSON.parse(localStorage.getItem("usuario") || "null");
if (!usuario) {
  alert("Debes iniciar sesión.");
  window.location.href = "login.html";
}

// Mostrar el nombre del usuario en el saludo
document.querySelector(".dashboard-header h2").textContent = "¡Hola, " + (usuario.nombre || usuario.usuario || "Usuario") + "!";

class ReportesManager {
  constructor(usuario) {
    this.usuario = usuario;
  }

  obtenerReportes() {
    return JSON.parse(localStorage.getItem("reportes_" + this.usuario.correo) || "[]");
  }

  agregarReporte(texto) {
    const reportes = this.obtenerReportes();
    reportes.push(texto);
    localStorage.setItem("reportes_" + this.usuario.correo, JSON.stringify(reportes));
  }

  mostrarReportes(selector) {
    const lista = document.querySelector(selector);
    if (!lista) return;
    const reportes = this.obtenerReportes();
    lista.innerHTML = "";
    if (reportes.length === 0) {
      lista.innerHTML = "<div class='reporte-item'>No hay reportes aún.</div>";
    } else {
      reportes.forEach(r => {
        const div = document.createElement("div");
        div.className = "reporte-item";
        div.textContent = r;
        lista.appendChild(div);
      });
    }
  }
}

// Uso en tu pagina-principal.html:
const reportesManager = new ReportesManager(usuario);
reportesManager.mostrarReportes(".reporte-lista");

document.querySelector(".btn-nuevo-reporte")?.addEventListener("click", function() {
  const texto = prompt("Escribe tu reporte:");
  if (texto && texto.trim()) {
    reportesManager.agregarReporte(texto.trim());
    reportesManager.mostrarReportes(".reporte-lista");
  }
});

// Función para cargar rutas
function cargarRutas() {
  const rutas = JSON.parse(localStorage.getItem("rutas_" + usuario.correo) || "[]");
  const lista = document.querySelector(".ruta-lista");
  if (!lista) return;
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

// Evento para crear nueva ruta
document.querySelector(".btn-nueva-ruta")?.addEventListener("click", function() {
  const texto = prompt("Escribe el nombre de la ruta:");
  if (texto && texto.trim()) {
    const key = "rutas_" + usuario.correo;
    const rutas = JSON.parse(localStorage.getItem(key) || "[]");
    rutas.push(texto.trim());
    localStorage.setItem(key, JSON.stringify(rutas));
    cargarRutas();
  }
});

  document.querySelector(".btn-salir")?.addEventListener("click", function(e) {
  e.preventDefault();
  localStorage.removeItem("usuario");
  window.location.href = "login.html";
});

// Cargar reportes y rutas al iniciar
cargarRutas();