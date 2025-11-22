const { query } = require('../config/database');

const up = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS roles (
      id SERIAL PRIMARY KEY,
      numero INTEGER UNIQUE NOT NULL,
      descripcion VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  
  await query(sql);
  console.log('✅ Tabla roles creada');
};

const down = async () => {
  const sql = `DROP TABLE IF EXISTS roles;`;
  await query(sql);
  console.log('✅ Tabla roles eliminada');
};

module.exports = { up, down };
