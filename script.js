"use strict";

const ROWS = 6;
const COLS = 7;
const PLAYERS = {
  red: "Rot",
  yellow: "Gelb",
};

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const scoreEls = {
  red: document.getElementById("score-red"),
  yellow: document.getElementById("score-yellow"),
};

let board = [];
let startingPlayer = "red";
let currentPlayer = startingPlayer;
let gameOver = false;
const score = { red: 0, yellow: 0 };

/** Erstellt das Spielfeld (Zustand und DOM). */
function init() {
  board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  gameOver = false;
  boardEl.classList.remove("finished");
  boardEl.innerHTML = "";

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cell";
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.setAttribute("aria-label", `Spalte ${col + 1}`);
      cell.addEventListener("click", () => play(col));
      cell.addEventListener("mouseenter", () => showPreview(col));
      cell.addEventListener("mouseleave", clearPreview);
      boardEl.appendChild(cell);
    }
  }

  updateStatus();
}

function getCell(row, col) {
  return boardEl.children[row * COLS + col];
}

/** Liefert die unterste freie Zeile einer Spalte oder -1, wenn sie voll ist. */
function lowestFreeRow(col) {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row][col] === null) return row;
  }
  return -1;
}

function play(col) {
  if (gameOver) return;

  const row = lowestFreeRow(col);
  if (row === -1) return;

  board[row][col] = currentPlayer;
  clearPreview();

  const cell = getCell(row, col);
  cell.style.setProperty("--drop-distance", `${(row + 1) * 100}%`);
  cell.classList.add(currentPlayer, "drop");

  const winningCells = findWin(row, col);
  if (winningCells) {
    gameOver = true;
    winningCells.forEach(([r, c]) => getCell(r, c).classList.add("win"));
    score[currentPlayer]++;
    scoreEls[currentPlayer].textContent = score[currentPlayer];
    statusEl.textContent = `${PLAYERS[currentPlayer]} gewinnt! 🎉`;
    boardEl.classList.add("finished");
    return;
  }

  if (board[0].every((value) => value !== null)) {
    gameOver = true;
    statusEl.textContent = "Unentschieden!";
    boardEl.classList.add("finished");
    return;
  }

  currentPlayer = currentPlayer === "red" ? "yellow" : "red";
  updateStatus();
  showPreview(col);
}

/**
 * Prüft ausgehend vom zuletzt gesetzten Stein in alle vier Richtungen,
 * ob vier gleiche Steine in einer Reihe liegen.
 */
function findWin(row, col) {
  const player = board[row][col];
  const directions = [
    [0, 1],  // horizontal
    [1, 0],  // vertikal
    [1, 1],  // diagonal ↘
    [1, -1], // diagonal ↙
  ];

  for (const [dr, dc] of directions) {
    const line = [[row, col]];

    for (const sign of [1, -1]) {
      let r = row + dr * sign;
      let c = col + dc * sign;
      while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === player) {
        line.push([r, c]);
        r += dr * sign;
        c += dc * sign;
      }
    }

    if (line.length >= 4) return line;
  }

  return null;
}

function showPreview(col) {
  clearPreview();
  if (gameOver) return;
  const row = lowestFreeRow(col);
  if (row === -1) return;
  getCell(row, col).classList.add("preview", currentPlayer);
}

function clearPreview() {
  boardEl.querySelectorAll(".preview").forEach((cell) => {
    cell.classList.remove("preview", "red", "yellow");
  });
}

function updateStatus() {
  statusEl.textContent = `${PLAYERS[currentPlayer]} ist am Zug`;
}

restartBtn.addEventListener("click", () => {
  // Die Startfarbe wechselt mit jeder neuen Runde.
  startingPlayer = startingPlayer === "red" ? "yellow" : "red";
  currentPlayer = startingPlayer;
  init();
});

init();
