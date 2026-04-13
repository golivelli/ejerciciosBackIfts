// 1) Definir una función que se llame Calculadora, que reciba un array de números, y
// una callback.
  // A) Pasarle por argumento una función arrow que realice la suma de los elemtos
  // del array.
  // B) Pasarle por argumento una función arrow que realice la resta de los elementos
  // del array.
  // C) Pasarle por argumento una función arrow que realice la multiplicación de los
  // elementos.
console.log("EJERCICIO 1");
const Calculadora = (numeros, callback) => {
  return callback(numeros);
}

const suma = (numeros) => numeros.reduce((acc, num) => acc + num, 0);
const resta = (numeros) => numeros.reduce((acc, num) => acc - num);
const multiplicacion = (numeros) => numeros.reduce((acc, num) => acc * num, 1);

const nums = [2, 3, 4];
console.log(Calculadora(nums, suma));           
console.log(Calculadora(nums, resta));          
console.log(Calculadora(nums, multiplicacion)); 

console.log("------------------------------------");
console.log("------------------------------------");

// 2) Definir una función llamada agregarSiEstaEntreCeroYDiez, que reciba un número,
// y un array, la función debe validar si el número es mayor o igual a cero y menor o
// igual a 10, en caso favorable, debe agregarlo en la primera posición del array, caso
// contrario debe arrojar un error informando que el número es mayor o menor a lo
// establecido. Debe retornar el array con el resultado.
console.log("EJERCICIO 2");
const agregarSiEstaEntreCeroYDiez = (numero, array) => {
  if (numero >= 0 && numero <= 10) {
      array.unshift(numero);
      return array;
  } else {
      throw new Error(`El número ${numero} es mayor o menor a lo establecido.`);
  }
}

console.log(agregarSiEstaEntreCeroYDiez(5, [3, 7]));
console.log(agregarSiEstaEntreCeroYDiez(15, [3, 7]));

console.log("------------------------------------");
console.log("------------------------------------");

// 3) Definir una función similar a la del punto 2, pero que en vez de un número reciba
// un array con números y valide si cada uno de los elementos cumple con la condición de estar entre cero y diez, debe retornar un array con los números que
// cumplan la función.
console.log("EJERCICIO 3");
const filtrarEntreCeroYDiez = (numeros, array) => {
  numeros.forEach((numero) => {
      if (numero >= 0 && numero <= 10) {
          array.push(numero);
      }
  });
  return array;
}

console.log(filtrarEntreCeroYDiez([3, 15, 7, 22, 5], []));

console.log("------------------------------------");
console.log("------------------------------------");

// 4) Momento de creatividad! – Definir una función que reciba tres parámetros, algo, y
// dos callbacks, que internamente las ejecute y realice algún procedimiento.
console.log("EJERCICIO 4");
const procesarDato = (dato, callback1, callback2) => {
  const resultado1 = callback1(dato);
  const resultado2 = callback2(dato);
  console.log(`Original: ${dato} | Mayúsculas: ${resultado1} | Longitud: ${resultado2}`);
}

procesarDato(
  "hola",
  (dato) => dato.toUpperCase(),
  (dato) => dato.length
);

// 5) Realizar una función que se llame validarIngreso, que reciba una edad, y una
// callback. Esta función debe validar por medio de un operador ternario si puede
// intregar o no (la condición es que sea mayor a 18 años). El resultado del operador
// ternario de debe pasar como argumento a la ejecución de la callback. (Podes
// elegir que hacer con la función callback que le vas a pasar por agumento a la
// función validarIngreso)
console.log("EJERCICIO 5");
const validarIngreso = (edad, callback) => {
  const mensaje = edad >= 18 ? "Puede ingresar" : "No puede ingresar";
  callback(mensaje);
}

validarIngreso(20, (resultado) => console.log(resultado));
validarIngreso(15, (resultado) => console.log(resultado));

console.log("------------------------------------");
console.log("------------------------------------");