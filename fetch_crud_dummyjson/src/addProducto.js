

import { carrito } from './mostrarCarrito.js';


const divContainer = document.getElementById("main");
const form = document.getElementById("form");

export const idInput = document.createElement("input");
idInput.placeholder = "ID del producto";

export const cantidad = document.createElement("input");
cantidad.placeholder = "cantidad";

export const btnSubmit = document.createElement("button");
btnSubmit.type = "submit"
btnSubmit.textContent = "Agregar";

form.append(idInput, cantidad, btnSubmit);


async function agregarProductos() {
  try {
    const URL = "https://dummyjson.com/carts/add";
    const valorId = parseInt(idInput.value);
    const valorCantidad = parseInt(cantidad.value);
    const promise = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: 1,
        products: [
          {
            id: valorId,
            quantity: valorCantidad
          }
        ]
      }),
    });
    if (!promise.ok) {
      throw new Error("algo salio mal ");
    }
    const ok = await promise.json();
    carrito();
    console.log("todo correcto", ok);
    return true
  } catch (error) {
    alert(error);
  }
}

export { agregarProductos };


form.addEventListener("submit", (e) => {
  e.preventDefault();
  agregarProductos();
});
