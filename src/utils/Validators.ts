
import { ValidationError } from "./Errors";

export const validarCorreo = (correo: string): boolean => {
  if (!correo || typeof correo !== "string") return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(correo);
};

export const validarPassword = (pwd: string): boolean => {
  if (!pwd || typeof pwd !== "string") return false;
  return pwd.length >= 6;
};

export const validarTexto = (txt: string, campo = "campo"): void => {
  if (!txt || typeof txt !== "string" || txt.trim().length === 0) {
    throw new ValidationError(`${campo} es obligatorio y no puede estar vacío.`);
  }
};
