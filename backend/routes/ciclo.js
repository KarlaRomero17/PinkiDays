const express = require('express');
const { guardarDatosCiclo, obtenerHistorial } = require('../controllers/cicloController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();

router.get('/historial', authMiddleware, obtenerHistorial);
router.post('/', authMiddleware, guardarDatosCiclo);

module.exports = router;