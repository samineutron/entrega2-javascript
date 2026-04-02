
const misPerfumes = []

const datoLocal = localStorage.getItem("perfumes")

if (!datoLocal) {
  localStorage.setItem("perfumes", JSON.stringify(misPerfumes))
}

class Perfume {
  constructor(nombre, marca,contenido, precio) {
    this.nombre = nombre;
    this.marca = marca;
    this.contenido = contenido;
    this.precio = precio;
  }
}

const tabla = document.getElementById('mainTable');

function mostrarPerfume() {
  const datoPerfume = JSON.parse(localStorage.getItem("perfumes"));
  const crearTabla = document.createDocumentFragment();
  const tbody = document.createElement("tbody");

  datoPerfume.forEach( (perfume) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <th scope="row">${perfume.nombre}</th>
      <td>${perfume.marca}</td>
      <td>${perfume.contenido}</td>
      <td>$${perfume.precio}</td>
    `;
    tbody.appendChild(tr);
  });
  crearTabla.appendChild(tbody);
  tabla.appendChild(crearTabla)
}

mostrarPerfume() //Aqui ejecutamos al principio la funcion de mostrarPerfume para mostrar los perfumes ya guardados

function aniadirPerfume() {
  let nombre = document.getElementById('nombre');
  let marca = document.getElementById('marca');
  let contenido = document.getElementById('contenido');
  let precio = document.getElementById('precio');

  const nuevoPerfume = new Perfume(nombre.value, marca.value, contenido.value, precio.value)

  const datoPerfume = JSON.parse(localStorage.getItem("perfumes"))
  datoPerfume.push(nuevoPerfume)
  localStorage.setItem("perfumes", JSON.stringify(datoPerfume))
  alert("Se ha creado con éxito");

  nombre.value = "";
  marca.value = "";
  contenido.value = "";
  precio.value = "";
}

const form = document.getElementById("form")
form.addEventListener("submit", (e) => {
  e.preventDefault()
  aniadirPerfume()
});

const actualizar = document.getElementById("actualizar")
actualizar.addEventListener("click", ()=>location.reload())

function mostrarIndice() {
  const datoPerfume = JSON.parse(localStorage.getItem("perfumes"));
  const crearTabla = document.createDocumentFragment();
  const tbody = document.createElement("tbody");

  datoPerfume.forEach( (perfume, indice) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <th scope="row">${perfume.nombre}</th>
      <td>${indice}</td>
    `;
    tbody.appendChild(tr);
  });
  crearTabla.appendChild(tbody);
  tablaEliminar.appendChild(crearTabla)

}

function eliminarPerfume() {
  const datoPerfume = JSON.parse(localStorage.getItem("perfumes"));
  let indice = document.getElementById('indice');

  alert("Se ha eliminado el Perfume: ", datoPerfume[indice.value])
  datoPerfume.splice(indice.value, 1)
  localStorage.setItem("perfumes", JSON.stringify(datoPerfume))
}

const btnEliminar = document.getElementById("btnEliminar")
btnEliminar.addEventListener("click", ()=>{
  mostrarIndice();
})

const submitEliminar = document.getElementById("submitEliminar")
submitEliminar.addEventListener("click", ()=>{
  eliminarPerfume();
})

const tablaEliminar = document.getElementById('tablaEliminar');


/* while (true) {
  const respuesta = prompt(`Bienvenido a tu colección de perfumes!
    Qué deseas hacer?:
    1.- Añadir perfume
    2.- Eliminar perfume
    3.- Ver mi coleccion de perfumes
    4.- Salir`);

  if (respuesta == 1) {
    aniadirPerfume();
  } else if (respuesta == 2){
    eliminarPerfume();
  } else if (respuesta == 3){
    mostrarPerfume();
  } else if (respuesta == 4){
    break;
  }
} */