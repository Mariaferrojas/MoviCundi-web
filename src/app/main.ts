import { select, input } from '@inquirer/prompts';
import { UsuarioRepo } from '../repositories/UsuarioRepo';
import { RutaRepo } from '../repositories/RutaRepo';
import { InMemoryRepo } from '../repositories/InMemoryRepo';
import { AuthService } from '../services/AuthService';
import { RutaService } from '../services/RutaService';
import { ReporteService } from '../services/ReporteService';
import { Usuario } from '../domain/Usuario';
import { v4 as uuidv4 } from 'uuid';

async function runCli() {
    const usuarioRepo = new UsuarioRepo();
    const rutaRepo = new RutaRepo();
    const reporteRepo = new InMemoryRepo<any>();
    const authService = new AuthService(usuarioRepo);
    const rutaService = new RutaService(rutaRepo);
    const reporteService = new ReporteService(reporteRepo, usuarioRepo, rutaRepo);

    let running = true;
    let usuarioAutenticado: Usuario | null = null;
    while (running) {
        try {
            const action = await select({
                message: '==Bienvenido a MoviCundi==',
                choices: [
                    { value: 'crear-reporte', name: '📍Crear reporte' },
                    { value: 'listar-reportes', name: '📋Ver reportes' },
                    { value: 'crear-usuario', name: '👤Crear usuario' },
                    { value: 'listar-usuarios', name: '👥 Ver usuarios' },
                    { value: 'iniciar-sesion', name: '🔐 Iniciar sesión' },
                    { value: 'crear-ruta', name: '🛣️ Crear ruta' },
                    { value: 'exportar', name: '📩 Exportar reportes(JSON + CSV) y salir' },
                    { value: 'salir', name: '🚪Salir sin exportar' },
                ]
            });
            switch (action) {
                case 'crear-reporte': {
                    if (!usuarioAutenticado) {
                        console.log('❌ Debes iniciar sesión para crear un reporte.');
                        break;
                    }
                    const rutaNombre = await input({
                        message: 'Ingrese el nombre de la ruta:',
                    });
                    //buscar o crear ruta
                    let ruta = await rutaRepo.findbyName(rutaNombre);
                    if (!ruta) ruta = await rutaService.crear(rutaNombre);
                    const descripcion = await input({
                        message: 'Descripcion:',
                    });
                    const estado = await select({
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
                    const table = rows.map((r: any, i: number) => ({
                        '#': i + 1,
                        Ruta: r.rutaId,
                        Descripcion: r.descripcion,
                        Estado: r.estado,
                        Autor: (r.autorId as string).slice(0, 8) + '...',
                        Fecha: r.creadoEn.split('T')[0],
                        Hora: r.creadoEn.split('T')[1].split('.')[0],
                    }));
                    console.table(table);
                    break;
                }
                case 'crear-usuario': {
                    const nombre = await input({ message: 'Nombre:' });
                    const correo = await input({ message: 'Correo:' });
                    const contraseña = await input({ message: 'Contraseña:' });
                    const u = await authService.registrar(nombre, correo, contraseña);
                    console.log('✅ Usuario creado', { id: u.id, nombre: u.nombre, correo: u.correo });
                    break;
                }
                case 'listar-usuarios': {
                    const usuarios = await usuarioRepo.list();
                    console.table(usuarios.map((u: Usuario, i: number) => ({ '#': i + 1, Nombre: u.nombre, Correo: u.correo, Rol: u.rol })));
                    break;
                }
                case 'iniciar-sesion': {
                    const correo = await input({ message: 'Correo:' });
                    const contraseña = await input({ message: 'Contraseña:' });
                    const u = await authService.login(correo, contraseña);
                    usuarioAutenticado = u;
                    console.log('✅ Sesión iniciada', { id: u.id, nombre: u.nombre, correo: u.correo });
                    break;
                }
                case 'crear-ruta': {
                    const nombre = await input({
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
        } catch (error) {
            console.error('❌ Ocurrió un error:', (error as Error).name, '-', (error as Error).message);
        }
    }
}

if(require.main === module) {
    runCli().catch(error => {
        console.error('❌ Error al ejecutar:', error);
        process.exit(1);
    });
}