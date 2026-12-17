-- 1. Tabla de usuarios (clientes, técnicos y administradores)
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('cliente', 'tecnico', 'admin')),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabla de categorías de soporte
CREATE TABLE categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(60) UNIQUE NOT NULL
);

-- 3. Tabla principal de tickets
CREATE TABLE tickets (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT NOT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'abierto' 
        CHECK (estado IN ('abierto', 'en_proceso', 'resuelto', 'cerrado')),
    prioridad VARCHAR(20) NOT NULL DEFAULT 'media' 
        CHECK (prioridad IN ('baja', 'media', 'alta')),
    categoria_id INT NOT NULL REFERENCES categorias(id),
    creado_por INT NOT NULL REFERENCES usuarios(id),
    asignado_a INT REFERENCES usuarios(id),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabla de comentarios / historial de respuestas
CREATE TABLE comentarios (
    id SERIAL PRIMARY KEY,
    ticket_id INT NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
    usuario_id INT NOT NULL REFERENCES usuarios(id),
    mensaje TEXT NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos iniciales de prueba
INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES
('Admin General', 'admin@soporte.com', 'hash_temporal_123', 'admin'),
('Carlos Técnico', 'carlos@soporte.com', 'hash_temporal_123', 'tecnico'),
('Ana Cliente', 'ana@empresa.com', 'hash_temporal_123', 'cliente');

INSERT INTO categorias (nombre) VALUES
('Redes e Internet'),
('Hardware y Equipos'),
('Software y Sistemas'),
('Cuentas y Accesos');

INSERT INTO tickets (titulo, descripcion, estado, prioridad, categoria_id, creado_por, asignado_a) VALUES
('Sin acceso a internet en recepción', 'Desde esta mañana la PC de recepción no conecta a la red.', 'en_proceso', 'alta', 1, 3, 2),
('Solicito instalación de programa contable', 'Necesito el sistema instalado en mi equipo nuevo.', 'abierto', 'media', 3, 3, NULL);

INSERT INTO comentarios (ticket_id, usuario_id, mensaje) VALUES
(1, 2, 'Hola Ana, ya estoy revisando el cableado y el switch del piso 1.');
