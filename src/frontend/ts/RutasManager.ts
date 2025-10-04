interface Usuario {
  nombre?: string;
  usuario?: string;
  correo: string;
  contraseña?: string;
}

export class RutasManager {
  private usuario: Usuario;

  constructor(usuario: Usuario) {
    this.usuario = usuario;
  }

  obtenerRutas(): string[] {
    return JSON.parse(localStorage.getItem("rutas_" + this.usuario.correo) || "[]");
  }

  agregarRuta(texto: string): void {
    const rutas = this.obtenerRutas();
    rutas.push(texto);
    localStorage.setItem("rutas_" + this.usuario.correo, JSON.stringify(rutas));
  }

  mostrarRutas(selector: string): void {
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

