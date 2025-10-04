
import { InMemoryRepo } from "./InMemoryRepo";
import { Usuario } from "../domain/Usuario";


export class UsuarioRepo {
  private repo: InMemoryRepo<Usuario>;

  constructor(initial: Usuario[] = []) {
    this.repo = new InMemoryRepo<Usuario>(initial);
  }

  async create(u: Usuario): Promise<Usuario> {
    return this.repo.create(u);
  }

  async findByEmail(correo: string): Promise<Usuario | null> {
    return this.repo.find((x) => x.correo === correo);
  }

  async findById(id: string): Promise<Usuario | null> {
    return this.repo.findById(id);
  }

  // alias usado en main.ts: usuarioRepo.list()
  async list(): Promise<Usuario[]> {
    return this.repo.list();
  }

  async findAll(): Promise<Usuario[]> {
    return this.repo.findAll();
  }
}
