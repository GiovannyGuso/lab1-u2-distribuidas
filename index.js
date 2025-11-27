// index.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./models/database');
const generoRoutes = require('./routes/genero');
const autorRoutes = require('./routes/autor');
const libroRoutes = require('./routes/libro');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
connectDB();

// Rutas base
app.use('/api/generos', generoRoutes);
app.use('/api/autores', autorRoutes);
app.use('/api/libros', libroRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
