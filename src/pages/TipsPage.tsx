import { useState } from 'react'
import { tricks, trickTags, type TrickTag } from '../data/tricks'
import { Lightbulb } from 'lucide-react'

export default function TipsPage() {
  const [tag, setTag] = useState<TrickTag | 'All'>('All')
  const list = tag === 'All' ? tricks : tricks.filter(t => t.tag === tag)

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <Lightbulb className="h-7 w-7 text-amber-500" /> Study Tips & Tricks
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {tricks.length} proven ways to learn faster — each one with a real-life example and how to use it in this app.
        </p>

        <div className="flex gap-2 flex-wrap mb-6">
          <button onClick={() => setTag('All')} className={`px-3 py-1.5 rounded-xl text-xs ${tag === 'All' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400'}`}>
            All ({tricks.length})
          </button>
          {trickTags.map(t => (
            <button key={t} onClick={() => setTag(t)} className={`px-3 py-1.5 rounded-xl text-xs ${tag === t ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400'}`}>
              {t} ({tricks.filter(x => x.tag === t).length})
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {list.map(t => (
            <div key={t.id} className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h2 className="text-base font-semibold text-gray-900 dark:text-white">{t.title}</h2>
                <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">{t.tag}</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{t.why}</p>

              <ol className="mt-3 space-y-1 list-decimal list-inside text-sm text-gray-700 dark:text-gray-300">
                {t.steps.map((s, i) => <li key={i}>{s}</li>)}
              </ol>

              <div className="mt-3 text-sm text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
                <span className="font-semibold flex items-center gap-1.5 mb-0.5"><Lightbulb className="h-3.5 w-3.5" /> Real life</span>
                {t.real}
              </div>

              <div className="mt-2 text-sm text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                <span className="font-semibold">In this app: </span>{t.inApp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
