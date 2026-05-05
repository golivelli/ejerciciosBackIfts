// Ejercicio 03 - 3) Mercado Restringido
// Array de productos + métodos para validar stock, realizar venta y generar etiqueta.
// La venta no se ejecuta hasta validar stock; la etiqueta solo si la venta fue exitosa.

const colors = require("colors");

const productos = [
  { id: 1, nombreProducto: "Notebook", precio: 850000, stock: 5 },
  { id: 2, nombreProducto: "Mouse", precio: 12000, stock: 20 },
  { id: 3, nombreProducto: "Teclado", precio: 25000, stock: 0 },
  { id: 4, nombreProducto: "Monitor", precio: 320000, stock: 8 },
  { id: 5, nombreProducto: "Auriculares", precio: 45000, stock: 15 },
];

const validarStock = (nombreProducto, productos, cantidad) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = productos.find((p) => p.nombreProducto === nombreProducto);

      if (!producto) {
        reject(`No se encontró el producto "${nombreProducto}".`);
      } else if (producto.stock < cantidad) {
        reject(`Stock insuficiente de "${nombreProducto}". Disponible: ${producto.stock}, solicitado: ${cantidad}.`);
      } else {
        resolve(producto);
      }
    }, 2000);
  });
}

const realizarVenta = (producto, cantidad) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      producto.stock -= cantidad;
      resolve(`Venta realizada: ${cantidad} x "${producto.nombreProducto}". Stock restante: ${producto.stock}.`);
    }, 1000);
  });
}

const imprimirEtiqueta = (nombreProducto) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Etiqueta de envío generada para "${nombreProducto}".`);
    }, 4000);
  });
}

// Ejercicio 04 - Ejecución encapsulada en función exportable.
const ejecutarVenta = (nombreProducto, cantidad) => {
  console.log("EJERCICIO 3.3 - Mercado Restringido".yellow);
  console.log(`Iniciando venta de ${cantidad} x "${nombreProducto}".`.yellow);

  validarStock(nombreProducto, productos, cantidad)
    .then((producto) => {
      console.log(`Stock validado para "${producto.nombreProducto}".`.green);
      return realizarVenta(producto, cantidad);
    })
    .then((mensajeVenta) => {
      console.log(mensajeVenta.green);
      return imprimirEtiqueta(nombreProducto);
    })
    .then((mensajeEtiqueta) => {
      console.log(mensajeEtiqueta.green);
    })
    .catch((error) => {
      console.log(error.red);
    })
    .finally(() => {
      console.log("Proceso de venta finalizado.".yellow);
      console.log("------------------------------------");
    });
}

module.exports = { ejecutarVenta, productos };
