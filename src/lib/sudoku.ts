/**
 * CSP Solver for Sudoku
 */

export type SudokuGrid = (number | null)[][];

export function isSafe(grid: SudokuGrid, row: number, col: number, num: number): boolean {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }

  // Check 3x3 box
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[i + startRow][j + startCol] === num) return false;
    }
  }

  return true;
}

export function solveSudoku(grid: SudokuGrid): SudokuGrid | null {
  const newGrid = grid.map((row) => [...row]);

  function solve(): boolean {
    let row = -1;
    let col = -1;
    let isEmpty = false;

    // Find first empty cell (Forward Checking could optimize this with MRV)
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (newGrid[i][j] === null) {
          row = i;
          col = j;
          isEmpty = true;
          break;
        }
      }
      if (isEmpty) break;
    }

    if (!isEmpty) return true; // Solution found

    for (let num = 1; num <= 9; num++) {
      if (isSafe(newGrid, row, col, num)) {
        newGrid[row][col] = num;
        if (solve()) return true;
        newGrid[row][col] = null; // Backtrack
      }
    }
    return false;
  }

  if (solve()) return newGrid;
  return null;
}

export function isValidSudoku(grid: SudokuGrid): boolean {
  // Full check of all constraints
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const val = grid[i][j];
      if (val === null) return false; // Must be full
      
      // Temporarily clear to reuse isSafe
      grid[i][j] = null;
      if (!isSafe(grid, i, j, val)) {
        grid[i][j] = val; // Restore
        return false;
      }
      grid[i][j] = val; // Restore
    }
  }
  return true;
}
