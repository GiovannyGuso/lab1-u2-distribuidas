// routes/autor.js
const express = require('express');
const router = express.Router();
const Autor = require('../models/autor');

// GET /api/autores
router.get('/', async (req, res) => {
  try {
    const autores = await Autor.find();
    res.status(200).json(autores);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener autores', error: error.message });
  }
});

// GET /api/autores/:id
router.get('/:id', async (req, res) => {
  try {
    const autor = await Autor.findById(req.params.id);
    if (!autor) return res.status(404).json({ message: 'Autor no encontrado' });
    res.status(200).json(autor);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener autor', error: error.message });
  }
});

// POST /api/autores
router.post('/', async (req, res) => {
  try {
    const { nombre, nacionalidad, fechaNacimiento } = req.body;
    const nuevoAutor = await Autor.create({ nombre, nacionalidad, fechaNacimiento });
    res.status(201).json(nuevoAutor);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear autor', error: error.message });
  }
});

// PUT /api/autores/:id
router.put('/:id', async (req, res) => {
  try {
    const { nombre, nacionalidad, fechaNacimiento } = req.body;
    const autorActualizado = await Autor.findByIdAndUpdate(
      req.params.id,
      { nombre, nacionalidad, fechaNacimiento },
      { new: true }
    );
    if (!autorActualizado) {
      return res.status(404).json({ message: 'Autor no encontrado para actualizar' });
    }
    res.status(200).json(autorActualizado);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar autor', error: error.message });
  }
});

// DELETE /api/autores/:id
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Autor.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ message: 'Autor no encontrado para eliminar' });
    }
    res.status(200).json({ message: 'Autor eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar autor', error: error.message });
  }
});

module.exports = router;
