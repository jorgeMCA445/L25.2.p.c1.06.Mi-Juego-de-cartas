/**En el juego a cada participante se le entregan 3 cartas numeradas del 1 al 12, gana quien sume mayor puntuación. Se desea conocer a) la puntuación de cada participante, b) el nombre del ganador, c) el porcentaje de jugadores con menos de 10 puntos. 
Se tiene que el formato para la salida de los requerimientos solicitados es: 
El participante Juan tiene una puntuación de 8 
El participante José tiene una puntuación de 14 
El participante Rosa tiene una puntuación de 27 
Nombre del ganador: Rosa 
Porcentaje de jugadores con menos de 10 puntos: 33.33% 
La salida corresponde a los siguientes datos del participante (nombre, carta1, carta2, carta3): (Juan, 1, 5,2) (José, 12, 1,1) (Rosa, 10, 9,8).
 */
// principal.ts - Lógica corregida
import Cl_Participante from './Cl_Participante.js';
import Cl_Juego from './Cl_Juego.js';

let Juego = new Cl_Juego();

const Participante1: Cl_Participante = new Cl_Participante("Juan", 1, 5, 2);
const Participante2: Cl_Participante = new Cl_Participante("José", 12, 1, 1);
const Participante3: Cl_Participante = new Cl_Participante("Rosa", 10, 9, 8);

Juego.procesarParticipante(Participante1);
Juego.procesarParticipante(Participante2);
Juego.procesarParticipante(Participante3);

const puntuacionJuan = Juego.puntuacionParticipantes(Participante1);
const puntuacionJose = Juego.puntuacionParticipantes(Participante2);
const puntuacionRosa = Juego.puntuacionParticipantes(Participante3);
const ganador = Juego.ganador();

console.log(`El participante Juan tiene una puntuación de ${puntuacionJuan}`);
console.log(`El participante José tiene una puntuación de ${puntuacionJose}`);
console.log(`El participante Rosa tiene una puntuación de ${puntuacionRosa}`);
console.log(`Nombre del ganador: ${ganador ? ganador.nombre : 'N/A'}`);
console.log(`Porcentaje de jugadores con menos de 10 puntos: ${Juego.porcJugadorMenos10().toFixed(2)}%`);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML =
        `El participante Juan tiene una puntuación de: ${puntuacionJuan} <br>` +
        `El participante José tiene una puntuación de: ${puntuacionJose} <br>` +
        `El participante Rosa tiene una puntuación de: ${puntuacionRosa} <br>` +
        `Nombre del ganador: ${ganador ? ganador.nombre : 'N/A'} <br>` +
        `Porcentaje de jugadores con menos de 10 puntos: ${Juego.porcJugadorMenos10().toFixed(2)}% <br>`;
}