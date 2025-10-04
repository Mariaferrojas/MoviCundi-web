"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageService = void 0;
// src/services/StorageService.ts
const fs_1 = require("fs");
const path = __importStar(require("path"));
const Errors_1 = require("../utils/Errors");
/**
 * Servicio de archivos simple. Maneja JSON y CSV (métodos básicos).
 */
class StorageService {
    constructor(baseDir) {
        this.baseDir = baseDir ?? path.resolve(process.cwd(), "data");
    }
    resolve(name) {
        return path.join(this.baseDir, name);
    }
    async ensureDir() {
        try {
            await fs_1.promises.mkdir(this.baseDir, { recursive: true });
        }
        catch (err) {
            throw new Errors_1.StorageError(`No se pudo crear carpeta data: ${err?.message ?? err}`);
        }
    }
    async saveJSON(filename, data) {
        await this.ensureDir();
        try {
            await fs_1.promises.writeFile(this.resolve(filename), JSON.stringify(data, null, 2), "utf-8");
        }
        catch (err) {
            throw new Errors_1.StorageError(`Error guardando JSON ${filename}: ${err?.message ?? err}`);
        }
    }
    async saveCSV(filename, rows) {
        await this.ensureDir();
        try {
            if (!rows || rows.length === 0) {
                await fs_1.promises.writeFile(this.resolve(filename), "", "utf-8");
                return;
            }
            const keys = Object.keys(rows[0]);
            const lines = [
                keys.join(","),
                ...rows.map((r) => keys.map((k) => csvStringify(r[k])).join(",")),
            ];
            await fs_1.promises.writeFile(this.resolve(filename), lines.join("\n"), "utf-8");
        }
        catch (err) {
            throw new Errors_1.StorageError(`Error guardando CSV ${filename}: ${err?.message ?? err}`);
        }
    }
}
exports.StorageService = StorageService;
function csvStringify(v) {
    if (v === null || v === undefined)
        return "";
    const s = String(v);
    if (s.includes(",") || s.includes('"') || s.includes("\n")) {
        return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
}
