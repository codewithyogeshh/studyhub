// A 30-day plan. Each calendar day shows the next day of the plan, so the app
// always answers "what should I study today?".
import { allLanguages } from './languages-all'
import { grammarGroups } from './grammar'
import { dsaProblems } from './dsa'

export type PlanLesson = { lang: string; topic: string; title: string }

export type DayPlan = {
  day: number
  title: string
  reason: string
  minutes: number
  lessons: PlanLesson[]
  grammar: string[]
  dsa?: string[]
  aptitude?: string
  passage?: string
  trick?: string
}

// Hand-written skeleton of the plan: two lessons and two grammar rules a day.
// Below it, every day is topped up to LESSONS_PER_DAY and GRAMMAR_PER_DAY so
// one day carries plenty to study.
const basePlan: DayPlan[] = [
  {
    day: 1, title: 'Start with Python + articles', minutes: 35,
    reason: 'Variables are the foundation of every program, and articles are the first thing people get wrong in English.',
    lessons: [
      { lang: 'python', topic: 'basics', title: 'Variables' },
      { lang: 'python', topic: 'basics', title: 'Data types' },
    ],
    grammar: ['g-a-an', 'g-the'], aptitude: 'Percentages', trick: 't-active-recall',
  },
  {
    day: 2, title: 'Python decisions + present tense', minutes: 35,
    reason: 'If/else and loops are the two ideas every program is built from.',
    lessons: [
      { lang: 'python', topic: 'control', title: 'If / Else' },
      { lang: 'python', topic: 'control', title: 'For loop' },
    ],
    grammar: ['g-present-simple', 'g-present-continuous'], aptitude: 'Ratio', passage: 'l1', trick: 't-pomodoro',
  },
  {
    day: 3, title: 'Python functions + time prepositions', minutes: 35,
    reason: 'Functions stop you repeating code, and in/on/at are the most-used prepositions in daily speech.',
    lessons: [
      { lang: 'python', topic: 'functions', title: 'Defining a function' },
      { lang: 'python', topic: 'functions', title: 'Default arguments' },
    ],
    grammar: ['g-in-on-at-time', 'g-in-on-at-place'], aptitude: 'Time & Work', passage: 'l2',
  },
  {
    day: 4, title: 'Python lists + plurals', minutes: 35,
    reason: 'Lists and dicts hold real data — a shopping cart, marks, contacts.',
    lessons: [
      { lang: 'python', topic: 'lists', title: 'Lists' },
      { lang: 'python', topic: 'lists', title: 'Dictionaries' },
    ],
    grammar: ['g-countable', 'g-plurals'], aptitude: 'Speed', trick: 't-spaced',
  },
  {
    day: 5, title: 'Python text handling + verb agreement', minutes: 35,
    reason: 'Most real data is text: names, messages, addresses.',
    lessons: [
      { lang: 'python', topic: 'strings', title: 'Working with text' },
      { lang: 'python', topic: 'strings', title: 'f-strings (best way to format)' },
    ],
    grammar: ['g-agreement', 'g-do-does-did'], aptitude: 'Profit/Loss', passage: 'l3',
  },
  {
    day: 6, title: 'Saving data + asking questions', minutes: 40,
    reason: 'Apps must remember data after closing. This is the first "real app" skill.',
    lessons: [
      { lang: 'python', topic: 'files-json', title: 'Reading and writing files' },
      { lang: 'python', topic: 'files-json', title: 'JSON — the language apps speak' },
    ],
    grammar: ['g-word-order', 'g-questions'], aptitude: 'Average',
  },
  {
    day: 7, title: 'Python classes + if-sentences (revision day)', minutes: 40,
    reason: 'Classes group data with actions. Day 7 also repeats earlier material before it fades.',
    lessons: [
      { lang: 'python', topic: 'oop', title: 'Your first class' },
      { lang: 'python', topic: 'oop', title: 'Methods' },
    ],
    grammar: ['g-zero-conditional', 'g-first-conditional'], passage: 'l14', trick: 't-spaced',
  },
  {
    day: 8, title: 'Errors + passive voice', minutes: 35,
    reason: 'Beginners crash on bad input. Handling it is what makes a program usable.',
    lessons: [
      { lang: 'python', topic: 'files-json', title: 'Handling errors without crashing' },
      { lang: 'python', topic: 'files-json', title: 'List comprehensions (a real shortcut)' },
    ],
    grammar: ['g-passive-basic', 'g-passive-tenses'], aptitude: 'Simple Interest', trick: 't-test-yourself',
  },
  {
    day: 9, title: 'JavaScript basics + article mistakes', minutes: 35,
    reason: 'JavaScript runs in every browser, so it is the fastest way to see your code on screen.',
    lessons: [
      { lang: 'javascript', topic: 'basics', title: 'Variables' },
      { lang: 'javascript', topic: 'basics', title: 'Data types' },
    ],
    grammar: ['g-a-vs-the', 'g-articles-mistakes'], aptitude: 'Number Series',
  },
  {
    day: 10, title: 'JS loops + past tense', minutes: 35,
    reason: 'Same ideas as Python, new syntax — this repetition is what makes languages stick.',
    lessons: [
      { lang: 'javascript', topic: 'control', title: 'If / Else' },
      { lang: 'javascript', topic: 'control', title: 'For loop' },
    ],
    grammar: ['g-past-simple', 'g-present-perfect'], aptitude: 'Probability', passage: 'l4',
  },
  {
    day: 11, title: 'JS functions + for/since', minutes: 35,
    reason: 'Arrow functions appear in almost every modern JavaScript file you will read.',
    lessons: [
      { lang: 'javascript', topic: 'functions', title: 'Function declaration' },
      { lang: 'javascript', topic: 'functions', title: 'Arrow functions' },
    ],
    grammar: ['g-for-since', 'g-by-with-of'], aptitude: 'Percentages', trick: 't-morning-hard',
  },
  {
    day: 12, title: 'JS arrays & objects + pronouns', minutes: 35,
    reason: 'Almost every API answer is a list of objects — orders, posts, users.',
    lessons: [
      { lang: 'javascript', topic: 'arrays', title: 'Arrays' },
      { lang: 'javascript', topic: 'arrays', title: 'Objects' },
    ],
    grammar: ['g-pronouns', 'g-possessives'], aptitude: 'Ratio',
  },
  {
    day: 13, title: 'Changing the page + modals', minutes: 40,
    reason: 'This is the day the browser stops being a viewer and starts being your app.',
    lessons: [
      { lang: 'javascript', topic: 'dom', title: 'Selecting elements' },
      { lang: 'javascript', topic: 'dom', title: 'Handling events' },
    ],
    grammar: ['g-modals', 'g-gerund-infinitive'], aptitude: 'Speed', passage: 'l5',
  },
  {
    day: 14, title: 'Async JavaScript + negatives', minutes: 40,
    reason: 'Loading data takes time; async is how you wait without freezing the page.',
    lessons: [
      { lang: 'javascript', topic: 'async', title: 'Why async?' },
      { lang: 'javascript', topic: 'async', title: 'Promises' },
    ],
    grammar: ['g-negatives', 'g-joining'], aptitude: 'Time & Work', trick: 't-one-tab',
  },
  {
    day: 15, title: 'Real API calls + comparatives (revision)', minutes: 45,
    reason: 'Half the plan done. Fetch + map/filter is the pair you will use in every project.',
    lessons: [
      { lang: 'javascript', topic: 'web-real', title: 'Calling an API with fetch' },
      { lang: 'javascript', topic: 'web-real', title: 'Arrays: map, filter, reduce' },
    ],
    grammar: ['g-comparatives', 'g-superlatives'], aptitude: 'Average', passage: 'l15', trick: 't-mistake-list',
  },
  {
    day: 16, title: 'Java basics + short answers', minutes: 35,
    reason: 'Java is used in Android and in most big-company backends.',
    lessons: [
      { lang: 'java', topic: 'basics', title: 'Variables' },
      { lang: 'java', topic: 'basics', title: 'Hello World' },
    ],
    grammar: ['g-auxiliaries', 'g-short-answers'], aptitude: 'Profit/Loss',
  },
  {
    day: 17, title: 'Java control flow + imaginary if', minutes: 35,
    reason: 'Typed languages force you to think about the kind of value before you use it.',
    lessons: [
      { lang: 'java', topic: 'control', title: 'If / Else' },
      { lang: 'java', topic: 'control', title: 'For loop' },
    ],
    grammar: ['g-second-conditional', 'g-unless'], aptitude: 'Number Series', passage: 'l6',
  },
  {
    day: 18, title: 'Java classes + passive voice', minutes: 35,
    reason: 'Objects are the heart of Java; passive voice is the heart of formal writing.',
    lessons: [
      { lang: 'java', topic: 'oop', title: 'Classes & Objects' },
      { lang: 'java', topic: 'collections', title: 'ArrayList' },
    ],
    grammar: ['g-passive-by', 'g-active-vs-passive'], aptitude: 'Simple Interest', trick: 't-teach',
  },
  {
    day: 19, title: 'Java collections + future tense', minutes: 40,
    reason: 'HashMap lookups are how apps find your record instantly among lakhs of rows.',
    lessons: [
      { lang: 'java', topic: 'collections', title: 'HashMap' },
      { lang: 'java', topic: 'collections', title: 'HashSet' },
    ],
    grammar: ['g-future', 'g-prep-pairs'], aptitude: 'Probability', passage: 'l17',
  },
  {
    day: 20, title: 'Java exceptions + irregular verbs', minutes: 40,
    reason: 'Production code fails daily; exceptions let you fail politely.',
    lessons: [
      { lang: 'java', topic: 'exceptions', title: 'try / catch' },
      { lang: 'java', topic: 'exceptions', title: 'finally' },
    ],
    grammar: ['g-demonstratives', 'g-irregular-verbs'], aptitude: 'Speed', passage: 'l7',
  },
  {
    day: 21, title: 'Streams + punctuation (revision)', minutes: 45,
    reason: 'Week 3 done. Streams replace long loops, and punctuation fixes most written-English marks.',
    lessons: [
      { lang: 'java', topic: 'collections2', title: 'Streams: work on a list in one line' },
      { lang: 'java', topic: 'collections2', title: 'Reading a text file' },
    ],
    grammar: ['g-punctuation', 'g-reported-speech'], passage: 'l16', trick: 't-summary-page',
  },
  {
    day: 22, title: 'C++ basics + too/enough', minutes: 35,
    reason: 'C++ teaches memory and speed — the ideas behind every fast app.',
    lessons: [
      { lang: 'cpp', topic: 'basics', title: 'Variables' },
      { lang: 'cpp', topic: 'basics', title: 'Hello World' },
    ],
    grammar: ['g-as-as', 'g-too-enough'], aptitude: 'Percentages',
  },
  {
    day: 23, title: 'Pointers + question tags', minutes: 40,
    reason: 'Pointers look scary but they only store an address. One day is enough to lose the fear.',
    lessons: [
      { lang: 'cpp', topic: 'pointers', title: 'What is a pointer?' },
      { lang: 'cpp', topic: 'stl', title: 'vector' },
    ],
    grammar: ['g-question-tags', 'g-short-answers'], aptitude: 'Ratio', passage: 'l8',
  },
  {
    day: 24, title: 'STL containers + no article', minutes: 35,
    reason: 'STL saves you from writing data structures yourself — used in interviews daily.',
    lessons: [
      { lang: 'cpp', topic: 'stl', title: 'map' },
      { lang: 'cpp', topic: 'stl', title: 'sort and algorithms' },
    ],
    grammar: ['g-zero', 'g-a-an'], aptitude: 'Time & Work', trick: 't-code-by-hand',
  },
  {
    day: 25, title: 'Files & references + continuous tense', minutes: 40,
    reason: 'Reading and writing files is how a program keeps its work after closing.',
    lessons: [
      { lang: 'cpp', topic: 'stl-real', title: 'Files with ifstream' },
      { lang: 'cpp', topic: 'stl-real', title: 'References save copying' },
    ],
    grammar: ['g-present-continuous', 'g-present-simple'], aptitude: 'Speed', passage: 'l9',
  },
  {
    day: 26, title: 'C basics + countable nouns', minutes: 35,
    reason: 'C is the base of operating systems and of many interview questions.',
    lessons: [
      { lang: 'c', topic: 'basics', title: 'What is C?' },
      { lang: 'c', topic: 'basics', title: 'Variables' },
    ],
    grammar: ['g-countable', 'g-plurals'], aptitude: 'Profit/Loss', trick: 't-code-build',
  },
  {
    day: 27, title: 'C memory + verb agreement', minutes: 40,
    reason: 'malloc and free explain why some programs crash after hours — and how to stop it.',
    lessons: [
      { lang: 'c', topic: 'memory', title: 'Pointer basics' },
      { lang: 'c', topic: 'memory', title: 'malloc and free' },
    ],
    grammar: ['g-agreement', 'g-do-does-did'], aptitude: 'Average', passage: 'l10',
  },
  {
    day: 28, title: 'C arrays & structs + word order', minutes: 35,
    reason: 'Structs let you model real things — a student, a bill, a sensor reading.',
    lessons: [
      { lang: 'c', topic: 'arrays', title: 'Arrays' },
      { lang: 'c', topic: 'arrays', title: 'Structs' },
    ],
    grammar: ['g-word-order', 'g-questions'], aptitude: 'Number Series', trick: 't-feynman',
  },
  {
    day: 29, title: 'Go basics + first conditional', minutes: 35,
    reason: 'Go is small and fast — a good last language to see how the same ideas stay the same.',
    lessons: [
      { lang: 'go', topic: 'basics', title: 'Variables' },
      { lang: 'go', topic: 'collections', title: 'Slices' },
    ],
    grammar: ['g-first-conditional', 'g-unless'], aptitude: 'Probability', passage: 'l18',
  },
  {
    day: 30, title: 'Goroutines + final revision', minutes: 45,
    reason: 'Last day: concurrency in Go and a full revision of the grammar you found hardest.',
    lessons: [
      { lang: 'go', topic: 'concurrency', title: 'Goroutines' },
      { lang: 'go', topic: 'concurrency', title: 'Channels' },
    ],
    grammar: ['g-modals', 'g-reported-speech'], aptitude: 'All', passage: 'l19', trick: 't-past-papers',
  },
]

// ---- A bigger day: fill each day up with more lessons and grammar rules ----

// 3 lessons and 3 grammar rules per day (plus aptitude, listening and a trick).
const LESSONS_PER_DAY = 3
const GRAMMAR_PER_DAY = 3
// Two DSA problems a day, so programming theory always comes with practice.
const DSA_PER_DAY = 2
// More material needs more time, so every day gets extra minutes.
const EXTRA_MINUTES = 15

const lessonKey = (l: PlanLesson) => `${l.lang}|${l.topic}|${l.title}`

// Every lesson in the course, grouped by language and in course order, so the
// extra lesson of a day continues the same language the day is about.
const lessonsByLanguage = new Map<string, PlanLesson[]>(
  allLanguages.map(lang => [
    lang.id,
    lang.topics.flatMap(t => t.lessons.map(x => ({ lang: lang.id, topic: t.id, title: x.title }))),
  ]),
)

const allGrammarIds = grammarGroups.flatMap(g => g.lessons.map(l => l.id))

// Lessons the written plan already teaches, so the extras are always new ones.
const usedLessons = new Set(basePlan.flatMap(d => d.lessons.map(lessonKey)))
const lessonCursor = new Map<string, number>()
let grammarCursor = 0
let dsaCursor = 0

export const studyPlan: DayPlan[] = basePlan.map(day => {
  const lessons = [...day.lessons]
  const langId = day.lessons[day.lessons.length - 1]?.lang ?? ''
  const pool = lessonsByLanguage.get(langId) ?? []
  let at = lessonCursor.get(langId) ?? 0
  while (lessons.length < LESSONS_PER_DAY && at < pool.length) {
    const ref = pool[at++]
    const key = lessonKey(ref)
    if (usedLessons.has(key)) continue
    usedLessons.add(key)
    lessons.push(ref)
  }
  lessonCursor.set(langId, at)

  const grammar = [...day.grammar]
  let tries = 0
  while (grammar.length < GRAMMAR_PER_DAY && allGrammarIds.length && tries < allGrammarIds.length) {
    const id = allGrammarIds[grammarCursor++ % allGrammarIds.length]
    tries++
    if (grammar.includes(id)) continue
    grammar.push(id)
  }

  // DSA problems walk through the whole list in order and start again once they
  // run out, which spaces the repeats a full fortnight apart.
  const dsa: string[] = []
  while (dsa.length < DSA_PER_DAY && dsaProblems.length) {
    dsa.push(dsaProblems[dsaCursor++ % dsaProblems.length].id)
  }

  return { ...day, lessons, grammar, dsa, minutes: day.minutes + EXTRA_MINUTES }
})

const DAY_MS = 86400000
// Day 1 of the plan falls on this date; after 30 days the plan repeats.
const PLAN_START = new Date(2026, 0, 1)

export function planDayIndex(now: Date = new Date()): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const diff = Math.floor((today.getTime() - PLAN_START.getTime()) / DAY_MS)
  return ((diff % studyPlan.length) + studyPlan.length) % studyPlan.length
}
