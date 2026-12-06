import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom'
import { allLanguages as languages } from '../data/languages-all'
import { ChevronRight, BookOpen, Check } from 'lucide-react'
import { getProgress, markLesson, unmarkLesson } from '../lib/progress'

export default function LearnPage() {
  const { lang, topic } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [done, setDone] = useState<string[]>(() => getProgress().lessons)

  const language = languages.find(l => l.id === lang)
  const currentTopic = language ? (language.topics.find(t => t.id === topic) || language.topics[0]) : undefined
  // "?lesson=3" comes from the Today's Plan page: scroll to and highlight that lesson.
  const focusRaw = Number(searchParams.get('lesson'))
  const focusIndex = searchParams.get('lesson') !== null && Number.isInteger(focusRaw) && focusRaw >= 0 ? focusRaw : -1

  useEffect(() => {
    if (focusIndex < 0 || !currentTopic) return
    const el = document.getElementById(`lesson-${focusIndex}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [focusIndex, currentTopic?.id])

  const isDone = (id: string) => done.includes(id)
  const toggleLesson = (id: string) => {
    if (isDone(id)) unmarkLesson(id)
    else markLesson(id)
    setDone(getProgress().lessons)
  }

  if (!lang) {
    return (
      <div className="p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Learn a Programming Language</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Pick a language. Each starts from absolute zero.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {languages.map(l => {
              const total = l.topics.reduce((n, t) => n + t.lessons.length, 0)
              const finished = done.filter(id => id.split('/')[0] === l.id).length
              return (
                <Link key={l.id} to={`/learn/${l.id}`} className="group rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6 hover:bg-white/[0.08] transition">
                  <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${l.color} flex items-center justify-center text-2xl mb-4`}>
                    {l.emoji}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">{l.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{l.tagline}</p>
                  <div className="text-xs text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
                    {l.topics.length} topics <ChevronRight className="h-3 w-3" />
                  </div>
                  <div className="mt-3 text-xs text-gray-500">{finished}/{total} lessons done</div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  if (!language || !currentTopic) {
    return <div className="p-4 md:p-8 text-gray-600 dark:text-gray-400">Language not found. <Link to="/learn" className="text-indigo-600 dark:text-indigo-400">Back</Link></div>
  }

  const lessonId = (i: number) => `${language.id}/${currentTopic.id}/${i}`
  const topicDone = currentTopic.lessons.filter((_, i) => isDone(lessonId(i))).length

  return (
    <div className="flex h-full">
      <aside className="hidden md:block w-64 shrink-0 border-r border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1220] p-4 overflow-y-auto">
        <Link to="/learn" className="text-xs text-gray-500 hover:text-gray-900 dark:text-white mb-4 inline-block">← All languages</Link>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">{language.emoji}</span>
          <span className="font-semibold text-gray-900 dark:text-white">{language.name}</span>
        </div>
        <div className="space-y-1">
          {language.topics.map(t => {
            const finished = t.lessons.filter((_, i) => isDone(`${language.id}/${t.id}/${i}`)).length
            return (
              <button
                key={t.id}
                onClick={() => navigate(`/learn/${language.id}/${t.id}`)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                  currentTopic.id === t.id ? 'bg-indigo-100 dark:bg-indigo-500/15 text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span>{t.title}</span>
                  <span className="text-[10px] text-gray-500">{finished}/{t.lessons.length}</span>
                </span>
              </button>
            )
          })}
        </div>
      </aside>

      <div className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="md:hidden mb-4">
          <select value={currentTopic.id} onChange={e => navigate(`/learn/${language.id}/${e.target.value}`)} className="w-full bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm">
            {language.topics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </div>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-indigo-600 dark:text-indigo-400" /> {currentTopic.title}
          </h2>
          <p className="text-xs text-gray-500 mb-6">{topicDone}/{currentTopic.lessons.length} lessons done in this topic</p>
          <div className="space-y-6">
            {currentTopic.lessons.map((lesson, i) => {
              const id = lessonId(i)
              const finished = isDone(id)
              return (
                <div key={i} id={`lesson-${i}`} className={`rounded-2xl border p-6 ${finished ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5'} ${i === focusIndex ? 'ring-2 ring-indigo-500 shadow-lg shadow-indigo-500/10' : ''}`}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {lesson.title}
                      {i === focusIndex && (
                        <span className="ml-2 align-middle text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 font-normal">Today's plan</span>
                      )}
                    </h3>
                    <button
                      onClick={() => toggleLesson(id)}
                      className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition ${finished ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40' : 'border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                      <Check className="h-3.5 w-3.5" /> {finished ? 'Done' : 'Mark done'}
                    </button>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm mb-3 leading-relaxed">{lesson.intro}</p>
                  {lesson.code && (
                    <pre className="bg-gray-100 dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl p-4 text-sm text-green-300 overflow-x-auto mb-3">
                      <code>{lesson.code}</code>
                    </pre>
                  )}
                  {lesson.points && (
                    <ul className="space-y-1">
                      {lesson.points.map((p, j) => (
                        <li key={j} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                          <span className="text-indigo-600 dark:text-indigo-400 mt-1">•</span> {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  {lesson.example && (
                    <div className="mt-3 text-sm text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                      Example: {lesson.example}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
