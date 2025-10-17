const columnas = 4;
let matriz = [];
let indice = 0;
let resultado = "";
export function encriptar(texto) {
  resultado = ""
  matriz = []
  indice = 0
  //damos permiso de exportacion a la funcion encriptar
  console.log("encriptar");
  const filas = calcularFilas(texto);
  for (let i = 0; i < filas; i++) {
    matriz[i] = [];
    for (let j = 0; j < columnas; j++) {
      matriz[i][j] = indice < texto.length ? texto[indice++] : "X";
    }
  }
  console.log(matriz);
  for (let j = 0; j < columnas; j++) {
    for (let i = 0; i < filas; i++) {
      resultado += matriz[i][j];
    }
  }
    console.table (matriz)
      console.log (filas)
  return resultado; //return nos devuelve el resultado de la funcion encriptar
}
export function desencriptar(texto) {
  resultado = ""
  matriz = []
  indice = 0
  console.log("desencriptar");
  const filas = calcularFilas(texto);
  for (let j = 0; j < columnas; j++) {
    for (let i = 0; i < filas; i++) {
      if (!matriz[i]) matriz[i] = [];
      matriz[i][j] = indice < texto.length ? texto[indice++] : "X";
    }
  }
  console.table (matriz)
  console.log (filas)
  resultado = matriz.flat().join("").split("X")[0];
  return resultado
}
export function enviarMensaje(phone, resultado) {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(resultado)}`; //creamos una variable con url que dirige a whatsapp
  window.open(url); //abrimos una nueva ventana con la url
}
function calcularFilas(texto, columnas = 4) {
  //esta funcion no la exportamos porque ningun otro archivo la necesita
  return Math.ceil(texto.length / columnas);
}
