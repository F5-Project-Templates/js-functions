// ===============================================
// GESTIÓN DE ESTUDIANTES EN UN CURSO ONLINE 🎓
// ===============================================

/*
Vamos a crear y utilizar funciones para trabajar con los datos de estudiantes y sus calificaciones.
Trabajarás siempre desde la consola del navegador.
*/

// -----------------------------------------------
// PASO 1: Declarar y usar funciones simples
// -----------------------------------------------

/*
--- Ejercicio 1 ---
Crea una función llamada crearEstudiante que reciba nombre, email y edad, y devuelva (return) un objeto estudiante con esas propiedades.
Luego, crea varios estudiantes y guárdalos en variables diferentes.
Imprime los objetos estudiantes en consola.
*/

// Tu código aquí:




/*
--- Ejercicio 2 ---
Crea una función llamada mostrarEstudiante que reciba un objeto estudiante y lo imprima bonito en consola.
Ejemplo:
  Nombre: Sara
  Email: sara@email.com
  Edad: 23
Usa esta función para mostrar los estudiantes que creaste antes.
*/

// Tu código aquí:




// -----------------------------------------------
// PASO 2: Trabajar con arrays y returns
// -----------------------------------------------

/*
--- Ejercicio 3 ---
Mantén un array llamado estudiantes que contenga tus estudiantes.
Crea una función agregarEstudiante que reciba un estudiante y lo agregue al array estudiantes (sin devolver nada).
Después imprime el array estudiantes.
*/

// Tu código aquí:




/*
--- Ejercicio 4 ---
Crea una función buscarEstudiantePorEmail que busque un estudiante por email en el array estudiantes y retorne el objeto encontrado. Si no existe, retorna null.
Muestra por consola el resultado.
*/

// Tu código aquí:




// -----------------------------------------------
// PASO 3: Procesar información y componer funciones
// -----------------------------------------------

/*
Supón que cada estudiante puede tener un array de calificaciones (por ejemplo: [8, 9, 7])
*/

/*
--- Ejercicio 5 ---
Agrega la propiedad calificaciones a cada estudiante (como array, puede estar vacía al principio).
Crea una función agregarCalificacion(estudiante, nota) que añada una nota al array de calificaciones del estudiante.
Agrega varias calificaciones a algunos estudiantes y muestra el resultado.
*/

// Tu código aquí:




/*
--- Ejercicio 6 ---
Crea una función calcularPromedio(estudiante) que devuelva el promedio de las calificaciones del estudiante.  
Si no tiene calificaciones, debe devolver null.
Muestra el promedio por consola usando la función mostrarEstudiante.
*/

// Tu código aquí:




// -----------------------------------------------
// PASO 4: Buenas prácticas, manejo de errores y debugging
// -----------------------------------------------

/*
--- Ejercicio 7 ---
Mejora la función agregarCalificacion para que:

- Solo acepte números entre 0 y 10 (incluidos).
- Si la nota no es válida, usa return para devolver un mensaje de error (Ej: "Calificación inválida").
- Si es correcta, agrega la nota y devuelve un mensaje de éxito.

Prueba con valores válidos e inválidos.
*/

// Tu código aquí:





/*
--- Ejercicio 8 ---
¿Y si algo sale mal y tienes que investigar?
Agrega varios console.log en agregarCalificacion y calcularPromedio para mostrar lo que sucede internamente.
Prueba añadir una calificación extraña y fíjate qué ves en consola.
Corrige los bugs que encuentres de esta manera.
*/

// Tu código aquí:





// -----------------------------------------------
// PASO 5: Modularización & reutilización profesional (módulos y imports)
// -----------------------------------------------

/*
En proyectos reales, separarás funciones en varios archivos.

Supón que tienes dos archivos:

// estudiantes.js
- Todas las funciones: crearEstudiante, mostrarEstudiante, agregarEstudiante, buscarEstudiantePorEmail, agregarCalificacion, calcularPromedio

// main.js
- Importa las funciones necesarias usando `import { crearEstudiante, agregarEstudiante, ... } from './estudiantes.js'`
- Usa las funciones en main.js para gestionar estudiantes.

Escribe la estructura y el ejemplo de export/import y uso en ambos archivos.
*/

// estudiantes.js
// Aquí van las funciones (solo los nombres para que veas la estructura):

/*
export function crearEstudiante(...) { ... }
export function mostrarEstudiante(...) { ... }
export function agregarEstudiante(...) { ... }
export function buscarEstudiantePorEmail(...) { ... }
export function agregarCalificacion(...) { ... }
export function calcularPromedio(...) { ... }
*/

// main.js
/*
import { crearEstudiante, agregarEstudiante, mostrarEstudiante, ... } from './estudiantes.js';

// Aquí las usas para crear y gestionar estudiantes
*/



// -----------------------------------------------
// DESAFÍO FINAL: Funciones avanzadas y “expertas”
// -----------------------------------------------

/*
Elige UNA función avanzada para agregar valor profesional:

A) Crea una función para obtener el “mejor estudiante” (el de mayor promedio).
B) O crea una función que elimine un estudiante por email del array.
C) O una función que retorne un array con los nombres de todos los estudiantes que aprobaron (ej: promedio >= 7).

Elige la que más te rete.
Impleméntala y pruébala.
*/

// Tu función aquí:



