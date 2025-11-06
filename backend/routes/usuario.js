const express = require('express');
const router = express.Router(); // ✅ SOLO express.Router()

// Importa el middleware y controlador
const authMiddleware = require('../middlewares/authMiddleware');
const { obtenerPerfil, actualizarPerfil } = require('../controllers/usuarioController');

// Ruta para obtener perfil
router.get('/perfil', authMiddleware, obtenerPerfil);

// Ruta para actualizar perfil
router.put('/perfil', authMiddleware, actualizarPerfil);

module.exports = router;