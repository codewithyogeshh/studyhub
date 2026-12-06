import React, { useState, useEffect } from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import { Home, GraduationCap, Code2, Brain, Languages, Sparkles, Menu, X, Sun, Moon, Timer, TrendingUp, Lightbulb, CalendarDays, FileText } from 'lucide-react'
import { useTheme } from './ThemeContext'
import HomePage from './pages/HomePage'
import LearnPage from './pages/LearnPage'
import AptitudePage from './pages/AptitudePage'
import DsaPage from './pages/DsaPage'
import EnglishPage from './pages/EnglishPage'
import FocusPage from './pages/FocusPage'
import ProgressPage from './pages/ProgressPage'
import TipsPage from './pages/TipsPage'
import PlanPage from './pages/PlanPage'
import NotesPage from './pages/NotesPage'
import UpdatePrompt from './components/UpdatePrompt'
import CheckUpdateButton from './components/CheckUpdateButton'
import { LocalNotifications } from '@capacitor/local-notifications'
import { planNotification, NOTIFICATION_ROUTE } from './lib/planNotify'

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { error: Error | null }> {
  constructor(props: any) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error: Error) { return { error } }
  componentDidCatch(error: Error) { console.error('App crashed:', error) }
  render() {
    if (this.state.error) {
      return (
        <div className="p-6 m-4 rounded-2xl border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300">
          <h2 className="font-bold mb-2">Something went wrong</h2>
          <pre className="text-xs whitespace-pre-wrap break-all">{String(this.state.error?.message || this.state.error)}</pre>
          <button onClick={() => location.reload()} className="mt-3 px-3 py-1.5 rounded-lg bg-red-600 text-white text-sm">Reload</button>
        </div>
      )
    }
    return this.props.children
  }
}

const nav = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/plan', label: 'Today', icon: CalendarDays },
  { to: '/notes', label: 'Notes', icon: FileText },
  { to: '/learn', label: 'Learn Code', icon: Code2 },
  { to: '/aptitude', label: 'Aptitude', icon: Brain },
  { to: '/dsa', label: 'DSA', icon: GraduationCap },
  { to: '/english', label: 'English', icon: Languages },
  { to: '/focus', label: 'Focus', icon: Timer },
  { to: '/progress', label: 'Progress', icon: TrendingUp },
  { to: '/tips', label: 'Study Tips', icon: Lightbulb },
]

export default function App() {
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()

  useEffect(() => {
    if (!(window as any).Capacitor?.isNativePlatform?.()) return
    const pending = LocalNotifications.addListener('localNotificationActionPerformed', (action: any) => {
      const route = action?.notification?.extra?.route
      navigate(typeof route === 'string' && route.startsWith('/') ? route : '/plan')
    })
    return () => { pending.then(h => h.remove()).catch(() => {}) }
  }, [navigate])
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true)
  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])

  useEffect(() => {
    const tick = () => {
      try {
        const raw = localStorage.getItem('studyhub_reminder')
        if (!raw) return
        const s = JSON.parse(raw)
        if (!s.enabled) return
        if (!('Notification' in window) || Notification.permission !== 'granted') return
        const now = new Date()
        const hh = String(now.getHours()).padStart(2, '0')
        const mm = String(now.getMinutes()).padStart(2, '0')
        if (`${hh}:${mm}` !== s.time) return
        const today = now.toISOString().slice(0, 10)
        if (s.lastNotified === today) return
        const todayPlan = planNotification(0)
        const n = new Notification(todayPlan.title, { body: todayPlan.body, icon: '/favicon.svg' })
        n.onclick = () => { window.focus(); navigate(NOTIFICATION_ROUTE) }
        s.lastNotified = today
        localStorage.setItem('studyhub_reminder', JSON.stringify(s))
      } catch {}
    }
    const id = setInterval(tick, 30000)
    tick()
    return () => clearInterval(id)
  }, [navigate])
  return (
    <ErrorBoundary>
    <UpdatePrompt />
    <div className="flex h-full">
      <aside className="hidden md:flex w-64 shrink-0 border-r border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d1220] flex-col">
        <div className="px-5 py-6 flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-gray-900 dark:text-white">StudyHub</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Learn anything, simply</div>
          </div>
        </div>
        <nav className="px-3 space-y-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                  isActive
                    ? 'bg-indigo-100 dark:bg-indigo-500/15 text-gray-900 dark:text-white border border-indigo-200 dark:border-indigo-500/30'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white hover:bg-gray-100 dark:bg-white/5'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 flex items-center justify-between">
          <button onClick={toggle} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition">
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
        <div className="px-4 pb-2">
          <CheckUpdateButton className="w-full justify-center" />
        </div>
        <div className="p-4 text-xs text-gray-500">
          Built for learners. Keep going! 🚀
        </div>
      </aside>

      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white dark:bg-white/95 dark:bg-[#0d1220]/95 backdrop-blur border-b border-gray-200 dark:border-white/10 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-gray-900 dark:text-white text-sm">StudyHub</span>
        </div>
        <button onClick={toggle} className="p-2 -m-2 text-gray-700 dark:text-gray-300">
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <button onClick={() => setOpen(true)} className="p-2 -m-2 text-gray-700 dark:text-gray-300">
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white dark:bg-white dark:bg-[#0d1220] border-r border-gray-200 dark:border-white/10 p-4 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-gray-900 dark:text-white">StudyHub</span>
              <button onClick={() => setOpen(false)} className="text-gray-600 dark:text-gray-400"><X className="h-5 w-5" /></button>
            </div>
            <nav className="space-y-1">
              {nav.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                      isActive
                        ? 'bg-indigo-100 dark:bg-indigo-500/15 text-gray-900 dark:text-white border border-indigo-200 dark:border-indigo-500/30'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white hover:bg-gray-100 dark:bg-white/5'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-3 px-1">
              <CheckUpdateButton className="w-full justify-center" />
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 overflow-y-auto md:pt-0 pt-14">
        {!online && (
          <div className="bg-amber-500/15 border-b border-amber-500/30 text-amber-700 dark:text-amber-300 text-sm px-4 py-2 text-center">
            You are offline. The app works offline; AI chat uses a built-in tutor until you reconnect.
          </div>
        )}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:lang" element={<LearnPage />} />
          <Route path="/learn/:lang/:topic" element={<LearnPage />} />
          <Route path="/aptitude" element={<AptitudePage />} />
          <Route path="/dsa" element={<DsaPage />} />
          <Route path="/english" element={<EnglishPage />} />
          <Route path="/focus" element={<FocusPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/notes" element={<NotesPage />} />
        </Routes>
      </main>
    </div>
    </ErrorBoundary>
  )
}