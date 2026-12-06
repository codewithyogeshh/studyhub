export type Progress = {
  streak: number
  lastVisit: string
  lessons: string[]
  aptitudeAnswered: number
  aptitudeCorrect: number
  dsaSolved: string[]
  englishMessages: number
  grammarDone: string[]
}

const KEY = 'studyhub_progress'

const today = () => new Date().toISOString().slice(0, 10)

const empty = (): Progress => ({
  streak: 0,
  lastVisit: '',
  lessons: [],
  aptitudeAnswered: 0,
  aptitudeCorrect: 0,
  dsaSolved: [],
  englishMessages: 0,
  grammarDone: [],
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
        dsaSolved: Array.isArray(p.dsaSolved) ? p.dsaSolved : [],
        englishMessages: Number(p.englishMessages) || 0,
        grammarDone: Array.isArray(p.grammarDone) ? p.grammarDone : [],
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

export function recordAptitude(correct: number, total: number) {
  const p = getProgress()
  p.aptitudeAnswered += total
  p.aptitudeCorrect += correct
  saveProgress(p)
}

export function markDsa(id: string) {
  const p = getProgress()
  if (!p.dsaSolved.includes(id)) { p.dsaSolved.push(id); saveProgress(p) }
}

export function recordEnglishMessage() {
  const p = getProgress()
  p.englishMessages += 1
  saveProgress(p)
}

export function mergeProgress(a: Progress, b: Progress): Progress {
  return {
    streak: Math.max(a.streak || 0, b.streak || 0),
    lastVisit: a.lastVisit > b.lastVisit ? a.lastVisit : b.lastVisit,
    lessons: Array.from(new Set([...(a.lessons || []), ...(b.lessons || [])])),
    aptitudeAnswered: Math.max(a.aptitudeAnswered || 0, b.aptitudeAnswered || 0),
    aptitudeCorrect: Math.max(a.aptitudeCorrect || 0, b.aptitudeCorrect || 0),
    dsaSolved: Array.from(new Set([...(a.dsaSolved || []), ...(b.dsaSolved || [])])),
    englishMessages: Math.max(a.englishMessages || 0, b.englishMessages || 0),
    grammarDone: Array.from(new Set([...(a.grammarDone || []), ...(b.grammarDone || [])])),
  }
}
