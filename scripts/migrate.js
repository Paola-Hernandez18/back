// Configuración de variables de entorno (DEBE SER LO PRIMERO)
require('dotenv').config();

const { runMigrations, rollback } = require('../src/migrations');
const { testConnection } = require('../src/config/database');

const main = async () => {
  try {
    // Verificar conexión
    await testConnection();
    console.log('');
    
    const command = process.argv[2];
    
    switch (command) {
      case 'up':
        await runMigrations();
        break;
      case 'down':
        await rollback();
        break;
      default:
        console.log('Comandos disponibles:');
        console.log('  npm run migrate up    - Ejecutar migraciones pendientes');
        console.log('  npm run migrate down  - Revertir última migración');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

main();
