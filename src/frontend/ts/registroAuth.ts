interface Usuario {
  nombre: string;
  usuario: string;
  correo: string;
  contraseña: string;
}

export class RegistroAuth {
  correoExiste(correo: string): boolean {
    const usuarios: Usuario[] = JSON.parse(localStorage.getItem("usuarios") || "[]");
    return usuarios.some(
      u => (u.correo || "").trim().toLowerCase() === correo.trim().toLowerCase()
    );
  }

  registrar(nombre: string, usuario: string, correo: string, contraseña: string): boolean {
    if (this.correoExiste(correo)) {
      return false;
    }
    const usuarios: Usuario[] = JSON.parse(localStorage.getItem("usuarios") || "[]");
    usuarios.push({ nombre, usuario, correo: correo.trim().toLowerCase(), contraseña });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    return true;
  }
}

