"use strict";

const entrada = document.querySelector("#entrada");
const clave = document.querySelector("#clave");
const estado = document.querySelector("#estado");
const boton = entrada.querySelector("button");
const encoder = new TextEncoder();

async function derivarClave(password, salt) {
  const material = await crypto.subtle.importKey(
    "raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {name: "PBKDF2", salt, iterations: 250000, hash: "SHA-256"},
    material, {name: "AES-GCM", length: 256}, false, ["decrypt"]
  );
}

entrada.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!globalThis.crypto?.subtle) {
    estado.textContent = "Abrí esta página desde el enlace HTTPS.";
    return;
  }

  boton.disabled = true;
  estado.textContent = "Abriendo el archivo…";
  let paso = "descarga";
  try {
    const respuesta = await fetch("assets/luna.bin");
    if (!respuesta.ok) throw new Error("No se pudo cargar el archivo");
    const cifrado = new Uint8Array(await respuesta.arrayBuffer());
    if (cifrado.length < 45) throw new Error("Archivo incompleto");

    paso = "clave";
    const llave = await derivarClave(clave.value, cifrado.slice(0, 16));
    const foto = await crypto.subtle.decrypt(
      {name: "AES-GCM", iv: cifrado.slice(16, 28)}, llave, cifrado.slice(28)
    );
    const url = URL.createObjectURL(new Blob([foto], {type: "image/jpeg"}));
    document.querySelector("#luna").src = url;
    const descarga = document.querySelector("#descarga");
    descarga.href = url;
    entrada.reset();
    entrada.hidden = true;
    document.querySelector("#revelado").hidden = false;
    descarga.focus();
  } catch (error) {
    estado.textContent = paso === "clave" && error.name === "OperationError"
      ? "La contraseña no coincide. Probá de nuevo."
      : "No pude abrir el archivo. Volvé a intentar en un momento.";
  } finally {
    boton.disabled = false;
  }
});
