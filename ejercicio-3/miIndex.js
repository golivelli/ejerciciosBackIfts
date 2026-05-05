// Ejercicio 04 - Módulos internos
// Importamos las funciones exportadas desde cada archivo y las invocamos
// con datos de ejemplo.

const { ejecutarTransferencia } = require("./cuentaBancaria");
const { ejecutarInscripcion, alumno } = require("./instituto");
const { ejecutarVenta } = require("./mercadoRestringido");

console.log("------------------------------------");
console.log("------------------------------------");

// Ejercicio 3.1 - Cuenta Bancaria
ejecutarTransferencia(10000, 5000);
ejecutarTransferencia(1000, 5000); // Caso rechazado: saldo insuficiente

// Ejercicio 3.2 - Instituto
ejecutarInscripcion(alumno, "Base de Datos");

// Ejercicio 3.3 - Mercado Restringido
ejecutarVenta("Notebook", 2);
ejecutarVenta("Teclado", 1); // Caso rechazado: sin stock
ejecutarVenta("Inexistente", 1); // Caso rechazado: producto no encontrado
