"use strict";

const reparacion = document.querySelector("#reparacion");
const boton = reparacion.querySelector("button");
const estado = reparacion.querySelector(".estado");

reparacion.addEventListener("submit", async (event) => {
  event.preventDefault();
  boton.disabled = true;
  estado.textContent = "Abriendo el archivo…";

  let bytes;
  try {
    const respuesta = await fetch("../assets/registro.bin");
    if (!respuesta.ok) throw new Error("No se pudo descargar");
    bytes = new Uint8Array(await respuesta.arrayBuffer());
  } catch {
    estado.textContent = "No pude cargar el archivo. Volvé a intentar.";
    boton.disabled = false;
    return;
  }

  bytes[1] = Number.parseInt(reparacion.elements.byte2.value, 16);
  bytes[4] = Number.parseInt(reparacion.elements.byte5.value, 16);
  bytes[6] = Number.parseInt(reparacion.elements.byte7.value, 16);

  const url = URL.createObjectURL(new Blob([bytes], {type: "image/png"}));
  const ilustracion = new Image();
  ilustracion.alt = "Dibujo de un lavarropas con puerta frontal";
  ilustracion.className = "ilustracion";
  ilustracion.src = url;
  try {
    await ilustracion.decode();
  } catch {
    URL.revokeObjectURL(url);
    estado.textContent = "El archivo sigue sin abrir. Revisá los tres bytes.";
    boton.disabled = false;
    return;
  }

  ilustracion.tabIndex = -1;
  document.querySelector("#mision").replaceChildren(ilustracion);
  ilustracion.focus();
});
