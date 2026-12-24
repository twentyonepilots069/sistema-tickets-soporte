# Sistema de Tickets de Soporte Técnico

Aplicación web Fullstack para la gestión de incidencias y solicitudes de soporte técnico con control de acceso por roles (Cliente, Técnico y Administrador).

## Tecnologías utilizadas
- **Backend:** Node.js, Express
- **Base de datos:** PostgreSQL (alojado en Neon)
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla JS + Fetch API)

## Estado del proyecto
- [x] Diseño de arquitectura de base de datos relacional (`database.sql`)
- [x] Configuración del entorno backend (Node.js + Express) y conexión segura a PostgreSQL
- [x] API REST completa para gestión de tickets (crear, listar y actualizar estado/técnico)
- [x] Sistema de comentarios por ticket
- [x] Interfaz de usuario (Frontend) para gestión visual, filtros por estado y comentarios
- [x] Control de acceso y permisos diferenciados por roles (Cliente, Técnico y Administrador)

## Endpoints de la API
- `GET /api/tickets` — Lista todos los tickets con su categoría, creador y técnico asignado.
- `POST /api/tickets` — Crea un nuevo ticket de soporte.
- `PATCH /api/tickets/:id` — Actualiza el estado o asigna un técnico a un ticket existente.
- `GET /api/tickets/:id/comentarios` — Obtiene el historial de mensajes de un ticket.
- `POST /api/tickets/:id/comentarios` — Agrega un nuevo comentario a un ticket.