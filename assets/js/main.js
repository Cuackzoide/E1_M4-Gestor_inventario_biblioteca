class libro {
  constructor(titulo, autor, estado) {
    this.titulo = titulo;
    this.autor = autor;
    this.estado = estado;
  }
  mostrarInfo() {
    console.log(
      `El libro "${this.titulo}" 
      de ${this.autor} 
      se encuentra ${this.estado}`
    );
  }
}
const inventario = [];

do {
  let titulo = prompt("ingrese el titulo del nuevo libro");
  let autor = prompt("ingrese el autor del nuevo libro");
  let estado = prompt(
    "ingrese el estado (disponible o prestado) del nuevo libro"
  );
  if (
    titulo !== null &&
    titulo.trim().toLowerCase() !== "" &&
    autor !== null &&
    autor.trim().toLowerCase !== "" &&
    estado !== null &&
    (estado.trim().toLowerCase() === "disponible" ||
      estado.trim().toLowerCase() === "prestado")
  ) {
    const nuevoLibro = new libro(titulo, autor, estado);
    inventario.push(nuevoLibro);
  } else {
    confirm("Error, los datos ingresados son incorrectos");
  }
} while (confirm("¿Desea agregar otro libro?"));

for (libros of inventario) {
  libros.mostrarInfo();
}
