"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validarTexto = exports.validarPassword = exports.validarCorreo = void 0;
// src/utils/Validators.ts
const Errors_1 = require("./Errors");
const validarCorreo = (correo) => {
    if (!correo || typeof correo !== "string")
        return false;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(correo);
};
exports.validarCorreo = validarCorreo;
const validarPassword = (pwd) => {
    if (!pwd || typeof pwd !== "string")
        return false;
    return pwd.length >= 6;
};
exports.validarPassword = validarPassword;
const validarTexto = (txt, campo = "campo") => {
    if (!txt || typeof txt !== "string" || txt.trim().length === 0) {
        throw new Errors_1.ValidationError(`${campo} es obligatorio y no puede estar vacío.`);
    }
};
exports.validarTexto = validarTexto;
