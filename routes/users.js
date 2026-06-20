const express = require('express');
const router = express.Router();
const logger = require('../logger');

// Ruta para listar usuarios
router.get('/', (req, res) => {
    logger.info('Consulta de lista de usuarios');
    res.json([{id: 1, nombre: 'Ronald'}, {id: 2, nombre: 'Juan'}]);
});

//Ruta para obetner un usuario por ID
router.get('/:id', (req, res) => {
    const userid = req.params.id;
    logger.debug(`Consulta de usuario con ID: ${userid}`);
    
    //Validacion: si el ID no es un numero
    if (isNaN(userid)) {
        logger.warn(`ID no valido: ${userid}`);
        return res.status(400).json({error: 'ID no valido'});
    }

    // Simulacion de error si el ID es 999
    if (userid === '999') {
        const error = new Error('Usuario prohibido');
        logger.error(error.message);
        throw error; // capturar en el middleware de errores globales
    }

    res.json({id: userid, nombre: `Usuario demo`});
});


module.exports = router;