import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allLanguages } from '../data/languages-all'
import { grammarGroups } from '../data/grammar'
import { listeningPassages } from '../data/english'
import { tricks } from '../data/tricks'
import { studyPlan, planDayIndex, type PlanLesson } from '../data/plan'
import { dsaProblems } from '../data/dsa'
import { getProgress, markLesson, unmarkLesson, markGrammar, unmarkGrammar, markDsa, unmarkDsa } from '../lib/progress'
import { CalendarDays, Check, ChevronRight, Clock, Target, BookOpen, Languages, Brain, Headphones, Lightbulb, Code2 } from 'lucide-react'

type ResolvedLesson = {
  id: string
  title: string
  langName: string
  emoji: string
  topicTitle: string
  link: string
}

function resolveLesson(l: PlanLesson): ResolvedLesson | null {
  const lang = allLanguages.find(x => x.id === l.lang)
  const topic = lang?.topics.find(t => t.id === l.topic)
  const index = topic ? topic.lessons.findIndex(x => x.title === l.title) : -1
  if (!lang || !topic || index < 0) return null
  return {
    id: `${lang.id}/${topic.id}/${index}`,
    title: l.title,
    langName: lang.name,
    emoji: lang.emoji,
    topicTitle: topic.title,
    link: `/learn/${lang.id}/${topic.id}?lesson=${index}`,
  }
}

const grammarById = new Map(grammarGroups.flatMap(g => g.lessons.map(l => [l.id, { ...l, group: g.title }])))

export default function PlanPage() {
  const [progress, setProgress] = useState(() => getProgress())
  const index = planDayIndex()
  const day = studyPlan[index]
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })

  const lessons = day.lessons.map(resolveLesson).filter((x): x is ResolvedLesson => x !== null)
  const grammar = day.grammar.map(id => ({ id, item: grammarById.get(id) })).filter(g => g.item)
  const dsa = (day.dsa ?? []).flatMap(id => {
    const problem = dsaProblems.find(p => p.id === id)
    return problem ? [problem] : []
  })
  const passage = day.passage ? listeningPassages.find(p => p.id === day.passage) : undefined
  const trick = day.trick ? tricks.find(t => t.id === day.trick) : undefined

  const totalTasks = lessons.length + grammar.length + dsa.length
  const doneTasks =
    lessons.filter(l => progress.lessons.includes(l.id)).length +
    grammar.filter(g => progress.grammarDone.includes(g.id)).length +
    dsa.filter(p => progress.dsaSolved.includes(p.id)).length
  const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0

  const toggleLesson = (id: string) => {
    if (progress.lessons.includes(id)) unmarkLesson(id)
    else markLesson(id)
    setProgress(getProgress())
  }
  const toggleGrammar = (id: string) => {
    if (progress.grammarDone.includes(id)) unmarkGrammar(id)
    else markGrammar(id)
    setProgress(getProgress())
  }
  const toggleDsa = (id: string) => {
    if (progress.dsaSolved.includes(id)) unmarkDsa(id)
    else markDsa(id)
    setProgress(getProgress())
  }

  const upcoming = [1, 2, 3].map(n => studyPlan[(index + n) % studyPlan.length])

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
            <CalendarDays className="h-7 w-7 text-indigo-500" /> Today's Plan
          </h1>
          <p className="text-gray-600 dark:text-gray-400">{today} · Day {day.day} of {studyPlan.length}</p>
        </div>

        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{day.title}</h2>
              <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{day.reason}</p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 text-xs text-indigo-700 dark:text-indigo-300"><Clock className="h-3.5 w-3.5" /> {day.minutes} min</span>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
              <span>Today's tasks</span>
              <span>{doneTasks}/{totalTasks} done</span>
            </div>
            <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
              <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5">
          <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-3 flex items-center gap-2"><BookOpen className="h-4 w-4" /> Programming lessons</h3>
          <div className="space-y-2">
            {lessons.map(l => {
              const done = progress.lessons.includes(l.id)
              return (
                <div key={l.id} className={`flex items-center gap-3 rounded-xl border p-3 ${done ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-gray-200 dark:border-white/10 bg-white dark:bg-white/5'}`}>
                  <button
                    onClick={() => toggleLesson(l.id)}
                    className={`h-6 w-6 shrink-0 rounded-full border flex items-center justify-center ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-white/20 text-transparent'}`}
                    title={done ? 'Mark as not done' : 'Mark as done'}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm text-gray-900 dark:text-white">{l.emoji} {l.title}</div>
                    <div className="text-xs text-gray-500">{l.langName} · {l.topicTitle}</div>
                  </div>
                  <Link to={l.link} className="shrink-0 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-300"><ChevronRight className="h-4 w-4" /></Link>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5">
          <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-3 flex items-center gap-2"><Languages className="h-4 w-4" /> English grammar</h3>
          <div className="space-y-2">
            {grammar.map(g => {
              const done = progress.grammarDone.includes(g.id)
              return (
                <div key={g.id} className={`flex items-center gap-3 rounded-xl border p-3 ${done ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-gray-200 dark:border-white/10 bg-white dark:bg-white/5'}`}>
                  <button
                    onClick={() => toggleGrammar(g.id)}
                    className={`h-6 w-6 shrink-0 rounded-full border flex items-center justify-center ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-white/20 text-transparent'}`}
                    title={done ? 'Mark as not read' : 'Mark as read'}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm text-gray-900 dark:text-white">{g.item!.title}</div>
                    <div className="text-xs text-gray-500">{g.item!.group}</div>
                  </div>
                  <Link to={`/english?tab=grammar&lesson=${g.id}`} className="shrink-0 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-300"><ChevronRight className="h-4 w-4" /></Link>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5">
          <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-3 flex items-center gap-2"><Code2 className="h-4 w-4" /> DSA practice</h3>
          <div className="space-y-2">
            {dsa.map(p => {
              const done = progress.dsaSolved.includes(p.id)
              return (
                <div key={p.id} className={`flex items-center gap-3 rounded-xl border p-3 ${done ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-gray-200 dark:border-white/10 bg-white dark:bg-white/5'}`}>
                  <button
                    onClick={() => toggleDsa(p.id)}
                    className={`h-6 w-6 shrink-0 rounded-full border flex items-center justify-center ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-white/20 text-transparent'}`}
                    title={done ? 'Mark as not solved' : 'Mark as solved'}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm text-gray-900 dark:text-white">{p.title}</div>
                    <div className="text-xs text-gray-500">{p.topic} · {p.difficulty}</div>
                  </div>
                  <Link to={`/dsa?problem=${p.id}`} className="shrink-0 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-300"><ChevronRight className="h-4 w-4" /></Link>
                </div>
              )
            })}
          </div>
        </div>

        {day.aptitude && (
          <Link to="/aptitude" className="block rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5 hover:bg-white/[0.08] transition">
            <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-1 flex items-center gap-2"><Brain className="h-4 w-4" /> Aptitude practice</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-900 dark:text-white">{day.aptitude === 'All' ? 'Mixed set of all categories' : day.aptitude}</span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </div>
            <p className="text-xs text-gray-500 mt-1">Answer 5 questions, then check Progress to see if this category still needs work.</p>
          </Link>
        )}

        {passage && (
          <Link to="/english" className="block rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5 hover:bg-white/[0.08] transition">
            <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-1 flex items-center gap-2"><Headphones className="h-4 w-4" /> Listening today</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-900 dark:text-white">{passage.title} ({passage.level})</span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </div>
            <p className="text-xs text-gray-500 mt-1">Listen once, repeat each sentence aloud, then answer the 3 questions.</p>
          </Link>
        )}

        {trick && (
          <Link to="/tips" className="block rounded-2xl border border-amber-500/20 bg-amber-500/10 p-5 hover:bg-amber-500/15 transition">
            <h3 className="text-sm font-semibold text-amber-700 dark:text-amber-300 mb-1 flex items-center gap-2"><Lightbulb className="h-4 w-4" /> Trick of the day</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-900 dark:text-white">{trick.title}</span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{trick.steps[0]}</p>
          </Link>
        )}

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5">
          <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-3 flex items-center gap-2"><Target className="h-4 w-4" /> Coming next</h3>
          <div className="space-y-2">
            {upcoming.map(d => (
              <div key={d.day} className="flex items-center justify-between text-sm">
                <span className="text-gray-700 dark:text-gray-300">Day {d.day} · {d.title}</span>
                <span className="text-xs text-gray-500">{d.minutes} min</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">The plan is 30 days long and starts again automatically, so you can repeat it as many times as you like.</p>
        </div>
      </div>
    </div>
  )
}
