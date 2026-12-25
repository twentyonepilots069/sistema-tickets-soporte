# Sistema de Tickets de Soporte Técnico

Aplicación web Fullstack para la gestión de incidencias y solicitudes de soporte técnico con control de acceso por roles (Cliente, Técnico y Administrador).

🌐 **Demo en vivo:** [Ver aplicación funcionando](https://sistema-tickets-soporte-695o.onrender.com/)
*(Nota: Al estar alojada en el plan gratuito de Render, la primera carga puede tardar unos 30-50 segundos mientras el servidor despierta).*

## Tecnologías utilizadas
- **Backend:** Node.js, Express
- **Base de datos:** PostgreSQL (alojado en Neon)
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla JS + Fetch API)
- **Despliegue:** Render (CI/CD conectado a GitHub)

## Estado del proyecto
- [x] Diseño de arquitectura de base de datos relacional (`database.sql`)
- [x] Configuración del entorno backend (Node.js + Express) y conexión segura a PostgreSQL
- [x] API REST completa (CRUD) para gestión de tickets
- [x] Sistema de comentarios por ticket
- [x] Interfaz de usuario (Frontend) con filtros por estado y gestión visual
- [x] Control de acceso y permisos diferenciados por roles (Cliente, Técnico y Administrador)
- [x] Despliegue en producción en la nube

## Endpoints de la API
- `GET /api/tickets` — Lista todos los tickets con su categoría, creador y técnico asignado.
- `POST /api/tickets` — Crea un nuevo ticket de soporte.
- `PATCH /api/tickets/:id` — Actualiza el estado (atender, resolver, reabrir, cerrar) o asigna un técnico.
- `DELETE /api/tickets/:id` — Elimina un ticket (exclusivo de Administrador).
- `GET /api/tickets/:id/comentarios` — Obtiene el historial de mensajes de un ticket.
- `POST /api/tickets/:id/comentarios` — Agrega un nuevo comentario a un ticket.
