class Producto {
    static contadorId = 1
    #nombre;
    #precio;
    #cantidad;
    #tieneImpuesto;
    constructor(nombre, precio, cantidad ,tieneImpuesto){
        this.id = Producto.contadorId
        Producto.contadorId++

        this.#nombre = nombre;
        this.#precio = precio;
        this.#cantidad = cantidad;
        this.#tieneImpuesto = tieneImpuesto;
        
    }

    getter() {
        return {
            nombre: this.#nombre,
            precio: this.#precio,
            cantidad: this.#cantidad,
            tieneImpuesto: false
        };
    }

    get nombre() {
        return this.#nombre;
    }

    get precio() {
        return this.#precio;
    }

    get cantidad() {
        return this.#cantidad;
    }

    get tieneImpuesto() {
        return this.#tieneImpuesto;
    }
    setCantidad(nuevaCantidad){
        this.#cantidad = nuevaCantidad

    }
    toString(){
        return `id:${this.id}\nnombre:${this.#nombre}\nprecio:${this.#precio}\ncantidad:${this.#cantidad}\ncon impuesto${this.#tieneImpuesto}`
    }
}

class MetodoStatico{
    static buscarProducto(array,nombre){
        const producto = array.find(x=>x.nombre === nombre )
        return producto
    }
}

class Carrito {
    constructor(){
        this.productos = []
    }


    agregarProducto(producto){
       const productoExistente = MetodoStatico.buscarProducto(this.productos,producto.nombre)
        if (productoExistente){
            return `El producto ${producto.nombre} ya se encuentra en el inventario`
            
        }
        this.productos.push(producto)
        return`Producto ${producto.nombre} agregado con exito`

    }

    actualizarCantidadProducto(id, cantidad){
       const productoExistente = this.productos.find(x=>x.id === id)
       if(productoExistente){
           productoExistente.setCantidad(productoExistente.cantidad + cantidad)
           return `nueva cantidad actualizada con exito a ${productoExistente.cantidad}`
       }
       return `El producto con id ${id} no se encuentra en el inventario`
    }
    eliminarProducto(id){
        const productoExistente = this.productos.find(x=>x.id === id)
        if (productoExistente){
            this.productos.pop(productoExistente)
            return `producto ${productoExistente.nombre} eliminado cono exito`
        }
        return `El producto con id ${id} no figura en el inventario`
    }
    calcularTotal() {
      if (this.productos.length > 0) {
        const totalConImpuestos = this.productos.reduce((acc, cifra) => {
          const precioFinal = cifra.tieneImpuesto ? cifra.precio * 1.10 : cifra.precio;
          return acc + (precioFinal * cifra.cantidad);
        }, 0);
        return totalConImpuestos;
      }
    }
    calcularImpuestoTotal() {
      if (this.productos.length > 0) {
        const totalImpuestos = this.productos.reduce((acc, cifra) => {
          if (cifra.tieneImpuesto) {
            return acc + (cifra.precio * 0.10 * cifra.cantidad);
          }
          return acc;
        }, 0);
        return totalImpuestos;
      }
    }

    
    obtenerCantidadTotal(){
      const cantTotal = this.productos.reduce((acc,prodc)=>{
        return acc + prodc.cantidad
      },0)
      return cantTotal
    }
}



const producto1 = new Producto("pera",1.00,10,false)
const producto2 = new Producto("limon",3.00,15,true)
const producto3 = new Producto("Platano",5.00,20,true)

// console.log(producto1.toString())
// console.log(producto2.toString())
const miCarrito = new Carrito()
console.log(miCarrito.agregarProducto(producto1))
console.log(miCarrito.agregarProducto(producto2))
console.log(miCarrito.agregarProducto(producto3))
// console.log(miCarrito.actualizarCantidadProducto(1,20))
// console.log(miCarrito.eliminarProducto(1))
console.log(miCarrito.calcularTotal())
console.log(miCarrito.calcularImpuestoTotal())
console.log(miCarrito.obtenerCantidadTotal())
