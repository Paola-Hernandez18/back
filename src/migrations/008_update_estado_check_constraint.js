const { query } = require('../config/database');

const up = async () => {
  const sql = `
    -- Eliminar la restricción actual
    ALTER TABLE solicitudes DROP CONSTRAINT IF EXISTS solicitudes_estado_check;
    
    -- Crear nueva restricción con ambos formatos
    ALTER TABLE solicitudes 
    ADD CONSTRAINT solicitudes_estado_check 
    CHECK (estado IN ('pendiente', 'en_proceso', 'en-proceso', 'en_espera', 'en-espera', 'resuelta', 'finalizada', 'cerrada'));
  `;
  
  await query(sql);
  console.log('✅ Restricción de estado actualizada para aceptar ambos formatos');
};

const down = async () => {
  const sql = `
    ALTER TABLE solicitudes DROP CONSTRAINT IF EXISTS solicitudes_estado_check;
    
    ALTER TABLE solicitudes 
    ADD CONSTRAINT solicitudes_estado_check 
    CHECK (estado IN ('pendiente', 'en_proceso', 'resuelta', 'cerrada'));
  `;
  await query(sql);
  console.log('✅ Restricción de estado revertida');
};

module.exports = { up, down };
