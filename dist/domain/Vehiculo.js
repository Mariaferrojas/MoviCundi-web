"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vehiculo = void 0;
const EntidadBase_1 = require("./EntidadBase");
class Vehiculo extends EntidadBase_1.EntidadBase {
    constructor(id, placa, tipo) {
        super(id);
        this.placa = placa;
        this.tipo = tipo;
    }
    toDTO() {
        return {
            id: this.id,
            placa: this.placa,
            tipo: this.tipo
        };
    }
}
exports.Vehiculo = Vehiculo;
