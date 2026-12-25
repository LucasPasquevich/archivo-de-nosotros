"use strict";

const deploy = document.querySelector("#deploy");
const diagnostico = document.querySelector("#diagnostico");
const rutaDatos = "./data/punto.json";

function leerQR() {
  const token = new URLSearchParams(location.hash.slice(1)).get("p");
  if (!token || token.length > 64 || !/^[A-Za-z0-9_-]+$/.test(token)) return null;

  try {
    const lectura = atob(token.replace(/-/g, "+").replace(/_/g, "/"));
    const numero = "-?\\d{1,3}(?:\\.\\d{1,15})?";
    const coincidencia = lectura.match(new RegExp("^(" + numero + "),(" + numero + ")$"));
    if (!coincidencia) return null;
    const [, latitud, longitud] = coincidencia;
    if (Math.abs(Number(latitud)) > 90 || Math.abs(Number(longitud)) > 180) return null;
    return lectura;
  } catch {
    return null;
  }
}

function mostrarDestino() {
  const lectura = leerQR();
  if (lectura) {
    const binario = Array.from(lectura, caracter => caracter.charCodeAt(0).toString(2).padStart(8, "0"));
    const salida = document.querySelector("#salida");
    salida.textContent = binario.join(" ");
    salida.hidden = false;
  } else {
    document.querySelector("#qr-faltante").hidden = false;
  }

  document.querySelector("#desafio").hidden = true;
  document.querySelector("#destino").hidden = false;
  document.querySelector("#titulo-destino").focus();
}

deploy.addEventListener("submit", (event) => {
  event.preventDefault();
  const ruta = deploy.elements.ruta.value;
  const selector = deploy.elements.selector.value;
  const regla = deploy.elements.regla.value;
  const salida = document.createElement("div");
  salida.innerHTML = '<output id="coordenadas" style="display: none"></output>';

  if (ruta !== rutaDatos) {
    diagnostico.textContent = "GET " + ruta + " → 404";
    return;
  }

  const elemento = salida.querySelector(selector);
  if (!elemento) {
    diagnostico.textContent = "GET " + ruta + " → 200\nquerySelector('" + selector + "') → null";
    return;
  }

  const [propiedad, valor] = regla.split(": ");
  elemento.style.setProperty(propiedad, valor);
  if (elemento.style.display === "none") {
    diagnostico.textContent = "GET " + ruta + " → 200\nElemento encontrado\nCSS → display: none";
    return;
  }

  mostrarDestino();
});
