const express = require('express');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static('public'));

// 1. Ruta para LEER todos los tickets
app.get('/api/tickets', async (req, res) => {
  try {
    const resultado = await pool.query(`
      SELECT 
        t.id,
        t.titulo,
        t.estado,
        t.prioridad,
        c.nombre AS categoria,
        cliente.nombre AS creado_por,
        tecnico.nombre AS asignado_a
      FROM tickets t
      JOIN categorias c ON t.categoria_id = c.id
      JOIN usuarios cliente ON t.creado_por = cliente.id
      LEFT JOIN usuarios tecnico ON t.asignado_a = tecnico.id
      ORDER BY t.id ASC
    `);
    res.json(resultado.rows);
  } catch (error) {
    console.error('Error al consultar tickets:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// 2. Ruta para CREAR un ticket nuevo
app.post('/api/tickets', async (req, res) => {
  try {
    const { titulo, descripcion, prioridad, categoria_id, creado_por } = req.body;

    if (!titulo || !descripcion || !categoria_id || !creado_por) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const resultado = await pool.query(
      `INSERT INTO tickets (titulo, descripcion, prioridad, categoria_id, creado_por)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [titulo, descripcion, prioridad || 'media', categoria_id, creado_por]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error('Error al crear ticket:', error);
    res.status(500).json({ error: 'Error interno al crear el ticket' });
  }
});

// 3. Ruta para ACTUALIZAR estado o asignar técnico
app.patch('/api/tickets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { estado, asignado_a } = req.body;

    const resultado = await pool.query(
      `UPDATE tickets 
       SET estado = COALESCE($1, estado),
           asignado_a = COALESCE($2, asignado_a),
           actualizado_en = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
      [estado || null, asignado_a || null, id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Ticket no encontrado' });
    }

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error('Error al actualizar ticket:', error);
    res.status(500).json({ error: 'Error interno al actualizar el ticket' });
  }
});

// 4. Ruta para AGREGAR un comentario a un ticket
app.post('/api/tickets/:id/comentarios', async (req, res) => {
  try {
    const { id } = req.params;
    const { usuario_id, mensaje } = req.body;

    if (!usuario_id || !mensaje) {
      return res.status(400).json({ error: 'Faltan usuario_id o mensaje' });
    }

    const resultado = await pool.query(
      `INSERT INTO comentarios (ticket_id, usuario_id, mensaje)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [id, usuario_id, mensaje]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error('Error al crear comentario:', error);
    res.status(500).json({ error: 'Error interno al guardar comentario' });
  }
});

// 5. Ruta para LEER los comentarios de un ticket específico (NUEVA)
app.get('/api/tickets/:id/comentarios', async (req, res) => {
  try {
    const { id } = req.params;

    const resultado = await pool.query(
      `SELECT 
         c.id,
         c.mensaje,
         c.creado_en,
         u.nombre AS autor,
         u.rol AS rol_autor
       FROM comentarios c
       JOIN usuarios u ON c.usuario_id = u.id
       WHERE c.ticket_id = $1
       ORDER BY c.creado_en ASC`,
      [id]
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error('Error al consultar comentarios:', error);
    res.status(500).json({ error: 'Error interno al obtener comentarios' });
  }
});

// 6. Ruta para ELIMINAR un ticket
app.delete('/api/tickets/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const resultado = await pool.query(
      'DELETE FROM tickets WHERE id = $1 RETURNING *',
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Ticket no encontrado' });
    }

    res.json({ mensaje: 'Ticket eliminado correctamente', ticket: resultado.rows[0] });
  } catch (error) {
    console.error('Error al eliminar ticket:', error);
    res.status(500).json({ error: 'Error interno al eliminar el ticket' });
  }
});

// 7. Encendido del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
