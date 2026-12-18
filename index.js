const express = require('express');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(express.json());

// Ruta de prueba para traer los tickets reales desde Neon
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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
