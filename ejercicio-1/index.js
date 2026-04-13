// 1) Crear una función que reciba dos parámetros y retorne un valor.
console.log("EJERCICIO 1");
function Sumar(a, b) {
  if (typeof a === "string" || typeof b === "string") {
    console.log("No se pueden sumar letras, por favor vuelva a ingresar valores numericos.");
    return undefined;
  } else {
    return a + b;
  }
}

console.log(Sumar(1, 1));
console.log("------------------------------------");
console.log(Sumar("Hola", 1));

console.log("------------------------------------");
console.log("------------------------------------");

// 2) Crear una función que se llame calcularAreaCuadrado que reciba un parámetro que sea el
// lado del cuadrado, calcule el área y la retorne.
console.log("EJERCICIO 2");
function calcularAreaCuadrado(lado) {
  if (typeof lado === "string" || lado <= 0) {
    console.log("Error al calcular el area del cuadrado, por favor verifique su ingreso.");
    return undefined;
  } else {
    let area;

    area = lado * lado;
    return `El area del cuadrado es: ${area}`;
  }
}

console.log(calcularAreaCuadrado(2));
console.log("------------------------------------");
console.log(calcularAreaCuadrado("Hola"));
console.log("------------------------------------");
console.log(calcularAreaCuadrado(0));

console.log("------------------------------------");
console.log("------------------------------------");

// 3) Crear una función por declaración, puede hacer lo que quieras.
console.log("EJERCICIO 3");
function Saludar() {
  console.log("Hola, soy el ejercicio 3!");
}

Saludar();

console.log("------------------------------------");
console.log("------------------------------------");

// 4) Crear una función lambda por expresión que se llame autosuma, recibe un parámetro que
// es un array de números y retorna la suma del total de los números (utilizar foreach para
// recorrer el array).
console.log("EJERCICIO 4");
arrayNumeros = [1, 2, 3, 4, 5]

const autosuma = function (numeros) {
  let total = 0;

  numeros.forEach((numero) => {
    total += numero;
  });

  return total;
}

console.log(autosuma(arrayNumeros));

console.log("------------------------------------");
console.log("------------------------------------");

// 5) Crear una función flecha (arrow function) que reciba un nombre, el año de nacimiento, y
// retorne un string que diga: “Hola -nombre- este año tenes o cumplis -numero- años”.
console.log("EJERCICIO 5");
const holaNombre = (nombre, añoNacim) => {
  const añoActual = new Date().getFullYear();
  const edad = añoActual - añoNacim;

  return `Hola ${nombre}, este año tenes o cumplis ${edad} años.`;
}

console.log(holaNombre("Geronimo", 2003));

console.log("------------------------------------");
console.log("------------------------------------");

// 6) crear una función lambda que se llame inscribirAlumno, que reciba un array de alumnos y
// un nombre, que agregue al alumno en la ultima posición del array.
console.log("EJERCICIO 6");
const inscribirAlumno = function(alumnos, nombre) {
  alumnos.push(nombre);
  return alumnos;
}

const alumnos = ["Gerónimo", "Marcelo", "Simón"];
console.log(inscribirAlumno(alumnos, "Andrea")); 

console.log("------------------------------------");
console.log("------------------------------------");

// 7) Crear una función que se llame buscador, que reciba un array con nombres de alumnos y un
// nobre a buscar, y diga si encuentra el nombre en la lista.
console.log("EJERCICIO 7");
const buscador = function(alumnos, nombre) {
  if (alumnos.includes(nombre)) {
      console.log(`${nombre} se encuentra en la lista.`);
  } else {
      console.log(`${nombre} no se encuentra en la lista.`);
  }
}

// const alumnos = ["Gerónimo", "Marcelo", "Simón"];
buscador(alumnos, "Geronimo");
buscador(alumnos, "Andrea");

console.log("------------------------------------");
console.log("------------------------------------");