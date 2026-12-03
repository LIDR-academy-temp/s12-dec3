---
name: frontend-feature
description: Procedimiento obligatorio para cualquier pieza de interfaz nueva de FlowSync. Explora el encargo y el catálogo, propone un plan con el origen de cada parte y la lista de estados con su historia, y se para a esperar aprobación. Después escribe las historias con el subagente story-writer y el test e2e de Playwright, comprueba el rojo con make test-ui y make test-web, los congela por su huella, construye con el subagente ui-implementer hasta el verde y cierra con lint, build, commit y pull request. Usar siempre que se cree una pieza de interfaz, aunque nadie lo pida.
---
# Una pieza de interfaz, de encargo a pull request

El orden no se cambia: **explorar → plan → (aprobación) → historias y e2e → rojo → congelar → construir → verde → huella intacta → cierre**.

Rutas: `make` desde la **raíz**; `npm`, `npx` y Storybook, desde **`frontend/`**.

## 0. Antes de empezar

- Rama: la de `CLAUDE.md` («Reglas de proceso»). En `main` o en una `sN/*`, crea `feat/<slug>`. En una rama de trabajo, sigues en ella.
- `git status --short`, y apunta lo que ya estaba sin commitear: no es de esta tarea.

## 1. Explorar

- El encargo entero. Si la pieza pertenece a una capability, también su Requirement en `openspec/specs/`.
- El catálogo: invoca `/component-docs` y `/write-stories` (sección «Storybook» de `CLAUDE.md`) y sigue lo que impriman, **antes de editar nada**. Lee además `frontend/src/components/ui/`: una pieza sin historias no sale en `docs list`.
- Dónde se va a usar: la pantalla, los componentes vecinos y los datos que recibe (`src/lib/types.ts`, `src/lib/api.ts`).

## 2. Plan, y PARA

Presenta:

**La pieza**: ruta del archivo, nombre de las exportaciones y props. Es el contrato que fijan las historias y que la construcción respeta.

**De dónde sale cada parte:**

| Parte | Origen: catálogo / CLI / nueva y declarada | Detalle (componente, comando o porqué) |
|---|---|---|

**Los estados**, cada uno con su historia:

| Estado | Historia | Qué se ve | Interacción y qué afirma (o «sin comportamiento») |
|---|---|---|---|

Piensa al menos en: variantes y tamaños reales, vacío, cargando, error, deshabilitado, inválido y texto que no cabe en una línea. El que no aplique, se dice.

**El recorrido e2e**, obligatorio en toda pieza:

| Test | Archivo en `frontend/e2e/` | Pasos de la persona | Qué afirma de la pieza |
|---|---|---|---|

Si la pieza no se ve en ninguna pantalla, dilo y pregunta dónde va: sin pantalla no hay recorrido y la tarea no se da por cerrada sin esa decisión.

Debajo: los estados que necesitan red (ver «Lo aprendido»), las decisiones abiertas, lo que queda fuera y la rama base del PR.

**Detente aquí y espera la aprobación explícita.** Ni subagentes ni archivos antes. Si piden cambios, rehaz el plan y vuelve a parar.

## 3. Historias: subagente `story-writer`

En primer plano. Pásale el encargo, el plan aprobado entero y la salida de `storybook skills write-stories` (no tiene terminal).

Al volver, lee los archivos tú: una historia por estado del plan, `play` donde hay comportamiento, todo en `args`, nada de red ni de reloj. Comprueba con `git status --short` que **solo** ha escrito `*.stories.tsx`. Desde `frontend/`: `npx prettier --check` sobre ellos y `npm run lint`. El formato se arregla ahora: después ya no se pueden tocar.

### 3.1 El test e2e

**Siempre**, y lo escribes tú, antes de que exista la implementación. En `frontend/e2e/<pieza>.spec.ts`:

- al menos un recorrido en el que una persona usa la pantalla donde vive la pieza y afirma algo que solo pasa con ella;
- los estados siguen comprobándose en las historias: el e2e no los repite uno a uno;
- localiza por rótulo, texto o papel, nunca por clase CSS ni por la estructura del árbol; sin esperas de tiempo fijo;
- crea sus propios datos, distintos en cada ejecución (correo en `example.com` con `randomUUID()`);
- la dirección base sale de `playwright.config.ts`.

Mira `registro-y-primera-tarea.spec.ts` como guía. Los tests e2e que ya existen no se reescriben.

## 4. Comprueba el rojo

`make test-ui` desde la raíz.

- Las historias nuevas **fallan, y por el motivo esperado**. Enseña cuál es.
- Si la pieza no existe, el fichero entero falla al importarla. Es el rojo esperado, pero solo demuestra que falta el módulo: revisa a mano que cada `play` afirma algo.
- Si la pieza ya existe, cada historia nueva tiene que fallar en su afirmación. **Si alguna nace en verde, para y dilo**; vuelve a `story-writer`.
- Las historias que ya existían siguen en verde. Si alguna estaba en rojo antes, apúntalo.

Después, `make test-web`. Necesita la aplicación levantada (`make start`) y la base de desarrollo migrada; si no responde, pide que la arranquen y espera. El test nuevo **falla en la afirmación sobre la pieza**, no por la conexión ni en un paso anterior. Los demás, en verde.

## 5. Congela las historias y el e2e

```bash
git add <cada *.stories.tsx y e2e/*.spec.ts nuevo o cambiado>
shasum <los mismos> | tee <scratchpad>/historias.sha
```

Enseña la huella en el chat.

## 6. Construcción: subagente `ui-implementer`

En primer plano, con el encargo, el plan aprobado, la lista de historias y tests e2e congelados y los cambios ajenos del paso 0.

**Disputas.** Si devuelve una, trasládala tal cual a quien aprobó el plan. Ni tú ni él cambiáis la historia ni el e2e. Si se acepta, la historia la corrige `story-writer` y el e2e lo corriges tú, y se repiten su rojo y la huella antes de seguir.

## 7. Verde y huella intacta

```bash
shasum -c <scratchpad>/historias.sha
git diff --stat -- '*.stories.tsx' frontend/e2e   # vacío: nada encima de lo congelado
git status --short frontend             # ninguna historia ni e2e fuera de lo congelado
make test-ui                            # tú, no solo el subagente
make test-web                           # con make start en marcha
```

Si la huella no cuadra, no se da por bueno aunque esté en verde: dilo y para.

Revisa también `git diff -- frontend/package.json frontend/package-lock.json frontend/src/index.css frontend/src/components/ui`.

## 8. Cierre

1. Desde `frontend/`: `npm run lint` y `npm run build`. Los dos limpios; un aviso que ya estaba se nombra como tal.
2. Commit con la skill `/commit` (historias, e2e, pieza y lo que el CLI haya dejado), en la rama `feat/…`. Prepara los ficheros **por su nombre**, nunca `git add -A`.
3. `git push` (corre el `pre-push` si está instalado) y `gh pr create` contra la base del plan, con la descripción completa en el cuerpo: origen de cada parte, tabla de estados, recorrido e2e con su resultado, dependencias nuevas y disputas. Si la rama ya tiene PR, el push basta: actualiza su descripción.
4. El `adversarial-reviewer` sobre el PR, una sola vez y lo último, como dice `CLAUDE.md`.
5. Responde con la URL del PR y la línea «Use the /ui-review skill to see the changed components in Storybook».

## Lo aprendido haciéndolo

**El CLI de shadcn** (del historial del repo)
- Ha colado **un paquete `cn` nuevo y un `import` de `"cn"`** en el componente generado, más de una vez. Se deshace la dependencia y el import va a `@/lib/utils`.
- El `Progress` generado no pasa `value` al elemento raíz: los atributos `aria-value*` los pone quien lo usa.
- El hook de colores no ve lo que escribe el CLI.

**Storybook y sus comprobaciones**
- El proxy de comandos puede reescribir `npx storybook …` como `npm run storybook` (`too many arguments for 'dev'`). Usa `./node_modules/.bin/storybook`.
- `preview.tsx` tiene que importar `../src/index.css`, o las piezas se ven sin Tailwind ni tokens.
- **La accesibilidad no hace fallar `make test-ui`** con la configuración actual. En modo estricto (`a11y: { test: 'error' }`), la descripción de `Alert destructive` daba 4,49:1 de contraste frente a 4,5:1. Un verde no significa accesible.
- `AlertTitle` corta a una línea (`line-clamp-1`): el texto largo se comprueba en la descripción.
- Sin MSW en el proyecto, no se falsea la red: un componente que pide datos al pintarse no tiene historia. Saca la presentación a una pieza que reciba datos, o declara el estado como no cubierto.
- Los estados de un componente se comprueban en sus historias; el e2e comprueba la pieza usada en su pantalla.
- `make test-web` necesita `make start` en marcha y deja datos en la base de desarrollo. El `pre-push` no lo corre.

**Instalaciones y ficheros**
- `npm install` reordena las dependencias de `package.json`: lee el diff antes de darlo por un cambio real.
- Un instalador puede dejar dependencias en `"latest"`: fíjalas.
- Los instaladores traen componentes e historias de ejemplo, y ficheros de estado local de herramientas (`.serena/`, `.claude/.headroom_wrap_*`). Un `git add -A` ya los subió una vez.
- El `pre-push` comprueba el directorio de trabajo, no los commits que envía.
- Si editas por sustitución un fichero que se acaba de formatear, **comprueba que el cambio ha entrado**: una que no coincidió se dio por hecha.
