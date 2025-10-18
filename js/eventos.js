import { toggleButton } from "./utils/togglebutton.js";
import { encriptar, desencriptar, enviarMensaje } from "./funciones.js";
import { copyText } from "./utils/copytext.js";
export function eventHandlers(input, textArea, botones, parrafo, span, copy, spanContainer) {
  //ponemos todos los eventos en una funcion general y damos permiso de exportar
  let phone = "";
  let texto = "";
  let resultado = "";
  input.addEventListener("input", () => {
    //Agregamos el evento input (campo de texto) para capturar el num de tel
    phone = input.value;
    toggleButton("WhatsApp", phone, botones);
  });
  spanContainer.addEventListener("click", () => {
    const result = copyText(copy, texto, span);
    if (result) {
      copy.className="fa-solid fa-check";
      span.textContent = "Copiado";
      setTimeout(() => {
        copy.className = "fa-regular fa-copy";
        span.textContent = "Copiar";
      }, 3000);
    } else {
      copy.className = "fa-solid fa-xmark";
      span.textContent = resultado;
    }
  });
  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      //agregamos el evento click
      const buttonText = boton.textContent; //capturamos el contenido de texto del boton
      if (buttonText == "Encriptar") {
        //si el contenido del texto se quiere encriptar encriptamos el texto
        resultado = encriptar(texto);
        parrafo.textContent = resultado;
      } else if (buttonText == "Desencriptar") {
        resultado = desencriptar(texto);
        parrafo.textContent = resultado;
      } else if (buttonText == "Limpiar") {
        textArea.value = "";
        texto = "";
      } else if (boton.textContent.includes("WhatsApp")) {
        //si el boton incluye la palabra whatsapp entonces enviamos mensaje
        enviarMensaje(phone, resultado); //Realizamos la funcion enviarmensaje mandando phone y resultado
      }
    });
  });

  textArea.addEventListener("input", () => {
    //Agregamos el evento de escritura a la zona de texto
    texto = textArea.value.replace(/ /g, ""); //Con .value capturamos el texto que escribe el usuario
    toggleButton("Desencriptar", texto, botones);
    toggleButton("Encriptar", texto, botones);
    toggleButton("Limpiar", texto, botones);
  });

  textArea.addEventListener("keydown", (event) => {
    //Agregamos el evento de presionar una tecla
    if (event.code == "Enter") parrafo.textContent = texto; //Averiguar si la tecla presionada es enter y entonces agregamos al parrafo vacio el contenido agregado en textarea
  });
}
