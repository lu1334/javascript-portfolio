
function vestirseParaGym(despierto){
    return new Promise((resolve,reject)=>{
        setTimeout(function () {
            if(despierto === "true"){
                console.log("me aseo busco mi ropa de gym ")
                resolve("me pongo la ropa que busque")
            }else{
                console.log("me quede dormido")
                reject("hoy no entrenare")
            }
        }, 1000);
    })
}
function prepararMochila(olvidar){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            if(olvidar === "true"){
                console.log("cojo mi botella de agua y la toalla")
                resolve("guardo todo en la mochila y me la pongo al hombro")     
            }else{
                reject("miercoles....💩 se me olvido la mochila")
            }
        }, 1000);
    })
}

function salirPorLaPuerta(){
    return new Promise(resolve=>{
        setTimeout(() => {
            console.log("me despido de mi chica y mama")
            resolve("salgo por la puerta")     
        }, 1000);
    })
}

const inputDespierto = document.querySelector("#despierto")
const inputMochila = document.querySelector("#mochila")
const boton = document.querySelector("#btnIntentar")
const p = document.querySelector("#resultado")


boton.addEventListener("click",()=>{
    const valorDespierto = inputDespierto.value.trim().toLowerCase()
    const valorMochila = inputMochila.value.trim().toLowerCase()
    vestirseParaGym(valorDespierto)
        .then(mensaje=>{
            const p1 = document.createElement("p")
            p1.textContent=mensaje
            p1.dataset.name = "parrafo"
            document.body.appendChild(p1)
            return prepararMochila(valorMochila)
        })
        .then(mensaje=>{
            const p2 = document.createElement("p")
            p2.textContent=mensaje
            p2.dataset.name = "parrafo"
            document.body.appendChild(p2)
            return salirPorLaPuerta()
        })
        .then(mensaje=>{
            const p3 = document.createElement("p")
            p3.textContent=mensaje
            p3.dataset.name = "parrafo"
            document.body.appendChild(p3)
            p.textContent = "espero estar maximo una hora bella"
        })
    
        .catch(error=>{
            p.textContent=error
            const ps = document.querySelectorAll("p")
            ps.forEach(x=>{
                if(x.dataset.name === "parrafo" ){
                    x.textContent =""
                }
            })
        })

})
