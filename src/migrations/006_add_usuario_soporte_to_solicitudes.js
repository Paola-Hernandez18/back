const { query } = require('../config/database');

const up = async () => {
  const sql = `
    ALTER TABLE solicitudes 
    ADD COLUMN usuario_soporte_id INTEGER,
    ADD CONSTRAINT fk_usuario_soporte
      FOREIGN KEY(usuario_soporte_id) 
      REFERENCES usuarios(id)
      ON DELETE SET NULL
      ON UPDATE CASCADE;

    -- Crear índice para mejorar consultas
    CREATE INDEX IF NOT EXISTS idx_solicitudes_usuario_soporte ON solicitudes(usuario_soporte_id);
  `;
  
  await query(sql);
  console.log('✅ Campo usuario_soporte_id agregado a la tabla solicitudes');
};

const down = async () => {
  const sql = `
    ALTER TABLE solicitudes 
    DROP CONSTRAINT IF EXISTS fk_usuario_soporte,
    DROP COLUMN IF EXISTS usuario_soporte_id;
    
    DROP INDEX IF EXISTS idx_solicitudes_usuario_soporte;
  `;
  await query(sql);
  console.log('✅ Campo usuario_soporte_id eliminado de la tabla solicitudes');
};

module.exports = { up, down };
