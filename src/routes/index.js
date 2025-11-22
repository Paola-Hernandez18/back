const express = require('express');
const router = express.Router();

// Ejemplo de ruta
router.get('/api', (req, res) => {
  res.json({ message: 'API funcionando correctamente' });
});

module.exports = router;
