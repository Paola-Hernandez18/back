const { query } = require('../config/database');

const up = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS solicitudes (
      id SERIAL PRIMARY KEY,
      nombre_usuario VARCHAR(150) NOT NULL,
      tipo_solicitud VARCHAR(50) NOT NULL CHECK (tipo_solicitud IN ('consulta', 'reclamo', 'sugerencia', 'soporte')),
      nivel_prioridad VARCHAR(20) NOT NULL CHECK (nivel_prioridad IN ('baja', 'media', 'alta', 'critica')),
      descripcion TEXT NOT NULL,
      estado VARCHAR(20) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'en_proceso', 'resuelta', 'cerrada')),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Crear índices para mejorar el rendimiento de las consultas
    CREATE INDEX IF NOT EXISTS idx_solicitudes_estado ON solicitudes(estado);
    CREATE INDEX IF NOT EXISTS idx_solicitudes_prioridad ON solicitudes(nivel_prioridad);
    CREATE INDEX IF NOT EXISTS idx_solicitudes_tipo ON solicitudes(tipo_solicitud);
  `;
  
  await query(sql);
  console.log('✅ Tabla solicitudes creada con índices');
};

const down = async () => {
  const sql = `DROP TABLE IF EXISTS solicitudes CASCADE;`;
  await query(sql);
  console.log('✅ Tabla solicitudes eliminada');
};

module.exports = { up, down };
