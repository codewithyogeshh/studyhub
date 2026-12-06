import { LocalNotifications } from '@capacitor/local-notifications'
import { studyPlan, planDayIndex } from '../data/plan'
import { allLanguages } from '../data/languages-all'
import { grammarGroups } from '../data/grammar'
import { dsaProblems } from '../data/dsa'

// Shared with HomePage, which creates the Android channel.
export const NOTIFICATION_ICON = 'ic_stat_studyhub'
export const NOTIFICATION_CHANNEL = 'studyhub-reminders'
export const NOTIFICATION_SOUND = 'studyhub_reminder.wav'

// Tapping the notification opens the Today page, so the user lands straight on
// what to study instead of the home screen.
export const NOTIFICATION_ROUTE = '/plan'

// Notification ids are stable per day-offset so re-scheduling replaces them.
const ID_BASE = 3000
// Nobody opens the app every day, so prepare a two-week window in advance.
export const REMINDER_DAYS = 14

const languageName = (id: string) => allLanguages.find(l => l.id === id)?.name ?? id
const grammarTitle = (id: string) => grammarGroups.flatMap(g => g.lessons).find(l => l.id === id)?.title ?? id
const dsaTitle = (id: string) => dsaProblems.find(p => p.id === id)?.title ?? id

/** The plan day `offset` days from today (0 = today). */
export function planForOffset(offset = 0) {
  const len = studyPlan.length
  if (!len) return studyPlan[0]
  const index = ((planDayIndex() + offset) % len + len) % len
  return studyPlan[index]
}

/** Short title + body describing what to study that day. */
export function planNotification(offset = 0): { title: string; body: string } {
  const day = planForOffset(offset)
  const language = day.lessons.length ? languageName(day.lessons[0].lang) : ''
  const lessons = day.lessons.map(l => l.title).join(', ')
  const grammar = day.grammar.map(grammarTitle).join(', ')
  const dsa = (day.dsa ?? []).map(dsaTitle).join(', ')
  const title = `आजचं शिकायचं · Day ${day.day}`
  const body = [language, lessons, grammar && `Grammar: ${grammar}`, dsa && `DSA: ${dsa}`].filter(Boolean).join(' · ')
  return { title, body: body || day.title }
}

/**
 * Schedules one reminder per day for the next REMINDER_DAYS days, each carrying
 * that day's lessons and grammar rule. Call it whenever the app opens so the
 * two-week window keeps rolling forward.
 */
export async function schedulePlanReminders(time: string): Promise<number> {
  const [h, m] = time.split(':').map(x => parseInt(x, 10))
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 0
  const ids = Array.from({ length: REMINDER_DAYS }, (_, i) => ({ id: ID_BASE + i }))
  try { await LocalNotifications.cancel({ notifications: ids }) } catch {}

  const notifications = []
  for (let offset = 0; offset < REMINDER_DAYS; offset++) {
    const at = new Date()
    at.setDate(at.getDate() + offset)
    at.setHours(h, m, 0, 0)
    if (at.getTime() <= Date.now()) continue
    const { title, body } = planNotification(offset)
    notifications.push({
      id: ID_BASE + offset,
      title,
      body,
      smallIcon: NOTIFICATION_ICON,
      channelId: NOTIFICATION_CHANNEL,
      sound: NOTIFICATION_SOUND,
      extra: { route: NOTIFICATION_ROUTE },
      schedule: { at, allowWhileIdle: true },
    })
  }
  if (notifications.length) {
    try { await LocalNotifications.schedule({ notifications }) } catch {}
  }
  return notifications.length
}
