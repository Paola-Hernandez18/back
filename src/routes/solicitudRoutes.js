const express = require('express');
const router = express.Router();
const solicitudController = require('../controllers/solicitudController');

// Rutas de solicitudes
router.post('/solicitudes', solicitudController.createSolicitud);
router.get('/solicitudes', solicitudController.getAllSolicitudes);
router.get('/solicitudes/estadisticas', solicitudController.getEstadisticas);
router.get('/solicitudes/usuario/:usuarioId', solicitudController.getSolicitudesByUsuarioSoporte);
router.get('/solicitudes/:id', solicitudController.getSolicitudById);
router.put('/solicitudes/:id', solicitudController.updateSolicitud);
router.put('/solicitudes/:id/estado', solicitudController.updateSolicitudEstado);
router.delete('/solicitudes/:id', solicitudController.deleteSolicitud);

module.exports = router;
