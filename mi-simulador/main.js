const LENGUAJE = "JavaScript";
let intentos = 6;
let gano = false;

alert("Bienvenido/a a Adivinar el Lenguaje de Programación. Tenes 6 intentos");

while (intentos > 0 || !gano) {
    let palabra = prompt("Ingresa un lenguaje: ");

    if (palabra === LENGUAJE) {
        alert("FELICIDADES!. Adivinaste el lenguaje!");
        gano = true;
        intentos = 0;
    }
    else {
        intentos--;
        alert("UFF!. Te quedan: " + intentos + " intentos");
    }
}

if (!gano) {
    alert("Lo siento no adiviniste, el Lenguaje era: " + LENGUAJE);
}

