import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { dsaProblems, dsaTopics } from '../data/dsa'
import { Code2, Lightbulb, CheckCircle } from 'lucide-react'
import { markDsa } from '../lib/progress'

const diffColor: Record<string, string> = {
  Easy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  Medium: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  Hard: 'text-red-400 bg-red-500/10 border-red-500/30',
}

export default function DsaPage() {
  const [topic, setTopic] = useState<string>('All')
  const [selected, setSelected] = useState<string | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)

  const problems = useMemo(() => topic === 'All' ? dsaProblems : dsaProblems.filter(p => p.topic === topic), [topic])
  const prob = dsaProblems.find(p => p.id === selected)

  // The Today page links here with ?problem=<id> so the practice for the day
  // opens straight away instead of the empty "select a problem" view.
  const [searchParams] = useSearchParams()
  const problemParam = searchParams.get('problem')
  useEffect(() => {
    if (!problemParam || !dsaProblems.some(p => p.id === problemParam)) return
    setSelected(problemParam)
    setShowHint(false)
    setShowSolution(false)
  }, [problemParam])

  useEffect(() => { if (showSolution && selected) markDsa(selected) }, [showSolution, selected])

  return (
    <div className="flex h-full">
      <aside className="hidden md:block w-72 shrink-0 border-r border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1220] p-4 overflow-y-auto">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2"><Code2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" /> DSA Practice</h2>
        <div className="mb-3">
          <label className="text-xs text-gray-500 mb-1 block">Filter by topic</label>
          <select value={topic} onChange={e => { setTopic(e.target.value); setSelected(null) }} className="w-full bg-gray-50 dark:bg-[#0b0f1a] border border-gray-200 dark:border-white/10 rounded-lg px-2 py-1.5 text-gray-900 dark:text-white text-sm">
            <option>All</option>
            {dsaTopics.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="space-y-1">
          {problems.map(p => (
            <button
              key={p.id}
              onClick={() => { setSelected(p.id); setShowHint(false); setShowSolution(false) }}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition ${selected === p.id ? 'bg-indigo-100 dark:bg-indigo-500/15 text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white hover:bg-gray-100 dark:bg-white/5'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate">{p.title}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${diffColor[p.difficulty]}`}>{p.difficulty}</span>
              </div>
              <div className="text-xs text-gray-500 mt-0.5">{p.topic}</div>
            </button>
          ))}
        </div>
      </aside>

      <div className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="md:hidden mb-4">
          <select value={selected || ''} onChange={e => { const p = dsaProblems.find(x=>x.id===e.target.value); if(p){ setSelected(p.id); setShowHint(false); setShowSolution(false) } }} className="w-full bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm">
            <option value="">Select a problem...</option>
            {problems.map(p => <option key={p.id} value={p.id}>{p.title} ({p.difficulty})</option>)}
          </select>
        </div>
        {!prob ? (
          <div className="max-w-2xl mx-auto text-center text-gray-600 dark:text-gray-400 mt-20">
            <Code2 className="h-12 w-12 mx-auto mb-4 opacity-40" />
            <p>Select a problem from the left to start practicing.</p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{prob.title}</h1>
              <span className={`text-xs px-2 py-1 rounded border ${diffColor[prob.difficulty]}`}>{prob.difficulty}</span>
              <span className="text-xs text-gray-500">{prob.topic}</span>
            </div>
            <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6 mb-4">
              <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-2">Problem</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{prob.description}</p>
              <div className="mt-3 text-sm text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                Example: {prob.example}
              </div>
            </div>

            <div className="flex gap-3 mb-4">
              <button onClick={() => setShowHint(h => !h)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:bg-white/10 text-sm text-gray-900 dark:text-white">
                <Lightbulb className="h-4 w-4 text-amber-400" /> {showHint ? 'Hide' : 'Show'} Hint
              </button>
              <button onClick={() => setShowSolution(s => !s)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:bg-white/10 text-sm text-gray-900 dark:text-white">
                <CheckCircle className="h-4 w-4 text-emerald-400" /> {showSolution ? 'Hide' : 'Show'} Solution
              </button>
            </div>

            {showHint && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-amber-200 mb-4">
                💡 {prob.hint}
              </div>
            )}
            {showSolution && (
              <div className="rounded-2xl border border-emerald-500/30 bg-gray-100 dark:bg-[#050810] p-4 mb-4">
                <div className="text-xs text-emerald-300 mb-2">Solution (JavaScript)</div>
                <pre className="text-sm text-green-300 overflow-x-auto"><code>{prob.solution}</code></pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
