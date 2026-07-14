# Vanilla To-Do List

Aplicacion de lista de tareas refactorizada para aplicar principios SOLID y practicas de Clean Code sin cambiar la funcionalidad original.

## Funcionalidades

- Agregar tareas.
- Completar y reactivar tareas.
- Eliminar tareas.
- Filtrar por todas, activas y completadas.
- Ver estadisticas de tareas.
- Persistir tareas en `localStorage`.

## Estructura

```txt
src/
  constants/      Valores y estrategias de filtros.
  controllers/    Coordinacion entre UI y logica de negocio.
  services/       Gestion de tareas y persistencia.
  ui/             Renderizado y eventos del DOM.
  validators/     Reglas de validacion.
```

## Principios aplicados

- **SRP:** cada modulo tiene una sola responsabilidad: persistencia, reglas de negocio, renderizado, validacion o coordinacion.
- **OCP:** los filtros se definen como estrategias en `constants/filters.js`, por lo que se pueden agregar nuevos filtros sin modificar el servicio principal.
- **LSP:** `TaskService` trabaja con cualquier almacenamiento que implemente `getTasks` y `saveTasks`.
- **ISP:** los modulos exponen metodos pequenos y especificos, evitando una interfaz unica con responsabilidades mezcladas.
- **DIP:** `TaskService` recibe sus dependencias por inyeccion: almacenamiento, validacion y estrategias de filtrado.

## Clean Code

- Nombres descriptivos para clases, metodos y variables.
- Funciones pequenas y enfocadas.
- Eliminacion de duplicacion en filtros, renderizado y estadisticas.
- Manejo de errores al leer y escribir en `localStorage`.
- Renderizado seguro con `textContent` para el texto ingresado por el usuario.

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

## Verificar build

```bash
npm run build
```
