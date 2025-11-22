# 🚀 Backend - Sistema de Gestión de Usuarios y Solicitudes

Backend desarrollado con Node.js y Express para gestionar usuarios con diferentes roles (cliente, soporte, administrador) y un sistema de solicitudes con asignación de usuarios de soporte.

## 📋 Tabla de Contenidos
- [Tecnologías Usadas](#tecnologías-usadas)
- [Características](#características)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Migraciones de Base de Datos](#migraciones-de-base-de-datos)
- [Ejecución](#ejecución)
- [Cómo Probar la Aplicación](#cómo-probar-la-aplicación)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [API Endpoints](#api-endpoints)
- [Variables de Entorno](#variables-de-entorno)

---

## 🛠️ Tecnologías Usadas

### Backend
- **Node.js** (v14 o superior) - Entorno de ejecución de JavaScript
- **Express.js** (v5.1.0) - Framework web minimalista y flexible
- **PostgreSQL** - Sistema de gestión de base de datos relacional
- **pg** (v8.16.3) - Cliente de PostgreSQL para Node.js

### Dependencias Principales
- **dotenv** (v17.2.3) - Gestión de variables de entorno
- **cors** (v2.8.5) - Middleware para habilitar CORS
- **nodemon** (v3.1.11) - Herramienta de desarrollo para reinicio automático

### Base de Datos
- **PostgreSQL 12+** - Base de datos relacional
- Sistema de migraciones personalizado para gestionar el esquema

---

## ✨ Características

- ✅ Sistema de autenticación (login)
- ✅ Gestión de usuarios con 3 roles (cliente, soporte, administrador)
- ✅ CRUD completo de usuarios
- ✅ Sistema de solicitudes con 4 tipos (consulta, reclamo, sugerencia, soporte)
- ✅ Asignación de solicitudes a usuarios de soporte
- ✅ Gestión de estados de solicitudes (pendiente, en proceso, finalizada, etc.)
- ✅ Niveles de prioridad (baja, media, alta, crítica)
- ✅ Sistema de comentarios y respuestas en solicitudes
- ✅ API RESTful con validaciones completas
- ✅ Manejo de errores robusto
- ✅ Sistema de migraciones de base de datos

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

1. **Node.js** (v14 o superior)
   ```bash
   node --version
   ```

2. **PostgreSQL** (v12 o superior)
   ```bash
   psql --version
   ```

3. **npm** (viene con Node.js)
   ```bash
   npm --version
   ```

---

## 🔧 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/Paola-Hernandez18/back.git
   cd back
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Crear la base de datos en PostgreSQL**
   ```bash
   # Conectarse a PostgreSQL
   psql -U postgres
   
   # Crear la base de datos
   CREATE DATABASE prueba;
   
   # Salir
   \q
   ```

---

## ⚙️ Configuración

1. **Crear archivo `.env`** en la raíz del proyecto:
   ```bash
   PORT=3000
   NODE_ENV=development

   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=tu_password_aqui
   DB_NAME=prueba
   ```

2. **Configurar las credenciales** de PostgreSQL en el archivo `.env`

---

## 🗄️ Migraciones de Base de Datos

El proyecto incluye un sistema de migraciones para crear y gestionar el esquema de la base de datos.

**Ejecutar todas las migraciones:**
```bash
npm run migrate up
```

**Revertir la última migración:**
```bash
npm run migrate down
```

### Migraciones incluidas:
1. ✅ Crear tabla `roles`
2. ✅ Crear tabla `usuarios` con relación a roles
3. ✅ Insertar roles iniciales (cliente, soporte, administrador)
4. ✅ Insertar usuarios de ejemplo
5. ✅ Crear tabla `solicitudes`
6. ✅ Agregar campo `usuario_soporte_id`
7. ✅ Agregar campos `respuesta` y `comentario`
8. ✅ Actualizar restricciones de estado

---

## 🚀 Ejecución

### Modo Desarrollo (con nodemon)
```bash
npm run dev
```
El servidor se reiniciará automáticamente al detectar cambios.

### Modo Producción
```bash
npm start
```

El servidor estará disponible en: **http://localhost:3000**

---

## 🧪 Cómo Probar la Aplicación

### 1. **Verificar que el servidor esté funcionando**
   - Abrir el navegador en: http://localhost:3000
   - Deberías ver un JSON con información de la API

### 2. **Probar con herramientas de prueba de API**

#### Opción A: **Usar Thunder Client o Postman**

**Login:**
```
POST http://localhost:3000/api/login
Content-Type: application/json

{
  "nombre": "Juan",
  "contraseña": "cliente123"
}
```

**Crear Solicitud:**
```
POST http://localhost:3000/api/solicitudes
Content-Type: application/json

{
  "nombre_usuario": "Paola",
  "tipo_solicitud": "consulta",
  "nivel_prioridad": "alta",
  "descripcion": "Necesito ayuda con el sistema",
  "usuario_soporte": 2
}
```

**Obtener solicitudes de un usuario de soporte:**
```
GET http://localhost:3000/api/solicitudes/usuario/2
```

**Actualizar solicitud:**
```
PUT http://localhost:3000/api/solicitudes/1
Content-Type: application/json

{
  "estado": "en-proceso",
  "respuesta": "Estamos revisando su caso",
  "comentario": "Cliente contactado"
}
```

#### Opción B: **Usar cURL desde la terminal**

```bash
# Login
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d "{\"nombre\":\"Juan\",\"contraseña\":\"cliente123\"}"

# Obtener todos los usuarios
curl http://localhost:3000/api/usuarios

# Obtener usuarios de soporte (rol 2)
curl http://localhost:3000/api/usuarios/rol/2

# Obtener todas las solicitudes
curl http://localhost:3000/api/solicitudes
```

### 3. **Usuarios de Prueba**

| Nombre | Contraseña | Rol | ID |
|--------|-----------|-----|-----|
| Juan | cliente123 | Cliente | 1 |
| María | soporte456 | Soporte | 2 |
| Carlos | admin789 | Administrador | 3 |

### 4. **Probar desde el Frontend**

Si tienes un frontend en React/Vue/Angular corriendo en `http://localhost:3001`, puedes:
- Hacer login con los usuarios de prueba
- Crear solicitudes desde el formulario
- Ver las solicitudes asignadas en el panel de soporte
- Actualizar estados y agregar comentarios

---

## 📁 Estructura del Proyecto

```
back/
├── src/
│   ├── config/
│   │   └── database.js          # Configuración de PostgreSQL
│   ├── controllers/
│   │   ├── userController.js    # Lógica de usuarios
│   │   ├── roleController.js    # Lógica de roles
│   │   └── solicitudController.js # Lógica de solicitudes
│   ├── routes/
│   │   ├── userRoutes.js        # Rutas de usuarios
│   │   ├── roleRoutes.js        # Rutas de roles
│   │   └── solicitudRoutes.js   # Rutas de solicitudes
│   ├── migrations/
│   │   ├── index.js             # Sistema de migraciones
│   │   └── 00X_*.js            # Archivos de migración
│   └── index.js                 # Punto de entrada principal
├── scripts/
│   └── migrate.js               # Script de migraciones
├── .env                         # Variables de entorno (no incluido en git)
├── .gitignore                   # Archivos ignorados por git
├── package.json                 # Dependencias del proyecto
├── API_DOCUMENTATION.md         # Documentación detallada de la API
└── README.md                    # Este archivo
```

---

## 🔌 API Endpoints

### **Autenticación**
- `POST /api/login` - Iniciar sesión

### **Usuarios**
- `GET /api/usuarios` - Obtener todos los usuarios
- `GET /api/usuarios/:id` - Obtener usuario por ID
- `GET /api/usuarios/rol/:rolId` - Obtener usuarios por rol
- `POST /api/usuarios` - Crear nuevo usuario
- `PUT /api/usuarios/:id` - Actualizar usuario
- `DELETE /api/usuarios/:id` - Eliminar usuario

### **Roles**
- `GET /api/roles` - Obtener todos los roles
- `GET /api/roles/:id` - Obtener rol por ID

### **Solicitudes**
- `GET /api/solicitudes` - Obtener todas las solicitudes
- `GET /api/solicitudes/:id` - Obtener solicitud por ID
- `GET /api/solicitudes/usuario/:usuarioId` - Obtener solicitudes de un usuario de soporte
- `GET /api/solicitudes/estadisticas` - Obtener estadísticas
- `POST /api/solicitudes` - Crear nueva solicitud
- `PUT /api/solicitudes/:id` - Actualizar solicitud completa
- `PUT /api/solicitudes/:id/estado` - Actualizar solo el estado
- `DELETE /api/solicitudes/:id` - Eliminar solicitud

📖 **Documentación completa:** Ver [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## 🔐 Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `PORT` | Puerto del servidor | `3000` |
| `NODE_ENV` | Entorno de ejecución | `development` |
| `DB_HOST` | Host de PostgreSQL | `localhost` |
| `DB_PORT` | Puerto de PostgreSQL | `5432` |
| `DB_USER` | Usuario de PostgreSQL | `postgres` |
| `DB_PASSWORD` | Contraseña de PostgreSQL | `tu_password` |
| `DB_NAME` | Nombre de la base de datos | `prueba` |

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva característica'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Notas Importantes

- ⚠️ Las contraseñas están en **texto plano** (solo para desarrollo)
- 🔒 En producción, implementar **bcrypt** para hashear contraseñas
- 🔑 Nunca subir el archivo `.env` al repositorio
- 📊 La base de datos debe existir antes de ejecutar las migraciones
- 🔄 Ejecutar migraciones antes de iniciar el servidor por primera vez

---

## 📄 Licencia

ISC

---

## 👥 Autor

Paola Hernandez - [GitHub](https://github.com/Paola-Hernandez18)

---

## 📞 Soporte

Si encuentras algún problema o tienes preguntas:
- 📧 Abre un [issue](https://github.com/Paola-Hernandez18/back/issues)
- 💬 Revisa la [documentación de la API](./API_DOCUMENTATION.md)
