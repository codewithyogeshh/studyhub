import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Code2, Brain, GraduationCap, Languages, ArrowRight, Sparkles, Flame, BookOpen, CheckCircle2, Bell, BellOff } from 'lucide-react'
import { getProgress, recordVisit, type Progress } from '../lib/progress'
import { getSyncCode, setSyncCode, pushProgress, pullProgress, pushProgressAuth, syncProgressAuth, syncProgressCode } from '../lib/sync'
import { useFreebuffUser, SignInWithFreebuff, SignOutButton } from '@freebuff/auth/react'
import { LocalNotifications } from '@capacitor/local-notifications'

type Reminder = { enabled: boolean; time: string; lastNotified: string }
const REMINDER_KEY = 'studyhub_reminder'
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

  const scheduleNative = async (time: string) => {
    try { await LocalNotifications.cancel({ notifications: [{ id: 1001 }] }) } catch {}
    const [h, m] = time.split(':').map((x) => parseInt(x, 10))
    await LocalNotifications.schedule({
      notifications: [{
        id: 1001,
        title: 'StudyHub',
        body: 'Time to study! Keep your streak going. 🔥',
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

  // Reschedule native notification when time changes while enabled
  useEffect(() => {
    if (reminder.enabled && isNative()) {
      scheduleNative(reminder.time).catch(() => {})
    }
  }, [reminder.time])

  const totalLessons = 6 * 5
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
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
