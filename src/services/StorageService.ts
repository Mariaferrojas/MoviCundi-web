
import { promises as fs } from "fs";
import * as path from "path";
import { StorageError } from "../utils/Errors";

export class StorageService {
  private baseDir: string;

  constructor(baseDir?: string) {
    this.baseDir = baseDir ?? path.resolve(process.cwd(), "data");
  }

  private resolve(name: string) {
    return path.join(this.baseDir, name);
  }

  async ensureDir() {
    try {
      await fs.mkdir(this.baseDir, { recursive: true });
    } catch (err: any) {
      throw new StorageError(`No se pudo crear carpeta data: ${err?.message ?? err}`);
    }
  }

  async saveJSON<T>(filename: string, data: T): Promise<void> {
    await this.ensureDir();
    try {
      await fs.writeFile(this.resolve(filename), JSON.stringify(data, null, 2), "utf-8");
    } catch (err: any) {
      throw new StorageError(`Error guardando JSON ${filename}: ${err?.message ?? err}`);
    }
  }

  async saveCSV(filename: string, rows: Record<string, any>[]): Promise<void> {
    await this.ensureDir();
    try {
      if (!rows || rows.length === 0) {
        await fs.writeFile(this.resolve(filename), "", "utf-8");
        return;
      }
      const keys = Object.keys(rows[0]);
      const lines = [
        keys.join(","),
        ...rows.map((r) =>
          keys.map((k) => csvStringify(r[k])).join(",")
        ),
      ];
      await fs.writeFile(this.resolve(filename), lines.join("\n"), "utf-8");
    } catch (err: any) {
      throw new StorageError(`Error guardando CSV ${filename}: ${err?.message ?? err}`);
    }
  }
}

function csvStringify(v: any): string {
  if (v === null || v === undefined) return "";
  const s = String(v);
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}
