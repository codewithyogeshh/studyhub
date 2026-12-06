import { getProgress, saveProgress, type Note } from './progress'

export type { Note }

// Notes used to live under their own key. They now live inside the synced
// progress data, so copy any old ones across once and drop the old key.
const LEGACY_KEY = 'studyhub_notes'

function migrateLegacy() {
  try {
    const raw = localStorage.getItem(LEGACY_KEY)
    if (!raw) return
    const list = JSON.parse(raw)
    if (Array.isArray(list) && list.length) {
      const p = getProgress()
      const known = new Set(p.notes.map(n => n.id))
      for (const n of list) {
        if (!n || typeof n.id !== 'string' || known.has(n.id)) continue
        p.notes.push({
          id: String(n.id),
          title: typeof n.title === 'string' ? n.title : '',
          text: typeof n.text === 'string' ? n.text : '',
          updatedAt: Number(n.updatedAt) || Date.now(),
        })
      }
      saveProgress(p)
    }
    localStorage.removeItem(LEGACY_KEY)
  } catch {}
}

export const newNoteId = () => `n${Date.now()}${Math.floor(Math.random() * 1000)}`

export function getNotes(): Note[] {
  migrateLegacy()
  return getProgress().notes
    .filter(n => !n.deleted)
    .sort((a, b) => b.updatedAt - a.updatedAt)
}

export function getNote(id: string): Note | undefined {
  return getNotes().find(n => n.id === id)
}

export function saveNote(note: Note): Note[] {
  const p = getProgress()
  const saved: Note = { ...note, updatedAt: Date.now(), deleted: false }
  const at = p.notes.findIndex(n => n.id === saved.id)
  if (at >= 0) p.notes[at] = saved
  else p.notes.push(saved)
  saveProgress(p)
  return getNotes()
}

const stamp = (ts: number) => {
  if (!ts) return '-'
  const d = new Date(ts)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) +
    ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

// One readable text file with every note, so the learner can keep a copy or
// move it somewhere safe.
export function buildNotesBackup(): string {
  const list = getNotes()
  const head = [
    'StudyHub notes - backup',
    'Saved: ' + stamp(Date.now()),
    'Notes: ' + list.length,
    '',
  ]
  const body = list.map((n, i) => [
    ''.padEnd(60, '='),
    `${i + 1}. ${n.title || 'Untitled note'}`,
    'Last edited: ' + stamp(n.updatedAt),
    ''.padEnd(60, '-'),
    n.text,
    '',
  ].join('\n'))
  return head.concat(body).join('\n')
}

export function notesBackupFilename(): string {
  return `studyhub-notes-${new Date().toISOString().slice(0, 10)}.txt`
}

export function deleteNote(id: string): Note[] {
  const p = getProgress()
  const at = p.notes.findIndex(n => n.id === id)
  if (at >= 0) {
    // Keep a tombstone instead of dropping the note, so the delete reaches the
    // other devices through the same merge and the note cannot come back.
    p.notes[at] = { ...p.notes[at], deleted: true, updatedAt: Date.now() }
    saveProgress(p)
  }
  return getNotes()
}
