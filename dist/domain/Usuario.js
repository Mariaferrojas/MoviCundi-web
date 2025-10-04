"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
// src/domain/Usuario.ts
// Domain model en español para coincidir con main.ts
class Usuario {
    constructor(id, nombre, correo, contraseña, rol = "usuario") {
        this.id = id;
        this.nombre = nombre;
        this.correo = correo;
        this.contraseña = contraseña;
        this.rol = rol;
    }
    // Devuelve un DTO plano con las props que el CLI usa
    toDTO() {
        return {
            id: this.id,
            nombre: this.nombre,
            correo: this.correo,
            rol: this.rol,
        };
    }
}
exports.Usuario = Usuario;
