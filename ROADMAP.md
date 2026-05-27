# Football Strategy — Roadmap de Implementación

Plan de trabajo por fases para construir la aplicación táctica descrita en [README.md](README.md). El alcance del presente roadmap cubre desde el setup hasta un MVP completo con persistencia local. Las funcionalidades marcadas como "futuras" en el README quedan fuera del MVP y se listan al final como referencia.

> Cada fase incluye: **Objetivo**, **Entregables** (archivos/carpetas a crear), **Tareas accionables** y **Criterios de aceptación** para considerar la fase como cerrada.

---

## Tabla de Contenidos

1. [Fase 1 — Setup base y arquitectura de carpetas](#fase-1--setup-base-y-arquitectura-de-carpetas)
2. [Fase 2 — Modelo de datos y tipos](#fase-2--modelo-de-datos-y-tipos)
3. [Fase 3 — Store global con Zustand](#fase-3--store-global-con-zustand)
4. [Fase 4 — Cancha 2D (vista superior)](#fase-4--cancha-2d-vista-superior)
5. [Fase 5 — Fichas de jugador y Drag & Drop](#fase-5--fichas-de-jugador-y-drag--drop)
6. [Fase 6 — Detección inteligente de zonas](#fase-6--detección-inteligente-de-zonas)
7. [Fase 7 — Alineaciones preconfiguradas](#fase-7--alineaciones-preconfiguradas)
8. [Fase 8 — Sidebar de configuración (mobile-first)](#fase-8--sidebar-de-configuración-mobile-first)
9. [Fase 9 — Persistencia local](#fase-9--persistencia-local)
10. [Fase 10 — Pulido visual, performance y QA](#fase-10--pulido-visual-performance-y-qa)

Anexos:

- [Stack tecnológico](#anexo-a--stack-tecnológico)
- [Convenciones del proyecto](#anexo-b--convenciones-del-proyecto)
- [Fuera de alcance del MVP](#anexo-c--fuera-de-alcance-del-mvp)
- [Checklist técnico final](#anexo-d--checklist-técnico-final)

---

## Fase 1 — Setup base y arquitectura de carpetas

**Objetivo:** Dejar el proyecto listo para desarrollar features, con todas las dependencias instaladas y la estructura de carpetas definida.

**Entregables:**

- Dependencias añadidas a `package.json`.
- Estructura de carpetas dentro de `src/`.
- `src/App.tsx` con layout base mobile-first.

**Tareas:**

- [✔] Instalar: `zustand`, `@dnd-kit/core`, `@dnd-kit/utilities`, `framer-motion`, `lucide-react`.
- [✔] Crear carpetas: `src/components/{field,players,formations,sidebar,ui}`, `src/hooks/`, `src/store/`, `src/constants/`, `src/types/`, `src/utils/`, `src/styles/`.
- [✔] Limpiar el placeholder de `src/App.tsx` y dejar un layout principal que reserve espacio para la cancha (centro) y el sidebar (off-canvas en mobile).
- [✔] Verificar que Tailwind v4 está activo desde `index.html` y `src/index.css`.
**Criterios de aceptación:**

- [✔] `pnpm run dev` arranca sin errores ni warnings de TypeScript.
- [✔] La estructura de carpetas existe aunque algunas estén vacías (con un `.gitkeep` si hace falta).
- [✔] La pantalla muestra el shell vacío sin contenido placeholder anterior.

---

## Fase 2 — Modelo de datos y tipos

**Objetivo:** Definir las entidades del dominio antes de escribir lógica.

**Entregables:**

- `src/types/player.ts`
- `src/types/team.ts`
- `src/types/field.ts`
- `src/constants/positions.ts`
- `src/constants/formations.ts`

**Tareas:**

- [✔] `types/player.ts`: tipo `Player` con `id`, `team`, `number`, `position`, `coords`, `color`, `borderColor`. Tipo `Position = "ARQ" | "DF" | "LD" | "LI" | "MC" | "MCD" | "MCO" | "DC" | "EI" | "ED"`. Tipo `TeamSide = "local" | "rival"`.
- [✔] `types/team.ts`: tipo `Team` con `name`, `color`, `borderColor`.
- [✔] `types/field.ts`: tipo `Coords = { x: number; y: number }` (rango 0–100 en cada eje, sistema normalizado independiente del tamaño del SVG).
- [✔] `constants/positions.ts`: mapa `Position -> { label, fullName }` para etiquetas visuales.
- [✔] `constants/formations.ts`: definición de alineaciones por modalidad:
  - Fútbol 7: `2-3-1`, `3-2-1`, `3-1-2`.
  - Fútbol 11: `4-3-3`, `4-4-2`, `3-5-2`.
  - Fútbol 5 y Fútbol 8 con al menos una formación por defecto.
  - Cada formación es un array de `{ position, coords }` ya normalizado a 0–100.

**Criterios de aceptación:**

- [✔] Tipos exportados y reutilizables.
- [✔] No hay valores mágicos: posiciones y formaciones viven sólo en `constants/`.

---

## Fase 3 — Store global con Zustand

**Objetivo:** Centralizar todo el estado de la app en un único store reactivo.

**Entregables:**

- `src/store/useTacticsStore.ts`
- `src/store/selectors.ts` (opcional, para selectores derivados)

**Tareas:**

- [✔] Estado: `teams: { local: Team; rival: Team }`, `players: Player[]`, `formation: { local: FormationId; rival: FormationId }`, `playersPerTeam: 5 | 7 | 8 | 11`, `theme: "light" | "dark"`, `showNumbers: boolean`, `showPositions: boolean`.
- [✔] Acciones:
  - [✔] `movePlayer(playerId, coords)`
  - [✔] `setPlayerPosition(playerId, position)` (para la lógica de detección y para fijar `ARQ`).
  - [✔] `setFormation(team, formationId)`
  - [✔] `setTeam(team, partial)`
  - [✔] `setPlayersPerTeam(n)` (regenera jugadores con la formación por defecto correspondiente).
  - [✔] `resetField()` (vuelve a colocar fichas según formación actual).
  - [✔] `resetAll()` (restaura equipos, colores, formación y fichas a valores por defecto).
  - [✔] `toggleTheme()`, `setShowNumbers(bool)`, `setShowPositions(bool)`.
- [✔] Selectores derivados: `selectPlayersByTeam(team)`.

**Criterios de aceptación:**

- [✔] Cualquier componente puede leer y mutar el estado sin prop-drilling.
- [✔] Las acciones nunca mutan el array directamente (siempre `set` con nuevas referencias).

---

## Fase 4 — Cancha 2D (vista superior)

**Objetivo:** Renderizar la cancha en SVG con todas las líneas tácticas, totalmente responsive y compatible con tema claro/oscuro.

**Entregables:**

- `src/components/field/Field.tsx`
- `src/components/field/FieldLines.tsx`
- `src/styles/field.css` (si se requieren clases custom)

**Tareas:**

- [✔] `Field.tsx`: contenedor SVG con `viewBox` fijo y `preserveAspectRatio="xMidYMid meet"` para escalar sin deformar.
- [✔] `FieldLines.tsx`: línea central, círculo central, área grande, área chica, punto penal, arcos y bandas laterales. Trazos finos, sin sombras ni gradientes (2D Flat Design).
- [✔] Colores tomados de variables CSS (`--field-bg`, `--field-line`) que cambian con el tema.
- [✔] Soporte orientación: vertical en mobile, horizontal opcional en desktop si simplifica la UI.

**Criterios de aceptación:**

- [✔] La cancha es legible y proporcional en pantallas desde 360px hasta 1920px.
- [✔] No hay elementos 3D, perspectivas, sombras realistas ni profundidad exagerada.
- [✔] Cambia correctamente entre tema claro y oscuro.

---

## Fase 5 — Fichas de jugador y Drag & Drop

**Objetivo:** Renderizar las fichas circulares y permitir arrastrarlas por la cancha con `@dnd-kit`.

**Entregables:**

- `src/components/players/PlayerToken.tsx`
- `src/components/players/PlayersLayer.tsx`
- `src/hooks/useDraggablePlayer.ts`
- `src/components/field/FieldDndContext.tsx`

**Tareas:**

- [✔] `PlayerToken.tsx`: círculo con `color`, `borderColor`, número del jugador y etiqueta de posición. Tamaño definido en `vmin` o porcentaje del SVG para escalar. Variantes según `showNumbers` y `showPositions`.
- [✔] `PlayersLayer.tsx`: itera `players` y posiciona cada ficha en `coords.x%`, `coords.y%` sobre la cancha.
- [✔] `useDraggablePlayer`: configura `useDraggable` con sensores `PointerSensor` y `TouchSensor` (activationConstraint para evitar scrolls accidentales).
- [✔] `FieldDndContext`: `DndContext` con `onDragEnd` que:
  1. [✔] Convierte el delta del drag a coordenadas normalizadas 0–100.
  2. [✔] Restringe el resultado dentro de la cancha (clamp).
  3. [✔] Llama `movePlayer` en el store.

**Criterios de aceptación:**

- [✔] Las fichas se arrastran con dedo en mobile y con mouse en desktop, sin lag perceptible.
- [✔] Una ficha nunca sale del rectángulo de la cancha.
- [✔] El estado del store refleja la nueva posición tras soltar.

---

## Fase 6 — Detección inteligente de zonas

**Objetivo:** Asignar automáticamente una posición táctica a cada ficha según la zona donde se suelta, respetando la regla especial del arquero.

**Entregables:**

- `src/utils/detectPosition.ts`
- `src/hooks/usePositionDetection.ts`
- `src/constants/zones.ts` (matriz de zonas)

**Tareas:**

- [✔] `zones.ts`: define rangos `{ xMin, xMax, yMin, yMax, position }` que cubren la cancha del equipo local (espejo automático para el rival).
- [✔] `detectPosition(coords, team)`: recorre la matriz y devuelve la `Position` correspondiente.
- [✔] `usePositionDetection`: se invoca al finalizar el drag, calcula la nueva posición y llama `setPlayerPosition`.
- [✔] **Regla especial del arquero:** si `player.position === "ARQ"`, **no** se reasigna nunca. El arquero conserva su rol aunque se mueva al área rival.

**Criterios de aceptación:**

- [✔] Al soltar una ficha de campo en zona LI/LD/MC/DC, la etiqueta se actualiza en tiempo real.
- [✔] El arquero conserva siempre la etiqueta `ARQ`.
- [✔] No hay falsos positivos en bordes de zona (cubrir bordes con `>=` / `<` consistente).

---

## Fase 7 — Alineaciones preconfiguradas

**Objetivo:** Permitir aplicar formaciones tácticas con un clic, reorganizando a los jugadores en pantalla con animación.

**Entregables:**

- `src/components/formations/FormationSelector.tsx`
- `src/utils/applyFormation.ts`

**Tareas:**

- [✔] `applyFormation(team, formationId, store)`: toma la formación de `constants/formations.ts` y actualiza `coords` y `position` de cada jugador del equipo indicado. El rival se posiciona en espejo de la formación elegida (o con su propia formación).
- [✔] `FormationSelector`: dropdown/segmented con las formaciones disponibles según `playersPerTeam`.
- [✔] Animar la transición de las fichas con `framer-motion` (`layout` + `transition`).

**Criterios de aceptación:**

- [✔] Cambiar de `2-3-1` a `3-2-1` reposiciona al equipo local con animación fluida.
- [✔] El equipo rival no se modifica al cambiar la formación del local.
- [✔] Cambiar `playersPerTeam` actualiza la lista de formaciones disponibles.

---

## Fase 8 — Sidebar de configuración (mobile-first)

**Objetivo:** Implementar el panel lateral con todas las opciones de configuración, optimizado para uso con una mano.

**Entregables:**

- `src/components/sidebar/Sidebar.tsx`
- `src/components/sidebar/sections/{TeamsSection,PlayersSection,FormationSection,VisualSection,GeneralSection}.tsx`
- `src/components/ui/{Button,Switch,ColorPicker,Select,SectionHeader}.tsx`
- `src/hooks/useSidebar.ts` (estado abierto/cerrado + gestos)

**Tareas:**

- [✔] Drawer lateral colapsable con animación `framer-motion`. En mobile ocupa hasta 85% del ancho; en desktop puede quedar fijo.
- [✔] Botón flotante de apertura (icono de `lucide-react`).
- [✔] Cerrado con tap fuera del drawer o swipe.
- [✔] Secciones:
  - [✔] **Equipos:** editar nombre, color principal y color de borde de local y rival.
  - [✔] **Jugadores:** cambiar `playersPerTeam`, número y color por jugador, botón "Reset de posiciones".
  - [✔] **Formación:** `FormationSelector` por equipo.
  - [✔] **Visual:** toggles `showPositions`, `showNumbers`, switch de tema claro/oscuro.
  - [✔] **General:** "Reiniciar cancha", "Reset táctico", "Configuración de jugadores".
- [✔] Componentes UI base reutilizables en `components/ui/` con Tailwind y `lucide-react`.

**Criterios de aceptación:**

- [✔] El sidebar es totalmente funcional en una pantalla de 360px de ancho.
- [✔] Tap targets mínimo 44×44px.
- [✔] No bloquea el scroll de la cancha cuando está cerrado.

---

## Fase 9 — Persistencia local

**Objetivo:** Conservar el estado entre sesiones del navegador con `localStorage`.

**Entregables:**

- Middleware `persist` aplicado en `src/store/useTacticsStore.ts`.
- `src/utils/storage.ts` (versionado y migraciones).

**Tareas:**

- [✔] Envolver el store con `persist` de `zustand/middleware` con clave `football-strategy:v1`.
- [✔] Persistir: `teams`, `players`, `formation`, `playersPerTeam`, `theme`, `showNumbers`, `showPositions`.
- [✔] Definir `version` y una función `migrate` mínima por si cambia la forma del estado.
- [✔] Añadir botón **"Reset total"** en la sección General que limpia la clave de `localStorage` y vuelve a los defaults.

**Criterios de aceptación:**

- [✔] Recargar la página conserva: posiciones de fichas, nombres y colores de equipos, formación seleccionada, tema y toggles visuales.
- [✔] El botón "Reset total" deja la app como en la primera visita.
- [✔] Una versión antigua de datos no rompe la app (se migra o se descarta).

---

## Fase 10 — Pulido visual, performance y QA

**Objetivo:** Entregar un MVP fluido, accesible y compatible con los navegadores objetivo.

**Entregables:**

- Ajustes finales en componentes existentes.
- Documento mínimo de pruebas manuales (puede ir como sección en el propio README).

**Tareas:**

- Animaciones con `framer-motion` en: apertura del sidebar, cambio de formación, *spring* suave al soltar una ficha.
- Auditoría táctil: tap targets ≥ 44px, `touch-action: none` sobre la cancha durante drag, hit-slop alrededor de las fichas.
- Verificar 60 FPS con Performance DevTools mientras se arrastra una ficha en mobile.
- Probar en Chrome, Safari, Firefox y Edge.
- Probar en mobile, tablet y desktop (real o emulado).
- `npm run lint` y `npm run build` sin errores.

**Criterios de aceptación:**

- Drag a 60 FPS estables en mobile de gama media.
- Sin lags, jitter ni saltos visibles al soltar fichas.
- Build de producción funciona sirviéndose estáticamente.

---

## Anexo A — Stack tecnológico

**Ya instalado:**

- React 19 + TypeScript
- Vite
- Tailwind CSS v4

**A instalar en Fase 1:**

- `zustand` — estado global.
- `@dnd-kit/core` + `@dnd-kit/utilities` — drag & drop táctil.
- `framer-motion` — animaciones.
- `lucide-react` — íconos.

---

## Anexo B — Convenciones del proyecto

- **Estructura de carpetas:** `components/{field,players,formations,sidebar,ui}`, `hooks/`, `store/`, `constants/`, `types/`, `utils/`, `styles/`.
- **Naming:**
  - Componentes y tipos en PascalCase (`PlayerToken`, `Player`).
  - Hooks en camelCase con prefijo `use` (`useDraggablePlayer`).
  - Constantes en SCREAMING_SNAKE_CASE solo para valores literales; objetos de configuración en camelCase.
- **Coordenadas:** sistema normalizado **0–100** en `x` e `y`. La conversión a píxeles vive sólo dentro de los componentes del field.
- **Estado:** todo el estado mutable vive en el store de Zustand. Los componentes son lo más puros posible.
- **Estilos:** Tailwind primero. CSS custom sólo para variables de tema o casos puntuales.
- **2D Flat Design:** prohibido añadir sombras realistas, gradientes con profundidad, perspectiva o assets 3D.

---

## Anexo C — Fuera de alcance del MVP

Tomadas del [README.md](README.md) como "Funcionalidades Futuras":

- Exportación a PNG / PDF.
- Compartir tácticas mediante links o guardado online.
- Herramientas tácticas: flechas, rutas de movimiento, animaciones tácticas.
- IA táctica: recomendaciones automáticas y análisis de espacios.

Quedan registradas para retomarse después del MVP. Cualquier decisión técnica del MVP debe dejarlas posibles, sin implementarlas.

---

## Anexo D — Checklist técnico final

- [ ] 60 FPS durante el drag de fichas.
- [ ] Baja latencia táctil (sin retrasos perceptibles al iniciar arrastre).
- [ ] Responsive en mobile, tablet y desktop.
- [ ] Compatible con Chrome, Safari, Firefox y Edge.
- [ ] Tema claro y oscuro funcionando.
- [ ] Persistencia local funcionando y reseteable.
- [ ] Regla especial del arquero verificada (nunca cambia de `ARQ`).
- [ ] `npm run lint` y `npm run build` sin errores.
