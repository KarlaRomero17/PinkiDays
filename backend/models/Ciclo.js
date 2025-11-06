const mongoose = require('mongoose');

const cicloSchema = new mongoose.Schema({
  usuarioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  fecha: {
    type: Date,
    required: true,
    default: Date.now
  },
  sintomas: [String],
  flujo: {
    type: String,
    enum: ['leve', 'medio', 'abundante', 'ninguno'],
    default: 'ninguno'
  },
  estadoAnimo: {
    type: String,
    enum: ['feliz', 'triste', 'energico', 'cansado', 'ansioso', 'calmo'],
    default: 'calmo'
  },
  notas: String,
  temperatura: Number
}, {
  timestamps: true
});

module.exports = mongoose.model('Ciclo', cicloSchema);