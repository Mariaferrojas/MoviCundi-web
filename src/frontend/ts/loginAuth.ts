interface Usuario {
  nombre?: string;
  usuario?: string;
  correo: string;
  contraseña: string;
}

export class LoginAuth {
  login(correo: string, contraseña: string): Usuario | null {
    const usuarios: Usuario[] = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const usuario = usuarios.find(
      u =>
        (u.correo || "").trim().toLowerCase() === correo.trim().toLowerCase() &&
        u.contraseña === contraseña
    );
    return usuario || null;
  }

  guardarSesion(usuario: Usuario): void {
    localStorage.setItem("usuario", JSON.stringify(usuario));
  }
}

