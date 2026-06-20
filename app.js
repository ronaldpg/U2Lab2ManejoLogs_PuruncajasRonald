const express = require('express');
const logger = require('./logger');
const morganMiddleware = require('./logger/morganMiddleware');
const userRoutes = require('./routes/users');
const logRoutes = require('./routes/logs');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(morganMiddleware);

// Ruta base
app.get('/', (req, res) => {
    logger.info('Ruta raiz accedida');
    res.send('Bienvenido al sistema logs');
});

// Ruta modular para /users
app.use('/users', userRoutes);

// Ruta modular para /logs
app.use('/logs', logRoutes);

// Middleware para manejar rutas no encontradas
app.use((req, res) => {
    logger.warn(`404 - Ruta no encontrada: ${req.originalUrl}`);
    res.status(404).send('Ruta no encontrada');
});

// Middleware para manejar errores no controlados
app.use((error, req, res, next) => {
    logger.error(`Error no controlado: ${error.message}`);
    res.status(500).send('Error interno del servidor');
});

app.listen(PORT, () => {
    logger.info(`Servidor iniciado en http://localhost:${PORT}`);
});