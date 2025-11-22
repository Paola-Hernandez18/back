// Configuración de variables de entorno (DEBE SER LO PRIMERO)
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { testConnection } = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const roleRoutes = require('./routes/roleRoutes');
const solicitudRoutes = require('./routes/solicitudRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Backend - Sistema de Usuarios y Solicitudes',
    version: '1.0.0',
    endpoints: {
      usuarios: '/api/usuarios',
      roles: '/api/roles',
      login: '/api/login',
      solicitudes: '/api/solicitudes',
      estadisticas: '/api/solicitudes/estadisticas'
    }
  });
});

// Rutas de API
app.use('/api', userRoutes);
app.use('/api', roleRoutes);
app.use('/api', solicitudRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Iniciar servidor y conectar a la base de datos
const startServer = async () => {
  try {
    // Probar conexión a la base de datos
    await testConnection();
    
    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();
