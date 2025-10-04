import { EntidadBase } from "./EntidadBase";

export class Reporte extends EntidadBase {
    constructor(
        id: string,
        public readonly titulo: string,
        public readonly descripcion: string,
        public readonly fecha: Date
    ) {
        super(id);
    }

    toDTO() {
        return {
            id: this.id,
            titulo: this.titulo,
            descripcion: this.descripcion,
            fecha: this.fecha.toISOString()
        } as const;
    }
}
