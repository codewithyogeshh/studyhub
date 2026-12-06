import { useState, useMemo } from 'react'
import { aptitudeQuestions, aptitudeCategories } from '../data/aptitude'
import { CheckCircle2, XCircle, RotateCcw, Filter } from 'lucide-react'
import { recordAptitudeAnswer } from '../lib/progress'

export default function AptitudePage() {
  const [category, setCategory] = useState<string>('All')
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const qs = useMemo(() => {
    const base = category === 'All' ? aptitudeQuestions : aptitudeQuestions.filter(q => q.category === category)
    return [...base].sort(() => Math.random() - 0.5)
  }, [category])

  const reset = () => { setIndex(0); setSelected(null); setScore(0); setDone(false) }

  const handleSelect = (i: number) => {
    if (selected !== null) return
    setSelected(i)
    const q = qs[index]
    const correct = q.answer === i
    if (correct) setScore(s => s + 1)
    // Save this answer so the Progress page can show weak categories.
    recordAptitudeAnswer(q.id, q.category, correct)
  }

  const next = () => {
    if (index + 1 >= qs.length) { setDone(true); return }
    setIndex(i => i + 1)
    setSelected(null)
  }

  if (done) {
    return (
      <div className="p-4 md:p-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Quiz Complete!</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">You scored {score} out of {qs.length}</p>
          <div className="text-5xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">{Math.round((score / qs.length) * 100)}%</div>
          <button onClick={reset} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white">
            <RotateCcw className="h-4 w-4" /> Try Again
          </button>
        </div>
      </div>
    )
  }

  const q = qs[index]
  if (!q) return <div className="p-4 md:p-8 text-gray-600 dark:text-gray-400">No questions.</div>

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Aptitude Practice</h1>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Filter className="h-4 w-4" />
            <select value={category} onChange={e => { setCategory(e.target.value); reset() }} className="bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-2 py-1 text-gray-900 dark:text-white">
              <option>All</option>
              {aptitudeCategories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
          <span>Question {index + 1} of {qs.length}</span>
          <span>Score: {score}</span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-white/10 rounded-full mb-6 overflow-hidden">
          <div className="h-full bg-indigo-500 transition-all" style={{ width: `${((index) / qs.length) * 100}%` }} />
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6 mb-4">
          <div className="text-xs text-indigo-700 dark:text-indigo-300 mb-2">{q.category}</div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{q.q}</h2>
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              let cls = 'border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:bg-white/10'
              if (selected !== null) {
                if (i === q.answer) cls = 'border-emerald-500/50 bg-emerald-500/10'
                else if (i === selected) cls = 'border-red-500/50 bg-red-500/10'
              }
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={selected !== null}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition ${cls} flex items-center gap-3`}
                >
                  <span className="h-7 w-7 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center text-sm">{String.fromCharCode(65 + i)}</span>
                  <span className="text-gray-900 dark:text-white text-sm">{opt}</span>
                  {selected !== null && i === q.answer && <CheckCircle2 className="h-5 w-5 text-emerald-400 ml-auto" />}
                  {selected !== null && i === selected && i !== q.answer && <XCircle className="h-5 w-5 text-red-400 ml-auto" />}
                </button>
              )
            })}
          </div>
          {selected !== null && (
            <div className="mt-4 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-3">
              <span className="font-semibold text-gray-900 dark:text-white">Explanation: </span>{q.explain}
            </div>
          )}
        </div>

        {selected !== null && (
          <button onClick={next} className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium">
            {index + 1 >= qs.length ? 'Finish' : 'Next Question'}
          </button>
        )}
      </div>
    </div>
  )
}
