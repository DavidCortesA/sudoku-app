// utils/validateBoard.ts

// Verifica si hay duplicados en filas, columnas o subcuadros
export const validateBoard = (board: number[][]): boolean => {
  // Fila
  for (let i = 0; i < 9; i++) {
    const row = board[i].filter(n => n !== 0);
    if (new Set(row).size !== row.length) return false;
  }

  // Columna
  for (let j = 0; j < 9; j++) {
    const col = board.map(r => r[j]).filter(n => n !== 0);
    if (new Set(col).size !== col.length) return false;
  }

  // Subcuadro 3x3
  for (let boxRow = 0; boxRow < 3; boxRow++) {
    for (let boxCol = 0; boxCol < 3; boxCol++) {
      const nums: number[] = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const value = board[boxRow * 3 + r][boxCol * 3 + c];
          if (value !== 0) nums.push(value);
        }
      }
      if (new Set(nums).size !== nums.length) return false;
    }
  }

  return true;
};

// Comprueba si el tablero está completamente resuelto
export const isComplete = (board: number[][]): boolean => {
  return board.flat().every(n => n !== 0);
};
