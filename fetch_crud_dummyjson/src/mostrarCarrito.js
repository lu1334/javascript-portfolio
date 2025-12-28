import { eliminarProducto } from "./eliminarProducto.js";
import { agregarProductos } from "./addProducto.js";
import { idInput } from "./addProducto.js";
import { cantidad } from "./addProducto.js";
import { btnSubmit } from "./addProducto.js";

export const carrito = async function () {
  try {
    const URL = "https://dummyjson.com/carts/";
    const promesa = await fetch(URL);
    if (!promesa) {
      throw new Error("Upss algo no salio bien");
    }
    const response = await promesa.json();
    response.carts.forEach((element) => {
      const divCarrito = document.createElement("div");
      const botonDivCarrito = document.createElement("button");
      const botonEditar = document.createElement("button");
      botonDivCarrito.textContent = "Eliminar";
      botonEditar.textContent = "Editar";

      element.products.forEach((item) => {
        const title = document.createElement("p");
        const price = document.createElement("p");
        const img = document.createElement("img");
        img.width = 100;
        img.src = item.thumbnail;

        title.textContent = `${item.title}`;
        price.textContent = `${item.price}`;
        divCarrito.append(title, price, img, botonDivCarrito, botonEditar);
      });
      document.body.appendChild(divCarrito);
      botonDivCarrito.addEventListener("click", async () => {
        try {
          const ok = await eliminarProducto(element.id);
          if (ok) {
            divCarrito.remove();
          } else {
            throw new Error("No se pudo eliminar");
          }
        } catch (error) {
          alert(error.message);
        }
      });
      botonEditar.addEventListener("click", (e) => {
        e.preventDefault();
        idInput.value = element.products[0].id;
        cantidad.value = element.products[0].quantity;
        btnSubmit.textContent = "Actualizar";

        btnSubmit.addEventListener("click", async (e) => {
          e.preventDefault();
          try {
            const response = await /* adding products in cart with id 1 */
            fetch("https://dummyjson.com/carts/1", {
              method: "PUT" /* or PATCH */,
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                merge: true, // this will include existing products in the cart
                products: [
                  {
                    id: idInput.value,
                    quantity: cantidad.value,
                  },
                ],
              }),
            });
            if (!response.ok) {
              throw new Error(
                "Ha habido algun tipo de fallo en la peticion realizada"
              );
            }
             const miResponse = await response.json()
             console.log(miResponse)
          } catch (error) {
            alert(error.message);
          }
        });
      });
    });

    console.log(response); // este console log es para hacer comprobaciones
  } catch (error) {
    alert(error.message);
  }
};
