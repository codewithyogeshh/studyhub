export type Progress = {
  streak: number
  lastVisit: string
  lessons: string[]
  aptitudeAnswered: number
  aptitudeCorrect: number
  dsaSolved: string[]
  englishMessages: number
}

const KEY = 'studyhub_progress'

const today = () => new Date().toISOString().slice(0, 10)

export function getProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return { streak: 0, lastVisit: '', lessons: [], aptitudeAnswered: 0, aptitudeCorrect: 0, dsaSolved: [], englishMessages: 0 }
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
