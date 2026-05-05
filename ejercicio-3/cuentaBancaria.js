// Ejercicio 03 - 1) Cuenta Bancaria
// Métodos para validar saldo y realizar una transferencia, encadenados con promesas.
// La transferencia no se ejecuta hasta validar que haya saldo suficiente.

const colors = require("colors");

const validarSaldo = (saldoActual, monto) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (saldoActual >= monto) {
        resolve(`Saldo suficiente. Saldo disponible: $${saldoActual}.`);
      } else {
        reject(`Saldo insuficiente. Saldo disponible: $${saldoActual}, monto solicitado: $${monto}.`);
      }
    }, 5000);
  });
}

const realizarTransferencia = (saldoActual, monto) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const saldoFinal = saldoActual - monto;
      resolve(`Transferencia de $${monto} realizada con éxito. Saldo restante: $${saldoFinal}.`);
    }, 10000);
  });
}

// Ejercicio 04 - Ejecución encapsulada en función exportable.
const ejecutarTransferencia = (saldoActual, monto) => {
  console.log("EJERCICIO 3.1 - Cuenta Bancaria".yellow);
  console.log(`Iniciando operación: transferir $${monto} desde un saldo de $${saldoActual}.`.yellow);

  validarSaldo(saldoActual, monto)
    .then((mensajeValidacion) => {
      console.log(mensajeValidacion.green);
      return realizarTransferencia(saldoActual, monto);
    })
    .then((mensajeTransferencia) => {
      console.log(mensajeTransferencia.green);
    })
    .catch((error) => {
      console.log(error.red);
    })
    .finally(() => {
      console.log("Operación bancaria finalizada.".yellow);
      console.log("------------------------------------");
    });
}

module.exports = { ejecutarTransferencia };
