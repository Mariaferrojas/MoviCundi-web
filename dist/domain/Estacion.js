"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Estacion = void 0;
const EntidadBase_1 = require("./EntidadBase");
class Estacion extends EntidadBase_1.EntidadBase {
    constructor(id, nombre, direccion) {
        super(id);
        this.nombre = nombre;
        this.direccion = direccion;
    }
    toDTO() {
        return {
            id: this.id,
            nombre: this.nombre,
            direccion: this.direccion ?? ''
        };
    }
}
exports.Estacion = Estacion;
