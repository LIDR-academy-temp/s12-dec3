## Context

Ver `proposal.md` — Why.

Así está hoy `src/pages/tasks-page.tsx`:

- La lista se pide al servidor ya acotada: `listTasks(token, status?)`. Sin estado llega la vista por defecto (`pending` e `in_progress`), con estado llega solo ese.
- La pantalla vuelve a aplicar el mismo predicado al pintar (`matchesFilter`), para que un cambio de estado saque la fila al instante.
- El cambio de estado es optimista y se revierte si el servidor lo rechaza.
- Solo en la vista por defecto vacía se lanza una segunda consulta, `listTasks(token, 'done')`, para guardar `doneCount` y distinguir «no queda nada abierto» de «el espacio está vacío».

Ningún alcance de la API devuelve las tareas hechas junto con las demás, y la spec viva lo prohíbe (*Una sola lista compartida del espacio*). Por eso el total del equipo tiene que salir de sumar dos alcances en el cliente.

No hay runner de tests en el frontend.

## Goals / Non-Goals

**Goals:**

- Mostrar «X de Y hechas», el porcentaje y una barra del equipo entero encima del listado, con el mismo número en cualquier filtro.
- Que las acciones propias lo muevan al momento y que un rollback lo devuelva exactamente a lo que había.
- No sumar una segunda fuente de verdad del número de tareas hechas: el final «no queda nada abierto» lee el mismo dato.

**Non-Goals:**

- Lista viva, desglose por persona y endpoint de estadísticas.
- Cambiar cómo se pide o se pinta la lista.

## Decisions

### 1. Base del cálculo: todas las tareas vivas del equipo

Y es la suma de la vista por defecto (`pending` + `in_progress`) y de `?status=done`. X es el tamaño de la segunda. Las tareas de la papelera no salen en ningún alcance de la lista, así que quedan fuera sin hacer nada más.

**Alternativa descartada:** calcular sobre las filas visibles. Como la lista nunca mezcla estados, saldría siempre 0 % o 100 % según el filtro. Lo eligió quien encarga el cambio.

**No se crea un alcance «todas».** Sumar dos respuestas en el cliente para dar un recuento no es devolver una lista mezclada, así que el requisito vivo que lo prohíbe sigue intacto.

### 2. El resumen guarda el estado por tarea, no dos contadores

Tres mapas `id → estado`: `teamStatuses`, lo que dio el servidor (`undefined` mientras se pide, `null` si falla); `ownStatuses`, lo propio que el servidor ya ha confirmado desde la carga; y `pendingChanges`, los cambios en vuelo (sustituye a `pendingIds`). Los números salen de superponerlos en ese orden.

Un cambio en vuelo solo sobrescribe ids ya contados y sobrevive a un cambio de filtro. Si falla se quita y no queda rastro: no puede meter en el total una tarea que otra persona haya mandado a la papelera. Lo confirmado va aparte para que una respuesta del resumen pedida antes no lo pise.

Si el resumen falla y la vista se queda vacía porque se ha marcado algo como hecho, se dice que no queda nada abierto sin dar ninguna cifra.

**Alternativa descartada:** dos contadores con `±1`: el rollback tiene que reproducir la transición inversa y un duplicado descuadra el número sin que nada lo note.

### 3. Se cargan en el mismo efecto que la lista, reutilizando lo que la lista ya trae

Tras cargar la lista, el mismo efecto resuelve los dos alcances del resumen:

- Vista por defecto: el abierto es la propia lista; se pide `done`.
- Filtro «Hecho»: `done` es la propia lista; se pide la vista por defecto.
- Filtro «Pendiente» o «En curso»: se piden los dos.
- Filtro inválido: no se pide nada, porque no hay filas.

```ts
const [open, done] = await Promise.all([
  statusParam ? api.listTasks(token) : loaded,
  statusParam === 'done' ? loaded : api.listTasks(token, 'done'),
])
```

Recargar con cada cambio de filtro mantiene el resumen tan fresco como las filas que se ven, sin inventar un ciclo de vida distinto. Se respeta el mismo `cancelled` del efecto.

La lista se pinta en cuanto llega. El resumen no la bloquea: aparece cuando tiene los dos números.

### 4. `doneCount` desaparece: el final «no queda nada abierto» lee el resumen

Hoy `doneCount` sale de una consulta suelta que solo se lanza con la vista por defecto vacía. Pasa a ser X del resumen, que en ese caso ya se ha pedido por la decisión 3. El comportamiento visible no cambia:

- Se sigue esperando con el mismo indicador de carga.
- Se sigue mostrando cuántas hechas hay y el botón «Ver las hechas».

Si la consulta falla, hoy se trata como 0 (`.catch(() => [])`) y se muestra la bienvenida del espacio vacío. **Se mantiene igual** para no cambiar ese requisito en este change. El riesgo queda anotado abajo.

### 5. Cuándo se ve

Se ve solo si hay al menos una fila visible y el resumen está resuelto; mientras se calcula guarda su hueco, invisible, para que las filas no se desplacen. Así no aparece en ninguno de los cuatro finales sin filas, que ya tienen su mensaje. En el de «no queda nada abierto» daría además un 100 % redundante con lo que ese mensaje ya dice.

Si alguna consulta del resumen falla, se omite y no se avisa: la lista es lo importante, y un error añadido para un dato accesorio haría ruido.

### 6. Redondeo que no engaña

`Math.round(X / Y * 100)`, ajustado a 1 si X > 0 y el redondeo da 0, y a 99 si X < Y y el redondeo da 100. Así 0 % y 100 % se reservan para «ninguna» y «todas».

El texto se forma con `Intl.NumberFormat('es-ES', { style: 'percent' })` sobre el valor ya redondeado, para que el formato del porcentaje sea el del idioma de la pantalla. «1 hecha» va en singular.

### 7. Un componente propio, hecho con el catálogo

`src/components/task-progress.tsx` recibe `{ done, total }` y pinta recuento, porcentaje y el `Progress` de shadcn (añadido con la CLI) en una caja igual que la del listado, solo con tokens del tema. Va justo encima del `<ul>`.

La CLI genera `progress.tsx` importando `cn` de un paquete nuevo; se cambia por `@/lib/utils` y no se añaden dependencias. El componente generado no pasa `value` a Radix, así que `aria-valuenow` y `aria-valuetext` se dan desde `TaskProgress`.

Sin `aria-live`: repetiría lo que ya anuncia el aviso de la fila que sale de la vista.

## Risks / Trade-offs

- **Dos respuestas, un número.** Si otra persona cambia una tarea entre las dos consultas, Y o X pueden desviarse en una unidad hasta la siguiente carga. Se acepta: la pantalla no es viva y el resto de los datos se comportan igual.
- **Más consultas por carga.** Se pide uno o dos alcances más cada vez que se carga o se cambia de filtro. Con la lista sin paginar el coste crece con el número de tareas. Si llegara la paginación, el recuento tendría que ir al servidor, y la spec viva tendría que cambiar antes.
- **Error silencioso heredado (decisión 4).** Si la consulta de hechas falla con la vista por defecto vacía, se sigue enseñando la bienvenida del espacio vacío. Es comportamiento previo. Corregirlo cambia el requisito *El espacio sin tareas* y queda para otro change.
- **Sin tests automáticos.** Se verifica a mano recorriendo los escenarios del delta, más `npm run build` y `npm run lint`.
