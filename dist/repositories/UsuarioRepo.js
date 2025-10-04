"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioRepo = void 0;
// src/repositories/UsuarioRepo.ts
const InMemoryRepo_1 = require("./InMemoryRepo");
/**
 * Repositorio concreto para usuarios.
 * Internamente usa InMemoryRepo pero expone métodos con nombres esperados por main.ts
 */
class UsuarioRepo {
    constructor(initial = []) {
        this.repo = new InMemoryRepo_1.InMemoryRepo(initial);
    }
    async create(u) {
        return this.repo.create(u);
    }
    async findByEmail(correo) {
        return this.repo.find((x) => x.correo === correo);
    }
    async findById(id) {
        return this.repo.findById(id);
    }
    // alias usado en main.ts: usuarioRepo.list()
    async list() {
        return this.repo.list();
    }
    async findAll() {
        return this.repo.findAll();
    }
}
exports.UsuarioRepo = UsuarioRepo;
