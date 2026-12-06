export type Note = {
  id: string
  title: string
  text: string
  updatedAt: number
}

const KEY = 'studyhub_notes'

const read = (): Note[] => {
  try {
    const raw = localStorage.getItem(KEY)
    const list = raw ? JSON.parse(raw) : []
    if (!Array.isArray(list)) return []
    return list
      .filter((n: any) => n && typeof n.id === 'string')
      .map((n: any) => ({
        id: String(n.id),
        title: typeof n.title === 'string' ? n.title : '',
        text: typeof n.text === 'string' ? n.text : '',
        updatedAt: Number(n.updatedAt) || 0,
      }))
      .sort((a, b) => b.updatedAt - a.updatedAt)
  } catch {
    return []
  }
}

const write = (notes: Note[]) => localStorage.setItem(KEY, JSON.stringify(notes))

export const newNoteId = () => `n${Date.now()}${Math.floor(Math.random() * 1000)}`

export function getNotes(): Note[] {
  return read()
}

export function getNote(id: string): Note | undefined {
  return read().find(n => n.id === id)
}

export function saveNote(note: Note): Note[] {
  const notes = read()
  const saved: Note = { ...note, updatedAt: Date.now() }
  const at = notes.findIndex(n => n.id === saved.id)
  if (at >= 0) notes[at] = saved
  else notes.unshift(saved)
  write(notes)
  return read()
}

export function deleteNote(id: string): Note[] {
  const notes = read().filter(n => n.id !== id)
  write(notes)
  return notes
}
