"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryRepo = void 0;
class InMemoryRepo {
    constructor(initial = []) {
        this.items = [];
        this.items = [...initial];
    }
    async create(item) {
        this.items.push(item);
        return item;
    }
    async findById(id) {
        const found = this.items.find((i) => i.id === id);
        return found ?? null;
    }
    async findAll() {
        // devolvemos copia para evitar mutaciones externas
        return [...this.items];
    }
    // alias list (usado por UsuarioRepo)
    async list() {
        return this.findAll();
    }
    // helper: buscar por predicado
    async find(predicate) {
        const f = this.items.find(predicate);
        return f ?? null;
    }
}
exports.InMemoryRepo = InMemoryRepo;
