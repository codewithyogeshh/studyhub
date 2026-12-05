import { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react'

type Mode = 'work' | 'short' | 'long'

const DURATIONS: Record<Mode, number> = { work: 25 * 60, short: 5 * 60, long: 15 * 60 }

export default function FocusPage() {
  const [mode, setMode] = useState<Mode>('work')
  const [seconds, setSeconds] = useState(DURATIONS.work)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (!running) return
    intervalRef.current = window.setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          window.clearInterval(intervalRef.current!)
          setRunning(false)
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Pomodoro', { body: mode === 'work' ? 'Focus session done! Take a break.' : 'Break over. Back to focus!', icon: '/icon-192.png' })
          }
          if (mode === 'work') {
            const next = sessions + 1
            setSessions(next)
            const nextMode: Mode = next % 4 === 0 ? 'long' : 'short'
            setMode(nextMode)
            return DURATIONS[nextMode]
          } else {
            setMode('work')
            return DURATIONS.work
          }
        }
        return s - 1
      })
    }, 1000)
    return () => { if (intervalRef.current) window.clearInterval(intervalRef.current) }
  }, [running, mode, sessions])

  const switchMode = (m: Mode) => {
    setRunning(false)
    setMode(m)
    setSeconds(DURATIONS[m])
  }

  const reset = () => {
    setRunning(false)
    setSeconds(DURATIONS[mode])
  }

  const toggle = () => setRunning(r => !r)

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  const pct = 1 - seconds / DURATIONS[mode]

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Focus Timer</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Pomodoro sessions to keep you in the zone.</p>

        <div className="flex justify-center gap-2 mb-8">
          {(['work', 'short', 'long'] as Mode[]).map(m => (
            <button key={m} onClick={() => switchMode(m)} className={`px-4 py-2 rounded-xl text-sm ${mode === m ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400'}`}>
              {m === 'work' ? 'Focus' : m === 'short' ? 'Short break' : 'Long break'}
            </button>
          ))}
        </div>

        <div className="relative mx-auto mb-8" style={{ width: 240, height: 240 }}>
          <svg width="240" height="240" className="-rotate-90">
            <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="8" fill="none" className="text-gray-200 dark:text-white/10" />
            <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="8" fill="none" strokeDasharray={2 * Math.PI * 108} strokeDashoffset={2 * Math.PI * 108 * (1 - pct)} className="text-indigo-500 transition-all" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-5xl font-mono font-bold text-gray-900 dark:text-white">{mm}:{ss}</div>
            <div className="text-sm text-gray-500 mt-1">{mode === 'work' ? 'Focus' : 'Break'}</div>
          </div>
        </div>

        <div className="flex justify-center gap-3 mb-6">
          <button onClick={toggle} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium">
            {running ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />} {running ? 'Pause' : 'Start'}
          </button>
          <button onClick={reset} className="flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300">
            <RotateCcw className="h-5 w-5" />
          </button>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-400">
          Completed focus sessions: <span className="font-semibold text-gray-900 dark:text-white">{sessions}</span>
        </div>
        <div className="mt-6 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-4 text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2">
          {mode === 'work' ? <Brain className="h-4 w-4 text-indigo-600 dark:text-indigo-400" /> : <Coffee className="h-4 w-4 text-amber-500" />}
          Work 25 min, then 5 min break. Every 4th break is 15 min.
        </div>
      </div>
    </div>
  )
}
