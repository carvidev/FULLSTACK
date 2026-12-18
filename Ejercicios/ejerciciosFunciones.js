let solu = document.querySelector("#solucion")

/* 1. Escribe una función que sume los dos enteros que se le pasen como parámetro. Después
crea una página web que solicite al usuario dos números, compruebe que son enteros y
llame a la función para sumarlos. Posteriormente imprimirá en la página el resultado
devuelto por la función. */

function ejercicio1() {
    function sumar(num1, num2) {
        return num1 + num2;
    }

    let n1 = parseInt(prompt("Introduce el primer número:"));
    let n2 = parseInt(prompt("Introduce el segundo número:"));

    if (Number.isInteger(n1) && Number.isInteger(n2)) {
        solu.innerHTML = "La suma es: " + sumar(n1, n2);
    } else {
        solu.innerHTML = "Debes introducir números enteros.";
    }
}

/* 2. Solicita al usuario 2 números con decimales y a continuación pide al usuario que
introduzca una acción (1-Sumar, 2-Restar, 3-Multiplicar, 4-Dividir). Realiza la operación
definida por el usuario y muestra el resultado sin decimales (haz el redondeo clásico).
Comprueba para la división si se trata de un NaN e indícaselo al usuario. Debes utilizar
una función para hacer el cálculo */

function ejercicio2() {
    function calcular(n1, n2, accion) {
        let resultado;

        if (accion == 1) {
            resultado = n1 + n2;
        } else if (accion == 2) {
            resultado = n1 - n2;
        } else if (accion == 3) {
            resultado = n1 * n2;
        } else if (accion == 4) {
            resultado = n1 / n2;
        }

        return resultado;
    }

    let num1 = parseFloat(prompt("Introduce el primer número:"));
    let num2 = parseFloat(prompt("Introduce el segundo número:"));

    let accion = parseInt(prompt("1-Sumar, 2-Restar, 3-Multiplicar, 4-Dividir"));

    let resultado = calcular(num1, num2, accion);

    if (isNaN(resultado)) {
        solu.innerHTML = "El resultado es NaN.";
    } else {
        solu.innerHTML = "Resultado: " + Math.round(resultado);
    }
}

/* 3. Escribe una función a la que le pasamos una cadena y devolverá verdadero si la cadena
es fin (en mayúscula, minúscula…) y falso en otro caso. Después haz una página que pida
al usuario una palabra y, utilizando la función creada, escriba si la palabra escrita es fin
(en cualquiera de sus variantes) o no */

function ejercicio3() {
    function esFin(cadena) {
        return cadena.toLowerCase() == "fin";
    }

    let palabra = prompt("Introduce una palabra:");

    if (esFin(palabra)) {
        solu.innerHTML = "La palabra es FIN.";
    } else {
        solu.innerHTML = "La palabra no es FIN.";
    }
}

/* 4. Escribe una función a la que se le pase un array de enteros y devuelva el mayor. Después
crea una página web que solicite al usuario números y los vaya introduciendo en un
array; terminará al escribir la palabra fin (utiliza la función de 3). Después utilizará la
función anteriormente creada para devolver el mayor número del array.*/

function ejercicio4() {
    function esFin(cadena) {
        return cadena.toLowerCase() == "fin";
    }

    function mayor(array) {
        let max = array[0];

        for (let i = 1; i < array.length; i++) {
            if (array[i] > max) {
                max = array[i];
            }
        }

        return max;
    }

    let numeros = [];
    let entrada;

    do {
        entrada = prompt("Introduce un número o FIN:");

        if (!esFin(entrada)) {
            numeros.push(parseInt(entrada));
        }

    } while (!esFin(entrada));

    solu.innerHTML = "El número mayor es: " + mayor(numeros);
}

/* 5. Escribe una función a la que se le pase un array de enteros y devuelva la media. Después
crea una página web que solicite al usuario números y los vaya introduciendo en un
array; terminará al escribir la palabra fin (utiliza la función de 3). Después utilizará la
función anteriormente creada para devolver la media. */

function ejercicio5() {
    function esFin(cadena) {
        return cadena.toLowerCase() == "fin";
    }

    function media(array) {
        let suma = 0;

        for (let i = 0; i < array.length; i++) {
            suma = suma + array[i];
        }

        return suma / array.length;
    }

    let numeros = [];
    let entrada;

    do {
        entrada = prompt("Introduce un número o FIN:");

        if (!esFin(entrada)) {
            numeros.push(parseInt(entrada));
        }

    } while (!esFin(entrada));

    solu.innerHTML = "La media es: " + media(numeros);
}

/* 6. Crea un programa que no pare de solicitar nombres de series hasta que el usuario pulse
cancelar. Guarda todas las series en un array. Crea una función a la que le pases el array
y que devuelva un listado (<ul>, <li>) de todas las series introducidas por el usuario.*/

function ejercicio6() {
    function listarSeries(array) {
        let listado = "<ul>";

        for (let i = 0; i < array.length; i++) {
            listado += "<li>" + array[i] + "</li>";
        }

        listado += "</ul>";

        return listado;
    }

    let series = [];
    let serie;

    do {
        serie = prompt("Introduce una serie:");

        if (serie != null) {
            series.push(serie);
        }

    } while (serie != null);

    solu.innerHTML = listarSeries(series);
}

/* 7. Crea una función que calcule el factorial de un número pasado como parámetro.
Después debe pedir un número al usuario y mostrar por pantalla el valor devuelto por
la función. */

function ejercicio7() {
    function factorial(num) {
        let resultado = 1;

        for (let i = 1; i <= num; i++) {
            resultado = resultado * i;
        }

        return resultado;
    }

    let numero = parseInt(prompt("Introduce un número:"));

    solu.innerHTML = "El factorial es: " + factorial(numero);
}

/* 8. Crea una función a la que se le pase una palabra y devuelva la palabra invertida.
Después, pide una palabra al usuario y utiliza esa función para mostrar la palabra
invertida de nuevo. */

function ejercicio8() {

}

/* 9. Crea un array con 10 direcciones direcciones web. Crea una función que reciba un array
y devuelva el código HTML para imprimir por pantalla un listado con enlaces a las
direcciones web del array. */
function listadoEnlaces(arrayDirecciones) {
    let salida = "<ul>"
    for (i in arrayDirecciones) {
        salida += "<li><a href=' "+arrayDirecciones+"'>" +arrayDirecciones[i]+ "</a>" + "<br>";
    }
    salida += "</ul>"
    return salida;
}

function ejercicio9() {
    let direcciones = ['www.google.es', 'www.amazon.es', 'www.marca.es', 'www.iescuravalera.es', 'www.midu.dev', 'www.aprendejavascript.es', 'www.youtube.es', 'www.instagram.es', 'www.x.com', 'www.facebook.es']
    solu.innerHTML = listadoEnlaces(direcciones);
}

/* 10. Crea una función que reciba un texto y devuelva el texto en mayúsculas y con las
palabras separadas por guiones (-). Solicita al usuario que introduzca este texto por
pantalla. */

function ejercicio10() {

}

/* 11. Definir una función que muestre información sobre una cadena de texto que se le pasa
como argumento. A partir de la cadena que se le pasa, la función determina si esa
cadena está formada sólo por mayúsculas, sólo por minúsculas o por una mezcla de
ambas. La cadena es introducida por el usuario */

function ejercicio11() {
    function comprobar(cadena) {
        if (cadena == cadena.toUpperCase()) {
            return "Está formada solo por mayúsculas.";
        } else if (cadena == cadena.toLowerCase()) {
            return "Está formada solo por minúsculas.";
        } else {
            return "Tiene mayúsculas y minúsculas mezcladas.";
        }
    }

    let texto = prompt("Introduce una cadena:");

    solu.innerHTML = comprobar(texto);
}

/* 12. El cálculo de la letra del Documento Nacional de Identidad (DNI) es un proceso
matemático sencillo que se basa en obtener el resto de la división entera del número de
DNI y el número 23. A partir del resto de la división, se obtiene la letra seleccionándola
dentro de un array de letras. El array de letras es: ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D',
'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T']
    Ejemplos:
    a. si el resto de la división es 0, la letra del DNI es la T
    b. si el resto es 3 la letra es la A.
    Con estos datos, elabora un pequeño script que:
    i. Almacene en una variable el número de DNI indicado por el usuario y en otra
    variable la letra del DNI que se ha indicado. (Pista: si se quiere pedir
    directamente al usuario que indique su número y su letra, se puede utilizar la
    función prompt())
    ii. En primer lugar (y en una sola instrucción) se debe comprobar si el número es
    menor que 0 o mayor que 99999999. Si ese es el caso, se muestra un mensaje
    al usuario indicando que el número proporcionado no es válido y el programa
    no muestra más mensajes.
    iii. Si el número es válido, se calcula la letra que le corresponde según el método
    explicado anteriormente.
    iv. Una vez calculada la letra, se debe comparar con la letra indicada por el usuario.
    Si no coinciden, se muestra un mensaje al usuario diciéndole que la letra que ha
    indicado no es correcta. En otro caso, se muestra un mensaje indicando que el
    número y la letra de DNI son correctos.*/

function ejercicio12() {
    let letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

    let numero = parseInt(prompt("Introduce el número de DNI:"));
    let letra = prompt("Introduce la letra del DNI:");

    if (numero < 0 || numero > 99999999) {
        solu.innerHTML = "El número de DNI no es válido.";
    } else {
        let resto = numero % 23;
        let letraCorrecta = letras[resto];

        if (letra.toUpperCase() != letraCorrecta) {
            solu.innerHTML = "La letra del DNI no es correcta.";
        } else {
            solu.innerHTML = "El número y la letra del DNI son correctos.";
        }
    }
}