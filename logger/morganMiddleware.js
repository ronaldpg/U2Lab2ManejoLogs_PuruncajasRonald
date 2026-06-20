const morgan = require('morgan');
const logger = require('./index');

// Configurr un stream para que Morgan escriba con Winston
const stream = {
    write: (message) => logger.http(message.trim())
};

// Creamos el middleware de morgan con formato personalizado
const morganMiddleware = morgan(
    ':method :url :status :res[content-length] - :response-time ms',
    { stream }
)

module.exports = morganMiddleware;

