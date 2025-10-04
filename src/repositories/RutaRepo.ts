// src/repositories/RutaRepo.ts
import { InMemoryRepo } from "./InMemoryRepo";
import { Ruta } from "../domain/Ruta";

export class RutaRepo {
  private repo: InMemoryRepo<Ruta>;

  constructor(initial: Ruta[] = []) {
    this.repo = new InMemoryRepo<Ruta>(initial);
  }

  async create(r: Ruta): Promise<Ruta> {
    return this.repo.create(r);
  }

  async findById(id: string): Promise<Ruta | null> {
    return this.repo.findById(id);
  }

  async findAll(): Promise<Ruta[]> {
    return this.repo.findAll();
  }


  async findbyName(nombre: string): Promise<Ruta | null> {
    return this.repo.find((r) => r.nombre.toLowerCase() === nombre.toLowerCase());
  }
}
