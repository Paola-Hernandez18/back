const express = require('express');
const router = express.Router();
const roleController = require('../controllers/roleController');

// Rutas de roles
router.get('/roles', roleController.getAllRoles);
router.get('/roles/:id', roleController.getRoleById);

module.exports = router;
