const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Rutas de usuarios
router.get('/usuarios', userController.getAllUsers);
router.get('/usuarios/rol/:rolId', userController.getUsersByRole);
router.get('/usuarios/:id', userController.getUserById);
router.post('/usuarios', userController.createUser);
router.put('/usuarios/:id', userController.updateUser);
router.delete('/usuarios/:id', userController.deleteUser);

// Ruta de login
router.post('/login', userController.loginUser);

module.exports = router;
