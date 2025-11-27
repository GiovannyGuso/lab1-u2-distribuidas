// routes/libro.js
const express = require('express');
const router = express.Router();
const Libro = require('../models/libro');

// GET /api/libros - listar todos (con autor y género)
router.get('/', async (req, res) => {
  try {
    const libros = await Libro
      .find()
      .populate('autor')
      .populate('genero');
    res.status(200).json(libros);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener libros', error: error.message });
  }
});

// GET /api/libros/:id
router.get('/:id', async (req, res) => {
  try {
    const libro = await Libro
      .findById(req.params.id)
      .populate('autor')
      .populate('genero');
    if (!libro) return res.status(404).json({ message: 'Libro no encontrado' });
    res.status(200).json(libro);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener libro', error: error.message });
  }
});

// POST /api/libros
// Espera en el body: titulo, anioPublicacion, autorId, generoId
router.post('/', async (req, res) => {
  try {
    const { titulo, anioPublicacion, autorId, generoId } = req.body;

    // 1. Crear el libro
    const nuevoLibro = await Libro.create({
      titulo,
      anioPublicacion,
      autor: autorId,
      genero: generoId,
    });

    // 2. Volver a consultarlo con populate
    const libroCompleto = await Libro.findById(nuevoLibro._id)
      .populate('autor')
      .populate('genero');

    res.status(201).json(libroCompleto);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Error al crear libro', error: error.message });
  }
});

// PUT /api/libros/:id
router.put('/:id', async (req, res) => {
  try {
    const { titulo, anioPublicacion, autorId, generoId } = req.body;

    const libroActualizado = await Libro.findByIdAndUpdate(
      req.params.id,
      {
        titulo,
        anioPublicacion,
        autor: autorId,
        genero: generoId,
      },
      { new: true }
    )
      .populate('autor')
      .populate('genero');

    if (!libroActualizado) {
      return res.status(404).json({ message: 'Libro no encontrado para actualizar' });
    }

    res.status(200).json(libroActualizado);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Error al actualizar libro', error: error.message });
  }
});


// DELETE /api/libros/:id
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Libro.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ message: 'Libro no encontrado para eliminar' });
    }
    res.status(200).json({ message: 'Libro eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar libro', error: error.message });
  }
});

module.exports = router;
