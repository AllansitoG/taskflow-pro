# Arquitectura de la Aplicación: TaskFlow Pro

## Estructura de componentes principales
- **Layout (`AppLayout`):** cabecera de navegación, selector global de tema y contenedor principal.
- **Páginas (`src/pages/`):** `DashboardPage` (resumen y métricas), `TasksPage` (filtros, vista tarjetas/tabla y acciones), `NewTaskPage` (creación de tareas) y `NotFoundPage` (error 404).
- **Componentes reutilizables (`src/components/`):** `DataTable<T>` (tabla genérica con edición parcial `Partial<T>`), `TaskCard` (tarjeta de tarea), `TaskForm` (formulario controlado con validación), `StatsGrid` (indicadores calculados) y `StatusBanner` (gestión visual de estados de red).

## Gestión del estado
- **Estado global (`ThemeContext`):** comparte el tema (`light` / `dark`) y su persistencia local en toda la aplicación.
- **Custom hook (`useTasks`):** centraliza la comunicación con la API, filtros y estado de red (`idle` | `loading` | `success` | `error`).
- **Estado local (`useState`):** controla inputs de formularios, búsqueda instantánea y modo de visualización (`tarjetas` o `tabla`).

## Diseño de API REST y persistencia
- **Fuente única de verdad en el servidor:** las tareas se gestionan y persisten en el backend Express bajo el prefijo `/api/v1/tasks`.
- **Persistencia exclusiva en cliente:** únicamente la preferencia visual de tema (`light`/`dark`) se guarda en `localStorage`.

## Flujo de datos
```text
[ React UI / Pages ]
        │  (acciones de usuario / filtros)
        ▼
[ Custom Hook: useTasks ]
        │  (peticiones HTTP tipadas)
        ▼
[ API Client: src/api/client.ts ]  ──► RespuestaAPI<T>
        │  (HTTP JSON: GET / POST / PATCH / DELETE)
        ▼
[ Express Routes (/api/v1/tasks) ]
        │
        ▼
[ Controllers (validación HTTP) ]
        │
        ▼
[ Services (reglas de negocio y datos) ]
