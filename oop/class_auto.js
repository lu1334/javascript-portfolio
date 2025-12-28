
/* Auto

Propiedades
encendido (booleano), inicializa en false
velocidad (número), inicializa en 0
marca (string)
modelo (número)
patente (string)
Constructor
pide como argumentos marca, modelo, patente y los asigna a sus respectivas propiedades
Métodos
arrancar() pone encendido en true
apagar() pone encendido en false
acelerar() suma 10 a velocidad y actualiza dicha propiedad
desacelerar() resta 10 a velocidad y actualiza dicha propiedad
toString() devuelve un string con la siguiente plantilla ${marca} ${modelo}, patente ${patente}
Observaciones
sólo se puede acelerar o desacelerar si el auto se encuentra prendido
sólo se puede apagar el auto si la velocidad es 0
la velocidad mínima es 0 */



class Auto {

  constructor(marca,modelo,patente){
    this.marca = marca;
    this.modelo = modelo;
    this.patente = patente;
    this.encendido = false;
    this.velocidad = 0 ;
  }
  arrancar(){
    if (!this.encendido){
       console.log(`el ${this.marca} se ha encendido`)
       return this.encendido = true
    }
    console.log(`el ${this.marca} ya estaba encendido`)
  }
  apagar(){
    if (this.encendido && this.velocidad === 0){
       console.log(`el ${this.marca} se ha apagado`)
       return this.encendido = false
    }
    else if (!this.encendido){
        console.log(`el ${this.marca} ya estaba apagado`)
    }
    else if(this.velocidad > 0){
        console.log("antes tiene que detener el auto para luego proseder a apagarlo")
    }
    



  }
  acelerar(cantidad = 10){
    if (this.encendido){
        const nuevaVelocidad = this.velocidad += cantidad
        console.log(`el ${this.marca} esta aumentando la velocidad ,su velocidad actual es de ${nuevaVelocidad}km/h`)
        return nuevaVelocidad
    }
    console.log(`el ${this.marca}esta apagado enciendalo`)

  }
  deshacelerar(cantidad = 10){
      if (cantidad > this.velocidad){
          console.log("demasiada velocidad de desaseleracion,no es posible desahacelerar")
          return
      }
    if (this.encendido && this.velocidad > 0 && cantidad <= this.velocidad){
        console.log("el coche ha disminuido la velocidad")
        return this.velocidad -= cantidad;
        }console.log(`el coche no se puede disminuir velocidad porque esta apagado o en 0 km/h`)
    }
        
  toString(){
    return `modelo:${this.modelo}\n marca:${this.marca}\n patente ${this.patente}\n velocidad:${this.velocidad} `
  }
}

let auto1 = new Auto("bmw","m3","dos años")
auto1.arrancar()
auto1.acelerar(30)
auto1.deshacelerar(30)
console.log(auto1.velocidad)
