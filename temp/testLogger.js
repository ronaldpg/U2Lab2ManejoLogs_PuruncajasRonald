const logger = require('../logger');

//Probamos cada uno de los niveles de log soportados por Winston

logger.silly('Mensaje Silly');
logger.debug('Mensaje Debug');
logger.verbose('Mensaje Verbose');
logger.info('Mensaje Info');
logger.warn('Mensaje Warn');
logger.error('Mensaje Error');

