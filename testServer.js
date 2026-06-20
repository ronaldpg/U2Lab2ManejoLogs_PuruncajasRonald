const express = require('express');
const morganMiddleware = require('./logger/morganMiddleware');
const logger = require('./logger');

const app = express();

app.use(morganMiddleware);

app.get('/', (req, res) => {
    res.send('Test HTTP log');
});

app.listen(4000, () => {
    console.log('Server de prueba ejecutando en el puerto 4000');
});