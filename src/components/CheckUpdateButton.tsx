import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { CURRENT_BUILD, isNative, findLatestRelease } from '../lib/update'

export default function CheckUpdateButton({ className = '' }: { className?: string }) {
  const [checking, setChecking] = useState(false)

  if (!isNative()) return null

  const run = async () => {
    if (checking) return
    setChecking(true)
    try {
      const found = await findLatestRelease()
      if (!found) {
        alert('Update तपासता आला नाही. इंटरनेट तपासा आणि पुन्हा प्रयत्न करा.')
        return
      }
      if (found.build <= CURRENT_BUILD) {
        alert(`तुम्ही नवीनतम version वापरत आहात (build ${CURRENT_BUILD}).`)
        return
      }
      window.dispatchEvent(new CustomEvent('studyhub:check-update'))
    } catch {
      alert('Update तपासता आला नाही. नंतर प्रयत्न करा.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <button
      onClick={run}
      disabled={checking}
      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 text-sm hover:bg-white/[0.08] transition disabled:opacity-60 ${className}`}
    >
      <RefreshCw className={`h-4 w-4 ${checking ? 'animate-spin' : ''}`} />
      {checking ? 'तपासत आहे…' : 'Update तपासा'}
    </button>
  )
}