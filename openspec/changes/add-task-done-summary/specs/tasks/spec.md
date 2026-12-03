## ADDED Requirements

### Requirement: Cuánto del trabajo del equipo está hecho

La interfaz SHALL mostrar en la pantalla de la lista, encima de las filas, cuántas tareas del equipo están en estado «Hecho» y qué porcentaje del total suponen, con una barra de progreso que represente ese porcentaje y anuncie su valor a las tecnologías de apoyo. El total SHALL ser el de las tareas vivas del espacio en los tres estados, sin contar las de la papelera, y SHALL ser el mismo con cualquier filtro aplicado. La línea NO SHALL mostrarse cuando la lista no tenga ninguna fila a la vista, ni antes de conocer los dos números, ni si no se han podido obtener. En ningún caso SHALL mostrar un número a medio calcular ni impedir que se vea la lista. Los números SHALL salir de la lista de tareas que la API ya ofrece, sin ninguna consulta nueva en el servidor.

#### Scenario: Con tareas a la vista

- **WHEN** se mira la vista por defecto en un espacio con 47 tareas vivas, de las que 12 están hechas
- **THEN** encima de las filas se lee que hay 12 hechas de 47 y que son el 26 %

#### Scenario: El filtro cambia las filas, no el número

- **WHEN** en ese mismo espacio se acota la lista por «Pendiente», por «En curso» o por «Hecho»
- **THEN** la línea sigue diciendo 12 de 47 y 26 %, aunque las filas a la vista sean otras

#### Scenario: Sin filas no hay línea

- **WHEN** la lista no muestra ninguna fila, sea porque el espacio está vacío, porque no queda nada pendiente ni en curso, porque el filtro válido no encuentra ninguna tarea o porque el filtro pedido no existe
- **THEN** no aparece la línea de avance, y se ve solo el mensaje propio de ese caso

#### Scenario: Marcar como hecho se nota al momento

- **WHEN** se marca una tarea como «Hecho» desde su fila
- **THEN** el recuento y el porcentaje suben en ese mismo instante, sin recargar la página

#### Scenario: Un cambio que no cuaja no deja rastro

- **WHEN** se cambia el estado de una tarea y el servidor rechaza el cambio
- **THEN** el recuento y el porcentaje vuelven a los que había antes del intento

#### Scenario: Crear suma al total

- **WHEN** se crea una tarea desde la lista
- **THEN** el total crece en una y el recuento de hechas no cambia

#### Scenario: Lo de la papelera no cuenta

- **WHEN** hay tareas en la papelera
- **THEN** no entran ni en el total ni en el recuento de hechas

#### Scenario: El porcentaje no exagera en ningún sentido

- **WHEN** hay 1 tarea hecha de 300, o 299 hechas de 300
- **THEN** el porcentaje no se muestra como 0 % en el primer caso ni como 100 % en el segundo: solo se lee 0 % sin ninguna hecha y 100 % con todas hechas

#### Scenario: Si no se puede calcular, la lista sigue

- **WHEN** la lista carga pero falla alguna de las consultas que dan los números
- **THEN** la lista se ve con normalidad, y la línea de avance no aparece en lugar de enseñar un dato incompleto

#### Scenario: Es del equipo, no de nadie en concreto

- **WHEN** se mira la línea de avance
- **THEN** da un único dato del equipo entero, sin desglose por responsable ni forma de convertirla en una lista de tareas
