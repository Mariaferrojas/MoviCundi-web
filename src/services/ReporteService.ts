
import { InMemoryRepo } from "../repositories/InMemoryRepo";
import { UsuarioRepo } from "../repositories/UsuarioRepo";
import { RutaRepo } from "../repositories/RutaRepo";
import { v4 as uuidv4 } from "uuid";
import { StorageService } from "./StorageService";
import { NotFoundError } from "../utils/Errors";


export type ReportePersist = {
  id: string;
  autorId: string;
  rutaId: string;
  descripcion: string;
  estado: string;
  fuente: string;
  creadoEn: string;
};

export class ReporteService {
  private storage: StorageService;

  constructor(
    private readonly repo: InMemoryRepo<ReportePersist>,
    private readonly usuarioRepo: UsuarioRepo,
    private readonly rutaRepo: RutaRepo,
    storage?: StorageService
  ) {
    this.storage = storage ?? new StorageService();
  }

  async crearReporte(payload: { autorId: string; rutaId: string; descripcion: string; estado: string; fuente: string }) {
    // Validaciones simples
    const autor = await this.usuarioRepo.findById(payload.autorId);
    if (!autor) throw new NotFoundError(`Autor con id ${payload.autorId} no encontrado.`);
    const ruta = await this.rutaRepo.findById(payload.rutaId);
    if (!ruta) throw new NotFoundError(`Ruta con id ${payload.rutaId} no encontrado.`);

    const rep: ReportePersist = {
      id: uuidv4(),
      autorId: payload.autorId,
      rutaId: payload.rutaId,
      descripcion: payload.descripcion,
      estado: payload.estado,
      fuente: payload.fuente,
      creadoEn: new Date().toISOString(),
    };
    await this.repo.create(rep);

    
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

  async listar(): Promise<ReportePersist[]> {
    return this.repo.findAll();
  }

  async exportarJSON(): Promise<void> {
    const rows = await this.repo.findAll();
    await this.storage.saveJSON("reportes.json", rows);
  }

  async exportarCSV(): Promise<void> {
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
