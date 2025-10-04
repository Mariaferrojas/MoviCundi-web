import { EntidadBase } from "./EntidadBase";

export class Transporte extends EntidadBase {
    constructor(
        id: string,
        public readonly proveedor: string,
        public readonly tarifa: number
    ) {
        super(id);
    }

    toDTO() {
        return {
            id: this.id,
            proveedor: this.proveedor,
            tarifa: this.tarifa
        } as const;
    }
}
