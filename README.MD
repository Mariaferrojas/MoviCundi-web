# 🚍 MoviCundi

## 📌 Descripción del proyecto
MoviCundi es una aplicación desarrollada en **TypeScript** que busca apoyar la planificación eficiente de los desplazamientos diarios en la ciudad.  

El sistema permite gestionar:
- Registro e inicio de sesión de usuarios.  
- Creación y listado de reportes (ej. trancones, congestiones).  
- Administración de rutas de transporte.  
- Listado de usuarios registrados.  
- Exportación de reportes en **JSON** y **CSV**.  
- Opción de salir sin exportar.  

Este proyecto corresponde al **segundo trimestre** y se centra en el desarrollo de una **aplicación de consola (CLI)**.  

Adicionalmente, debido al tamaño del equipo (6 integrantes), se propone **extender el proyecto hacia un front-end web**, reutilizando la base del proyecto del primer trimestre, con el fin de mostrar una experiencia más completa de usuario.  

La plataforma surge de la necesidad de brindar a los usuarios una herramienta que les permita planificar de manera eficiente sus desplazamientos diarios. En muchas ciudades, los problemas de **congestión vehicular**, **demoras imprevistas** y la **falta de información en tiempo real** generan pérdida de tiempo, estrés y un impacto negativo en la productividad.  

Con **MoviCundi** se busca ofrecer un sistema accesible que muestre información actualizada sobre las rutas y el estado del tráfico.   De esta manera, los usuarios podrán tomar decisiones informadas, elegir alternativas más rápidas y optimizar sus recorridos.  

## 👥 Integrantes
1. Maria Fernanda Rojas Robayo
2. Aslhy Nicol Casteblanco Jimenez
3. Cielo Alexandra Rodríguez Pardo 
4. Sarah Sofía Castro Rodríguez 
5. Laura Juliana Orejuela Trujillo

## ⚙️ Instrucciones de instalación y uso

### Ejecución por consola (CLI)
#### 1. Clona este repositorio:
   ```bash
   git clone https://github.com/usuario/MoviCundi.git
   cd MoviCundi
   ```

#### 2. Instala las dependencias:

 ```bash
npm install
```

#### 3. Compila el proyecto:

 ```bash
npm run build
```
#### 4. Ejecuta la aplicación:

```bash
npm start
```

### Ejecución por página web (Front-End)
Basada en el proyecto del primer trimestre, permitirá a los usuarios interactuar con el sistema de manera visual, registrarse, iniciar sesión, crear reportes y consultar la información directamente desde un navegador web.

#### 1. Accede a la carpeta del frontend:

```bash
cd src/frontend
```
#### 2. Abre el archivo index.html en tu navegador.

Allí podrás:

* Registrarte.
* Iniciar sesión.
* Crear reportes de trancón.
* Listar usuarios registrados.
* Visualizar rutas.
* Exportar reportes en JSON o CSV.
<br><br>

## ## 🖥️ Ejemplos de ejecución

### 1. Menú principal (CLI)
Al ejecutar el programa se muestra el menú de opciones:

```bash
== Bienvenido a MoviCundi ==
❯ 📍Crear reporte
📋Ver reportes
👤Crear usuario
👥 Ver usuarios
🔐 Iniciar sesión
🛣️ Crear ruta
📩 Exportar reportes(JSON + CSV) y salir
🚪Salir sin exportar
```
---

### 2. Crear usuario
```bash
Nombre: Juan Pérez
Correo: juanperez@mail.com
Contraseña: ******
✅ Usuario creado { id: 'a1b2c3', nombre: 'Juan Pérez', correo: 'juanperez@mail.com' }
```

---

### 3. Iniciar sesión
```bash
Correo: juanperez@mail.com
Contraseña: ******
✅ Sesión iniciada { id: 'a1b2c3', nombre: 'Juan Pérez', correo: 'juanperez@mail.com' }
```
---

### 4. Crear reporte
```bash
Ingrese el nombre de la ruta: Autopista Norte
Descripcion: Trancón pesado en la entrada de la 170
Estado:
❯ Fluido
Lento
Detenido
Cerrado

✅ Reporte creado:
┌─────────┬──────────────────────┬──────────────────────────────┬───────────┐
│ (index) │ Ruta                 │ Descripcion                  │ Estado    │
├─────────┼──────────────────────┼──────────────────────────────┼───────────┤
│ 0       │ 'Autopista Norte'    │ 'Trancón pesado en la 170'   │ 'Detenido'│
└─────────┴──────────────────────┴──────────────────────────────┴───────────┘
```

---

### 5. Listar reportes
```bash
┌─────────┬──────────────────────┬──────────────────────────────┬───────────┬────────────┬───────────┐
│ #       │ Ruta                 │ Descripcion                  │ Estado    │ Fecha      │ Hora      │
├─────────┼──────────────────────┼──────────────────────────────┼───────────┼────────────┼───────────┤
│ 1       │ Autopista Norte      │ Trancón pesado en la 170     │ Detenido  │ 2025-09-29 │ 21:35:00  │
└─────────┴──────────────────────┴──────────────────────────────┴───────────┴────────────┴───────────┘
```

---

### 6. Listar usuarios
```bash
┌─────────┬───────────────┬─────────────────────┬────────────┐
│ #       │ Nombre        │ Correo              │ Rol        │
├─────────┼───────────────┼─────────────────────┼────────────┤
│ 1       │ Juan Pérez    │ juanperez@mail.com  │ user       │
│ 2       │ María López   │ maria@mail.com      │ user       │
└─────────┴───────────────┴─────────────────────┴────────────┘
```

---

### 7. Crear ruta

```bash
Nombre de la ruta: Calle 80
✅ Ruta creada { id: 'r123', nombre: 'Calle 80' }
```

---

### 8.  Exportar reportes
```bash
✅ Reportes exportados. Saliendo...
```

---

### 9. Salir sin exportar
```bash
👋 ¡Chao con Adios!
```
<br>

## 💻 Ejecución por página web (Front-End)

- Formulario de **registro e inicio de sesión**.  
- Opción para **crear reportes** indicando ruta, descripción y estado.  
- Vista de **tabla con reportes** registrados (similar al CLI, pero visual).  
- Listado de usuarios y rutas.  
- Botones para **exportar reportes en JSON y CSV**.