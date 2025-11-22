const { query } = require('../config/database');

const up = async () => {
  const sql = `
    INSERT INTO roles (numero, descripcion) VALUES
    (1, 'cliente'),
    (2, 'soporte'),
    (3, 'administrador')
    ON CONFLICT (numero) DO NOTHING;
  `;
  
  await query(sql);
  console.log('✅ Roles iniciales insertados (cliente, soporte, administrador)');
};

const down = async () => {
  const sql = `DELETE FROM roles WHERE numero IN (1, 2, 3);`;
  await query(sql);
  console.log('✅ Roles iniciales eliminados');
};

module.exports = { up, down };
