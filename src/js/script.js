function calcularSalarioNeto(){

}
function calcularSalarioBruto(){

}
function calcularAuxilioTransporte(){

}
function calcularValorHorasExtras(){

}

let valorHora = Number(prompt("Ingrese el valor de la hora: "))
let cantidadHoras = Number(prompt("Ingrese la cantidad de horas: "))


let repetir = false

while(repetir){
    calcularSalarioBruto()
    let opcion = prompt("¿Desea registrar otro salario \n1 - si\n2 - no")
    if(opcion == "2"){
        repetir = false
    }
}