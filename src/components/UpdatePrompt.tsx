import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpCircle, Download, X } from 'lucide-react'
import { CURRENT_BUILD, isNative, findLatestRelease, openUpdateDownload, type LatestRelease } from '../lib/update'

export default function UpdatePrompt() {
  const [latest, setLatest] = useState<LatestRelease | null>(null)
  const [opening, setOpening] = useState(false)
  const dismissed = useRef(false)

  const check = useCallback(async (force = false) => {
    if (!isNative() || !CURRENT_BUILD) return
    if (!force && dismissed.current) return
    if (force) dismissed.current = false
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const found = await findLatestRelease()
        if (found && found.build > CURRENT_BUILD && !dismissed.current) {
          setLatest(found)
          return
        }
        if (found) return
      } catch {
      }
      if (attempt === 0) await new Promise(r => setTimeout(r, 8000))
      if (dismissed.current) return
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => check(false), 2500)
    const onVisible = () => {
      if (document.visibilityState === 'visible') check(false)
    }
    document.addEventListener('visibilitychange', onVisible)
    const onManual = () => check(true)
    window.addEventListener('studyhub:check-update', onManual)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('studyhub:check-update', onManual)
    }
  }, [check])

  if (!latest) return null

  const openDownload = async () => {
    if (opening) return
    setOpening(true)
    await openUpdateDownload(latest.url)
    setOpening(false)
  }

  const close = () => {
    dismissed.current = true
    setLatest(null)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-black/60" onClick={close} />
      <div className="relative w-full max-w-md rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1220] shadow-2xl p-5">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <ArrowUpCircle className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 dark:text-white">Update available</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              StudyHub चा नवीन version तयार आहे. App delete करायची गरज नाही — फक्त install करा, तुमची progress आणि data जसे आहे तसे राहील.
            </p>
            <p className="text-[11px] text-gray-500 mt-1.5">
              तुमच्याकडे build {CURRENT_BUILD} · नवीन build {latest.build}
            </p>
          </div>
          <button onClick={close} className="p-1 -m-1 text-gray-500 hover:text-gray-900 dark:hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
        <ol className="mt-4 space-y-1.5 text-sm text-gray-600 dark:text-gray-400 list-decimal list-inside">
          <li>खाली “Update” वर टॅप करा.</li>
          <li>APK download होईल — ती file उघडा.</li>
          <li>“Install” दाबा. App update होईल.</li>
        </ol>
        <div className="mt-5 flex gap-2">
          <button
            onClick={openDownload}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
          >
            <Download className="h-4 w-4" />
            {opening ? 'उघडत आहे…' : 'Update करा'}
          </button>
          <button
            onClick={close}
            className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/15 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 transition"
          >
            नंतर
          </button>
        </div>
      </div>
    </div>
  )
}