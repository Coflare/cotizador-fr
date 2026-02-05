export class Employee {
  constructor({
    id,
    nombres,
    apellidos,
    cedula,
    tipoDocumento,
    edad,
    rh,
    img,
  }) {
    this.id = id
    this.nombres = nombres
    this.apellidos = apellidos
    this.cedula = cedula
    this.tipoDocumento = tipoDocumento
    this.edad = edad
    this.rh = rh
    this.img = img
  }
}
