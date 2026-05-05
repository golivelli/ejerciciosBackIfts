// Ejercicio 03 - 2) Instituto
// Objeto alumno + métodos para validar correlativas e inscribir a una materia.
// La inscripción no se ejecuta hasta validar que no deba correlativas.

const colors = require("colors");

const alumno = {
  nombre: "Geronimo",
  edad: 21,
  inscriptoAMaterias: ["Matemática", "Programación I"],
  debeCorrelativa: false,
};

const validarCorrelativa = (alumno) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!alumno.debeCorrelativa) {
        resolve(`${alumno.nombre} no debe correlativas, puede inscribirse.`);
      } else {
        reject(`${alumno.nombre} debe correlativas, no puede inscribirse.`);
      }
    }, 2000);
  });
}

const inscribirAMateria = (alumno, materia) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      alumno.inscriptoAMaterias.push(materia);
      resolve(`${alumno.nombre} se inscribió correctamente en "${materia}".`);
    }, 5000);
  });
}

// Ejercicio 04 - Ejecución encapsulada en función exportable.
const ejecutarInscripcion = (alumno, materia) => {
  console.log("EJERCICIO 3.2 - Instituto".yellow);
  console.log(`Iniciando inscripción de ${alumno.nombre} en "${materia}".`.yellow);

  validarCorrelativa(alumno)
    .then((mensajeValidacion) => {
      console.log(mensajeValidacion.green);
      return inscribirAMateria(alumno, materia);
    })
    .then((mensajeInscripcion) => {
      console.log(mensajeInscripcion.green);
      console.log(`Materias inscriptas: ${alumno.inscriptoAMaterias.join(", ")}.`.yellow);
    })
    .catch((error) => {
      console.log(error.red);
    })
    .finally(() => {
      console.log("Proceso de inscripción finalizado.".yellow);
      console.log("------------------------------------");
    });
}

module.exports = { ejecutarInscripcion, alumno };
