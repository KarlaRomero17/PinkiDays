const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario'); 

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ mensaje: 'No hay token, autorización denegada' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const usuario = await Usuario.findById(decoded.usuarioId).select('-password');
    
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Token no válido' });
    }

    req.user = usuario;
    next();
  } catch (error) {
    res.status(401).json({ mensaje: 'Token no válido' });
  }
};

module.exports = authMiddleware;