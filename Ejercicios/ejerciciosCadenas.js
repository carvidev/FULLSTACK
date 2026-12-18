let solu = document.querySelector("#solucion")

/* 1. Escribe un programa en Javascript que solicite unan cadena y escriba en la página:
    a) la cadena que se ha introducido
    b) el número de caracteres de la cadena
    c) la primera letra de la cadena
    d) los tres primeros caracteres de la cadena
    e) debe decir si la cadena contiene la palabra ‘hola’
    f) la cadena convertida a mayúsculas
    g) la cadena convertida a minúsculas */

function ejercicio1() {
    let palabras = prompt("Escribe una cadena de varias palabras")

    solu.innerHTML = palabras+ "<br>"
    solu.innerHTML += palabras.length+ "<br>"
    solu.innerHTML += palabras.charAt(0)+ "<br>"
    solu.innerHTML += palabras.substring(0, 3)+ "<br>"
    solu.innerHTML += palabras.indexOf("Hola")+ "<br>"
    solu.innerHTML += palabras.toUpperCase()+ "<br>"
    solu.innerHTML += palabras.toLowerCase()+ "<br>"
}

/* 2. Escribe un programa en Javascript que solicite palabras por teclado hasta que se introduzca
la palabra Fin sin contemplar mayúsculas ni minúsculas(para salir se pueda teclear fin, Fin o FIN)
y mostrar cuántos (el número) nombres se ingresaron. */

function ejercicio2() {
    let nombres = [];
    let nombre;

    do {
        nombre = prompt("Introduce una palabra (FIN para terminar):");

        if (nombre.toUpperCase() != "FIN") {
            nombres.push(nombre);
        }

    } while (nombre.toUpperCase() != "FIN")

    solu.innerHTML = nombres.length
}

/* 3. Solicita al usuario que introduzca un texto que contenga al menos la letra A en mayúsculas.
Solicita el texto hasta que el usuario introduzca la cadena con al menos una letra A. */

function ejercicio3() {
    let = frase = prompt("Introduce una frase con al menos una \'A\' mayúscula")

    while (frase.indexOf("A") == -1){
        frase = prompt("La frase debe incluir al menos una \'A\' mayúscula, inténtalo de nuevo")
    }
    solu.textContent = "La frase introducida "+frase+" contiene la \'A\' mayúscula"
}

/* 4. Escribe un programa en Javascript que solicite una frase y después una clave. El programa
buscará la clave en la frase. Si la frase contiene la clave, debe imprimir la posición, de lo contrario
una leyenda que indique que no está. */

function ejercicio4() {
    let frase = prompt("Introduce una frase:");
    let clave = prompt("Introduce una clave:");

    let posicion = frase.indexOf(clave);

    if (posicion != -1) {
        solu.textContent = "La clave se encuentra en la posición: " + posicion;
    } else {
        solu.textContent = "La clave no se encuentra en la frase.";
    }
}

/* 5. Escribe un programa en Javascript que solicite una cadena por teclado y luego debe imprimir:
    a) La primera mitad de los caracteres de la cadena.
    b) El último carácter.
    c) La cadena en forma inversa.
    d) Cada carácter del String separado con un guión.
    e) Cantidad de vocales almacenadas. */

function ejercicio5() {
    let cadena = prompt("Introduce una cadena:");

    // a) Primera mitad de los caracteres
    let mitad = cadena.substring(0, cadena.length / 2);
    solu.innerHTML = "Primera mitad: " + mitad + "<br>";

    // b) Último carácter
    let ultimo = cadena.charAt(cadena.length - 1);
    solu.innerHTML += "Último carácter: " + ultimo + "<br>";

    // c) Cadena en forma inversa
    let inversa = "";

    for (let i = cadena.length - 1; i >= 0; i--) {
        inversa += cadena.charAt(i);
    }

    solu.innerHTML += "Cadena inversa: " + inversa + "<br>";

    // d) Cada carácter separado por un guión
    let guiones = "";

    for (let i = 0; i < cadena.length; i++) {
        guiones += cadena.charAt(i);

        if (i < cadena.length - 1) {
            guiones += "-";
        }
    }

    solu.innerHTML += "Caracteres separados: " + guiones + "<br>";

    // e) Cantidad de vocales
    let vocales = 0;

    for (let i = 0; i < cadena.length; i++) {
        let letra = cadena.charAt(i).toLowerCase();

        if (letra == "a" || letra == "e" || letra == "i" || letra == "o" || letra == "u") {
            vocales++;
        }
    }

    solu.innerHTML += "Cantidad de vocales: " + vocales;
}

/* 6. Escribe un programa en Javascript que codifique un programa que permita cargar una oración
por teclado, luego mostrar cada palabra ingresada en una línea distinta.
Por ejemplo si introduzco: La mañana está fría.
Debe aparecer:
La
mañana
está
fría. */

function ejercicio6() {
    let frase = prompt("Introduce una frase:");

    let palabras = frase.split(" ");

    for (let i = 0; i < palabras.length; i++) {
        solu.textContent = palabras[i];
    }
}

/* 7. Escribe un programa en Javascript que solicite una dirección de mail y compruebe que tiene
una arroba y después un punto. */

function ejercicio7() {
    let correo = prompt("Introduce una dirección de correo:");

    let arroba = correo.indexOf("@");
    let punto = correo.indexOf(".");

    if (arroba != -1 && punto != -1) {
        solu.textcontent = "El correo contiene una arroba y un punto.";
    } else {
        solu.textcontent = "El correo no es válido.";
    }
}

/* 8. Escribe un programa en Javascript que solicite una palabra o texto por teclado y determinar
si es o no una palabra palíndromo. (Palabra que se lee de igual manera de adelante hacia atrás,
que de atrás hacia delante) */

function ejercicio8() {
    let palabra = prompt("Introduce una palabra:");

    let inversa = "";

    for (let i = palabra.length - 1; i >= 0; i--) {
        inversa += palabra.charAt(i);
    }

    if (palabra == inversa) {
        solu.textcontent = "Es palíndromo";
    } else {
        solu.textcontent = "No es palíndromo";
    }
}