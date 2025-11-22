const { query } = require('../config/database');

const up = async () => {
  const sql = `
    INSERT INTO usuarios (nombre, apellido, correo, cedula, contrasena, ciudad, rol_id) VALUES
    ('Juan', 'Pérez', 'juan.perez@example.com', '1234567890', 'cliente123', 'Bogotá', 1),
    ('María', 'González', 'maria.gonzalez@example.com', '0987654321', 'soporte456', 'Medellín', 2),
    ('Carlos', 'Rodríguez', 'carlos.rodriguez@example.com', '1122334455', 'admin789', 'Cali', 3)
    ON CONFLICT (correo) DO NOTHING;
  `;
  
  await query(sql);
  console.log('✅ Usuarios de ejemplo insertados');
};

const down = async () => {
  const sql = `
    DELETE FROM usuarios 
    WHERE correo IN (
      'juan.perez@example.com', 
      'maria.gonzalez@example.com', 
      'carlos.rodriguez@example.com'
    );
  `;
  await query(sql);
  console.log('✅ Usuarios de ejemplo eliminados');
};

module.exports = { up, down };
