const db = require('../config/database');

// Crear nueva solicitud
const createSolicitud = async (req, res) => {
  try {
    // Aceptar tanto camelCase como snake_case
    const nombreUsuario = req.body.nombreUsuario || req.body.nombre_usuario;
    const tipoSolicitud = req.body.tipoSolicitud || req.body.tipo_solicitud;
    const nivelPrioridad = req.body.nivelPrioridad || req.body.nivel_prioridad;
    const descripcion = req.body.descripcion;
    const usuarioSoporte = req.body.usuarioSoporte || req.body.usuario_soporte;
    
    // Validar campos requeridos
    if (!nombreUsuario || !tipoSolicitud || !nivelPrioridad || !descripcion || !usuarioSoporte) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos',
        campos_faltantes: {
          nombreUsuario: !nombreUsuario,
          tipoSolicitud: !tipoSolicitud,
          nivelPrioridad: !nivelPrioridad,
          descripcion: !descripcion,
          usuarioSoporte: !usuarioSoporte
        }
      });
    }

    // Validar tipo de solicitud
    const tiposValidos = ['consulta', 'reclamo', 'sugerencia', 'soporte'];
    if (!tiposValidos.includes(tipoSolicitud.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'Tipo de solicitud no válido',
        tipos_validos: tiposValidos
      });
    }

    // Validar nivel de prioridad
    const prioridadesValidas = ['baja', 'media', 'alta', 'critica'];
    if (!prioridadesValidas.includes(nivelPrioridad.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'Nivel de prioridad no válido',
        prioridades_validas: prioridadesValidas
      });
    }

    // Validar longitud de la descripción
    if (descripcion.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'La descripción debe tener al menos 10 caracteres'
      });
    }

    // Validar que el usuario de soporte exista y tenga rol 2
    const usuarioSoporteExists = await db.query(
      'SELECT id, nombre, apellido FROM usuarios WHERE id = $1 AND rol_id = 2',
      [usuarioSoporte]
    );

    if (usuarioSoporteExists.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'El usuario de soporte seleccionado no es válido o no tiene rol de soporte'
      });
    }

    // Insertar solicitud
    const result = await db.query(
      `INSERT INTO solicitudes (nombre_usuario, tipo_solicitud, nivel_prioridad, descripcion, usuario_soporte_id) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, nombre_usuario, tipo_solicitud, nivel_prioridad, descripcion, usuario_soporte_id, estado, created_at`,
      [nombreUsuario.trim(), tipoSolicitud.toLowerCase(), nivelPrioridad.toLowerCase(), descripcion.trim(), usuarioSoporte]
    );
    
    res.status(201).json({
      success: true,
      message: 'Solicitud creada exitosamente',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al crear solicitud:', error);
    
    // Manejo de errores específicos de PostgreSQL
    if (error.code === '23514') { // Check constraint violation
      return res.status(400).json({
        success: false,
        message: 'Valor no válido en uno de los campos',
        error: 'Verifique que el tipo de solicitud y prioridad sean correctos'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error al crear solicitud',
      error: error.message
    });
  }
};

// Obtener todas las solicitudes
const getAllSolicitudes = async (req, res) => {
  try {
    const { estado, tipo, prioridad, limit = 50, offset = 0 } = req.query;
    
    let queryText = `
      SELECT 
        s.*,
        CONCAT(u.nombre, ' ', u.apellido) as nombre_soporte
      FROM solicitudes s
      LEFT JOIN usuarios u ON s.usuario_soporte_id = u.id
      WHERE 1=1
    `;
    const params = [];
    let paramCount = 0;

    // Filtros opcionales
    if (estado) {
      paramCount++;
      queryText += ` AND estado = $${paramCount}`;
      params.push(estado);
    }

    if (tipo) {
      paramCount++;
      queryText += ` AND tipo_solicitud = $${paramCount}`;
      params.push(tipo);
    }

    if (prioridad) {
      paramCount++;
      queryText += ` AND nivel_prioridad = $${paramCount}`;
      params.push(prioridad);
    }

    queryText += ' ORDER BY created_at DESC';
    
    // Paginación
    paramCount++;
    queryText += ` LIMIT $${paramCount}`;
    params.push(limit);
    
    paramCount++;
    queryText += ` OFFSET $${paramCount}`;
    params.push(offset);

    const result = await db.query(queryText, params);
    
    // Contar total de registros
    const countResult = await db.query('SELECT COUNT(*) FROM solicitudes');
    
    res.json({
      success: true,
      total: parseInt(countResult.rows[0].count),
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    console.error('Error al obtener solicitudes:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener solicitudes',
      error: error.message
    });
  }
};

// Obtener solicitud por ID
const getSolicitudById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validar que el ID sea un número
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID no válido'
      });
    }

    const result = await db.query(`
      SELECT 
        s.*,
        CONCAT(u.nombre, ' ', u.apellido) as nombre_soporte,
        u.correo as correo_soporte
      FROM solicitudes s
      LEFT JOIN usuarios u ON s.usuario_soporte_id = u.id
      WHERE s.id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Solicitud no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al obtener solicitud:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener solicitud',
      error: error.message
    });
  }
};

// Actualizar estado de solicitud
const updateSolicitudEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    
    if (!estado) {
      return res.status(400).json({
        success: false,
        message: 'El estado es requerido'
      });
    }

    const estadosValidos = ['pendiente', 'en_proceso', 'resuelta', 'cerrada'];
    if (!estadosValidos.includes(estado.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'Estado no válido',
        estados_validos: estadosValidos
      });
    }

    // Verificar que la solicitud existe
    const solicitudExists = await db.query('SELECT id FROM solicitudes WHERE id = $1', [id]);
    if (solicitudExists.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Solicitud no encontrada'
      });
    }

    const result = await db.query(
      `UPDATE solicitudes 
       SET estado = $1, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $2 
       RETURNING *`,
      [estado.toLowerCase(), id]
    );
    
    res.json({
      success: true,
      message: 'Estado actualizado exitosamente',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al actualizar estado:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar estado',
      error: error.message
    });
  }
};

// Eliminar solicitud
const deleteSolicitud = async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await db.query('DELETE FROM solicitudes WHERE id = $1 RETURNING id', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Solicitud no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Solicitud eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar solicitud:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar solicitud',
      error: error.message
    });
  }
};

// Obtener estadísticas de solicitudes
const getEstadisticas = async (req, res) => {
  try {
    const stats = await db.query(`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE estado = 'pendiente') as pendientes,
        COUNT(*) FILTER (WHERE estado = 'en_proceso') as en_proceso,
        COUNT(*) FILTER (WHERE estado = 'resuelta') as resueltas,
        COUNT(*) FILTER (WHERE estado = 'cerrada') as cerradas,
        COUNT(*) FILTER (WHERE nivel_prioridad = 'critica') as criticas,
        COUNT(*) FILTER (WHERE nivel_prioridad = 'alta') as altas
      FROM solicitudes
    `);
    
    const porTipo = await db.query(`
      SELECT tipo_solicitud, COUNT(*) as cantidad
      FROM solicitudes
      GROUP BY tipo_solicitud
      ORDER BY cantidad DESC
    `);
    
    res.json({
      success: true,
      data: {
        resumen: stats.rows[0],
        por_tipo: porTipo.rows
      }
    });
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener estadísticas',
      error: error.message
    });
  }
};

// Obtener solicitudes asignadas a un usuario de soporte
const getSolicitudesByUsuarioSoporte = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    
    // Validar que el usuario ID sea un número
    if (isNaN(usuarioId)) {
      return res.status(400).json({
        success: false,
        message: 'ID de usuario no válido'
      });
    }

    // Verificar que el usuario existe y es de soporte (rol 2)
    const usuarioExists = await db.query(
      'SELECT id FROM usuarios WHERE id = $1 AND rol_id = 2',
      [usuarioId]
    );

    if (usuarioExists.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario de soporte no encontrado'
      });
    }

    // Obtener solicitudes del usuario
    const result = await db.query(`
      SELECT 
        s.id,
        s.nombre_usuario,
        s.tipo_solicitud,
        s.nivel_prioridad,
        s.descripcion,
        s.estado,
        s.usuario_soporte_id as usuario_soporte,
        s.respuesta,
        s.comentario,
        s.created_at,
        s.updated_at,
        CONCAT(u.nombre, ' ', u.apellido) as nombre_soporte
      FROM solicitudes s
      LEFT JOIN usuarios u ON s.usuario_soporte_id = u.id
      WHERE s.usuario_soporte_id = $1
      ORDER BY 
        CASE s.nivel_prioridad
          WHEN 'critica' THEN 1
          WHEN 'alta' THEN 2
          WHEN 'media' THEN 3
          WHEN 'baja' THEN 4
        END,
        s.created_at DESC
    `, [usuarioId]);
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    console.error('Error al obtener solicitudes del usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener solicitudes del usuario',
      error: error.message
    });
  }
};

// Actualizar solicitud (estado, respuesta y comentario)
const updateSolicitud = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado, respuesta, comentario } = req.body;
    
    // Validar que el ID sea un número
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID de solicitud no válido'
      });
    }

    // Verificar que la solicitud existe
    const solicitudExists = await db.query('SELECT id FROM solicitudes WHERE id = $1', [id]);
    if (solicitudExists.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Solicitud no encontrada'
      });
    }

    // Normalizar y validar estado si se proporciona
    let estadoNormalizado = estado;
    if (estado) {
      // Convertir guiones medios a guiones bajos para consistencia con la BD
      estadoNormalizado = estado.replace(/-/g, '_');
      
      const estadosValidos = ['pendiente', 'en_espera', 'en_proceso', 'finalizada', 'resuelta', 'cerrada'];
      if (!estadosValidos.includes(estadoNormalizado)) {
        return res.status(400).json({
          success: false,
          message: 'Estado no válido',
          estados_validos: ['pendiente', 'en-espera', 'en-proceso', 'finalizada', 'resuelta', 'cerrada']
        });
      }
    }

    // Construir la consulta dinámicamente según los campos proporcionados
    const updates = [];
    const values = [];
    let paramCount = 0;

    if (estado !== undefined) {
      paramCount++;
      updates.push(`estado = $${paramCount}`);
      values.push(estadoNormalizado);
    }

    if (respuesta !== undefined) {
      paramCount++;
      updates.push(`respuesta = $${paramCount}`);
      values.push(respuesta || null);
    }

    if (comentario !== undefined) {
      paramCount++;
      updates.push(`comentario = $${paramCount}`);
      values.push(comentario || null);
    }

    // Siempre actualizar updated_at
    updates.push('updated_at = CURRENT_TIMESTAMP');

    if (updates.length === 1) { // Solo updated_at
      return res.status(400).json({
        success: false,
        message: 'Debe proporcionar al menos un campo para actualizar (estado, respuesta o comentario)'
      });
    }

    // Agregar el ID como último parámetro
    paramCount++;
    values.push(id);

    const query = `
      UPDATE solicitudes 
      SET ${updates.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await db.query(query, values);
    
    res.json({
      success: true,
      message: 'Solicitud actualizada exitosamente',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al actualizar solicitud:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar solicitud',
      error: error.message
    });
  }
};

module.exports = {
  createSolicitud,
  getAllSolicitudes,
  getSolicitudById,
  getSolicitudesByUsuarioSoporte,
  updateSolicitudEstado,
  updateSolicitud,
  deleteSolicitud,
  getEstadisticas
};
