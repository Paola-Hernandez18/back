const { query } = require('../config/database');

const up = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS usuarios (
      id SERIAL PRIMARY KEY,
      nombre VARCHAR(100) NOT NULL,
      apellido VARCHAR(100) NOT NULL,
      correo VARCHAR(150) UNIQUE NOT NULL,
      cedula VARCHAR(20) UNIQUE NOT NULL,
      contrasena VARCHAR(255) NOT NULL,
      ciudad VARCHAR(100) NOT NULL,
      rol_id INTEGER NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_rol
        FOREIGN KEY(rol_id) 
        REFERENCES roles(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
    );
  `;
  
  await query(sql);
  console.log('✅ Tabla usuarios creada con relación a roles');
};

const down = async () => {
  const sql = `DROP TABLE IF EXISTS usuarios;`;
  await query(sql);
  console.log('✅ Tabla usuarios eliminada');
};

module.exports = { up, down };
