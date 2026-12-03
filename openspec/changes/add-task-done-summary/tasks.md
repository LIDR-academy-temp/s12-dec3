## 1. Los datos del resumen

- [x] 1.1 En `tasks-page.tsx`, añadir `teamStatuses` y `ownStatuses` y derivar de su superposición `total` y `done` (decisión 2)
- [x] 1.2 En el efecto de carga, tras recibir la lista, resolver los dos alcances reutilizando la propia lista cuando coincida con uno de ellos y pidiendo solo los que falten, con el mismo `cancelled` (decisión 3). Con filtro inválido no se pide nada
- [x] 1.3 Si alguna de esas consultas falla, dejar el resumen en `null` sin tocar `loadError` ni la lista
- [x] 1.4 Al crear una tarea, añadir su id con su estado al resumen
- [x] 1.5 Al cambiar un estado, escribir el nuevo en el resumen a la vez que en la lista. En el rollback, volver a escribir el anterior

## 2. Una sola consulta de lo hecho

- [x] 2.1 Quitar `doneCount` y su consulta suelta. Hacer que el final «no queda nada pendiente ni en curso» lea `done` del resumen y conserve el mismo indicador de carga y el mismo botón «Ver las hechas» (decisión 4)
- [x] 2.2 Conservar el comportamiento previo ante un fallo de esa consulta (bienvenida del espacio vacío), sin arreglarlo en este change

## 3. La barra de progreso

- [x] 3.1 Añadir `Progress` de shadcn y crear `src/components/task-progress.tsx` con recuento (singular para 1), porcentaje y barra accesible (decisión 7)
- [x] 3.2 Calcular el porcentaje con el redondeo que reserva 0 % y 100 % para «ninguna» y «todas», y formatearlo con `Intl.NumberFormat('es-ES', { style: 'percent' })` (decisión 6)
- [x] 3.3 Pintarla justo encima del `<ul>`, solo cuando hay filas visibles y el resumen está resuelto (decisión 5)

## 4. Verificación

- [x] 4.1 `npm run build` y `npm run lint` en verde en `frontend/`
- [x] 4.2 Con `make seed`, comprobar a mano que el número coincide con lo que hay en la base: abiertas en la vista por defecto más hechas en el filtro «Hecho»
- [x] 4.3 Recorrer a mano cada escenario del delta: el mismo número en los cuatro filtros, ninguna línea en los cuatro finales sin filas, marcar y desmarcar «Hecho», un rollback (por ejemplo con el backend parado), crear una tarea y mandar otra a la papelera
- [x] 4.4 Comprobar los extremos del redondeo calculando con valores fijos en la consola (1/300 y 299/300)
- [x] 4.5 Confirmar en la pestaña de red que la vista por defecto pide un alcance más que antes, y no la consulta suelta de `doneCount` además
