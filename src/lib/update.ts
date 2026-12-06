// Shared update-check logic used by the automatic UpdatePrompt popup and the
// manual "Update तपासा" button. Everything here is safe to call on web; the
// native-only gating lives in the callers.

export const REPO = 'codewithyogeshh/studyhub'
export const APK_ASSET = 'app-debug.apk'
export const CURRENT_BUILD = Number(import.meta.env.VITE_APP_BUILD ?? 0)

export type LatestRelease = { build: number; url: string }

export const isNative = () => !!(window as any).Capacitor?.isNativePlatform?.()

export async function findLatestRelease(): Promise<LatestRelease | null> {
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
    if (!best || build > best.build) best = { build, url: String(asset.browser_download_url) }
  }
  return best
}

export async function openUpdateDownload(url: string): Promise<void> {
  try {
    const { InAppBrowser } = await import('@capacitor/inappbrowser')
    await InAppBrowser.openInExternalBrowser({ url })
  } catch {
    window.open(url, '_blank')
  }
}