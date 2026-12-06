import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpCircle, Download, X } from 'lucide-react'

// Every Android build gets a build number equal to its GitHub Actions run
// number (tag `debug-<run_number>`). Comparing that number with the newest
// release tells us whether a newer APK exists.
const REPO = 'codewithyogeshh/studyhub'
const APK_ASSET = 'app-debug.apk'
const CURRENT_BUILD = Number(import.meta.env.VITE_APP_BUILD ?? 0)

type LatestRelease = { build: number; url: string }

const isNative = () => !!(window as any).Capacitor?.isNativePlatform?.()

async function findLatestRelease(): Promise<LatestRelease | null> {
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10`, {
    headers: { Accept: 'application/vnd.github+json' },
    cache: 'no-store',
  })
  if (!res.ok) return null
  const releases = await res.json()
  if (!Array.isArray(releases)) return null
  let best: LatestRelease | null = null
  for (const release of releases) {
    if (!release || release.draft) continue
    const match = /^debug-(\d+)$/.exec(String(release.tag_name ?? ''))
    if (!match) continue
    const asset = (release.assets ?? []).find((a: any) => a?.name === APK_ASSET)
    if (!asset?.browser_download_url) continue
    const build = Number(match[1])
    // Highest build wins, whatever order GitHub returns the releases in.
    if (!best || build > best.build) best = { build, url: String(asset.browser_download_url) }
  }
  return best
}

export default function UpdatePrompt() {
  const [latest, setLatest] = useState<LatestRelease | null>(null)
  const [opening, setOpening] = useState(false)
  const dismissed = useRef(false)

  const check = useCallback(async () => {
    if (!isNative() || !CURRENT_BUILD || dismissed.current) return
    // The first launch after installing has a slow network, so a second try a
    // few seconds later catches the cases where the first one failed.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const found = await findLatestRelease()
        if (found && found.build > CURRENT_BUILD && !dismissed.current) {
          setLatest(found)
          return
        }
        if (found) return
      } catch {
        // Offline or GitHub unreachable — try once more, then stay silent.
      }
      if (attempt === 0) await new Promise(r => setTimeout(r, 8000))
      if (dismissed.current) return
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(check, 2500)
    const onVisible = () => {
      if (document.visibilityState === 'visible') check()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [check])

  if (!latest) return null

  const openDownload = async () => {
    if (opening) return
    setOpening(true)
    const url = latest.url
    try {
      // Opens the phone's own browser. Only a real browser can download an APK
      // and hand it to the installer; the app's own WebView cannot.
      const { InAppBrowser } = await import('@capacitor/inappbrowser')
      await InAppBrowser.openInExternalBrowser({ url })
    } catch {
      window.open(url, '_blank')
    }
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
