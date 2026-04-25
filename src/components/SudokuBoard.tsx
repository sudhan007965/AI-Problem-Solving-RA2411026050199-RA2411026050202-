import { useState, useCallback } from 'react';
import { RefreshCcw, CheckCircle2, RotateCcw, Zap, Info, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { solveSudoku, isValidSudoku, type SudokuGrid } from '../lib/sudoku';

const INITIAL_PUZZLES = [
  [
    [5, 3, null, null, 7, null, null, null, null],
    [6, null, null, 1, 9, 5, null, null, null],
    [null, 9, 8, null, null, null, null, 6, null],
    [8, null, null, null, 6, null, null, null, 3],
    [4, null, null, 8, null, 3, null, null, 1],
    [7, null, null, null, 2, null, null, null, 6],
    [null, 6, null, null, null, null, 2, 8, null],
    [null, null, null, 4, 1, 9, null, null, 5],
    [null, null, null, null, 8, null, null, 7, 9]
  ],
  [
    [null, null, 4, 8, null, null, null, 1, 7],
    [6, 7, null, 9, null, null, null, null, null],
    [5, null, 8, null, 3, null, null, null, 4],
    [3, null, null, 7, 4, null, 1, null, null],
    [null, 6, 9, null, null, null, 7, 8, null],
    [null, null, 1, null, 6, 9, null, null, 5],
    [1, null, null, null, 8, null, 3, null, 6],
    [null, null, null, null, null, 6, null, 9, 1],
    [2, 4, null, null, null, 1, 5, null, null]
  ]
] as SudokuGrid[];

export default function SudokuBoard() {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [grid, setGrid] = useState<SudokuGrid>(INITIAL_PUZZLES[0].map(row => [...row]));
  const [isSolving, setIsSolving] = useState(false);
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' | 'info' } | null>(null);

  const initialGrid = INITIAL_PUZZLES[puzzleIndex];

  const handleCellChange = (row: number, col: number, value: string) => {
    if (initialGrid[row][col] !== null) return; // Prevent changing initial cells

    const num = value === '' ? null : parseInt(value);
    if (num !== null && (isNaN(num) || num < 1 || num > 9)) return;

    const newGrid = grid.map(r => [...r]);
    newGrid[row][col] = num;
    setGrid(newGrid);
    setMessage(null);
  };

  const solve = () => {
    setIsSolving(true);
    const solution = solveSudoku(grid);
    if (solution) {
      setGrid(solution);
      setMessage({ text: 'Puzzle solved using CSP!', type: 'success' });
    } else {
      setMessage({ text: 'No solution found for the current state.', type: 'error' });
    }
    setIsSolving(false);
  };

  const checkSolution = () => {
    if (isValidSudoku(grid)) {
      setMessage({ text: 'You won! The puzzle is correctly solved.', type: 'success' });
    } else {
      setMessage({ text: 'Try again! Some constraints are not satisfied.', type: 'error' });
    }
  };

  const reset = () => {
    setGrid(initialGrid.map(row => [...row]));
    setMessage(null);
  };

  const nextPuzzle = () => {
    const nextIdx = (puzzleIndex + 1) % INITIAL_PUZZLES.length;
    setPuzzleIndex(nextIdx);
    setGrid(INITIAL_PUZZLES[nextIdx].map(row => [...row]));
    setMessage(null);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-10">
      <div className="flex-1">
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wide">
              <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
              CSP Terminal
            </h3>
            <span className="text-[10px] font-mono bg-slate-200 px-2 py-0.5 rounded text-slate-600 uppercase tracking-tighter">Level: Easy</span>
          </div>
          
          <div className="p-8 flex flex-col items-center">
            <div className="grid grid-cols-9 border-2 border-slate-900 shadow-xl shadow-slate-200 w-full max-w-[450px] aspect-square">
              {grid.map((row, rowIndex) => (
                row.map((cell, colIndex) => {
                  const isInitial = initialGrid[rowIndex][colIndex] !== null;
                  const borderR = (colIndex + 1) % 3 === 0 && colIndex < 8 ? 'border-r-4 border-slate-900' : 'border-r border-slate-100';
                  const borderB = (rowIndex + 1) % 3 === 0 && rowIndex < 8 ? 'border-b-4 border-slate-900' : 'border-b border-slate-100';
                  
                  return (
                    <input
                      key={`${rowIndex}-${colIndex}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={cell === null ? '' : cell}
                      onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                      readOnly={isInitial}
                      className={`
                        w-full h-full text-center text-2xl font-sans focus:outline-none focus:ring-inset focus:ring-2 focus:ring-blue-500/20
                        ${isInitial ? 'bg-slate-100 font-bold text-slate-900' : 'bg-transparent text-blue-600'}
                        ${borderR} ${borderB}
                        transition-all duration-150
                      `}
                    />
                  );
                })
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-[450px]">
              <button
                onClick={checkSolution}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-md shadow-slate-200"
              >
                <CheckCircle2 className="w-4 h-4" />
                Verify
              </button>
              <button
                onClick={solve}
                disabled={isSolving}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-md shadow-blue-200 disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                Solve
              </button>
              <button
                onClick={reset}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-200 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button
                onClick={nextPuzzle}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-200 transition-all"
              >
                <RefreshCcw className="w-4 h-4" />
                Next
              </button>
            </div>

            <AnimatePresence>
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mt-8 w-full max-w-[450px] p-4 rounded-xl border flex items-start gap-3 ${
                    message.type === 'success' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' : 
                    message.type === 'error' ? 'bg-rose-50 text-rose-800 border-rose-100' : 'bg-blue-50 text-blue-800 border-blue-100'
                  }`}
                >
                  <div className={`p-1 rounded-full ${message.type === 'success' ? 'bg-emerald-200' : message.type === 'error' ? 'bg-rose-200' : 'bg-blue-200'}`}>
                    {message.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <Info className="w-4 h-4" />}
                  </div>
                  <span className="text-xs font-medium leading-relaxed">{message.text}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>

      <div className="w-full lg:w-80 space-y-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-[10px] uppercase text-slate-400 mb-4 tracking-widest flex items-center gap-2">
            <LayoutGrid className="w-3 h-3" />
            Control Constraints
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-50 group">
              <span className="text-xs text-slate-500">Row Uniqueness</span>
              <span className="w-2 h-2 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/20"></span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-50">
              <span className="text-xs text-slate-500">Column Uniqueness</span>
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-50">
              <span className="text-xs text-slate-500">3x3 Subgrid integrity</span>
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            </div>
          </div>
        </section>

        <section className="bg-slate-900 rounded-2xl p-6 text-slate-300 shadow-xl shadow-slate-200">
          <h3 className="font-mono text-[10px] uppercase text-slate-500 mb-4 tracking-widest">Heuristic Debug</h3>
          <div className="space-y-3 font-mono text-[10px] leading-relaxed">
            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50 text-wrap break-words">
              <span className="text-blue-400 font-bold">MRV:</span> Minimum Remaining Values search enabled.
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <span className="text-emerald-400 font-bold">STATE:</span> Active assignment tracking...
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
