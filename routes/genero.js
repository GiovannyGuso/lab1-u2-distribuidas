// routes/genero.js
const express = require('express');
const router = express.Router();
const Genero = require('../models/genero');

// GET /api/generos - listar todos
router.get('/', async (req, res) => {
  try {
    const generos = await Genero.find();
    res.status(200).json(generos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener géneros', error: error.message });
  }
});

// GET /api/generos/:id - obtener por id
router.get('/:id', async (req, res) => {
  try {
    const genero = await Genero.findById(req.params.id);
    if (!genero) return res.status(404).json({ message: 'Género no encontrado' });
    res.status(200).json(genero);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener género', error: error.message });
  }
});

// POST /api/generos - crear
router.post('/', async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    const nuevoGenero = await Genero.create({ nombre, descripcion });
    res.status(201).json(nuevoGenero);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear género', error: error.message });
  }
});

// PUT /api/generos/:id - actualizar
router.put('/:id', async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    const generoActualizado = await Genero.findByIdAndUpdate(
      req.params.id,
      { nombre, descripcion },
      { new: true }
    );
    if (!generoActualizado) {
      return res.status(404).json({ message: 'Género no encontrado para actualizar' });
    }
    res.status(200).json(generoActualizado);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar género', error: error.message });
  }
});

// DELETE /api/generos/:id - eliminar
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Genero.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ message: 'Género no encontrado para eliminar' });
    }
    res.status(200).json({ message: 'Género eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar género', error: error.message });
  }
});

module.exports = router;
