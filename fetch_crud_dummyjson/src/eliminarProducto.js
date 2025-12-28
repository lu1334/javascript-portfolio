export const eliminarProducto = async function (id) {
  try {
      const URL = "https://dummyjson.com/carts";
      const promise = await fetch(`${URL}/${id}`, { method: "DELETE" });
      if (!promise.ok) {
        throw new Error("No se pudo eliminar el producto");
      }
    const response = await promise.json();
    console.log(response);
    return true
  } catch (error) {
    alert(error.message);
  }
};
