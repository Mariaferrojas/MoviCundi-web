
import { UsuarioRepo } from "../repositories/UsuarioRepo";
import { Usuario } from "../domain/Usuario";
import { ValidationError, AuthError } from "../utils/Errors";
import { validarCorreo, validarPassword, validarTexto } from "../utils/Validators";
import { v4 as uuidv4 } from "uuid";


 
export class AuthService {
  constructor(
    private readonly usuarioRepo: UsuarioRepo,
    private readonly hashFn: (raw: string) => string = (s) => s,
    private readonly compareFn: (raw: string, hashed: string) => boolean = (r, h) => r === h
  ) {}

  
  async registrar(nombre: string, correo: string, contraseña: string): Promise<Usuario> {
    validarTexto(nombre, "nombre");
    if (!validarCorreo(correo)) throw new ValidationError("Correo inválido.");
    if (!validarPassword(contraseña)) throw new ValidationError("Contraseña inválida (mínimo 6 caracteres).");

    const existente = await this.usuarioRepo.findByEmail(correo);
    if (existente) throw new ValidationError("El correo ya está registrado.");

    const usuario = new Usuario(uuidv4(), nombre.trim(), correo.trim().toLowerCase(), this.hashFn(contraseña), "usuario");
    await this.usuarioRepo.create(usuario);
    return usuario;
  }

  async login(correo: string, contraseña: string): Promise<Usuario> {
    if (!validarCorreo(correo)) throw new ValidationError("Correo inválido.");
    if (!validarPassword(contraseña)) throw new ValidationError("Contraseña inválida.");

    const u = await this.usuarioRepo.findByEmail(correo);
    if (!u) throw new AuthError("Credenciales inválidas.");

    const ok = this.compareFn(contraseña, u.contraseña);
    if (!ok) throw new AuthError("Credenciales inválidas.");
    return u;
  }

  async listarUsuarios(): Promise<Usuario[]> {
    return this.usuarioRepo.list();
  }
}
