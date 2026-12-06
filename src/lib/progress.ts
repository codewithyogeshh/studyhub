export type CategoryStat = { correct: number; total: number }

// A note the learner writes down. `deleted` is a tombstone: it travels with the
// synced data so a note deleted on one device does not come back from another.
export type Note = {
  id: string
  title: string
  text: string
  updatedAt: number
  deleted?: boolean
}

export type Progress = {
  streak: number
  lastVisit: string
  lessons: string[]
  aptitudeAnswered: number
  aptitudeCorrect: number
  aptitudeByCategory: Record<string, CategoryStat>
  aptitudeResults: Record<string, boolean>
  dsaSolved: string[]
  englishMessages: number
  grammarDone: string[]
  notes: Note[]
}

const KEY = 'studyhub_progress'

const today = () => new Date().toISOString().slice(0, 10)

const empty = (): Progress => ({
  streak: 0,
  lastVisit: '',
  lessons: [],
  aptitudeAnswered: 0,
  aptitudeCorrect: 0,
  aptitudeByCategory: {},
  aptitudeResults: {},
  dsaSolved: [],
  englishMessages: 0,
  grammarDone: [],
  notes: [],
})

export function getProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const p = JSON.parse(raw) || {}
      // Older saved data may miss newer fields, so normalise everything.
      return {
        streak: Number(p.streak) || 0,
        lastVisit: typeof p.lastVisit === 'string' ? p.lastVisit : '',
        lessons: Array.isArray(p.lessons) ? p.lessons : [],
        aptitudeAnswered: Number(p.aptitudeAnswered) || 0,
        aptitudeCorrect: Number(p.aptitudeCorrect) || 0,
        aptitudeByCategory: p.aptitudeByCategory && typeof p.aptitudeByCategory === 'object' ? p.aptitudeByCategory : {},
        aptitudeResults: p.aptitudeResults && typeof p.aptitudeResults === 'object' ? p.aptitudeResults : {},
        dsaSolved: Array.isArray(p.dsaSolved) ? p.dsaSolved : [],
        englishMessages: Number(p.englishMessages) || 0,
        grammarDone: Array.isArray(p.grammarDone) ? p.grammarDone : [],
        notes: Array.isArray(p.notes)
          ? p.notes
              .filter((n: any) => n && typeof n.id === 'string')
              .map((n: any) => ({
                id: String(n.id),
                title: typeof n.title === 'string' ? n.title : '',
                text: typeof n.text === 'string' ? n.text : '',
                updatedAt: Number(n.updatedAt) || 0,
                deleted: n.deleted === true,
              }))
          : [],
      }
    }
  } catch {}
  return empty()
}

export function saveProgress(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p))
}

export function recordVisit(): Progress {
  const p = getProgress()
  const t = today()
  if (p.lastVisit === t) return p
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  if (p.lastVisit === yesterday) p.streak = (p.streak || 0) + 1
  else p.streak = 1
  p.lastVisit = t
  saveProgress(p)
  return p
}

export function markLesson(id: string) {
  const p = getProgress()
  if (!p.lessons.includes(id)) { p.lessons.push(id); saveProgress(p) }
}

export function unmarkLesson(id: string) {
  const p = getProgress()
  if (p.lessons.includes(id)) { p.lessons = p.lessons.filter(l => l !== id); saveProgress(p) }
}

export function markGrammar(id: string) {
  const p = getProgress()
  if (!p.grammarDone.includes(id)) { p.grammarDone.push(id); saveProgress(p) }
}

export function unmarkGrammar(id: string) {
  const p = getProgress()
  if (p.grammarDone.includes(id)) { p.grammarDone = p.grammarDone.filter(g => g !== id); saveProgress(p) }
}

// Saves the result of one answered question, so the Progress page can show
// which categories are weakest and which questions were answered wrong.
export function recordAptitudeAnswer(questionId: string, category: string, correct: boolean) {
  const p = getProgress()
  p.aptitudeAnswered += 1
  if (correct) p.aptitudeCorrect += 1
  const stat = p.aptitudeByCategory[category] || { correct: 0, total: 0 }
  stat.total += 1
  if (correct) stat.correct += 1
  p.aptitudeByCategory[category] = stat
  p.aptitudeResults[questionId] = correct
  saveProgress(p)
}

export function markDsa(id: string) {
  const p = getProgress()
  if (!p.dsaSolved.includes(id)) { p.dsaSolved.push(id); saveProgress(p) }
}

export function unmarkDsa(id: string) {
  const p = getProgress()
  if (p.dsaSolved.includes(id)) { p.dsaSolved = p.dsaSolved.filter(d => d !== id); saveProgress(p) }
}
export function recordEnglishMessage() {
  const p = getProgress()
  p.englishMessages += 1
  saveProgress(p)
}

export function mergeProgress(a: Progress, b: Progress): Progress {
  const mergedCategories: Record<string, CategoryStat> = { ...(a.aptitudeByCategory || {}) }
  for (const [key, val] of Object.entries(b.aptitudeByCategory || {})) {
    const current = mergedCategories[key] || { correct: 0, total: 0 }
    mergedCategories[key] = {
      total: Math.max(current.total, val.total),
      correct: Math.max(current.correct, val.correct),
    }
  }
  // Notes are merged by id: the most recently edited copy wins, and a delete
  // on either side wins over an older edit.
  const noteById = new Map<string, Note>()
  for (const n of [...(a.notes || []), ...(b.notes || [])]) {
    const current = noteById.get(n.id)
    if (!current || (n.updatedAt || 0) >= (current.updatedAt || 0)) noteById.set(n.id, n)
  }
  return {
    streak: Math.max(a.streak || 0, b.streak || 0),
    lastVisit: a.lastVisit > b.lastVisit ? a.lastVisit : b.lastVisit,
    lessons: Array.from(new Set([...(a.lessons || []), ...(b.lessons || [])])),
    aptitudeAnswered: Math.max(a.aptitudeAnswered || 0, b.aptitudeAnswered || 0),
    aptitudeCorrect: Math.max(a.aptitudeCorrect || 0, b.aptitudeCorrect || 0),
    aptitudeByCategory: mergedCategories,
    aptitudeResults: { ...(b.aptitudeResults || {}), ...(a.aptitudeResults || {}) },
    dsaSolved: Array.from(new Set([...(a.dsaSolved || []), ...(b.dsaSolved || [])])),
    englishMessages: Math.max(a.englishMessages || 0, b.englishMessages || 0),
    grammarDone: Array.from(new Set([...(a.grammarDone || []), ...(b.grammarDone || [])])),
    notes: Array.from(noteById.values()),
  }
}
