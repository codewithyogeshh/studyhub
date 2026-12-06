import { getProgress, saveProgress, mergeProgress, type Progress } from './progress'

const PENDING_AUTH_KEY = 'studyhub_pending_auth'
const pendingCodeKey = (code: string) => `studyhub_pending_code_${code}`

function savePending(key: string, data: Progress) {
  try { localStorage.setItem(key, JSON.stringify(data)) } catch {}
}
function getPending(key: string): Progress | null {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as Progress : null } catch { return null }
}
function clearPending(key: string) { try { localStorage.removeItem(key) } catch {} }

export const SYNC_API = 'https://studyhub-sync-api-dqk0b9.freebuff.site'

export function getSyncCode(): string {
  return localStorage.getItem('studyhub_sync_code') || ''
}
export function setSyncCode(code: string) {
  localStorage.setItem('studyhub_sync_code', code.trim())
}

export async function pushProgress(code: string = getSyncCode()): Promise<void> {
  if (!code) throw new Error('No sync code')
  const data = getProgress()
  try {
    const res = await fetch(`${SYNC_API}/api/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, data }),
    })
    if (!res.ok) throw new Error('Push failed')
    clearPending(pendingCodeKey(code))
  } catch (e) {
    savePending(pendingCodeKey(code), data)
    throw e
  }
}

export async function pullProgress(code: string = getSyncCode()): Promise<Progress | null> {
  if (!code) throw new Error('No sync code')
  const res = await fetch(`${SYNC_API}/api/progress?code=${encodeURIComponent(code)}`)
  if (!res.ok) throw new Error('Pull failed')
  const json = await res.json()
  if (json.data) {
    const merged = mergeProgress(getProgress(), json.data as Progress)
    saveProgress(merged)
    return merged
  }
  return null
}

export async function pushProgressAuth(): Promise<void> {
  const data = getProgress()
  try {
    const res = await fetch('/api/progress', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data }),
    })
    if (!res.ok) throw new Error('Push failed')
    clearPending(PENDING_AUTH_KEY)
  } catch (e) {
    savePending(PENDING_AUTH_KEY, data)
    throw e
  }
}

export async function pullProgressAuth(): Promise<Progress | null> {
  const res = await fetch('/api/progress', { credentials: 'include' })
  if (!res.ok) throw new Error('Pull failed')
  const json = await res.json()
  if (json.data) {
    const merged = mergeProgress(getProgress(), json.data as Progress)
    saveProgress(merged)
    clearPending(PENDING_AUTH_KEY)
    return merged
  }
  return null
}

export async function syncProgressAuth(): Promise<void> {
  const pending = getPending(PENDING_AUTH_KEY)
  if (pending) {
    try {
      const merged = mergeProgress(getProgress(), pending)
      const res = await fetch('/api/progress', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: merged }),
      })
      if (res.ok) clearPending(PENDING_AUTH_KEY)
    } catch {}
  }
  try { await pullProgressAuth() } catch {}
}

// Notes are stored inside the same progress data, so they travel with exactly
// the same sync as lessons and DSA. This runs after a note is saved or deleted,
// and when the Notes page opens; it stays quiet because it is background work.
export async function syncNow(): Promise<void> {
  const code = getSyncCode()
  if (code) { try { await syncProgressCode(code) } catch {} }
  try { await syncProgressAuth() } catch {}
}

export async function syncProgressCode(code: string = getSyncCode()): Promise<void> {
  if (!code) return
  const pending = getPending(pendingCodeKey(code))
  if (pending) {
    try {
      const merged = mergeProgress(getProgress(), pending)
      const res = await fetch(`${SYNC_API}/api/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, data: merged }),
      })
      if (res.ok) clearPending(pendingCodeKey(code))
    } catch {}
  }
  try { await pullProgress(code) } catch {}
}
