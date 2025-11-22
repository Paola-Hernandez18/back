const db = require('../config/database');

// Obtener todos los roles
const getAllRoles = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM roles ORDER BY numero');
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Error al obtener roles:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener roles',
      error: error.message
    });
  }
};

// Obtener rol por ID
const getRoleById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT * FROM roles WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Rol no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al obtener rol:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener rol',
      error: error.message
    });
  }
};

module.exports = {
  getAllRoles,
  getRoleById
};
