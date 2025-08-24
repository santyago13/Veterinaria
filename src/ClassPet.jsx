class ClassPet {
  #nombreMascota;
  #nombreDuenio;
  #fecha;
  #hora;
  #sintomas;

  constructor(nombreMascota, nombreDuenio, fecha, hora, sintomas) {
    this.#nombreMascota = nombreMascota;
    this.#nombreDuenio = nombreDuenio;
    this.#fecha = fecha;
    this.#hora = hora;
    this.#sintomas = sintomas;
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

  toJSON() {
    return {
      nombreMascota: this.#nombreMascota,
      nombreDuenio: this.#nombreDuenio,
      fecha: this.#fecha,
      hora: this.#hora,
      sintomas: this.#sintomas,
    };
  }
}
