import { languages, type Language } from './languages'
import { extraLanguageTopics } from './lessons-extra'
import { extraLanguageTopics2 } from './lessons-extra2'

// Starter topics first, then the extra topics for that language.
export const allLanguages: Language[] = languages.map((lang) => ({
  ...lang,
  topics: [...lang.topics, ...(extraLanguageTopics[lang.id] ?? []), ...(extraLanguageTopics2[lang.id] ?? [])],
}))

export const totalLessonCount = allLanguages.reduce(
  (sum, lang) => sum + lang.topics.reduce((n, topic) => n + topic.lessons.length, 0),
  0,
)
