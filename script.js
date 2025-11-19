function obtenerTexto(){
    return document.getElementById("texto_area").value || "";
}

function mostrarResultado(txt){
    document.getElementById("resultados").innerText = txt;
}

function fn1_contarPalabras(){
    var t = obtenerTexto();
    var count = 0;
    var dentro = false;
    for(var i=0;i<t.length;i++){
        var c = t[i];
        if(c !== " " && c !== "\n"){
            if(!dentro){ count++; dentro = true; }
        } else {
            dentro = false;
        }
    }
    mostrarResultado("Número de palabras: " + count);
}

function fn2_contarPuntuacion(){
    var t = obtenerTexto();
    var signos = ".,;:!?¿¡\"";
    var total = 0;
    for(var i=0;i<t.length;i++){
        for(var j=0;j<signos.length;j++){
            if(t[i] === signos[j]) total++;
        }
    }
    mostrarResultado("Signos de puntuación: " + total);
}

function fn3_contarVocales(){
    var t = obtenerTexto();
    var vocales = "aeiouAEIOU";
    var total = 0;
    for(var i=0;i<t.length;i++){
        for(var j=0;j<vocales.length;j++){
            if(t[i] === vocales[j]) total++;
        }
    }
    mostrarResultado("Cantidad de vocales: " + total);
}

function fn4_contarConsonantes(){
    var t = obtenerTexto();
    var vocales = "aeiouAEIOU";
    var total = 0;
    for(var i=0;i<t.length;i++){
        var c = t[i];
        if((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")){
            var esV = false;
            for(var j=0;j<vocales.length;j++){
                if(c === vocales[j]) esV = true;
            }
            if(!esV) total++;
        }
    }
    mostrarResultado("Cantidad de consonantes: " + total);
}

function fn5_contarDigitos(){
    var t = obtenerTexto();
    var total = 0;
    for(var i=0;i<t.length;i++){
        if(t[i] >= "0" && t[i] <= "9") total++;
    }
    mostrarResultado("Cantidad de dígitos: " + total);
}

function esInicioPalabraLocal(texto, pos){
    if(pos === 0 && texto[pos] !== " " && texto[pos] !== "\n") return true;
    if(texto[pos] !== " " && texto[pos] !== "\n" && (texto[pos-1] === " " || texto[pos-1] === "\n")) return true;
    return false;
}

function fn6_palabrasMayusInicial(){
    var t = obtenerTexto();
    var total = 0;
    for(var i=0;i<t.length;i++){
        if(esInicioPalabraLocal(t,i)){
            var c = t[i];
            if(c >= "A" && c <= "Z") total++;
        }
    }
    mostrarResultado("Palabras con mayúscula inicial: " + total);
}

function fn7_palabrasMinusInicial(){
    var t = obtenerTexto();
    var total = 0;
    for(var i=0;i<t.length;i++){
        if(esInicioPalabraLocal(t,i)){
            var c = t[i];
            if(c >= "a" && c <= "z") total++;
        }
    }
    mostrarResultado("Palabras con minúscula inicial: " + total);
}

function fn8_contarParrafos(){
    var t = obtenerTexto();
    if(t.length === 0){ mostrarResultado("Número de párrafos: 0"); return; }
    var total = 1;
    for(var i=0;i<t.length;i++){
        if(t[i] === "\n") total++;
    }
    mostrarResultado("Número de párrafos: " + total);
}

function fn9_invertirTexto(){
    var t = obtenerTexto();
    var inv = "";
    for(var i=t.length-1;i>=0;i--){
        inv += t[i];
    }
    mostrarResultado("Texto invertido: " + inv);
}

function fn10_contarCaracteres(){
    var t = obtenerTexto();
    mostrarResultado("Total de caracteres: " + t.length);
}

function fn11_buscarPalabra(){
    var texto = obtenerTexto();
    var palabra = document.getElementById("input_buscar_palabra").value || "";
    if(palabra.length === 0){ mostrarResultado("Escribe la palabra a buscar."); return; }
    var pLen = palabra.length;
    var encontrado = false;
    for(var i=0;i<=texto.length - pLen;i++){
        var ok = true;
        for(var j=0;j<pLen;j++){
            if(texto[i+j] !== palabra[j]){ ok = false; break; }
        }
        if(ok){ encontrado = true; break; }
    }
    if(encontrado) mostrarResultado("La palabra '" + palabra + "' sí se encuentra en el texto.");
    else mostrarResultado("La palabra '" + palabra + "' no se encuentra en el texto.");
}

function fn12_contarCaracter(){
    var texto = obtenerTexto();
    var caracter = document.getElementById("input_contar_caracter").value || "";
    if(caracter.length === 0){ mostrarResultado("Escribe el carácter a contar."); return; }
    var c = caracter[0];
    var total = 0;
    for(var i=0;i<texto.length;i++){
        if(texto[i] === c) total++;
    }
    mostrarResultado("El carácter '" + c + "' aparece " + total + " veces.");
}

function fn13_contarPosPares(){
    var t = obtenerTexto();
    var total = 0;
    for(var i=0;i<t.length;i++){
        if(i % 2 === 0) total++;
    }
    mostrarResultado("Caracteres en posiciones pares: " + total);
}

function fn14_contarPosImpares(){
    var t = obtenerTexto();
    var total = 0;
    for(var i=0;i<t.length;i++){
        if(i % 2 !== 0) total++;
    }
    mostrarResultado("Caracteres en posiciones impares: " + total);
}

function fn15_anadirInicioFinal(){
    var t = obtenerTexto();
    var frag = document.getElementById("input_fragmento").value || "";
    var inicio = frag + (frag.length ? " " : "") + t;
    var fin = t + (frag.length ? " " : "") + frag;
    mostrarResultado("Al inicio: " + inicio + "\n\nAl final: " + fin);
}