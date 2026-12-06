import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allLanguages, totalLessonCount } from '../data/languages-all'
import { grammarGroups } from '../data/grammar'
import { aptitudeQuestions } from '../data/aptitude'
import { dsaProblems } from '../data/dsa'
import { getProgress } from '../lib/progress'
import { Flame, BookOpen, BookMarked, Brain, Code2, MessageCircle } from 'lucide-react'

function Bar({ value, total }: { value: number; total: number }) {
  const pct = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0
  return (
    <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
      <div className="h-full rounded-full bg-indigo-500" style={{ width: `${pct}%` }} />
    </div>
  )
}

export default function ProgressPage() {
  const [p] = useState(() => getProgress())

  const grammarLessons = grammarGroups.flatMap(g => g.lessons)
  const grammarTotal = grammarLessons.length
  const grammarDone = grammarLessons.filter(l => p.grammarDone.includes(l.id)).length

  const langDoneCount = p.lessons.filter(id => allLanguages.some(l => l.id === id.split('/')[0])).length
  const codeDone = Math.min(langDoneCount, totalLessonCount)

  const overallTotal = totalLessonCount + grammarTotal
  const overallDone = codeDone + grammarDone

  const accuracy = p.aptitudeAnswered ? Math.round((p.aptitudeCorrect / p.aptitudeAnswered) * 100) : 0

  const weakCategories = Object.entries(p.aptitudeByCategory)
    .filter(([, s]) => s.total > 0)
    .map(([name, s]) => ({ name, correct: s.correct, total: s.total, pct: Math.round((s.correct / s.total) * 100) }))
    .sort((a, b) => a.pct - b.pct || a.name.localeCompare(b.name))
    .slice(0, 3)

  const wrongCount = Object.values(p.aptitudeResults).filter(v => v === false).length

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Your Progress</h1>
          <p className="text-gray-600 dark:text-gray-400">Everything you have finished, counted from this device (and your synced account).</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5">
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-1"><Flame className="h-3.5 w-3.5" /> Streak</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{p.streak} <span className="text-sm font-normal text-gray-500">days</span></div>
          </div>
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5">
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-1"><BookOpen className="h-3.5 w-3.5" /> All lessons</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{overallDone}<span className="text-sm font-normal text-gray-500">/{overallTotal}</span></div>
            <div className="mt-2"><Bar value={overallDone} total={overallTotal} /></div>
          </div>
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5">
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-1"><Brain className="h-3.5 w-3.5" /> Aptitude accuracy</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{accuracy}%</div>
            <div className="text-xs text-gray-500">{p.aptitudeCorrect}/{p.aptitudeAnswered} correct</div>
          </div>
        </div>

        {weakCategories.length > 0 && (
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
            <h2 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-1">Weakest aptitude categories</h2>
            <p className="text-xs text-gray-500 mb-4">Categories where your accuracy is lowest. Practice these first.</p>
            <div className="space-y-3">
              {weakCategories.map(c => (
                <div key={c.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-900 dark:text-white">{c.name}</span>
                    <span className={`text-xs ${c.pct < 50 ? 'text-red-500' : 'text-amber-500'}`}>{c.correct}/{c.total} · {c.pct}%</span>
                  </div>
                  <Bar value={c.correct} total={c.total} />
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-gray-500">{wrongCount} question{wrongCount === 1 ? '' : 's'} answered wrong so far — they come back in the next quiz.</span>
              <Link to="/aptitude" className="text-xs text-indigo-600 dark:text-indigo-400 shrink-0 ml-3">Practice →</Link>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 flex items-center gap-2"><Code2 className="h-4 w-4" /> Programming lessons</h2>
            <span className="text-xs text-gray-500">{codeDone}/{totalLessonCount}</span>
          </div>
          <p className="text-xs text-gray-500 mb-4">Counted only when you tap “Mark done” on a lesson.</p>
          <div className="space-y-3">
            {allLanguages.map(l => {
              const total = l.topics.reduce((n, t) => n + t.lessons.length, 0)
              const finished = l.topics.reduce((n, t) => n + t.lessons.filter((_, i) => p.lessons.includes(`${l.id}/${t.id}/${i}`)).length, 0)
              return (
                <div key={l.id}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <Link to={`/learn/${l.id}`} className="text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-300">{l.emoji} {l.name}</Link>
                    <span className="text-xs text-gray-500">{finished}/{total}</span>
                  </div>
                  <Bar value={finished} total={total} />
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 flex items-center gap-2"><BookMarked className="h-4 w-4" /> English grammar</h2>
            <span className="text-xs text-gray-500">{grammarDone}/{grammarTotal}</span>
          </div>
          <p className="text-xs text-gray-500 mb-4">Rules you marked as read in English → Grammar Rules.</p>
          <div className="space-y-3">
            {grammarGroups.map(g => {
              const finished = g.lessons.filter(l => p.grammarDone.includes(l.id)).length
              return (
                <div key={g.id}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-900 dark:text-white">{g.emoji} {g.title}</span>
                    <span className="text-xs text-gray-500">{finished}/{g.lessons.length}</span>
                  </div>
                  <Bar value={finished} total={g.lessons.length} />
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
            <h2 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-3 flex items-center gap-2"><Brain className="h-4 w-4" /> Aptitude</h2>
            <div className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
              <div>Questions answered: <span className="text-gray-900 dark:text-white">{p.aptitudeAnswered}</span> of {aptitudeQuestions.length}</div>
              <div>Correct: <span className="text-gray-900 dark:text-white">{p.aptitudeCorrect}</span></div>
              <div>Accuracy: <span className="text-gray-900 dark:text-white">{accuracy}%</span></div>
            </div>
            <Link to="/aptitude" className="inline-block mt-3 text-xs text-indigo-600 dark:text-indigo-400">Practice more →</Link>
          </div>
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
            <h2 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-3 flex items-center gap-2"><Code2 className="h-4 w-4" /> DSA problems</h2>
            <div className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
              <div>Solved: <span className="text-gray-900 dark:text-white">{p.dsaSolved.length}</span> of {dsaProblems.length}</div>
            </div>
            <div className="mt-2"><Bar value={p.dsaSolved.length} total={dsaProblems.length} /></div>
            <Link to="/dsa" className="inline-block mt-3 text-xs text-indigo-600 dark:text-indigo-400">Solve more →</Link>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
          <h2 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-2"><MessageCircle className="h-4 w-4" /> English speaking practice</h2>
          <div className="text-sm text-gray-700 dark:text-gray-300">Messages sent to the AI tutor: <span className="text-gray-900 dark:text-white">{p.englishMessages}</span></div>
          <Link to="/english" className="inline-block mt-3 text-xs text-indigo-600 dark:text-indigo-400">Talk with AI →</Link>
        </div>

        <p className="text-xs text-gray-500">
          Tip: open this page after finishing a lesson to see the numbers move. Progress is saved on this device and synced when you sign in.
        </p>
      </div>
    </div>
  )
}
