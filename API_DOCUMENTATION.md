# 📚 Documentación de la API - Sistema de Usuarios

Base URL: `http://localhost:3000/api`

---

## 🔐 Autenticación

### Login
**POST** `/api/login`

**Body:**
```json
{
  "correo": "juan.perez@example.com",
  "contrasena": "cliente123"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "correo": "juan.perez@example.com",
    "cedula": "1234567890",
    "ciudad": "Bogotá",
    "rol_id": 1,
    "rol_numero": 1,
    "rol_descripcion": "cliente"
  }
}
```

---

## 👥 Usuarios

### Obtener todos los usuarios
**GET** `/api/usuarios`

**Respuesta:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "nombre": "Juan",
      "apellido": "Pérez",
      "correo": "juan.perez@example.com",
      "cedula": "1234567890",
      "ciudad": "Bogotá",
      "rol_id": 1,
      "rol_numero": 1,
      "rol_descripcion": "cliente",
      "created_at": "2025-11-22T14:30:00.000Z"
    }
  ]
}
```

### Obtener usuario por ID
**GET** `/api/usuarios/:id`

**Ejemplo:** `/api/usuarios/1`

### Crear usuario
**POST** `/api/usuarios`

**Body:**
```json
{
  "nombre": "Ana",
  "apellido": "Martínez",
  "correo": "ana.martinez@example.com",
  "cedula": "9988776655",
  "contrasena": "password123",
  "ciudad": "Barranquilla",
  "rol_id": 1
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario creado exitosamente",
  "data": {
    "id": 4,
    "nombre": "Ana",
    "apellido": "Martínez",
    "correo": "ana.martinez@example.com",
    "cedula": "9988776655",
    "ciudad": "Barranquilla",
    "rol_id": 1,
    "created_at": "2025-11-22T15:00:00.000Z"
  }
}
```

### Actualizar usuario
**PUT** `/api/usuarios/:id`

**Body (todos los campos son opcionales):**
```json
{
  "nombre": "Juan Carlos",
  "apellido": "Pérez López",
  "ciudad": "Cartagena",
  "rol_id": 2
}
```

### Eliminar usuario
**DELETE** `/api/usuarios/:id`

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario eliminado exitosamente"
}
```

---

## 🎭 Roles

### Obtener todos los roles
**GET** `/api/roles`

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "numero": 1,
      "descripcion": "cliente",
      "created_at": "2025-11-22T14:00:00.000Z"
    },
    {
      "id": 2,
      "numero": 2,
      "descripcion": "soporte",
      "created_at": "2025-11-22T14:00:00.000Z"
    },
    {
      "id": 3,
      "numero": 3,
      "descripcion": "administrador",
      "created_at": "2025-11-22T14:00:00.000Z"
    }
  ]
}
```

### Obtener rol por ID
**GET** `/api/roles/:id`

---

## 🧪 Ejemplos con cURL

### Login
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"correo":"juan.perez@example.com","contrasena":"cliente123"}'
```

### Crear usuario
```bash
curl -X POST http://localhost:3000/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre":"Pedro",
    "apellido":"Sánchez",
    "correo":"pedro.sanchez@example.com",
    "cedula":"5544332211",
    "contrasena":"pass456",
    "ciudad":"Medellín",
    "rol_id":1
  }'
```

### Obtener todos los usuarios
```bash
curl http://localhost:3000/api/usuarios
```

### Obtener todos los roles
```bash
curl http://localhost:3000/api/roles
```

---

## 📝 Usuarios de Prueba

| Correo | Contraseña | Rol |
|--------|-----------|-----|
| juan.perez@example.com | cliente123 | Cliente |
| maria.gonzalez@example.com | soporte456 | Soporte |
| carlos.rodriguez@example.com | admin789 | Administrador |

---

## ⚠️ Códigos de Estado HTTP

- `200` - OK (Consulta exitosa)
- `201` - Created (Recurso creado)
- `400` - Bad Request (Datos inválidos)
- `401` - Unauthorized (Credenciales incorrectas)
- `404` - Not Found (Recurso no encontrado)
- `500` - Internal Server Error (Error del servidor)

---

## 🛠️ Validaciones

### Crear Usuario
- Todos los campos son obligatorios
- El correo debe ser único
- La cédula debe ser única
- El rol_id debe existir en la tabla roles (1, 2, o 3)

### Login
- Correo y contraseña son obligatorios
- Debe existir un usuario con ese correo
- La contraseña debe coincidir
