const { query } = require('../config/database');

const up = async () => {
  const sql = `
    ALTER TABLE solicitudes 
    ADD COLUMN IF NOT EXISTS respuesta TEXT,
    ADD COLUMN IF NOT EXISTS comentario TEXT;
  `;
  
  await query(sql);
  console.log('✅ Campos respuesta y comentario agregados a la tabla solicitudes');
};

const down = async () => {
  const sql = `
    ALTER TABLE solicitudes 
    DROP COLUMN IF EXISTS respuesta,
    DROP COLUMN IF EXISTS comentario;
  `;
  await query(sql);
  console.log('✅ Campos respuesta y comentario eliminados de la tabla solicitudes');
};

module.exports = { up, down };
