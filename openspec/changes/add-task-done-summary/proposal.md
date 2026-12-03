## Why

La lista del equipo responde «¿en qué anda cada uno?», pero no «¿cuánto llevamos?». La vista por defecto deja fuera lo hecho a propósito, así que el avance solo se puede estimar contando a mano entre dos filtros. Queremos que la pantalla de tareas lo diga en una línea, encima del listado: cuántas tareas del equipo están ya en «Hecho» y qué porcentaje del total suponen.

## What Changes

- **Una barra de progreso encima del listado** en la pantalla de tareas, con el recuento y el porcentaje: «12 de 47 hechas · 26 %».
- **La base es todo el equipo, no solo las filas a la vista.** La lista nunca mezcla hechas con no hechas: el servidor acota, y la vista por defecto solo trae «Pendiente» y «En curso». Calculada sobre las filas visibles, la proporción daría siempre 0 % o 100 % según el filtro. Por eso el total son las tareas vivas de los tres estados y el recuento son las que están en `done`, y el número es el mismo con cualquier filtro. Lo decidió quien encarga el cambio.
- **No aparece cuando no hay ninguna fila a la vista**: espacio vacío, vista por defecto sin nada abierto, filtro válido sin resultados o filtro inválido. Esos finales ya tienen su propio mensaje.
- **Sigue a las acciones propias sin recargar.** Marcar una tarea como hecha o deshacerlo mueve el recuento al momento, y si el cambio falla vuelve atrás. Crear una tarea suma una al total.
- **Solo frontend.** Los números salen de `GET /api/v1/tasks`, el mismo endpoint de siempre, pedido con los alcances que ya existen: sin filtro (pendientes y en curso) y `?status=done`. No hay endpoint nuevo, ni cambio de contrato, ni migración.
- **Una sola consulta de lo hecho.** El final «No queda nada pendiente ni en curso» ya pedía aparte las tareas hechas para contarlas. Pasa a leer ese mismo dato, así que la pantalla no pide dos veces lo mismo.

### Fuera de alcance

- **No es una lista viva.** Igual que el resto de la pantalla, el número solo se recompone con lo que hace quien mira, o al volver a cargar la lista. Lo que muevan otras personas mientras tanto no se ve.
- **Sin desglose por persona** ni por ningún otro criterio. Es un dato del equipo, y no abre una vista de tareas rival ni una señal de actividad individual.
- **Sin endpoint de estadísticas.** Si la lista dejara de llegar entera (paginación), habría que llevar el recuento al servidor. Hoy la spec garantiza que llega entera.
- **Sin más gráficos** que la barra. Se pidió al aplicar el cambio; la propuesta inicial era solo texto.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `tasks`: se añade un requisito de interfaz para la línea de avance del equipo en la pantalla de la lista. Ningún requisito existente cambia de texto.

## Impact

**Frontend.** `src/pages/tasks-page.tsx`: carga de los dos alcances, estado del resumen y su actualización con las acciones propias. Sustituye a la consulta suelta de `doneCount`. Un componente nuevo en `src/components/` que pinta la línea con piezas y tokens del catálogo. `src/lib/api.ts` no cambia, porque `listTasks` ya acepta el estado.

**Backend.** Nada. Tampoco cambian el OpenAPI, `.adonisjs/` ni el README de la capability, porque no se toca ninguna ruta, controlador, validador ni transformer.

**Coste.** Cada carga de la lista pide como mucho dos alcances más de los que ya pedía: uno en la vista por defecto y en «Hecho», y dos en «Pendiente» y «En curso». Son las mismas consultas que la lista y llegan sin paginar.

**Riesgos.**

- El total suma dos respuestas pedidas por separado. Si alguien cambia una tarea entre las dos, el número puede quedar desfasado en una unidad hasta la siguiente carga. Se acepta, por coherencia con que la pantalla no es viva.
- Sin runner de tests en el frontend, la verificación es manual, igual que en el resto de la pantalla.
