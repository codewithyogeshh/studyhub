import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { allLanguages as languages } from '../data/languages-all'
import { ChevronRight, BookOpen } from 'lucide-react'
import { markLesson } from '../lib/progress'

export default function LearnPage() {
  const { lang, topic } = useParams()
  const navigate = useNavigate()
  const language = languages.find(l => l.id === lang)

  if (!lang) {
    return (
      <div className="p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Learn a Programming Language</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Pick a language. Each starts from absolute zero.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {languages.map(l => (
              <Link key={l.id} to={`/learn/${l.id}`} className="group rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6 hover:bg-white/[0.08] transition">
                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${l.color} flex items-center justify-center text-2xl mb-4`}>
                  {l.emoji}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">{l.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{l.tagline}</p>
                <div className="text-xs text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
                  {l.topics.length} topics <ChevronRight className="h-3 w-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!language) {
    return <div className="p-4 md:p-8 text-gray-600 dark:text-gray-400">Language not found. <Link to="/learn" className="text-indigo-600 dark:text-indigo-400">Back</Link></div>
  }

  const currentTopic = language.topics.find(t => t.id === topic) || language.topics[0]

  useEffect(() => {
    if (language && currentTopic) {
      currentTopic.lessons.forEach((_, i) => markLesson(`${language.id}/${currentTopic.id}/${i}`))
    }
  }, [language?.id, currentTopic?.id])

  return (
    <div className="flex h-full">
      <aside className="hidden md:block w-64 shrink-0 border-r border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1220] p-4 overflow-y-auto">
        <Link to="/learn" className="text-xs text-gray-500 hover:text-gray-900 dark:text-white mb-4 inline-block">← All languages</Link>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">{language.emoji}</span>
          <span className="font-semibold text-gray-900 dark:text-white">{language.name}</span>
        </div>
        <div className="space-y-1">
          {language.topics.map(t => (
            <button
              key={t.id}
              onClick={() => navigate(`/learn/${language.id}/${t.id}`)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                currentTopic.id === t.id ? 'bg-indigo-100 dark:bg-indigo-500/15 text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white hover:bg-gray-100 dark:bg-white/5'
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>
      </aside>

      <div className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="md:hidden mb-4">
          <select value={currentTopic.id} onChange={e => navigate(`/learn/${language.id}/${e.target.value}`)} className="w-full bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm">
            {language.topics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </div>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-indigo-600 dark:text-indigo-400" /> {currentTopic.title}
          </h2>
          <div className="space-y-6">
            {currentTopic.lessons.map((lesson, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{lesson.title}</h3>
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
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
