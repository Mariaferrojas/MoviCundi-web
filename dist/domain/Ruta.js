"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ruta = void 0;
// src/domain/Ruta.ts
class Ruta {
    constructor(id, nombre, descripcion = "") {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
    }
    toDTO() {
        return {
            id: this.id,
            nombre: this.nombre,
            descripcion: this.descripcion,
        };
    }
}
exports.Ruta = Ruta;
