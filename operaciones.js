const fs = require ('fs')

const registrar = (nombre, edad, animal, color, enfermedad) => {
    let id = new Date()
    let paciente = {
        id: id,
        nombre: nombre,
        edad: edad,
        animal: animal,
        color: color,
        enfermedad: enfermedad}
    const totalCitas = JSON.parse(fs.readFileSync("citas.json", "utf8"))
    totalCitas.push(paciente)
    fs.writeFileSync("citas.json", JSON.stringify(totalCitas))
    console.log(`paciente ${nombre} creado con exito`) }

   
const leer = (nombre) => {
    const pacientes = JSON.parse(fs.readFileSync("citas.json", "utf8"))
   console.log(pacientes) 
}

module.exports = {registrar, leer}