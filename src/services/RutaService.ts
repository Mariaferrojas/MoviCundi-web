
import { RutaRepo } from "../repositories/RutaRepo";
import { Ruta } from "../domain/Ruta";
import { validarTexto } from "../utils/Validators";
import { v4 as uuidv4 } from "uuid";
import { NotFoundError } from "../utils/Errors";


export class RutaService {
  constructor(private readonly rutaRepo: RutaRepo) {}

  async crear(nombre: string): Promise<Ruta> {
    validarTexto(nombre, "nombre de la ruta");
    // buscar por nombre
    const existente = await this.rutaRepo.findbyName(nombre);
    if (existente) return existente;

    const r = new Ruta(uuidv4(), nombre.trim(), "");
    await this.rutaRepo.create(r);
    return r;
  }

  async buscarPorId(id: string): Promise<Ruta> {
    const r = await this.rutaRepo.findById(id);
    if (!r) throw new NotFoundError(`Ruta con id ${id} no encontrada.`);
    return r;
  }

  async listar(): Promise<Ruta[]> {
    return this.rutaRepo.findAll();
  }
}
