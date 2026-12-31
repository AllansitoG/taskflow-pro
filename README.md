# TaskFlow Pro

Aplicación fullstack de gestión de tareas orientada a estudiantes y equipos pequeños, construida con **React**, **TypeScript**, **Tailwind CSS** y **Node.js / Express** siguiendo una arquitectura por capas (`routes` → `controllers` → `services`).

## Gestión del proyecto (Kanban)
- **Tablero Trello:** https://trello.com/b/0kkOoBax/taskflow-pro

## Estado del proyecto (Fase 5)

- **Bloque 1 — Planificación y documentación:** Completado (tablero en Trello y `docs/roadmap.md`).
- **Bloque 2 — Backend por capas:** Completado (CRUD básico de tareas).
- **Bloque 3 — Frontend (React + TypeScript):** Completado (`Dashboard`, `Tareas`, `Nueva tarea`, `404`, `DataTable<T>`, edición parcial con `Partial<T>`, selector de perfil y tema claro/oscuro).
- **Extensiones y pulido (Fase 5B):** Completado en `main`:
  - **Ranking mensual:** podio y tabla con contraste revisado en modo claro y oscuro.
  - **Calendario y recordatorios:** gestión local persistida en `localStorage` (`taskflow-reminders-v1`) con reset de estado al reabrir/desmarcar.
  - **Avisos locales:** vigilante global (`useReminderAlerts` + `ReminderWatcher`) con *toast* en pantalla y soporte opcional para notificaciones del navegador (`Notification` API).
  - **Reproductor Lo-Fi:** widget persistente en la interfaz.
  - **Fondo Aurora:** componente `AuroraBackground` con interruptor persistente en `localStorage` (`taskflow-aurora-v1`).

## Roadmap y limitaciones conocidas

- El detalle de planificación sigue en [`docs/roadmap.md`](./docs/roadmap.md).
- **Notificaciones:** los avisos del navegador requieren permiso explícito del usuario y funcionan con la aplicación abierta (no hay Web Push en segundo plano con la pestaña cerrada ni backend de alertas).

## Ejecución local

```bash
# Instalar dependencias
npm install

# Arrancar en desarrollo
npm run dev

# Compilar para producción
npm run build
