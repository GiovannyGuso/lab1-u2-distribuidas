// models/autor.js
const mongoose = require('mongoose');

const AutorSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  nacionalidad: {
    type: String,
  },
  fechaNacimiento: {
    type: Date,
  },
  creadoEn: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Autor', AutorSchema);
