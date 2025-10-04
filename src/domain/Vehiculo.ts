import { EntidadBase } from "./EntidadBase";

export class Vehiculo extends EntidadBase {
    constructor(
        id: string,
        public readonly placa: string,
        public readonly tipo: string
    ) {
        super(id);
    }

    toDTO() {
        return {
            id: this.id,
            placa: this.placa,
            tipo: this.tipo
        } as const;
    }
}
