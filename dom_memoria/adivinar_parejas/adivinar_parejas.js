/*Juguemos a adivinar las parejas.
Debes distribuir en la página una cuadrícula de 6 x 5 cajas.
De las 30 cajas habrá 15 distintas. 
Cada par de cajas será de un color distinto.
Inicialmente todas las cajas aparecerán negras.
Cuando el usuario pinche sobre una caja, se revelará su auténtico color.
En ese momento debes arrastar la caja al lugar donde creas que se encuentra su pareja.
Si aciertas, ambas cajas permanecerán boca arriba y ya no se podrá interactuar con ellas. 
Si fallas, las dos cajas volverán a su estado inicial. 
El programa debe detectar cuándo están todas las cajas emparejadas y cuánto tiempo has tardado en resolverlo */


let cajaActiva = null

const inicializarJuego = (cajas,colores)=>{
    
    cajas.forEach((caja,i)=>{
        caja.dataset.color = colores[i]
        caja.dataset.estado = "false" /* este false en realidad es un string porque en los dataset todo son strings */
    })
        
    cajas.forEach(caja =>{ // cuando se hace clic por primera vez, revelamos el color y habilitamos el arrastre
        caja.addEventListener("click",()=>{
            if (!cajaActiva){
                caja.style.backgroundColor = caja.dataset.color
                caja.draggable = true
                cajaActiva = caja
                
            }
        })
    })
    
    cajas.forEach(caja =>{
        caja.addEventListener("dragover",(e)=>{
            const event = e.currentTarget
            if(event.dataset.estado === "false" && event.dataset.color === cajaActiva.dataset.color){
                e.preventDefault()
            }
        })
    })
    
    cajas.forEach(caja=>{
        caja.addEventListener("dragstart",(e)=>{/* arrastramos caja inicialmente */
            if(!cajaActiva || caja.dataset.estado === "true"){ /* si caja es igual a NULL  no se podra arrastrar */
                e.preventDefault()
            }
        })
    })
    
    cajas.forEach(caja=>{
        caja.addEventListener("drop",(e)=>{
            const event = e.currentTarget
            if(cajaActiva.dataset.color === event.dataset.color){
                event.style.backgroundColor= caja.dataset.color
                event.dataset.estado = "true"
                e.currentTarget.draggable= false
                cajaActiva.dataset.estado = "true"  
                cajaActiva.draggable = false
                cajaActiva = null
            if(comprobacion(cajas)){
                alert("fin del juego ha ganado")
            }

        }
        
        
        
        else {
            cajaActiva.style.backgroundColor = "black"
            event.style.backgroundColor = event.dataset.color
            setTimeout(function(){
                event.style.backgroundColor = "black"
            },1000)
            cajaActiva = null
             
        }
        })
    })
   
        
        
}

const comprobacion = (cajas)=>{
   const todasTrue = [...cajas].every(caja=> caja.dataset.estado === "true")
    return todasTrue
    }
   
        


const coloresContenedor = [
  "red", "blue", "green", "yellow", "orange", "pink", "purple", "cyan",
  "lime", "brown", "magenta", "gray", "teal", "gold", "coral",
  "red", "blue", "green", "yellow", "orange", "pink", "purple", "cyan",
  "lime", "brown", "magenta", "gray", "teal", "gold", "coral"


];


const cajasDiv = document.querySelectorAll(".caja")
inicializarJuego(cajasDiv, coloresContenedor)