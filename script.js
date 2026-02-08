let salir = false; // Variable global para controlar la salida del menú principal

/* -----------------------------------------------------------------------------------
   Función principal: arranca el programa mostrando mensaje de bienvenida y menú
----------------------------------------------------------------------------------- */
function iniciarAplicacion() {
    alert("Bienvenido a la aplicación de consola en JavaScript");
    mostrarMenu(); // Llamada al menú principal
}

/* -----------------------------------------------------------------------------------
   Función mostrarMenu: despliega opciones al usuario y captura su elección
----------------------------------------------------------------------------------- */
function mostrarMenu() {
    while (!salir) { // Ciclo que se repite hasta que el usuario decida salir
        const opcionMenu = prompt(
            `Lista de opciones:
            1. Operaciones matemáticas
            2. Trabajar con arreglos
            3. Trabajar con objetos
            4. Salir

            Ingresa el número de la opción:`
        );

        // Validación: asegurarse que el valor ingresado sea numérico
        if (isNaN(opcionMenu)) {
            alert("Error: debes ingresar números válidos.");
            continue; // vuelve al inicio del ciclo
        }

        // Estructura switch para manejar las opciones del menú
        switch (opcionMenu) {
            case "1": operacionesMatematicas(); break;
            case "2": trabajarConArreglos(); break;
            case "3": trabajarConObjetos(); break;
            case "4":
                alert("Has seleccionado opción 4 [Salir de la app]");
                salir = true; // rompe el ciclo
                break;
            default: alert("Opción inválida, intenta de nuevo.");
        }
    }
}

/* -----------------------------------------------------------------------------------
   Funciones auxiliares para operaciones matemáticas
----------------------------------------------------------------------------------- */
function sumar(a, b) { return a + b; }
function restar(a, b) { return a - b; }
function multiplicar(a, b) { return a * b; }
function dividir(a, b) {
    if (b === 0) { // Validación: evitar división por cero
        alert("Error. Imposible dividir por cero");
        return null;
    }
    return a / b;
}

/* -----------------------------------------------------------------------------------
   Función operacionesMatematicas: solicita números y muestra resultados
----------------------------------------------------------------------------------- */
function operacionesMatematicas() {
    alert("Seleccionaste operaciones matemáticas");

    // Solicitar números al usuario
    const num1 = parseFloat(prompt("Ingresa el primer número:"));
    const num2 = parseFloat(prompt("Ingresa el segundo número:"));

    // Validación de entradas
    if (Number.isNaN(num1) || Number.isNaN(num2)) {
        alert("Error: debes ingresar números válidos.");
        return; // salir de la función sin mostrar resultados
    }

    // Mostrar resultados usando funciones auxiliares
    const resultados = `
    Suma: ${num1} + ${num2} = ${sumar(num1, num2)}
    Resta: ${num1} - ${num2} = ${restar(num1, num2)}
    Multiplicación: ${num1} * ${num2} = ${multiplicar(num1, num2)}
    División: ${num1} / ${num2} = ${dividir(num1, num2)}
    `;
    alert(resultados);

    mostrarMenu(); // Regresar al menú principal
}

/* -----------------------------------------------------------------------------------
   Funciones auxiliares para manejo de arreglos
----------------------------------------------------------------------------------- */
function mostrarFrutas(frutas) {
    const lista = frutas.map((f, i) => `${i + 1}. ${f}`).join("\n");
    alert(`Lista de frutas:\n${lista}`);
}

function agregarFrutaFinal(frutas) {
    const nuevaFruta = prompt("Ingresa el nombre de la fruta a agregar al final:");
    if (nuevaFruta) frutas.push(nuevaFruta);
    alert(`Arreglo actualizado:\n${frutas.join("\n")}`);
}

function agregarFrutaInicio(frutas) {
    const nuevaFruta = prompt("Ingresa el nombre de la fruta a agregar al inicio:");
    if (nuevaFruta) frutas.unshift(nuevaFruta);
    alert(`Arreglo actualizado:\n${frutas.join("\n")}`);
}

function eliminarFruta(frutas) {
    const frutaEliminar = prompt(`Ingresa el nombre de la fruta a eliminar:\n${frutas.join("\n")}`);
    const indice = frutas.indexOf(frutaEliminar);
    if (indice !== -1) {
        frutas.splice(indice, 1);
        alert(`La fruta '${frutaEliminar}' fue eliminada.\nArreglo actualizado:\n${frutas.join("\n")}`);
    } else {
        alert(`La fruta '${frutaEliminar}' no se encontró en el arreglo.`);
    }
}

function modificarFruta(frutas) {
    const frutaModificar = prompt(`Ingresa el nombre de la fruta que deseas modificar:\n${frutas.join("\n")}`);
    const indice = frutas.indexOf(frutaModificar);
    if (indice !== -1) {
        const nuevaFruta = prompt(`Ingresa el nuevo nombre para '${frutaModificar}':`);
        frutas[indice] = nuevaFruta;
        alert(`La fruta fue modificada.\nArreglo actualizado:\n${frutas.join("\n")}`);
    } else {
        alert(`La fruta '${frutaModificar}' no se encontró en el arreglo.`);
    }
}

/* -----------------------------------------------------------------------------------
   Función trabajarConArreglos: menú para manipular el arreglo frutas
----------------------------------------------------------------------------------- */
function trabajarConArreglos() {
    const frutas = ["manzana", "banana", "naranja"];
    let opcionArreglo;

    alert(`Seleccionaste Trabajar con Arreglos.
    Arreglo inicial: ${frutas.join(", ")}`);

    do {
        opcionArreglo = prompt(
            `Selecciona una opción:
            1. Mostrar frutas
            2. Agregar fruta al final
            3. Agregar fruta al inicio
            4. Eliminar fruta por nombre
            5. Modificar fruta por nombre
            6. Salir`
        );

        switch (opcionArreglo) {
            case "1": mostrarFrutas(frutas); break;
            case "2": agregarFrutaFinal(frutas); break;
            case "3": agregarFrutaInicio(frutas); break;
            case "4": eliminarFruta(frutas); break;
            case "5": modificarFruta(frutas); break;
            case "6": alert("Saliendo del menú de frutas..."); break;
            default: alert("Opción inválida, intenta de nuevo.");
        }
    } while (opcionArreglo !== "6");

    mostrarMenu();
}

/* -----------------------------------------------------------------------------------
   Funciones auxiliares para manejo de objetos
----------------------------------------------------------------------------------- */
function mostrarPersona(persona) {
    const mensajeObjeto = Object.entries(persona)
        .map(([clave, valor]) => `${clave}: ${valor}`)
        .join("\n");
    alert(`Información de la persona:\n${mensajeObjeto}`);
}

function modificarPropiedad(persona) {
    const prop = prompt("¿Qué propiedad deseas modificar?");
    if (prop in persona) {
        const nuevoValor = prompt(`Ingresa el nuevo valor para ${prop}:`);
        persona[prop] = (prop === "edad") ? parseInt(nuevoValor) : nuevoValor;
        alert(`Propiedad modificada: ${prop} = ${persona[prop]}`);
    } else {
        alert("La propiedad no existe.");
    }
}

function agregarPropiedad(persona) {
    const nuevaPropiedad = prompt("Ingresa el nombre de la nueva propiedad:");
    const valorPropiedad = prompt("Ingresa el valor de la nueva propiedad:");
    if (nuevaPropiedad) {
        persona[nuevaPropiedad] = valorPropiedad;
        alert(`Propiedad agregada: ${nuevaPropiedad} = ${persona[nuevaPropiedad]}`);
    }
}

function eliminarPropiedad(persona) {
    const eliminarPropiedad = prompt("¿Qué propiedad deseas eliminar?");
    if (eliminarPropiedad in persona) {
        delete persona[eliminarPropiedad];
        alert(`Propiedad eliminada: ${eliminarPropiedad}`);
    } else {
        alert("La propiedad no existe.");
    }
}

/* -----------------------------------------------------------------------------------
   Función trabajarConObjetos: menú para manipular el objeto persona
----------------------------------------------------------------------------------- */
function trabajarConObjetos() {
    alert(`Seleccionaste Trabajar con Objetos.
    El objeto se llamará Persona.`);

    const persona = {
        nombre: prompt("Ingresa tu nombre:"),
        edad: parseInt(prompt("Ingresa tu edad:")),
        ciudad: prompt("Ingresa tu ciudad:")
    };

    let opcionObjeto;
    do {
        opcionObjeto = prompt(
            `Selecciona una opción:
            1. Mostrar información
            2. Modificar propiedad
            3. Agregar nueva propiedad
            4. Eliminar propiedad
            5. Salir`
        );

        switch (opcionObjeto) {
            case "1": mostrarPersona(persona); break;
            case "2": modificarPropiedad(persona); break;
            case "3": agregarPropiedad(persona); break;
            case "4": eliminarPropiedad(persona); break;
            case "5": alert("Saliendo del menú de objetos..."); break;
            default: alert("Opción inválida, intenta de nuevo.");
        }
    } while (opcionObjeto !== "5");

    mostrarMenu();
}

/* -----------------------------------------------------------------------------------
   Inicio del programa
----------------------------------------------------------------------------------- */
iniciarAplicacion();