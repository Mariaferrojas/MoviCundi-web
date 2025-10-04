"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prompts_1 = require("@inquirer/prompts");
const UsuarioRepo_1 = require("../repositories/UsuarioRepo");
const RutaRepo_1 = require("../repositories/RutaRepo");
const InMemoryRepo_1 = require("../repositories/InMemoryRepo");
const AuthService_1 = require("../services/AuthService");
const RutaService_1 = require("../services/RutaService");
const ReporteService_1 = require("../services/ReporteService");
async function runCli() {
    const usuarioRepo = new UsuarioRepo_1.UsuarioRepo();
    const rutaRepo = new RutaRepo_1.RutaRepo();
    const reporteRepo = new InMemoryRepo_1.InMemoryRepo();
    const authService = new AuthService_1.AuthService(usuarioRepo);
    const rutaService = new RutaService_1.RutaService(rutaRepo);
    const reporteService = new ReporteService_1.ReporteService(reporteRepo, usuarioRepo, rutaRepo);
    let running = true;
    let usuarioAutenticado = null;
    while (running) {
        try {
            const action = await (0, prompts_1.select)({
                message: '==Bienvenido a MoviCundi==',
                choices: [
                    { value: 'crear-reporte', name: '📍Crear reporte' },
                    { value: 'listar-reportes', name: '📋Ver reportes' },
                    { value: 'crear-usuario', name: '👤Crear usuario' },
                    { value: 'listar-usuarios', name: '👥 Ver usuarios' },
                    { value: 'iniciar-sesion', name: '🔐 Iniciar sesión' },
                    { value: 'crear-ruta', name: '🛣️ Crear ruta' },
                    { value: 'exportar', name: 'Exportar reportes(JSON + CSV) y salir' },
                    { value: 'salir', name: '🚪Salir sin exportar' },
                ]
            });
            switch (action) {
                case 'crear-reporte': {
                    if (!usuarioAutenticado) {
                        console.log('❌ Debes iniciar sesión para crear un reporte.');
                        break;
                    }
                    const rutaNombre = await (0, prompts_1.input)({
                        message: 'Ingrese el nombre de la ruta:',
                    });
                    //buscar o crear ruta
                    let ruta = await rutaRepo.findbyName(rutaNombre);
                    if (!ruta)
                        ruta = await rutaService.crear(rutaNombre);
                    const descripcion = await (0, prompts_1.input)({
                        message: 'Descripcion:',
                    });
                    const estado = await (0, prompts_1.select)({
                        message: 'Estado:',
                        choices: [
                            { value: 'fluido', name: 'Fluido' },
                            { value: 'lento', name: 'Lento' },
                            { value: 'detenido', name: 'Detenido' },
                            { value: 'cerrado', name: 'Cerrado' },
                        ]
                    });
                    const rep = await reporteService.crearReporte({
                        autorId: usuarioAutenticado.id,
                        rutaId: ruta.id,
                        descripcion,
                        estado,
                        fuente: 'usuario'
                    });
                    console.log('✅ Reporte creado:');
                    console.table([rep.toDTO()]);
                    break;
                }
                case 'listar-reportes': {
                    const rows = await reporteService.listar();
                    const table = rows.map((r, i) => ({
                        '#': i + 1,
                        Ruta: r.rutaId,
                        Descripcion: r.descripcion,
                        Estado: r.estado,
                        Autor: r.autorId.slice(0, 8) + '...',
                        Fecha: r.creadoEn.split('T')[0],
                        Hora: r.creadoEn.split('T')[1].split('.')[0],
                    }));
                    console.table(table);
                    break;
                }
                case 'crear-usuario': {
                    const nombre = await (0, prompts_1.input)({ message: 'Nombre:' });
                    const correo = await (0, prompts_1.input)({ message: 'Correo:' });
                    const contraseña = await (0, prompts_1.input)({ message: 'Contraseña:' });
                    const u = await authService.registrar(nombre, correo, contraseña);
                    console.log('✅ Usuario creado', { id: u.id, nombre: u.nombre, correo: u.correo });
                    break;
                }
                case 'listar-usuarios': {
                    const usuarios = await usuarioRepo.list();
                    console.table(usuarios.map((u, i) => ({ '#': i + 1, Nombre: u.nombre, Correo: u.correo, Rol: u.rol })));
                    break;
                }
                case 'iniciar-sesion': {
                    const correo = await (0, prompts_1.input)({ message: 'Correo:' });
                    const contraseña = await (0, prompts_1.input)({ message: 'Contraseña:' });
                    const u = await authService.login(correo, contraseña);
                    usuarioAutenticado = u;
                    console.log('✅ Sesión iniciada', { id: u.id, nombre: u.nombre, correo: u.correo });
                    break;
                }
                case 'crear-ruta': {
                    const nombre = await (0, prompts_1.input)({
                        message: 'Nombre de la ruta:'
                    });
                    const r = await rutaService.crear(nombre);
                    console.log('✅ Ruta creada', r.toDTO());
                    break;
                }
                case 'exportar': {
                    await reporteService.exportarJSON();
                    await reporteService.exportarCSV();
                    running = false;
                    console.log('✅ Reportes exportados. Saliendo...');
                    break;
                }
                case 'salir': {
                    running = false;
                    console.log('👋 ¡Chao con Adios!');
                    break;
                }
                default:
                    console.log('❌ Acción no reconocida.');
                    break;
            }
        }
        catch (error) {
            console.error('❌ Ocurrió un error:', error.name, '-', error.message);
        }
    }
}
if (require.main === module) {
    runCli().catch(error => {
        console.error('❌ Error al ejecutar:', error);
        process.exit(1);
    });
}
