
export class Ruta {
  constructor(
    public id: string,
    public nombre: string,
    public descripcion: string = ""
  ) {}

  toDTO() {
    return {
      id: this.id,
      nombre: this.nombre,
      descripcion: this.descripcion,
    };
  }
}
