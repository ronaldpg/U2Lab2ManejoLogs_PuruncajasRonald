const fs = require('fs');
const path = require('path');

// Ruta base del archivo de logs del dia
const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
const logFile = path.join(__dirname, '..', 'logs', `application-${today}.log`);

if(!fs.existsSync(logFile)) {
    console.log(`No se encontro el archivo de log para hoy (${today})`);
    process.exit(1);
}

// Leer el contenido del log
const lines = fs.readFileSync(logFile, 'utf-8').trim().split('\n');

// 1. Mostrar solo errores
console.log('--- Logs de error de hoy: ---');
lines.filter(line => line.includes('[ERROR]'))
    .forEach(line => console.log(line));

// buscar logs de una hora especifica
const hora = '22';
console.log(`\n Logs durante la hora ${hora}h`);
lines.filter(line => line.includes(`T[${hora}`))
    .forEach(line => console.log(line));

// Contar accesos a la ruta especifica (/users)
const ruta = '/users';
const conteo = lines.filter(line => line.includes(ruta)).length;
console.log(`\n La ruta ${ruta} fue accedida ${conteo} veces`);