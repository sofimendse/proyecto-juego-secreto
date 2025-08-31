function mensaje(){
    console.log("Hola, mundo!");
}
mensaje();
//------------------------------------

function saludo(nombre){
    console.log(`Hola, ${nombre}!`);
}
saludo();
//------------------------------------
function calculoDoble(numero){
    return numero * 2;
}
let resultadoDeDoble = calculoDoble(5);
console.log(resultadoDeDoble);
//------------------------------------
function calcularPromedio(numeroUno, numeroDos, numeroTres){
    return (numeroUno + numeroDos + numeroTres) / 3;
}
let resultadoPromedio = calcularPromedio(10, 20, 30);
console.log(resultadoPromedio);
//------------------------------------
function calcularMayor(a, b){
    return a>b ? a : b; //pregunta si a>b, si es v muestra a : sino b;
    }
let numeroMayor = calcularMayor (10, 20);
console.log(numeroMayor);
//------------------------------------
function calcularCuadrado (c){
    return c * c;
}
let resultadoCuadrado = calcularCuadrado(5);
console.log(resultadoCuadrado);
//------------------------------------
