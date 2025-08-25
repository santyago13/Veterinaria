import { v4 as uuidv4 } from "uuid";

class Mascota {
  #nombreMascota;
  #nombreDuenio;
  #fecha;
  #hora;
  #sintomas;
  #id;

  constructor(nombreMascota, nombreDuenio, fecha, hora, sintomas) {
    this.#nombreMascota = nombreMascota;
    this.#nombreDuenio = nombreDuenio;
    this.#fecha = fecha;
    this.#hora = hora;
    this.#sintomas = sintomas;
    this.#id = uuidv4();
  }

  // Getters
  get nombreMascota() {
    return this.#nombreMascota;
  }

  get nombreDuenio() {
    return this.#nombreDuenio;
  }

  get fecha() {
    return this.#fecha;
  }

  get hora() {
    return this.#hora;
  }

  get sintomas() {
    return this.#sintomas;
  }

  get id() {
    return this.#id;
  }

  // Setters
  set nombreMascota(valor) {
    this.#nombreMascota = valor;
  }

  set nombreDuenio(valor) {
    this.#nombreDuenio = valor;
  }

  set fecha(valor) {
    this.#fecha = valor;
  }

  set hora(valor) {
    this.#hora = valor;
  }

  set sintomas(valor) {
    this.#sintomas = valor;
  }

  set id(valor) {
    this.#id = valor;
  }

  toJSON() {
    return {
      nombreMascota: this.#nombreMascota,
      nombreDuenio: this.#nombreDuenio,
      fecha: this.#fecha,
      hora: this.#hora,
      sintomas: this.#sintomas,
      id: this.#id,
    };
  }
}

export default Mascota;
