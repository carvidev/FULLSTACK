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
    let cadena = prompt("Introduce una cadena:");

    // a) Mostrar cadena
    function mostrarCadena(cadena) {
        return cadena;
    }

    // b) Número de caracteres
    function numeroCaracteres(cadena) {
        return cadena.length;
    }

    // c) Primera letra
    function primeraLetra(cadena) {
        return cadena.charAt(0);
    }

    // d) Tres primeros caracteres
    function tresPrimeros(cadena) {
        return cadena.substring(0, 3);
    }

    // e) Comprobar si contiene hola
    function contieneHola(cadena) {
        return cadena.indexOf("hola") != -1;
    }

    // f) Convertir a mayúsculas
    function mayusculas(cadena) {
        return cadena.toUpperCase();
    }

    // g) Convertir a minúsculas
    function minusculas(cadena) {
        return cadena.toLowerCase();
    }

    // Mostrar resultados
    solu.innerHTML =
        "Cadena introducida: " + mostrarCadena(cadena) + "<br>" +
        "Número de caracteres: " + numeroCaracteres(cadena) + "<br>" +
        "Primera letra: " + primeraLetra(cadena) + "<br>" +
        "Tres primeros caracteres: " + tresPrimeros(cadena) + "<br>" +
        "Contiene hola: " + contieneHola(cadena) + "<br>" +
        "Mayúsculas: " + mayusculas(cadena) + "<br>" +
        "Minúsculas: " + minusculas(cadena);
}

/* 2. Escribe un programa en Javascript que solicite palabras por teclado hasta que se introduzca
la palabra Fin sin contemplar mayúsculas ni minúsculas(para salir se pueda teclear fin, Fin o FIN)
y mostrar cuántos (el número) nombres se ingresaron. */

function ejercicio2() {
    let solu = document.querySelector("#solucion");

    let palabra;
    let contador = 0;

    do {
        palabra = prompt("Introduce una palabra (FIN para terminar):");

        if (palabra.toLowerCase() != "fin") {
            contador++;
        }

    } while (palabra.toLowerCase() != "fin");

    solu.innerHTML = "Número de palabras introducidas: " + contador;
}

/* 3. Solicita al usuario que introduzca un texto que contenga al menos la letra A en mayúsculas.
Solicita el texto hasta que el usuario introduzca la cadena con al menos una letra A. */

function ejercicio3() {
    let solu = document.querySelector("#solucion");

    let texto;

    do {
        texto = prompt("Introduce un texto que contenga la letra A mayúscula:");

    } while (!texto.includes("A"));

    solu.innerHTML = "Texto introducido correctamente: " + texto;
}

/* 4. Escribe un programa en Javascript que solicite una frase y después una clave. El programa
buscará la clave en la frase. Si la frase contiene la clave, debe imprimir la posición, de lo contrario
una leyenda que indique que no está. */

function ejercicio4() {
    let solu = document.querySelector("#solucion");

    let frase = prompt("Introduce una frase:");
    let clave = prompt("Introduce la clave que quieres buscar:");

    let posicion = frase.indexOf(clave);

    if (posicion != -1) {
        solu.innerHTML = "La clave se encuentra en la posición: " + posicion;
    } else {
        solu.innerHTML = "La clave no está en la frase.";
    }
}

/* 5. Escribe un programa en Javascript que solicite una cadena por teclado y luego debe imprimir:
    a) La primera mitad de los caracteres de la cadena.
    b) El último carácter.
    c) La cadena en forma inversa.
    d) Cada carácter del String separado con un guión.
    e) Cantidad de vocales almacenadas. */

function ejercicio5() {
    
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
    
}

/* 7. Escribe un programa en Javascript que solicite una dirección de mail y compruebe que tiene
una arroba y después un punto. */

function ejercicio7() {

}

/* 8. Escribe un programa en Javascript que solicite una palabra o texto por teclado y determinar
si es o no una palabra palíndromo. (Palabra que se lee de igual manera de adelante hacia atrás,
que de atrás hacia delante) */

function ejercicio8() {
    
}