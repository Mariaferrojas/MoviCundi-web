"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const Usuario_1 = require("../domain/Usuario");
const Errors_1 = require("../utils/Errors");
const Validators_1 = require("../utils/Validators");
const uuid_1 = require("uuid");
/**
 * AuthService en español: métodos 'registrar' y 'login' (los que usa main.ts).
 * Recibe un repo concreto UsuarioRepo. Internamente usa hashFn y compareFn inyectables.
 */
class AuthService {
    constructor(usuarioRepo, hashFn = (s) => s, // por defecto identidad (dev)
    compareFn = (r, h) => r === h) {
        this.usuarioRepo = usuarioRepo;
        this.hashFn = hashFn;
        this.compareFn = compareFn;
    }
    // main.ts usa 'registrar'
    async registrar(nombre, correo, contraseña) {
        (0, Validators_1.validarTexto)(nombre, "nombre");
        if (!(0, Validators_1.validarCorreo)(correo))
            throw new Errors_1.ValidationError("Correo inválido.");
        if (!(0, Validators_1.validarPassword)(contraseña))
            throw new Errors_1.ValidationError("Contraseña inválida (mínimo 6 caracteres).");
        const existente = await this.usuarioRepo.findByEmail(correo);
        if (existente)
            throw new Errors_1.ValidationError("El correo ya está registrado.");
        const usuario = new Usuario_1.Usuario((0, uuid_1.v4)(), nombre.trim(), correo.trim().toLowerCase(), this.hashFn(contraseña), "usuario");
        await this.usuarioRepo.create(usuario);
        return usuario;
    }
    // main.ts usa 'login'
    async login(correo, contraseña) {
        if (!(0, Validators_1.validarCorreo)(correo))
            throw new Errors_1.ValidationError("Correo inválido.");
        if (!(0, Validators_1.validarPassword)(contraseña))
            throw new Errors_1.ValidationError("Contraseña inválida.");
        const u = await this.usuarioRepo.findByEmail(correo);
        if (!u)
            throw new Errors_1.AuthError("Credenciales inválidas.");
        const ok = this.compareFn(contraseña, u.contraseña);
        if (!ok)
            throw new Errors_1.AuthError("Credenciales inválidas.");
        return u;
    }
    // método opcional para obtener todos los usuarios (si se necesita)
    async listarUsuarios() {
        return this.usuarioRepo.list();
    }
}
exports.AuthService = AuthService;
