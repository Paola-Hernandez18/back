const db = require('../config/database');

// Obtener todos los usuarios con su rol
const getAllUsers = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        u.id, 
        u.nombre, 
        u.apellido, 
        u.correo, 
        u.cedula, 
        u.ciudad,
        u.rol_id,
        r.numero as rol_numero,
        r.descripcion as rol_descripcion,
        u.created_at
      FROM usuarios u
      INNER JOIN roles r ON u.rol_id = r.id
      ORDER BY u.id
    `);
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuarios',
      error: error.message
    });
  }
};

// Obtener usuarios por rol
const getUsersByRole = async (req, res) => {
  try {
    const { rolId } = req.params;
    
    // Validar que el rol ID sea un número
    if (isNaN(rolId)) {
      return res.status(400).json({
        success: false,
        message: 'ID de rol no válido'
      });
    }

    const result = await db.query(`
      SELECT 
        u.id, 
        u.nombre, 
        u.apellido,
        CONCAT(u.nombre, ' ', u.apellido) as nombre_completo,
        u.correo, 
        u.cedula, 
        u.ciudad,
        u.rol_id,
        r.numero as rol_numero,
        r.descripcion as rol_descripcion,
        u.created_at
      FROM usuarios u
      INNER JOIN roles r ON u.rol_id = r.id
      WHERE u.rol_id = $1
      ORDER BY u.nombre, u.apellido
    `, [rolId]);
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    console.error('Error al obtener usuarios por rol:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuarios por rol',
      error: error.message
    });
  }
};

// Obtener usuario por ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(`
      SELECT 
        u.id, 
        u.nombre, 
        u.apellido, 
        u.correo, 
        u.cedula, 
        u.ciudad,
        u.rol_id,
        r.numero as rol_numero,
        r.descripcion as rol_descripcion,
        u.created_at
      FROM usuarios u
      INNER JOIN roles r ON u.rol_id = r.id
      WHERE u.id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuario',
      error: error.message
    });
  }
};

// Crear nuevo usuario
const createUser = async (req, res) => {
  try {
    const { nombre, apellido, correo, cedula, contrasena, ciudad, rol_id } = req.body;
    
    // Validar campos requeridos
    if (!nombre || !apellido || !correo || !cedula || !contrasena || !ciudad || !rol_id) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos'
      });
    }

    // Verificar si el correo ya existe
    const emailExists = await db.query('SELECT id FROM usuarios WHERE correo = $1', [correo]);
    if (emailExists.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'El correo ya está registrado'
      });
    }

    // Verificar si la cédula ya existe
    const cedulaExists = await db.query('SELECT id FROM usuarios WHERE cedula = $1', [cedula]);
    if (cedulaExists.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'La cédula ya está registrada'
      });
    }

    // Insertar usuario
    const result = await db.query(
      `INSERT INTO usuarios (nombre, apellido, correo, cedula, contrasena, ciudad, rol_id) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING id, nombre, apellido, correo, cedula, ciudad, rol_id, created_at`,
      [nombre, apellido, correo, cedula, contrasena, ciudad, rol_id]
    );
    
    res.status(201).json({
      success: true,
      message: 'Usuario creado exitosamente',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear usuario',
      error: error.message
    });
  }
};

// Actualizar usuario
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, correo, cedula, ciudad, rol_id } = req.body;
    
    // Verificar que el usuario existe
    const userExists = await db.query('SELECT id FROM usuarios WHERE id = $1', [id]);
    if (userExists.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    // Verificar si el correo ya existe en otro usuario
    if (correo) {
      const emailExists = await db.query('SELECT id FROM usuarios WHERE correo = $1 AND id != $2', [correo, id]);
      if (emailExists.rows.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'El correo ya está registrado por otro usuario'
        });
      }
    }

    // Actualizar usuario
    const result = await db.query(
      `UPDATE usuarios 
       SET nombre = COALESCE($1, nombre),
           apellido = COALESCE($2, apellido),
           correo = COALESCE($3, correo),
           cedula = COALESCE($4, cedula),
           ciudad = COALESCE($5, ciudad),
           rol_id = COALESCE($6, rol_id),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING id, nombre, apellido, correo, cedula, ciudad, rol_id, updated_at`,
      [nombre, apellido, correo, cedula, ciudad, rol_id, id]
    );
    
    res.json({
      success: true,
      message: 'Usuario actualizado exitosamente',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar usuario',
      error: error.message
    });
  }
};

// Eliminar usuario
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await db.query('DELETE FROM usuarios WHERE id = $1 RETURNING id', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Usuario eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar usuario',
      error: error.message
    });
  }
};

// Login de usuario
const loginUser = async (req, res) => {
  try {
    // Aceptar tanto 'contrasena' como 'contraseña' (con o sin tilde)
    const { nombre, contrasena, contraseña } = req.body;
    const password = contrasena || contraseña;
    
    if (!nombre || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y contraseña son requeridos'
      });
    }

    const result = await db.query(`
      SELECT 
        u.id, 
        u.nombre, 
        u.apellido, 
        u.correo, 
        u.cedula, 
        u.ciudad,
        u.contrasena,
        u.rol_id,
        r.numero as rol_numero,
        r.descripcion as rol_descripcion
      FROM usuarios u
      INNER JOIN roles r ON u.rol_id = r.id
      WHERE u.nombre = $1
    `, [nombre]);
    
    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Nombre o contraseña incorrectos'
      });
    }

    const user = result.rows[0];
    
    // Verificar contraseña
    if (user.contrasena !== password) {
      return res.status(401).json({
        success: false,
        message: 'Nombre o contraseña incorrectos'
      });
    }

    // No enviar la contraseña en la respuesta
    delete user.contrasena;
    
    res.json({
      success: true,
      message: 'Login exitoso',
      data: user
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      success: false,
      message: 'Error en login',
      error: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  getUsersByRole,
  createUser,
  updateUser,
  deleteUser,
  loginUser
};
