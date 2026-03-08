"use strict";

// --- SECCIÓN: QUERY SELECTOR ---
const playBtn = document.querySelector(".js_playBtn");
const movePlayerSelect = document.querySelector(".js_movePlayerSelect");
const resultBox = document.querySelector(".js_resultBox");
const playerResult = document.querySelector(".js_playerResult");
const computerResult = document.querySelector(".js_computerResult");

// --- SECCIÓN: VARIABLES DE ESTADO ---
let playerPoints = 0;
let computerPoints = 0;

// --- SECCIÓN: FUNCIONES ---

// Genera un número aleatorio entre 0 y 2
function getRandomNumber() {
  const random = Math.floor(Math.random() * 3);
  if (random === 0) return "piedra";
  if (random === 1) return "papel";
  return "tijeras";
}

// --- SECCIÓN: EVENTOS ---
playBtn.addEventListener("click", (ev) => {
  ev.preventDefault();

  const movePlayer = movePlayerSelect.value;

  const moveComp = getRandomNumber();
  let winner;

  // Lógica del juego
  if (movePlayer === moveComp) {
    winner = "empate";
  } else if (
    (movePlayer === "tijeras" && moveComp === "papel") ||
    (movePlayer === "papel" && moveComp === "piedra") ||
    (movePlayer === "piedra" && moveComp === "tijeras")
  ) {
    winner = "jugadora";
    playerPoints++;
  } else {
    winner = "compu";
    computerPoints++;
  }

  // Texto de resultado
  if (winner === "jugadora") {
    resultBox.innerHTML = "¡Has ganado!";
  } else if (winner === "compu") {
    resultBox.innerHTML = "¡Has perdido!";
  } else {
    resultBox.innerHTML = "¡Empate!";
  }

  // Marcador
  playerResult.textContent = `Jugador: ${playerPoints}`;
  computerResult.textContent = `Computadora: ${computerPoints}`;
});
