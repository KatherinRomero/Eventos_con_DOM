// Evento onclick
// 1. Forma de llamar a una función desde el HTML
function cambiarTexto(titulo) {
  titulo.innerHTML = "Nuevo Título";
}

// 2. Forma de llamar a una función desde el HTML
function cambiarTexto2() {
  document.getElementById("mensaje").innerHTML = "Mensaje secreto";
}
document.getElementById("titulo2").onclick = cambiarTexto2;

// Evento onload
function carga() {
  alert("Página cargada");
}

// Evento onchange
function cambiar() {
  var select = document.getElementById("convertir");
  var valor = select.value; // Obtiene el valor seleccionado
  document.getElementById("resultado").innerText = "Tu carro es " + valor;
}

// Evento oninput
function convertir(nombre) {
  nombre.value = nombre.value.toUpperCase();
}

// Evento onmouseover
function sobre(elemento) {
  elemento.style.backgroundColor = "#C7578F";
}

// Evento onmouseout
function fuera(elemento) {
  elemento.style.backgroundColor = "#57C7C7";
}

// Evento onkeydown 
function presionar() {
  alert("Has presionado una tecla");
}     

// Evento onkeyup
function soltar() {
  alert("Has soltado la tecla");
} 

// Evento onfocus
function pink(input) {
  input.style.backgroundColor = "pink";
}

// Evento onblur
function purple(input) {
  input.style.backgroundColor = "#A663F8";
}

// Evento addEventListener
// Lógica de la función flecha: const nombreFuncion = (parametro) => { ... }
document.getElementById("convinado").addEventListener("focus", (evento) => {
  evento.target.style.backgroundColor = "#BB8FBD";
});