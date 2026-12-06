import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Code2, Brain, GraduationCap, Languages, ArrowRight, Sparkles, Flame, BookOpen, CheckCircle2, Bell, BellOff } from 'lucide-react'
import { getProgress, recordVisit, type Progress } from '../lib/progress'
import { getSyncCode, setSyncCode, pushProgress, pullProgress, pushProgressAuth, syncProgressAuth, syncProgressCode } from '../lib/sync'
import { useFreebuffUser, SignInWithFreebuff, SignOutButton } from '@freebuff/auth/react'
import { LocalNotifications } from '@capacitor/local-notifications'
import { allLanguages, totalLessonCount } from '../data/languages-all'
import { aptitudeQuestions } from '../data/aptitude'
import { dsaProblems } from '../data/dsa'

type Reminder = { enabled: boolean; time: string; lastNotified: string }
const REMINDER_KEY = 'studyhub_reminder'
// White bell drawable that ships with the Android app (see the CI workflow).
const NOTIFICATION_ICON = 'ic_stat_studyhub'
// Android 8+ takes sound and vibration from the notification channel.
const NOTIFICATION_CHANNEL = 'studyhub-reminders'
const NOTIFICATION_SOUND = 'studyhub_reminder.wav'
const defaultReminder: Reminder = { enabled: false, time: '19:00', lastNotified: '' }
const isNative = () => !!(window as any).Capacitor?.isNativePlatform?.()

const cards = [
  { to: '/learn', title: 'Learn Programming', desc: 'From zero to hero in Python, JS, Java, C++, C, Go.', icon: Code2, grad: 'from-indigo-500 to-violet-600' },
  { to: '/aptitude', title: 'Aptitude Practice', desc: 'Quant, reasoning, and series questions with explanations.', icon: Brain, grad: 'from-pink-500 to-rose-600' },
  { to: '/dsa', title: 'DSA Practice', desc: 'Classic problems with hints and solutions.', icon: GraduationCap, grad: 'from-emerald-500 to-teal-600' },
  { to: '/english', title: 'English Learning', desc: 'Listen, understand, and chat with AI in simple English.', icon: Languages, grad: 'from-amber-500 to-orange-600' },
]

export default function HomePage() {
  const [progress, setProgress] = useState<Progress>(() => getProgress())
  const { user, isLoading: authLoading } = useFreebuffUser()
  const [syncCode, setSyncCodeState] = useState(() => getSyncCode())
  const [syncStatus, setSyncStatus] = useState('')
  const [syncing, setSyncing] = useState(false)
  const [reminder, setReminder] = useState<Reminder>(() => {
    try { const raw = localStorage.getItem(REMINDER_KEY); if (raw) return JSON.parse(raw) } catch {}
    return defaultReminder
  })
  useEffect(() => { setProgress(recordVisit()) }, [])
  useEffect(() => {
    const code = getSyncCode()
    if (!code || user) return
    pullProgress(code).then(p => { if (p) setProgress(p) }).catch(() => {})
  }, [user])

  // Auto-sync when signed in
  useEffect(() => {
    if (!user) return
    syncProgressAuth().then(() => setProgress(getProgress())).catch(() => {})
  }, [user])
  useEffect(() => {
    if (!user) return
    const t = setTimeout(() => { pushProgressAuth().catch(() => {}) }, 1500)
    return () => clearTimeout(t)
  }, [progress, user])
  // Reconcile on reconnect
  useEffect(() => {
    const handler = () => {
      if (user) syncProgressAuth().then(() => setProgress(getProgress())).catch(() => {})
      else { const code = getSyncCode(); if (code) syncProgressCode(code).then(() => setProgress(getProgress())).catch(() => {}) }
    }
    window.addEventListener('online', handler)
    return () => window.removeEventListener('online', handler)
  }, [user])
  useEffect(() => { localStorage.setItem(REMINDER_KEY, JSON.stringify(reminder)) }, [reminder])

  // High-importance channel with our own sound and vibration. Creating it again
  // is harmless: Android keeps the settings of a channel that already exists.
  const ensureChannel = async () => {
    try {
      await LocalNotifications.createChannel({
        id: NOTIFICATION_CHANNEL,
        name: 'StudyHub reminders',
        description: 'Daily study reminder with sound and vibration',
        importance: 5,
        visibility: 1,
        sound: NOTIFICATION_SOUND,
        vibration: true,
        lights: true,
        lightColor: '#6366F1',
      })
    } catch {}
  }

  const scheduleNative = async (time: string) => {
    await ensureChannel()
    try { await LocalNotifications.cancel({ notifications: [{ id: 1001 }] }) } catch {}
    const [h, m] = time.split(':').map((x) => parseInt(x, 10))
    await LocalNotifications.schedule({
      notifications: [{
        id: 1001,
        title: 'StudyHub',
        body: 'Time to study! Keep your streak going. 🔥',
        smallIcon: NOTIFICATION_ICON,
        channelId: NOTIFICATION_CHANNEL,
        sound: NOTIFICATION_SOUND,
        schedule: { on: { hour: h, minute: m }, allowWhileIdle: true },
      }],
    })
  }

  const toggleReminder = async () => {
    if (!reminder.enabled) {
      if (isNative()) {
        const perm = await LocalNotifications.requestPermissions()
        if (perm.display !== 'granted') { alert('Please allow notifications to enable reminders.'); return }
        await scheduleNative(reminder.time)
      } else {
        if (!('Notification' in window)) { alert('Notifications are not supported in this browser.'); return }
        const perm = await Notification.requestPermission()
        if (perm !== 'granted') { alert('Please allow notifications to enable reminders.'); return }
      }
    } else {
      if (isNative()) {
        try { await LocalNotifications.cancel({ notifications: [{ id: 1001 }] }) } catch {}
      }
    }
    setReminder(r => ({ ...r, enabled: !r.enabled }))
  }

  // Sends one notification 10 seconds from now, so the reminder can be tested
  // without waiting for the scheduled time.
  const sendTestNotification = async () => {
    if (isNative()) {
      try {
        const perm = await LocalNotifications.requestPermissions()
        if (perm.display !== 'granted') {
          alert('Notifications allowed नाहीत. Settings → Apps → StudyHub → Notifications मध्ये Allow करा.')
          return
        }
        await ensureChannel()
        await LocalNotifications.schedule({
          notifications: [{
            id: 2001,
            title: 'StudyHub',
            body: 'Test notification — reminders नीट चालत आहेत ✅',
            smallIcon: NOTIFICATION_ICON,
            channelId: NOTIFICATION_CHANNEL,
            sound: NOTIFICATION_SOUND,
            schedule: { at: new Date(Date.now() + 10000), allowWhileIdle: true },
          }],
        })
        alert('10 सेकंदात notification येईल. App मधून बाहेर पडून होम स्क्रीनवर थांबा.')
      } catch (e) {
        alert('Notification पाठवता आला नाही: ' + String(e))
      }
      return
    }
    if (!('Notification' in window)) { alert('Notifications are not supported in this browser.'); return }
    const perm = await Notification.requestPermission()
    if (perm !== 'granted') { alert('Please allow notifications to enable reminders.'); return }
    new Notification('StudyHub', { body: 'Test notification — reminders are working ✅', icon: '/favicon.svg' })
  }

  // Reschedule native notification when the time changes or the reminder is on
  useEffect(() => {
    if (reminder.enabled && isNative()) {
      scheduleNative(reminder.time).catch(() => {})
    }
  }, [reminder.enabled, reminder.time])

  const totalLessons = totalLessonCount
  const languageCount = allLanguages.length
  const questionCount = aptitudeQuestions.length + dsaProblems.length
  const lessonPct = Math.min(100, Math.round((progress.lessons.length / totalLessons) * 100))
  const aptPct = progress.aptitudeAnswered ? Math.round((progress.aptitudeCorrect / progress.aptitudeAnswered) * 100) : 0

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs mb-4">
            <Sparkles className="h-3.5 w-3.5" /> Your all-in-one study companion
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">Learn anything, the simple way</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl">Programming from scratch, aptitude & DSA practice, and English through listening and conversation. Pick where you want to start.</p>
          <div className="mt-3 text-sm text-gray-500">{languageCount} languages · {totalLessons} lessons · {questionCount} practice questions</div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-1"><Flame className="h-4 w-4 text-orange-500" /><span className="text-xs text-gray-600 dark:text-gray-400">Daily streak</span></div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{progress.streak} <span className="text-sm font-normal text-gray-500">days</span></div>
          </div>
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-1"><BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" /><span className="text-xs text-gray-600 dark:text-gray-400">Lessons done</span></div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{progress.lessons.length}<span className="text-sm font-normal text-gray-500">/{totalLessons}</span></div>
            <div className="mt-2 h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden"><div className="h-full bg-indigo-500" style={{ width: `${lessonPct}%` }} /></div>
          </div>
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-1"><CheckCircle2 className="h-4 w-4 text-emerald-500" /><span className="text-xs text-gray-600 dark:text-gray-400">Aptitude</span></div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{aptPct}%</div>
            <div className="text-xs text-gray-500">{progress.aptitudeCorrect}/{progress.aptitudeAnswered} correct</div>
          </div>
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-1"><GraduationCap className="h-4 w-4 text-teal-500" /><span className="text-xs text-gray-600 dark:text-gray-400">DSA solved</span></div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{progress.dsaSolved.length}</div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5 mb-8 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <div className="font-semibold text-gray-900 dark:text-white text-sm">Account sync</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {authLoading ? 'Checking sign-in...' : user ? `Signed in as ${user.name || user.email || user.sub}` : 'Sign in with Freebuff to sync progress automatically across devices.'}
            </div>
          </div>
          <div>
            {user ? (
              <SignOutButton className="px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1220] text-gray-700 dark:text-gray-300 text-sm">Sign out</SignOutButton>
            ) : (
              <SignInWithFreebuff className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm min-h-[44px]">Sign in with Freebuff</SignInWithFreebuff>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="font-semibold text-gray-900 dark:text-white text-sm">Cloud sync (across devices)</div>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">Use a sync code to push/pull your progress to the cloud. Use the same code on another device to sync.</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input value={syncCode} onChange={e => setSyncCodeState(e.target.value)} placeholder="Sync code (e.g. my-secret-code)" className="flex-1 bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm" />
            <button onClick={() => { setSyncCode(syncCode); setSyncStatus('Code saved.') }} className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gray-200 dark:bg-white/10 text-gray-700 dark:text-gray-300 text-sm min-h-[44px]">Save code</button>
            <button disabled={syncing} onClick={async () => {
              setSyncing(true); setSyncStatus('Pushing...')
              try { await pushProgress(syncCode); setSyncStatus('Pushed to cloud.') } catch (e) { setSyncStatus('Push failed.') }
              setSyncing(false)
            }} className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm disabled:opacity-50 min-h-[44px]">Push</button>
            <button disabled={syncing} onClick={async () => {
              setSyncing(true); setSyncStatus('Pulling...')
              try { const p = await pullProgress(syncCode); if (p) { setProgress(p); setSyncStatus('Pulled from cloud.') } else setSyncStatus('No cloud data.') } catch (e) { setSyncStatus('Pull failed.') }
              setSyncing(false)
            }} className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 text-sm disabled:opacity-50 min-h-[44px]">Pull</button>
          </div>
          {syncStatus && <div className="text-xs text-gray-500 mt-2">{syncStatus}</div>}
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-5 mb-8 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
              {reminder.enabled ? <Bell className="h-5 w-5 text-indigo-600 dark:text-indigo-400" /> : <BellOff className="h-5 w-5 text-gray-500" />}
            </div>
            <div>
              <div className="font-semibold text-gray-900 dark:text-white text-sm">Daily study reminder</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Get a nudge to keep your streak alive.</div>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <div className="flex items-center gap-3">
              <input type="time" value={reminder.time} onChange={e => setReminder(r => ({ ...r, time: e.target.value }))} className="bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-1.5 text-gray-900 dark:text-white text-sm" />
              <button onClick={toggleReminder} className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-medium min-h-[44px] ${reminder.enabled ? 'bg-red-500/10 text-red-600 dark:text-red-300 border border-red-500/30' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}>
                {reminder.enabled ? 'Disable' : 'Enable'}
              </button>
            </div>
            <button onClick={sendTestNotification} className="self-start sm:self-end text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline min-h-[36px]">
              🔔 Test notification आता पाठवा
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {cards.map(c => (
            <Link key={c.to} to={c.to} className="group rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6 hover:bg-white/[0.08] transition">
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${c.grad} flex items-center justify-center mb-4`}>
                <c.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                {c.title} <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition" />
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{c.desc}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-gray-200 dark:border-white/10 bg-gradient-to-br from-indigo-500/10 to-violet-600/10 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Today's tip</h2>
          <p className="text-gray-700 dark:text-gray-300 text-sm">Consistency beats intensity. 20 minutes every day is better than 3 hours once a week. Pick one topic and finish one lesson today.</p>
        </div>
      </div>
    </div>
  )
}
