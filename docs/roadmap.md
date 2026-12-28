# Roadmap y Extensiones Planificadas — TaskFlow Pro

Este documento separa el **MVP actual** (Fase 5A) de las **extensiones futuras** (Fase 5B) para mantener el alcance controlado.

## MVP Actual (en desarrollo)
- CRUD completo de tareas conectado a la API REST por capas (`routes` → `controllers` → `services`).
- Vistas de tarjetas y tabla genérica (`DataTable<T>`) con edición parcial (`Partial<T>`).
- Filtros, búsqueda, métricas en tiempo real y tema claro/oscuro.

## Extensiones planificadas (Backlog / Fase 5B)

### 1. Gamificación (Ranking mensual y medallas)
- **Mecánica:** sumar puntos (XP) al completar tareas válidas para subir de nivel y competir en un ranking mensual (Top 3).
- **Recompensas:** medallas acumulables por mes en el perfil (`Oro`, `Plata`, `Bronce`) con objetivo anual (12/12 oros = insignia cromática + año gratis en un entorno comercial).
- **Impacto técnico:** se acoplará a la capa `services` del backend (validando puntos y cierre mensual) sin rehacer la arquitectura actual.

### 2. Widget de música Lo-Fi
- **Mecánica:** reproductor lateral ligero con presets de concentración (*Lo-Fi*, *Synthwave suave*, *Clásica*, *Lluvia*).
- **Impacto técnico:** 100% frontend (reproductor `<audio>` o embed), sin depender de APIs externas de búsqueda libre ni tocar el servidor.

### 3. Fondo animado (Tema Aurora)
- **Mecánica:** tercer modo visual opcional junto a claro/oscuro con degradado suave en CSS.
- **Impacto técnico:** 100% frontend, con `pointer-events: none` y respetando `prefers-reduced-motion` para no penalizar legibilidad ni rendimiento.
