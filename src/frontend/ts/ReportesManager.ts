interface Usuario {
  nombre?: string;
  usuario?: string;
  correo: string;
  contraseña?: string;
}

export class ReportesManager {
  private usuario: Usuario;

  constructor(usuario: Usuario) {
    this.usuario = usuario;
  }

  obtenerReportes(): string[] {
    return JSON.parse(localStorage.getItem("reportes_" + this.usuario.correo) || "[]");
  }

  agregarReporte(texto: string): void {
    const reportes = this.obtenerReportes();
    reportes.push(texto);
    localStorage.setItem("reportes_" + this.usuario.correo, JSON.stringify(reportes));
  }

  mostrarReportes(selector: string): void {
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

