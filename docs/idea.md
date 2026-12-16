# Definición del Proyecto: TaskFlow Pro

## Problema que resuelve
Muchas listas de tareas básicas carecen de trazabilidad real de estados, priorización clara, cálculo de plazos y separación limpia entre la interfaz y una API estructurada. TaskFlow Pro centraliza la gestión diaria de tareas y pequeños sprints en una aplicación web rápida y tipada de extremo a extremo.

## Usuario objetivo
Estudiantes de desarrollo, desarrolladores freelance y miembros de equipos técnicos que necesitan organizar entregas, controlar fechas límite y filtrar tareas por estado o prioridad sin herramientas pesadas.

## Funcionalidades principales (MVP)
- Listado de tareas con filtrado por estado (`pendiente`, `en_progreso`, `completada`) y búsqueda por texto.
- Creación, edición parcial, cambio rápido de estado y eliminación de tareas conectadas a una API REST en Express.
- Vista de resumen con métricas calculadas en tiempo real (total de tareas, porcentaje completado, tareas urgentes y días restantes).
- Navegación multi-vista mediante React Router (`Dashboard`, `Tareas`, `Nueva Tarea` y página `404`).
- Tema visual claro/oscuro gestionado de forma global mediante Context API.

## Funcionalidades opcionales
- Vista alternativa tipo tabla reutilizable (`DataTable<T>`) con edición en línea.
- Indicador visual automático de tareas próximas a vencer mediante `date-fns`.

## Posibles mejoras futuras
- Autenticación de usuarios con JWT y tableros compartidos por equipo.
- Persistencia en base de datos relacional (PostgreSQL/Prisma) y arrastrar/soltar tarjetas entre estados.
