import  Ej1  from './Ej1.js'

const mensaje = Ej1('texto1', 'texto2')
console.log(mensaje)


import { PI, sumar, restar, multiplicar, dividir } from "./Matematica.js"

console.log(PI)
console.log(sumar(5,3))
console.log(restar(5,3))
console.log(multiplicar(5,3))
console.log(dividir(6,3))

import { Alumno } from "./alumno.js"

let alumno1 = new Alumno("juan",12345678)
let alumno2 = new Alumno("ana",87654321)

console.log(alumno1)
console.log(alumno2)

import fs from "fs"

function copiar(origen, destino){

    // leer archivo
    const contenido = fs.readFileSync(origen, "utf-8")

    // escribir archivo nuevo
    fs.writeFileSync(destino, contenido)

    console.log("Archivo copiado correctamente")

}

copiar("./entrada.txt","./salida.txt")