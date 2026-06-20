const{createLogger,format,transports}=require('winston');
require('winston-daily-rotate-file');
const path=require('path');

const logDir = path.join(__dirname, '..', 'logs');

//Configurar el transporte con rotacion diaria
const dailyTotateTransport = new transports.DailyRotateFile({
    filename: 'application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    dirname: logDir,
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d'
});

// Crear el logger con su configuraion
const logger = createLogger({
    level: 'silly',
    format: format.combine(
        format.timestamp(),
        format.printf(({ timestamp, level, message }) => 
            `${timestamp} [${level.toUpperCase()}]: ${message}`
        )
    ),
    transports: [
        new transports.Console(),
        dailyTotateTransport,
        new transports.File({
            filename: path.join(logDir, 'error.log'),
            level: 'error'
        })
    ]
});

module.exports = logger;




