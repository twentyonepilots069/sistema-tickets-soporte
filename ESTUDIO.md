# Guía de Estudio y Dominio del Proyecto Fullstack

Ruta de estudio enfocada en dominar cada línea del Sistema de Tickets (JavaScript, Node.js/Express y PostgreSQL) antes de avanzar a TypeScript y React.

---

## 1. JavaScript Moderno (ES6+) y Manipulación del DOM (`public/app.js`)
Recurso principal: [El Tutorial Moderno de JavaScript (es.javascript.info)](https://javascript.info)

- [ ] **Variables y Operadores:** Diferencia entre `let` y `const`, operador ternario (`? :`), operadores lógicos (`&&` y `||`).
- [ ] **Funciones y Desestructuración:** Parámetros, funciones flecha (`=>`) y extracción de objetos (`const { id, mensaje } = req.body`).
- [ ] **Métodos de Arreglos:** [Métodos de arrays en JavaScript.info](https://javascript.info) — practicar `.map()`, `.filter()` y `.find()`.
- [ ] **Asincronía (`async / await`):** [Async/await en JavaScript.info](https://javascript.info) — promesas, peticiones de red y manejo de errores con `try / catch`.
- [ ] **El Navegador (DOM y Eventos):** `document.getElementById`, `.innerHTML`, `.classList.toggle`, `addEventListener` y `event.preventDefault()`.

---

## 2. Protocolo HTTP, `fetch()` y APIs REST (`index.js` <-> `app.js`)
- [ ] **Peticiones desde el navegador:** [Uso de Fetch en MDN Web Docs](https://mozilla.org) — `headers`, `method` y `JSON.stringify()`.
- [ ] **Verbos y Códigos HTTP:** [Métodos HTTP en MDN](https://mozilla.org) y [Códigos de estado HTTP](https://mozilla.org) — `GET`, `POST`, `PATCH`, `DELETE` y estados `200`, `201`, `400`, `404`, `500`.
- [ ] **Backend con Express:** [Guía de direccionamiento en Express](https://expressjs.com) — `req.params`, `req.body` y middlewares (`express.json()`, `express.static()`).

---

## 3. SQL Relacional y PostgreSQL (`database.sql` e `index.js`)
- [ ] **Consultas y Cruces:** [PostgreSQL Tutorial](https://postgresqltutorial.com) — `INNER JOIN`, `LEFT JOIN`, `INSERT RETURNING`, `UPDATE` y `COALESCE`.
- [ ] **Seguridad contra Inyección SQL:** [Consultas parametrizadas en node-postgres](https://node-postgres.com) — uso de `$1, $2` y arreglos de valores.
- [ ] **Optimización:** Creación de índices (`CREATE INDEX`) y transacciones (`BEGIN`, `COMMIT`, `ROLLBACK`).
