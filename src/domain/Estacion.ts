import { EntidadBase } from "./EntidadBase";

export class Estacion extends EntidadBase {
    constructor(
        id: string,
        public readonly nombre: string,
        public readonly direccion?: string
    ) {
        super(id);
    }

    toDTO() {
        return {
            id: this.id,
            nombre: this.nombre,
            direccion: this.direccion ?? ''
        } as const;
    }
}

