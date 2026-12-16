# Organización y Gestión del Proyecto

El desarrollo de **TaskFlow Pro** se organiza siguiendo la metodología **Kanban** mediante un tablero público en Trello:
- **Enlace al tablero:** https://trello.com/b/o2Mjbcsl/taskflow-pro

## Estructura del flujo de trabajo
- **Backlog:** ideas, mejoras futuras y tareas pendientes de priorizar.
- **Todo:** funcionalidades listas para empezar en la siguiente sesión de trabajo.
- **En Progreso:** tareas que se están implementando activamente.
- **Review:** código terminado pendiente de pruebas manuales, revisión de tipos (`tsc --noEmit`) y documentación.
- **Hecho:** funcionalidades verificadas, documentadas y subidas a GitHub.

Cada funcionalidad principal se descompone en subtareas técnicas (modelado de tipos, endpoints del servidor, componentes de interfaz y validación) y las tarjetas se desplazan por el tablero a medida que avanza el desarrollo.
