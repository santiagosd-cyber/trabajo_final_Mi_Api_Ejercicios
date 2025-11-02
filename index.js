const express = require('express');
const app = express();
const port = 3000;

const ejerciciosVista = require('./vista/ejerciciosVista');
const logger = require('./middlewares/logger');

// Middleware global
app.use(express.json());
app.use(logger); // Logger antes de las rutas

// Prefijo base para ejercicios
app.use('/api/ejercicios', ejerciciosVista);


// Iniciar servidor
app.listen(port, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${port}`);
});
