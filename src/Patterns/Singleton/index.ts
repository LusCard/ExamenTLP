class Configuracion {
  private static instancia: Configuracion;

  obtenerInstancia() {
    if (!Configuracion.instancia) {
      const instancia = new Configuracion();
      return instancia;
    }
  }
}
