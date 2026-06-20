const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const logger = require('../logger');

const logDir = path.join(__dirname, '..', 'logs');

router.get('/resumen', (req, res) => {
    try {
        if (!fs.existsSync(logDir)) {
            return res.status(404).json({ error: 'No se encontró la carpeta de logs.' });
        }

        const files = fs.readdirSync(logDir);

        const logFiles = files.filter(file => file.startsWith('application-') && file.endsWith('.log'));

        if (logFiles.length === 0) {
            return res.status(404).json({ error: 'No se encontraron archivos de log de la aplicación.' });
        }

        const stats = logFiles.map(file => ({
            name: file,
            mtime: fs.statSync(path.join(logDir, file)).mtime
        }));
        
        stats.sort((a, b) => b.mtime - a.mtime);
        const mostRecentFile = stats[0].name;

        const filePath = path.join(logDir, mostRecentFile);
        const content = fs.readFileSync(filePath, 'utf-8');
        const lines = content.split('\n');

        const resumen = {};

        const logPattern = /\[([A-Z]+)\]/;

        lines.forEach(line => {
            const match = line.match(logPattern);
            if (match) {
                const level = match[1];
                resumen[level] = (resumen[level] || 0) + 1;
            }
        });

        logger.debug(`Resumen generado con éxito desde el archivo: ${mostRecentFile}`);

        res.json(resumen);

    } catch (error) {
        logger.error(`Error al generar el resumen de logs: ${error.message}`);
        res.status(500).json({ error: 'Error interno al procesar el resumen de logs.' });
    }
});

module.exports = router;