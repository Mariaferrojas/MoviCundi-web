"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RutaService = void 0;
const Ruta_1 = require("../domain/Ruta");
const Validators_1 = require("../utils/Validators");
const uuid_1 = require("uuid");
const Errors_1 = require("../utils/Errors");
/**
 * RutaService expone crear(nombre) — lo que espera main.ts.
 * Devuelve instancia de Ruta (con método toDTO).
 */
class RutaService {
    constructor(rutaRepo) {
        this.rutaRepo = rutaRepo;
    }
    async crear(nombre) {
        (0, Validators_1.validarTexto)(nombre, "nombre de la ruta");
        // buscar por nombre
        const existente = await this.rutaRepo.findbyName(nombre);
        if (existente)
            return existente;
        const r = new Ruta_1.Ruta((0, uuid_1.v4)(), nombre.trim(), "");
        await this.rutaRepo.create(r);
        return r;
    }
    async buscarPorId(id) {
        const r = await this.rutaRepo.findById(id);
        if (!r)
            throw new Errors_1.NotFoundError(`Ruta con id ${id} no encontrada.`);
        return r;
    }
    async listar() {
        return this.rutaRepo.findAll();
    }
}
exports.RutaService = RutaService;
