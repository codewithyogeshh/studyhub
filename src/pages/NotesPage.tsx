import { useEffect, useState } from 'react'
import { FileText, Plus, Save, Trash2, X, Search, ArrowLeft, Download } from 'lucide-react'
import { getNotes, saveNote, deleteNote, newNoteId, buildNotesBackup, notesBackupFilename, type Note } from '../lib/notes'
import { syncNow } from '../lib/sync'

const when = (ts: number) => {
  if (!ts) return ''
  const d = new Date(ts)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ' · ' +
    d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Marks every match of the search word, so it is easy to see why a note matched.
function Highlight({ text, query }: { text: string; query: string }) {
  const term = query.trim()
  if (!term) return <>{text}</>
  const parts = text.split(new RegExp(`(${escapeRe(term)})`, 'gi'))
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1
          ? <mark key={i} className="bg-yellow-300/80 dark:bg-yellow-400/30 text-inherit rounded px-0.5">{part}</mark>
          : part
      )}
    </>
  )
}

// Shows the part of the note around the first match, so the word is visible
// instead of being cut off after 160 characters.
const snippetOf = (text: string, query: string) => {
  const term = query.trim()
  const at = term ? text.toLowerCase().indexOf(term.toLowerCase()) : -1
  if (at < 0) return text.slice(0, 160)
  const start = Math.max(0, at - 60)
  return (start > 0 ? '…' : '') + text.slice(start, start + 160)
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(() => getNotes())
  const [draft, setDraft] = useState<Note | null>(null)
  const [query, setQuery] = useState('')
  const [justSaved, setJustSaved] = useState(false)

  // Notes sync through the same cloud data as progress, so opening this page
  // brings in anything written on another device.
  const refresh = () => { setNotes(getNotes()) }
  useEffect(() => {
    syncNow().then(refresh).catch(() => {})
  }, [])

  const startNew = () => {
    setDraft({ id: newNoteId(), title: '', text: '', updatedAt: 0 })
    setJustSaved(false)
  }

  const save = () => {
    if (!draft) return
    if (!draft.title.trim() && !draft.text.trim()) return
    const title = draft.title.trim() || draft.text.trim().split('\n')[0].slice(0, 60)
    setNotes(saveNote({ ...draft, title }))
    setDraft(null)
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2500)
    syncNow().then(refresh).catch(() => {})
  }

  const remove = () => {
    if (!draft) return
    setNotes(deleteNote(draft.id))
    setDraft(null)
    syncNow().then(refresh).catch(() => {})
  }

  // Downloads every note as one text file the learner can keep as a backup.
  const download = () => {
    if (!notes.length) return
    try {
      const blob = new Blob([buildNotesBackup()], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = notesBackupFilename()
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 10000)
    } catch {}
  }

  const filtered = query.trim()
    ? notes.filter(n =>
        `${n.title} ${n.text}`.toLowerCase().includes(query.trim().toLowerCase()))
    : notes

  if (draft) {
    return (
      <div className="p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4 gap-3">
            <button onClick={() => setDraft(null)} className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white min-h-[44px]">
              <ArrowLeft className="h-4 w-4" /> All notes
            </button>
            <div className="flex items-center gap-2">
              {notes.some(n => n.id === draft.id) && (
                <button onClick={remove} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300 text-sm min-h-[44px]">
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
              )}
              <button onClick={save} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm min-h-[44px]">
                <Save className="h-4 w-4" /> Save
              </button>
            </div>
          </div>
          <input
            value={draft.title}
            onChange={e => setDraft({ ...draft, title: e.target.value })}
            placeholder="Title (e.g. Python lists — revision)"
            className="w-full bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white font-semibold mb-3"
          />
          <textarea
            value={draft.text}
            onChange={e => setDraft({ ...draft, text: e.target.value })}
            placeholder="Write anything here — a formula, a trick, an example, what confused you..."
            rows={16}
            className="w-full bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white text-sm leading-relaxed resize-y"
          />
          <p className="text-xs text-gray-500 mt-2">Notes save on this device and sync to your account (or sync code), so a new phone gets them back.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
              <FileText className="h-7 w-7 text-indigo-500" /> My Notes
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Write down what you learn — {notes.length} note{notes.length === 1 ? '' : 's'} saved.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            {notes.length > 0 && (
              <button onClick={download} className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 text-sm min-h-[44px]">
                <Download className="h-4 w-4" /> Backup
              </button>
            )}
            <button onClick={startNew} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm min-h-[44px]">
              <Plus className="h-4 w-4" /> New note
            </button>
          </div>
        </div>

        {query.trim() && (
          <div className="mb-3 text-xs text-gray-500">
            {filtered.length} of {notes.length} note{notes.length === 1 ? '' : 's'} match “{query.trim()}”
          </div>
        )}

        {justSaved && (
          <div className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-sm px-4 py-2">
            Note saved.
          </div>
        )}

        {notes.length > 0 && (
          <div className="relative mb-4">
            <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search notes"
              className="w-full bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-9 py-2.5 text-gray-900 dark:text-white text-sm"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 dark:border-white/15 p-10 text-center text-gray-500">
            <FileText className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">{notes.length ? 'No note matches your search.' : 'No notes yet. Tap “New note” and write your first one.'}</p>
            {notes.length > 0 && (
              <button onClick={download} className="mt-4 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-300 dark:border-white/15 text-gray-700 dark:text-gray-300 text-sm min-h-[44px]">
                <Download className="h-4 w-4" /> Download all notes
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(n => (
              <button
                key={n.id}
                onClick={() => { setDraft(n); setJustSaved(false) }}
                className="w-full text-left rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 hover:bg-white/[0.08] p-4 transition"
              >
                <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                  <Highlight text={n.title || 'Untitled note'} query={query} />
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2 whitespace-pre-wrap">
                  <Highlight text={snippetOf(n.text, query)} query={query} />
                </div>
                <div className="text-[11px] text-gray-500 mt-2">{when(n.updatedAt)}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
