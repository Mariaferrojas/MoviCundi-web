"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReporteService = void 0;
const uuid_1 = require("uuid");
const StorageService_1 = require("./StorageService");
const Errors_1 = require("../utils/Errors");
class ReporteService {
    constructor(repo, usuarioRepo, rutaRepo, storage) {
        this.repo = repo;
        this.usuarioRepo = usuarioRepo;
        this.rutaRepo = rutaRepo;
        this.storage = storage ?? new StorageService_1.StorageService();
    }
    async crearReporte(payload) {
        // Validaciones simples
        const autor = await this.usuarioRepo.findById(payload.autorId);
        if (!autor)
            throw new Errors_1.NotFoundError(`Autor con id ${payload.autorId} no encontrado.`);
        const ruta = await this.rutaRepo.findById(payload.rutaId);
        if (!ruta)
            throw new Errors_1.NotFoundError(`Ruta con id ${payload.rutaId} no encontrado.`);
        const rep = {
            id: (0, uuid_1.v4)(),
            autorId: payload.autorId,
            rutaId: payload.rutaId,
            descripcion: payload.descripcion,
            estado: payload.estado,
            fuente: payload.fuente,
            creadoEn: new Date().toISOString(),
        };
        await this.repo.create(rep);
        // devolvemos un objeto con toDTO() para que main.ts pueda invocar rep.toDTO()
        return {
            ...rep,
            toDTO: () => ({
                id: rep.id,
                autorId: rep.autorId,
                rutaId: rep.rutaId,
                descripcion: rep.descripcion,
                estado: rep.estado,
                fuente: rep.fuente,
                creadoEn: rep.creadoEn,
            }),
        };
    }
    async listar() {
        return this.repo.findAll();
    }
    async exportarJSON() {
        const rows = await this.repo.findAll();
        await this.storage.saveJSON("reportes.json", rows);
    }
    async exportarCSV() {
        const rows = await this.repo.findAll();
        // trasformar a filas planas
        const flat = rows.map((r) => ({
            id: r.id,
            rutaId: r.rutaId,
            autorId: r.autorId,
            descripcion: r.descripcion,
            estado: r.estado,
            creadoEn: r.creadoEn,
        }));
        await this.storage.saveCSV("reportes.csv", flat);
    }
}
exports.ReporteService = ReporteService;
