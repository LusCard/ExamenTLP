interface Maquina {
  nombre: string;
  RAM: string;
  procesador: string;
  detalles(): void;
}

class Servidor implements Maquina {
  nombre: string;
  RAM: string;
  procesador: string;

  constructor(nombre: string, RAM: string, procesador: string) {
    this.nombre = nombre;
    this.RAM = RAM;
    this.procesador = procesador;
  }
  detalles() {
    console.log(
      `Servidor ${this.nombre}  con ${this.RAM} RAM y procesador ${this.procesador}`
    );
  }
}
class EquipoFactory {
  tipo: string = "";
  maquina: Maquina;

  constructor() {}
  crearEquipo(
    tipo: string,
    nombre: string,
    RAM: string,
    procesador: string
  ): Maquina {
    if (tipo == "Servidor") {
      this.maquina = new Servidor(nombre, RAM, procesador);
    }
    return this.maquina;
  }
}

const factory = new EquipoFactory();
const server = factory.crearEquipo(
  "Servidor",
  "Dell PowerEdge",
  "32GB",
  "Xeon"
);
console.log(server.detalles());
