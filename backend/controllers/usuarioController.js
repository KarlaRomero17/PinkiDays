const Usuario = require('../models/Usuario');

exports.obtenerPerfil = async (req, res) => {
  try {
    console.log('Obteniendo perfil para usuario:', req.user._id);
    
    const usuario = await Usuario.findById(req.user._id).select('-password');
    
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    
    res.json({
      _id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      longitudCiclo: usuario.longitudCiclo,
      ultimaRegla: usuario.ultimaRegla,
      createdAt: usuario.createdAt
    });
    
  } catch (error) {
    console.error('Error en obtenerPerfil:', error);
    res.status(500).json({ mensaje: error.message });
  }
};

exports.actualizarPerfil = async (req, res) => {
  try {
    console.log('Actualizando perfil para usuario:', req.user._id);
    console.log('Datos recibidos:', req.body);
    
    const { nombre, longitudCiclo, ultimaRegla } = req.body;
    
    const usuario = await Usuario.findByIdAndUpdate(
      req.user._id,
      { 
        nombre, 
        longitudCiclo, 
        ultimaRegla 
      },
      { new: true, runValidators: true }
    ).select('-password');
    
    res.json({
      mensaje: 'Perfil actualizado correctamente',
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        longitudCiclo: usuario.longitudCiclo,
        ultimaRegla: usuario.ultimaRegla
      }
    });
    
  } catch (error) {
    console.error('Error en actualizarPerfil:', error);
    res.status(500).json({ mensaje: error.message });
  }
};