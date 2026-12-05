import { getProgress, saveProgress, type Progress } from './progress'

export const SYNC_API = 'https://studyhub-sync-api-dqk0b9.freebuff.site'

export function getSyncCode(): string {
  return localStorage.getItem('studyhub_sync_code') || ''
}
export function setSyncCode(code: string) {
  localStorage.setItem('studyhub_sync_code', code.trim())
}

export async function pushProgress(code: string = getSyncCode()): Promise<void> {
  if (!code) throw new Error('No sync code')
  const res = await fetch(`${SYNC_API}/api/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, data: getProgress() }),
  })
  if (!res.ok) throw new Error('Push failed')
}

export async function pullProgress(code: string = getSyncCode()): Promise<Progress | null> {
  if (!code) throw new Error('No sync code')
  const res = await fetch(`${SYNC_API}/api/progress?code=${encodeURIComponent(code)}`)
  if (!res.ok) throw new Error('Pull failed')
  const json = await res.json()
  if (json.data) {
    saveProgress(json.data as Progress)
    return json.data as Progress
  }
  return null
}

export async function pushProgressAuth(): Promise<void> {
  const res = await fetch('/api/progress', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: getProgress() }),
  })
  if (!res.ok) throw new Error('Push failed')
}

export async function pullProgressAuth(): Promise<Progress | null> {
  const res = await fetch('/api/progress', { credentials: 'include' })
  if (!res.ok) throw new Error('Pull failed')
  const json = await res.json()
  if (json.data) {
    saveProgress(json.data as Progress)
    return json.data as Progress
  }
  return null
}
