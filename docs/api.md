# Documentación de la API REST (`/api/v1`)

Todos los endpoints devuelven un contrato uniforme:
- **Éxito:** `{ "ok": true, "data": ... }`
- **Error:** `{ "ok": false, "error": "Mensaje descriptivo" }`

## Endpoints disponibles

### 1. Listar tareas (`GET /api/v1/tasks`)
- **Query params opcionales:** `estado` (`pendiente`, `en_progreso`, `completada`), `search` (texto).
- **Respuesta `200 OK`:**
  ```json
  {
    "ok": true,
    "data": [
      {
        "id": "TSK-01",
        "titulo": "Configurar arquitectura fullstack",
        "descripcion": "Preparar Vite, TypeScript, Tailwind y Express por capas",
        "estado": "completada",
        "prioridad": "alta",
        "fechaLimite": "2026-12-18",
        "creadaEn": "2026-12-15T10:00:00.000Z"
      }
    ]
  }
