let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    //let numeroDeUsuario = document.querySelector("input") //cajita blanca en web, etiqueta en HTML
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    //console.log(typeof(numeroDeUsuario));     se comprueba que se comparan mismos tipos con parseInt(enteros)
    //console.log(typeof(numeroSecreto));

    //console.log(numeroDeUsuario === numeroSecreto); //triple igual es para que sean igual en valor y en dato
    
    
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento("p", `Acertaste el número en ${intentos} ${intentos === 1 ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else if (numeroDeUsuario > numeroSecreto){
        asignarTextoElemento("p", "El número secreto es menor");
        intentos++;
        limpiarCaja();
    } else{
        asignarTextoElemento("p", "El número secreto es mayor");
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
   // let valorCaja = document.querySelector("#valorUsuario").value = "";
   document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {

    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    //si el numero generado esta incluido en la lista
    console.log(numeroGenerado);
    console.log (listaNumerosSorteados); 
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p", "Ya se sortearon todos los números posibles");
    } else{

        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
          listaNumerosSorteados.push(numeroGenerado);
          return numeroGenerado;
 
    }
    //let numeroSecreto = Math.floor(Math.random()*10)+1;
    }
}

function condicionesIniciales(){
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p", `Indique un número del 1 al ${numeroMaximo}`);
    numeroSecreto= generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalo de números
    //generar el número aleatorio
    //inicializar el número de intentos
    condicionesIniciales();
    //deshabilitar el boton de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
    //Para reiniciar el juego se necesita hacer toda esta serie de actividades

}
condicionesIniciales();



