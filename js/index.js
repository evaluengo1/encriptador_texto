import { eventHandlers } from "./eventos.js"; //importamos la funcion que maneja los eventos (eventhandler)
const textArea = document.querySelector("textarea");
const parrafo = document.querySelector("p");
const botones = document.querySelectorAll("button");
const input = document.querySelector("input"); //Capturar html con etiqueta document.querySelector
eventHandlers(input, textArea, botones, parrafo); //llamamos la funcion y entre parentesis los argumentos con los que la funcion trabaja
