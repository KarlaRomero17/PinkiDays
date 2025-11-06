const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario'); 

const generarToken = (usuarioId) => {
  return jwt.sign({ usuarioId }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.registro = async (req, res) => {
  try {
    const { nombre, email, password, longitudCiclo } = req.body;

    // Verificar si el usuario ya existe
    const usuarioExiste = await Usuario.findOne({ email });
    if (usuarioExiste) {
      return res.status(400).json({ mensaje: 'El usuario ya existe' });
    }

    // Crear usuario
    const usuario = await Usuario.create({
      nombre,
      email,
      password,
      longitudCiclo
    });

    res.status(201).json({
      _id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      longitudCiclo: usuario.longitudCiclo,
      token: generarToken(usuario._id)
    });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Encontrar usuario y verificar password
    const usuario = await Usuario.findOne({ email });
    if (usuario && (await usuario.compararPassword(password))) { 
      res.json({
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        longitudCiclo: usuario.longitudCiclo,
        token: generarToken(usuario._id)
      });
    } else {
      res.status(401).json({ mensaje: 'Email o contraseña incorrectos' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};