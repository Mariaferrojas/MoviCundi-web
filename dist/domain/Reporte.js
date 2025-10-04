"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reporte = void 0;
const EntidadBase_1 = require("./EntidadBase");
class Reporte extends EntidadBase_1.EntidadBase {
    constructor(id, titulo, descripcion, fecha) {
        super(id);
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.fecha = fecha;
    }
    toDTO() {
        return {
            id: this.id,
            titulo: this.titulo,
            descripcion: this.descripcion,
            fecha: this.fecha.toISOString()
        };
    }
}
exports.Reporte = Reporte;
