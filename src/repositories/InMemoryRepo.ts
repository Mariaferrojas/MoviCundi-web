// src/repositories/InMemoryRepo.ts
import { IRepository } from "./IRepository";

export class InMemoryRepo<T extends { id: string }> implements IRepository<T> {
  private items: T[] = [];

  constructor(initial: T[] = []) {
    this.items = [...initial];
  }

  async create(item: T): Promise<T> {
    this.items.push(item);
    return item;
  }

  async findById(id: string): Promise<T | null> {
    const found = this.items.find((i) => i.id === id);
    return found ?? null;
  }

  async findAll(): Promise<T[]> {
    // devolvemos copia para evitar mutaciones externas
    return [...this.items];
  }

  // alias list (usado por UsuarioRepo)
  async list(): Promise<T[]> {
    return this.findAll();
  }

  // helper: buscar por predicado
  async find(predicate: (item: T) => boolean): Promise<T | null> {
    const f = this.items.find(predicate);
    return f ?? null;
  }
}
