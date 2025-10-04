"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transporte = void 0;
const EntidadBase_1 = require("./EntidadBase");
class Transporte extends EntidadBase_1.EntidadBase {
    constructor(id, proveedor, tarifa) {
        super(id);
        this.proveedor = proveedor;
        this.tarifa = tarifa;
    }
    toDTO() {
        return {
            id: this.id,
            proveedor: this.proveedor,
            tarifa: this.tarifa
        };
    }
}
exports.Transporte = Transporte;
