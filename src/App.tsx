import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  CheckCircle2, 
  XCircle, 
  Table2, 
  Target, 
  ArrowRight, 
  Loader2, 
  Sparkles,
  RefreshCw,
  ChevronRight,
  Info
} from 'lucide-react';
import { analyzeDecision } from './services/gemini';
import { AnalysisType, DecisionAnalysis } from './types';

export default function App() {
  const [decision, setDecision] = useState('');
  const [type, setType] = useState<AnalysisType>('pros_cons');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DecisionAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decision.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await analyzeDecision(decision, type);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the decision. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setDecision('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-zinc-200/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Scale size={18} />
            </div>
            <h1 className="text-lg font-semibold tracking-tight text-zinc-900">The Tiebreaker</h1>
          </div>
          {result && (
            <button 
              onClick={reset}
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors flex items-center gap-1.5"
            >
              <RefreshCw size={14} />
              New Analysis
            </button>
          )}
        </div>
      </header>

      <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="input-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4">
                  Stuck on a choice?
                </h2>
                <p className="text-lg text-zinc-500">
                  Describe your decision and let AI break it down for you.
                </p>
              </div>

              <form onSubmit={handleAnalyze} className="space-y-8">
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-zinc-700 uppercase tracking-wider">
                    Your Decision
                  </label>
                  <textarea
                    value={decision}
                    onChange={(e) => setDecision(e.target.value)}
                    placeholder="Example: Should I move to New York for a new job or stay in my current city?"
                    className="w-full h-40 p-6 bg-white border border-zinc-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none text-lg leading-relaxed placeholder:text-zinc-300"
                    required
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-zinc-700 uppercase tracking-wider">
                    Analysis Framework
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'pros_cons', label: 'Pros & Cons', icon: Scale, desc: 'Simple list of trade-offs' },
                      { id: 'comparison', label: 'Comparison', icon: Table2, desc: 'Side-by-side table' },
                      { id: 'swot', label: 'SWOT', icon: Target, desc: 'Strategic deep dive' },
                    ].map((framework) => (
                      <button
                        key={framework.id}
                        type="button"
                        onClick={() => setType(framework.id as AnalysisType)}
                        className={`p-4 rounded-xl border text-left transition-all group ${
                          type === framework.id 
                            ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600' 
                            : 'border-zinc-200 bg-white hover:border-zinc-300'
                        }`}
                      >
                        <framework.icon className={`mb-3 ${type === framework.id ? 'text-indigo-600' : 'text-zinc-400 group-hover:text-zinc-600'}`} size={20} />
                        <div className="font-semibold text-zinc-900">{framework.label}</div>
                        <div className="text-xs text-zinc-500 mt-1">{framework.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || !decision.trim()}
                  className="w-full py-4 bg-zinc-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-zinc-900/10"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Get Analysis
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
                
                {error && (
                  <p className="text-center text-sm text-red-600 font-medium">{error}</p>
                )}
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="result-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              {/* Result Header */}
              <div className="bg-white p-8 rounded-3xl border border-zinc-200 card-shadow">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-2">
                      <Sparkles size={16} />
                      AI Analysis Complete
                    </div>
                    <h2 className="text-3xl font-bold text-zinc-900 leading-tight">
                      {result.title}
                    </h2>
                  </div>
                  <div className="px-4 py-2 bg-zinc-100 rounded-full text-xs font-bold text-zinc-600 uppercase tracking-tighter">
                    {result.type.replace('_', ' ')}
                  </div>
                </div>
                <p className="text-lg text-zinc-600 leading-relaxed italic">
                  "{result.summary}"
                </p>
              </div>

              {/* Data Visualization */}
              <div className="grid grid-cols-1 gap-8">
                {result.type === 'pros_cons' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-sm">
                      <div className="flex items-center gap-3 mb-6 text-emerald-600">
                        <CheckCircle2 size={24} />
                        <h3 className="text-xl font-bold">Pros</h3>
                      </div>
                      <ul className="space-y-4">
                        {(result.data.pros || []).map((pro: string, i: number) => (
                          <li key={i} className="flex gap-3 text-zinc-700">
                            <ChevronRight className="shrink-0 text-emerald-400 mt-1" size={18} />
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-white p-8 rounded-3xl border border-rose-100 shadow-sm">
                      <div className="flex items-center gap-3 mb-6 text-rose-600">
                        <XCircle size={24} />
                        <h3 className="text-xl font-bold">Cons</h3>
                      </div>
                      <ul className="space-y-4">
                        {(result.data.cons || []).map((con: string, i: number) => (
                          <li key={i} className="flex gap-3 text-zinc-700">
                            <ChevronRight className="shrink-0 text-rose-400 mt-1" size={18} />
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {result.type === 'swot' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { title: 'Strengths', data: result.data.strengths, color: 'indigo' },
                      { title: 'Weaknesses', data: result.data.weaknesses, color: 'amber' },
                      { title: 'Opportunities', data: result.data.opportunities, color: 'emerald' },
                      { title: 'Threats', data: result.data.threats, color: 'rose' },
                    ].map((section) => (
                      <div key={section.title} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm">
                        <h3 className={`text-xl font-bold mb-6 text-${section.color}-600`}>{section.title}</h3>
                        <ul className="space-y-3">
                          {(section.data || []).map((item: string, i: number) => (
                            <li key={i} className="flex gap-3 text-zinc-700 text-sm">
                              <div className={`w-1.5 h-1.5 rounded-full bg-${section.color}-400 mt-2 shrink-0`} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {result.type === 'comparison' && (
                  <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-zinc-50 border-bottom border-zinc-200">
                            <th className="p-6 font-bold text-zinc-900 border-r border-zinc-200">Feature</th>
                            {(result.data.headers || []).map((header: string) => (
                              <th key={header} className="p-6 font-bold text-zinc-900">{header}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {(result.data.rows || []).map((row: any, i: number) => (
                            <tr key={i} className="border-t border-zinc-100 hover:bg-zinc-50/50 transition-colors">
                              <td className="p-6 font-semibold text-zinc-900 bg-zinc-50/30 border-r border-zinc-200">{row.feature}</td>
                              {(result.data.headers || []).map((header: string) => (
                                <td key={header} className="p-6 text-zinc-600 text-sm leading-relaxed">{row[header]}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* Verdict Section */}
              <div className="bg-zinc-900 text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-10">
                  <Sparkles size={120} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-[0.2em] mb-4">
                    <Info size={14} />
                    The Tiebreaker's Verdict
                  </div>
                  <p className="text-2xl font-medium leading-relaxed mb-8">
                    {result.verdict}
                  </p>
                  <button 
                    onClick={reset}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-sm font-semibold transition-all"
                  >
                    Start Another Analysis
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-10 text-center text-zinc-400 text-sm">
        <p>© {new Date().getFullYear()} The Tiebreaker • Built with Google Gemini</p>
      </footer>
    </div>
  );
}
