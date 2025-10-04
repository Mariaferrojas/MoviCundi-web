
export class Usuario {
  constructor(
    public id: string,
    public nombre: string,
    public correo: string,
    public contraseña: string,
    public rol: string = "usuario"
  ) {}

  
  toDTO() {
    return {
      id: this.id,
      nombre: this.nombre,
      correo: this.correo,
      rol: this.rol,
    };
  }
}