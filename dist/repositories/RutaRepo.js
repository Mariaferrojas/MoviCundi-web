"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RutaRepo = void 0;
// src/repositories/RutaRepo.ts
const InMemoryRepo_1 = require("./InMemoryRepo");
class RutaRepo {
    constructor(initial = []) {
        this.repo = new InMemoryRepo_1.InMemoryRepo(initial);
    }
    async create(r) {
        return this.repo.create(r);
    }
    async findById(id) {
        return this.repo.findById(id);
    }
    async findAll() {
        return this.repo.findAll();
    }
    // Nota: en tu main.ts llamas findbyName (con b minúscula). Lo implementamos también.
    async findbyName(nombre) {
        return this.repo.find((r) => r.nombre.toLowerCase() === nombre.toLowerCase());
    }
}
exports.RutaRepo = RutaRepo;
