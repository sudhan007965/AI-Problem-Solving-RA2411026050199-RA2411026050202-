import { useState } from 'react';
import { LayoutGrid, Route, BrainCircuit, Github, Terminal, Info, Globe, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SudokuBoard from './components/SudokuBoard';
import TravelPlanner from './components/TravelPlanner';

type ActiveTab = 'sudoku' | 'tsp';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('sudoku');

  return (
    <div className="h-screen w-full flex bg-slate-50 overflow-hidden text-slate-800 font-sans">
      {/* Left Sidebar */}
      <aside className="w-72 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/20">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg tracking-tight leading-tight">AI Lab Hub</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Assignment Phase 04</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <div className="px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Workspace</div>
          
          <button
            onClick={() => setActiveTab('sudoku')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === 'sudoku' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                : 'hover:bg-slate-800 text-slate-400'
            }`}
          >
            <LayoutGrid className={`w-5 h-5 ${activeTab === 'sudoku' ? 'text-white' : 'group-hover:text-slate-200'}`} />
            <span className="font-medium text-sm">Sudoku CSP</span>
            {activeTab === 'sudoku' && <motion.div layoutId="active" className="ml-auto"><ChevronRight className="w-4 h-4 opacity-50" /></motion.div>}
          </button>

          <button
            onClick={() => setActiveTab('tsp')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === 'tsp' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
                : 'hover:bg-slate-800 text-slate-400'
            }`}
          >
            <Route className={`w-5 h-5 ${activeTab === 'tsp' ? 'text-white' : 'group-hover:text-slate-200'}`} />
            <span className="font-medium text-sm">Travel TSP</span>
            {activeTab === 'tsp' && <motion.div layoutId="active" className="ml-auto"><ChevronRight className="w-4 h-4 opacity-50" /></motion.div>}
          </button>

          <div className="pt-6 px-4">
            <div className="h-[1px] bg-slate-800 w-full" />
          </div>

          <div className="px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest pt-2">Resources</div>
          
          <a 
            href="https://github.com/tt1204256/AI_ProblemSolving_Lab" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 text-slate-400 rounded-xl transition-colors text-sm"
          >
            <Github className="w-5 h-5" />
            <span>GitHub Repository</span>
          </a>
          
          <div className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 text-slate-400 rounded-xl transition-colors text-sm cursor-help">
            <Info className="w-5 h-5" />
            <span>Documentation</span>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/30">
            <p className="text-[10px] text-slate-500 mb-2 uppercase tracking-tighter">System Health</p>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-300">Solvers</span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono tracking-tighter">STABLE</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-300">Backend</span>
              <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20 font-mono tracking-tighter">UP</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 relative z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-slate-900 font-semibold tracking-tight">
              {activeTab === 'sudoku' ? 'Sudoku Constraint Satisfaction' : 'Tourist Travel Optimizer'}
            </h2>
            <div className="h-4 w-[1px] bg-slate-300"></div>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
              {activeTab === 'sudoku' ? 'Problem 6' : 'Problem 7'}
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold ring-1 ring-slate-100">AI</div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold ring-1 ring-slate-100">DEV</div>
              </div>
              <span className="text-xs text-slate-400 font-mono">LAB_2026_V1</span>
            </div>
            <a 
              href="https://github.com/tt1204256/AI_ProblemSolving_Lab"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-semibold transition-all shadow-md shadow-slate-900/10 flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              Sync Repo
            </a>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-slate-50 p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'sudoku' ? (
                <motion.div
                  key="sudokuSection"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <SudokuBoard />
                </motion.div>
              ) : (
                <motion.div
                  key="tspSection"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <TravelPlanner />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Status Bar */}
        <footer className="h-10 bg-white border-t border-slate-200 px-6 flex items-center justify-between text-[11px] text-slate-400 shrink-0 font-mono">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> 
              Core Engines: Active
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> 
              Telemetry: Enabled
            </span>
          </div>
          <div className="opacity-60">
            BRANCH: MAIN | UPDATED: APR 2026 | FORKS: 15+
          </div>
        </footer>
      </main>
    </div>
  );
}
