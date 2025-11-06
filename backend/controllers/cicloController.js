const Ciclo = require('../models/Ciclo');

exports.guardarDatosCiclo = async (req, res) => {
  try {
    const { fecha, sintomas, flujo, estadoAnimo, notas, temperatura } = req.body;
    
    const datosCiclo = await Ciclo.create({
      usuarioId: req.user._id,
      fecha: fecha || new Date(),
      sintomas,     
      flujo,          
      estadoAnimo,  
      notas,        
      temperatura
    });

    res.status(201).json(datosCiclo);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

exports.obtenerHistorial = async (req, res) => {
  try {
    const historial = await Ciclo.find({ usuarioId: req.user._id })
      .sort({ fecha: -1 })
      .limit(30);
    
    res.json(historial);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};