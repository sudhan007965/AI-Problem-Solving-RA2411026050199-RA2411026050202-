import { useState, useMemo } from 'react';
import { Plus, MapPin, Trash2, Route, ArrowRight, Info, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { solveTSP, type City, type TSPResult } from '../lib/tsp';

export default function TravelPlanner() {
  const [cities, setCities] = useState<City[]>([
    { id: '1', name: 'New York' },
    { id: '2', name: 'London' },
    { id: '3', name: 'Paris' },
    { id: '4', name: 'Tokyo' }
  ]);
  const [newCityName, setNewCityName] = useState('');
  const [distances, setDistances] = useState<Record<string, number>>({
    '1-2': 5570, '1-3': 5830, '1-4': 10840,
    '2-1': 5570, '2-3': 340,  '2-4': 9560,
    '3-1': 5830, '3-2': 340,  '3-4': 9710,
    '4-1': 10840, '4-2': 9560, '4-3': 9710
  });
  const [result, setResult] = useState<TSPResult | null>(null);

  const distanceMatrix = useMemo(() => {
    const matrix = Array.from({ length: cities.length }, () => Array(cities.length).fill(0));
    cities.forEach((c1, i) => {
      cities.forEach((c2, j) => {
        if (i === j) {
          matrix[i][j] = 0;
        } else {
          const key = i < j ? `${c1.id}-${c2.id}` : `${c2.id}-${c1.id}`;
          matrix[i][j] = distances[key] || 0;
        }
      });
    });
    return matrix;
  }, [cities, distances]);

  const addCity = () => {
    if (!newCityName.trim()) return;
    const id = Math.random().toString(36).substr(2, 9);
    setCities([...cities, { id, name: newCityName.trim() }]);
    setNewCityName('');
    setResult(null);
  };

  const removeCity = (id: string) => {
    setCities(cities.filter(c => c.id !== id));
    // Clean up distances
    const newDistances = { ...distances };
    Object.keys(newDistances).forEach(key => {
      if (key.includes(id)) delete newDistances[key];
    });
    setDistances(newDistances);
    setResult(null);
  };

  const updateDistance = (id1: string, id2: string, val: string) => {
    const dist = parseInt(val) || 0;
    const key = id1 < id2 ? `${id1}-${id2}` : `${id2}-${id1}`;
    setDistances({ ...distances, [key]: dist });
    setResult(null);
  };

  const solve = () => {
    const res = solveTSP(cities, distanceMatrix);
    setResult(res);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: Destination Management */}
        <div className="space-y-8">
          <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wide">
                <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>
                Destinations
              </h3>
              <span className="text-[10px] font-mono bg-slate-200 px-2 py-0.5 rounded text-slate-600 uppercase tracking-tighter">Cities: {cities.length}</span>
            </div>

            <div className="p-6">
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  value={newCityName}
                  onChange={(e) => setNewCityName(e.target.value)}
                  placeholder="Enter destination name..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  onKeyPress={(e) => e.key === 'Enter' && addCity()}
                />
                <button
                  onClick={addCity}
                  className="p-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-md shadow-slate-200"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence initial={false}>
                  {cities.map((city, index) => (
                    <motion.div
                      key={city.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl group hover:border-emerald-200 hover:bg-emerald-50/30 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-slate-400 w-5">{String(index + 1).padStart(2, '0')}</span>
                        <span className="font-medium text-slate-700">{city.name}</span>
                      </div>
                      <button
                        onClick={() => removeCity(city.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-rose-500 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {cities.length === 0 && (
                  <div className="py-8 text-center text-slate-400 text-xs font-mono italic">No destinations listed.</div>
                )}
              </div>
            </div>
          </section>

          <section className="bg-slate-900 rounded-2xl p-6 text-slate-300 shadow-xl shadow-slate-200 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Globe className="w-24 h-24 rotate-12" />
            </div>
            <h3 className="font-mono text-[10px] uppercase text-slate-500 mb-4 tracking-widest relative z-10 flex items-center gap-2">
              <Info className="w-3 h-3 text-emerald-500" />
              Optimization Engine
            </h3>
            <div className="space-y-4 relative z-10">
              <p className="text-xs leading-relaxed text-slate-400">
                Finding the Hamiltonian cycle with minimum cumulative weight using the Held-Karp recursive decomposition.
              </p>
              <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-500 uppercase">Algorithm</span>
                  <span className="text-emerald-400 font-mono">Dynamic Programming</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-500 uppercase">Complexity</span>
                  <span className="text-emerald-400 font-mono">O(n² 2ⁿ)</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Side: Matrix & Solution */}
        <div className="space-y-8">
          <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wide">
                Distance Matrix
              </h3>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Weights (km/min)</span>
            </div>
            
            <div className="p-4 overflow-x-auto custom-scrollbar">
              {cities.length < 2 ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
                  <Route className="w-8 h-8 opacity-20" />
                  <p className="text-xs font-mono italic">Add at least two cities to configure distances.</p>
                </div>
              ) : (
                <table className="w-full border-separate border-spacing-1">
                  <thead>
                    <tr>
                      <th className="p-2"></th>
                      {cities.map(c => (
                        <th key={c.id} className="p-2 text-[10px] uppercase font-mono text-slate-400 font-normal">
                          {c.name.substring(0, 3)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cities.map((c1, i) => (
                      <tr key={c1.id}>
                        <td className="p-2 text-[10px] uppercase font-mono text-slate-400 border-r border-slate-100">
                          {c1.name.substring(0, 3)}
                        </td>
                        {cities.map((c2, j) => {
                          const key = c1.id < c2.id ? `${c1.id}-${c2.id}` : `${c2.id}-${c1.id}`;
                          const isMatch = i === j;
                          return (
                            <td key={c2.id} className={`p-0 rounded-lg overflow-hidden ${isMatch ? 'bg-slate-50/50' : 'bg-slate-50'}`}>
                              {!isMatch && (
                                <input
                                  type="number"
                                  value={distances[key] || 0}
                                  onChange={(e) => updateDistance(c1.id, c2.id, e.target.value)}
                                  className="w-full text-center text-xs font-mono focus:outline-none focus:bg-emerald-50 focus:text-emerald-700 py-2 transition-colors"
                                />
                              )}
                              {isMatch && <div className="h-8 flex items-center justify-center text-slate-200">—</div>}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          <button
            onClick={solve}
            disabled={cities.length < 2}
            className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/10 disabled:opacity-50"
          >
            <Route className="w-5 h-5" />
            Compute Optimal Path
          </button>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl shadow-slate-200 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 opacity-50" />
                
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div>
                    <h4 className="font-bold text-slate-900 text-xl tracking-tight">Optimal Sequence</h4>
                    <p className="text-xs text-slate-400 font-mono mt-1">Calculated path for current configuration</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-emerald-600 block uppercase tracking-widest mb-1">Total Distance</span>
                    <span className="text-2xl font-mono font-bold text-slate-900">{result.distance.toLocaleString()}</span>
                    <span className="text-xs text-slate-400 ml-1">km</span>
                  </div>
                </div>

                <div className="relative pl-8 border-l-2 border-emerald-100 space-y-8 relative z-10">
                  {result.route.map((cityName, idx) => (
                    <div key={idx} className="relative flex items-center gap-4">
                      <div className="absolute -left-[41px] w-5 h-5 rounded-full border-4 border-white bg-emerald-500 shadow-md shadow-emerald-500/20" />
                      <div className="flex flex-col">
                        <span className={`text-sm ${idx === 0 || idx === result.route.length - 1 ? 'font-bold text-slate-900' : 'text-slate-600'}`}>
                          {cityName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono uppercase tracking-tighter">
                          {idx === 0 ? 'Start Node' : idx === result.route.length - 1 ? 'Return Node' : `Hop ${idx}`}
                        </span>
                      </div>
                      {idx < result.route.length - 1 && (
                        <div className="ml-auto opacity-20">
                           <ArrowRight className="w-4 h-4 text-emerald-600" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
