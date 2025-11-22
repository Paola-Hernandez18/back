const { Pool } = require('pg');

let pool = null;

// Función para obtener el pool de conexiones
const getPool = () => {
  if (!pool) {
    pool = new Pool({
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      max: 20, // Máximo de conexiones en el pool
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

    // Evento para manejar errores de conexión
    pool.on('error', (err) => {
      console.error('Error inesperado en el cliente de PostgreSQL', err);
      process.exit(-1);
    });
  }
  return pool;
};

// Función para probar la conexión
const testConnection = async () => {
  try {
    const pool = getPool();
    const client = await pool.connect();
    console.log('✅ Conexión a PostgreSQL exitosa');
    client.release();
  } catch (error) {
    console.error('❌ Error al conectar a PostgreSQL:', error.message);
    throw error;
  }
};

module.exports = {
  getPool,
  testConnection,
  query: (text, params) => getPool().query(text, params),
};
