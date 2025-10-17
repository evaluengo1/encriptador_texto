export function toggleButton(buttonText, texto, botones) {
  botones.forEach((boton) => {
    if (boton.textContent.includes(buttonText)) boton.disabled = texto == "";
  });
}
