const fs = require('fs');
const path = require('path');
const { query } = require('../config/database');

// Tabla para registrar las migraciones ejecutadas
const createMigrationsTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) UNIQUE NOT NULL,
      executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await query(sql);
};

// Obtener migraciones ya ejecutadas
const getExecutedMigrations = async () => {
  try {
    const result = await query('SELECT name FROM migrations ORDER BY name');
    return result.rows.map(row => row.name);
  } catch (error) {
    return [];
  }
};

// Registrar migración ejecutada
const recordMigration = async (name) => {
  await query('INSERT INTO migrations (name) VALUES ($1)', [name]);
};

// Eliminar registro de migración
const removeMigration = async (name) => {
  await query('DELETE FROM migrations WHERE name = $1', [name]);
};

// Obtener archivos de migración
const getMigrationFiles = () => {
  const migrationsDir = __dirname;
  const files = fs.readdirSync(migrationsDir);
  
  return files
    .filter(file => file.endsWith('.js') && file !== 'index.js')
    .sort();
};

// Ejecutar migraciones pendientes
const runMigrations = async () => {
  try {
    console.log('🔄 Iniciando migraciones...\n');
    
    await createMigrationsTable();
    const executed = await getExecutedMigrations();
    const files = getMigrationFiles();
    
    const pending = files.filter(file => !executed.includes(file));
    
    if (pending.length === 0) {
      console.log('✅ No hay migraciones pendientes\n');
      return;
    }
    
    console.log(`📋 Migraciones pendientes: ${pending.length}\n`);
    
    for (const file of pending) {
      console.log(`⏳ Ejecutando: ${file}`);
      const migration = require(path.join(__dirname, file));
      
      await migration.up();
      await recordMigration(file);
      console.log(`✅ Completada: ${file}\n`);
    }
    
    console.log('🎉 Todas las migraciones completadas\n');
  } catch (error) {
    console.error('❌ Error ejecutando migraciones:', error.message);
    throw error;
  }
};

// Revertir última migración
const rollback = async () => {
  try {
    console.log('🔄 Revirtiendo última migración...\n');
    
    await createMigrationsTable();
    const executed = await getExecutedMigrations();
    
    if (executed.length === 0) {
      console.log('⚠️ No hay migraciones para revertir\n');
      return;
    }
    
    const lastMigration = executed[executed.length - 1];
    console.log(`⏳ Revirtiendo: ${lastMigration}`);
    
    const migration = require(path.join(__dirname, lastMigration));
    await migration.down();
    await removeMigration(lastMigration);
    
    console.log(`✅ Revertida: ${lastMigration}\n`);
  } catch (error) {
    console.error('❌ Error revirtiendo migración:', error.message);
    throw error;
  }
};

module.exports = {
  runMigrations,
  rollback
};
