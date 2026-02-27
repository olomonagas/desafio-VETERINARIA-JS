const {registrar, leer} = require("./operaciones.js")

const argumentos = process.argv.slice(2)

if (argumentos[0] === "registrar"){
    const nombre = argumentos[1]
    const edad = argumentos[2]
    const animal = argumentos[3]
    const color = argumentos[4]
    const enfermedad = argumentos[5]
    
    registrar(nombre, edad, animal, color, enfermedad)
 } 
 
 if(argumentos[0] === "leer"){
    leer()
}