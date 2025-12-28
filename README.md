# Portafolio JS  

Este repositorio recopila una serie de ejercicios y mini‑aplicaciones en JavaScript que estoy desarrollando para practicar distintos conceptos: programación orientada a objetos, manipulación del DOM, manejo de promesas/async, consumo de APIs con `fetch` y pequeñas aplicaciones montadas con Vite y Sass.  

## Carpetas  

- **oop**: contiene clases de ejemplo, como `class_carrito.js` (un carrito de compras con métodos estáticos y uso de `reduce`) y `class_auto.js` (una máquina de estados para arrancar y detener un automóvil).  
- **dom_memoria/adivinar_parejas**: juego de memoria con arrastrar y soltar. Usa atributos `dataset` para controlar el estado y verificar la victoria. Abre `index.html` en tu navegador para jugar.  
- **promesas_chain**: ejemplos de cadenas de promesas con manejo de errores y renderizado dinámico. Incluye `ir_gym.html` y `ir_gym.js`.  
- **fetch_crud_dummyjson**: mini CRUD que consume la API de [DummyJSON](https://dummyjson.com/carts) usando `fetch` y módulos ES. El proyecto tiene estructura Vite (sin `node_modules`). Ejecuta `npm install` y luego `npm run dev` dentro de esta carpeta para probarlo.  
- **adivinar_colores**: variante del juego de memoria implementada con Vite y Sass. Los módulos (`main.js`, `logicaJuego.js`, `colores.js`) y un sistema de estilos componible están en `src/`. Para ejecutarla, ve a la carpeta y ejecuta `npm install` seguido de `npm run dev`.  

## Notas  

- Las carpetas que usan Vite (`fetch_crud_dummyjson` y `adivinar_colores`) no incluyen la carpeta `node_modules`. Asegúrate de ejecutar `npm install` antes de iniciar.  
- El archivo `fetch_crud_dummyjson/src/update.js` se incluye como punto de partida para implementar operaciones `PUT`/`PATCH` si decides ampliar el CRUD. 
