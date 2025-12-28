# Portafolio JS

Selección de ejercicios y mini‑apps en JavaScript para mostrar variedad de habilidades: POO, manipulación del DOM, promesas/async, consumo de APIs con `fetch` y un proyecto modular con Vite + Sass. Los originales siguen intactos en sus carpetas de origen.

- `oop/`  
  - `class_carrito.js`: carrito de compras con campos privados, métodos estáticos y cálculos con `reduce`.  
  - `class_auto.js`: máquina de estados simple con validaciones para encender, apagar y controlar velocidad.
- `dom_memoria/adivinar_parejas/`  
  Juego de memoria con drag & drop. Usa `dataset`, control de estados y verificación de victoria. Abrir `index.html` directo en el navegador.
- `promesas_chain/ir_gym.*`  
  Flujo de promesas encadenadas con manejo de errores y renderizado dinámico en el DOM. Abrir `ir_gym.html`.
- `fetch_crud_dummyjson/`  
  Mini CRUD contra `https://dummyjson.com/carts` usando `fetch`, módulos ES y actualizaciones dinámicas del DOM. Estructura Vite sin `node_modules`.  
  - Instalar y correr: `npm install` y `npm run dev` dentro de esta carpeta.
- `adivinar_colores/`  
  Variante del juego de memoria montada en Vite + Sass. Módulos (`main.js`, `logicaJuego.js`, `colores.js`) y un sistema de estilos componible.  
  - Instalar y correr: `npm install` y `npm run dev` dentro de esta carpeta.

Notas:
- No se copiaron dependencias (`node_modules`) para mantener el tamaño bajo. Ejecuta `npm install` en los proyectos Vite antes de probarlos.
- El archivo `fetch_crud_dummyjson/src/update.js` está presente como punto de partida para la ruta `PUT/PATCH` si quieres expandir el CRUD.
