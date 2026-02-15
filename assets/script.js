// --------------------
// PUNTO 2 (pintar)
// --------------------

const ele = document.getElementById("ele1");

if (ele) {
  function pintar(elemento, color = "green") {
    elemento.style.backgroundColor = color;
  }

  pintar(ele);

  ele.addEventListener("click", function () {
    pintar(ele, "yellow");
  });
}


// --------------------
// PUNTO 3 (4_colores)
// --------------------

const azul = document.getElementById("azul");
const rojo = document.getElementById("rojo");
const verde = document.getElementById("verde");
const amarillo = document.getElementById("amarillo");

if (azul) {
  azul.addEventListener("click", function () {
    this.style.backgroundColor = "black";
  });

  rojo.addEventListener("click", function () {
    this.style.backgroundColor = "black";
  });

  verde.addEventListener("click", function () {
    this.style.backgroundColor = "black";
  });

  amarillo.addEventListener("click", function () {
    this.style.backgroundColor = "black";
  });
}


// teclado
let colorGlobal = "";

document.addEventListener("keydown", function (event) {

  const keyDiv = document.getElementById("key");
  const azul = document.getElementById("azul");
  const rojo = document.getElementById("rojo");
  const verde = document.getElementById("verde");
  const amarillo = document.getElementById("amarillo");

  if (event.key === "a" || event.key === "A") {
    colorGlobal = "pink";
    if (keyDiv) keyDiv.style.backgroundColor = colorGlobal;
    if (azul) azul.style.backgroundColor = colorGlobal;
    if (rojo) rojo.style.backgroundColor = colorGlobal;
    if (verde) verde.style.backgroundColor = colorGlobal;
    if (amarillo) amarillo.style.backgroundColor = colorGlobal;

  } else if (event.key === "s" || event.key === "S") {
    colorGlobal = "orange";
    if (keyDiv) keyDiv.style.backgroundColor = colorGlobal;
    if (azul) azul.style.backgroundColor = colorGlobal;
    if (rojo) rojo.style.backgroundColor = colorGlobal;
    if (verde) verde.style.backgroundColor = colorGlobal;
    if (amarillo) amarillo.style.backgroundColor = colorGlobal;

  } else if (event.key === "d" || event.key === "D") {
    colorGlobal = "skyblue";
    if (keyDiv) keyDiv.style.backgroundColor = colorGlobal;
    if (azul) azul.style.backgroundColor = colorGlobal;
    if (rojo) rojo.style.backgroundColor = colorGlobal;
    if (verde) verde.style.backgroundColor = colorGlobal;
    if (amarillo) amarillo.style.backgroundColor = colorGlobal;

  } else if (event.key === "q") {
    crearDiv("purple");

  } else if (event.key === "w") {
    crearDiv("gray");

  } else if (event.key === "e") {
    crearDiv("brown");
  }

});


function crearDiv(color) {
  const nuevoDiv = document.createElement("div");
  nuevoDiv.style.width = "200px";
  nuevoDiv.style.height = "200px";
  nuevoDiv.style.backgroundColor = color;
  nuevoDiv.style.border = "1px solid black";
  document.body.appendChild(nuevoDiv);
}


