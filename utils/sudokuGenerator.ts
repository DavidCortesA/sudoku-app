import { Difficulty } from "./progress";

// Crea una matriz 9x9 vacía
const createEmptyBoard = (): number[][] =>
  Array(9)
    .fill(0)
    .map(() => Array(9).fill(0));

// Verifica si un número puede colocarse en una posición válida
const isSafe = (board: number[][], row: number, col: number, num: number): boolean => {
  // Fila
  if (board[row].includes(num)) return false;

  // Columna
  if (board.some(r => r[col] === num)) return false;

  // Subcuadro 3x3
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[startRow + r][startCol + c] === num) return false;
    }
  }
  return true;
};

// Genera un tablero completo (resuelto)
const fillBoard = (board: number[][]): boolean => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        const numbers = Array.from({ length: 9 }, (_, i) => i + 1).sort(
          () => Math.random() - 0.5
        );

        for (const num of numbers) {
          if (isSafe(board, row, col, num)) {
            board[row][col] = num;
            if (fillBoard(board)) return true;
            board[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
};

// Quita números según dificultad
const removeNumbers = (board: number[][], difficulty: Difficulty): number[][] => {
  const newBoard = board.map(r => [...r]);

  let clues = 0;
  switch (difficulty) {
    case 'easy':
      clues = 45;
      break;
    case 'medium':
      clues = 35;
      break;
    case 'hard':
      clues = 28;
      break;
    case 'extreme':
      clues = 22;
      break;
  }

  let cellsToRemove = 81 - clues;
  while (cellsToRemove > 0) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);
    if (newBoard[row][col] !== 0) {
      newBoard[row][col] = 0;
      cellsToRemove--;
    }
  }
  return newBoard;
};

// Generador principal
export const generateSudoku = (difficulty: Difficulty): number[][] => {
  const board = createEmptyBoard();
  fillBoard(board);
  const puzzle = removeNumbers(board, difficulty);
  return puzzle;
};
