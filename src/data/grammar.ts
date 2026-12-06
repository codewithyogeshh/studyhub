// Short, beginner-friendly grammar rules. Each lesson is one screen: the rule,
// correct examples, the mistakes people usually make, and a small tip.
import { extraGrammarGroups } from './grammar-extra'

export type GrammarLesson = {
  id: string
  title: string
  summary: string
  examples: string[]
  mistakes?: string[]
  tip?: string
}

export type GrammarGroup = {
  id: string
  title: string
  emoji: string
  lessons: GrammarLesson[]
}

const baseGrammarGroups: GrammarGroup[] = [
  {
    id: 'articles',
    title: 'Articles (a / an / the)',
    emoji: '🔤',
    lessons: [
      {
        id: 'g-a-an',
        title: 'a and an',
        summary: 'Use "a" before a consonant sound and "an" before a vowel sound (a, e, i, o, u). We use them when we talk about one thing for the first time.',
        examples: ['I have a pen.', 'She ate an apple.', 'He is an engineer.', 'It takes an hour.'],
        mistakes: ['I have an pen.', 'She ate a apple.'],
        tip: 'It depends on the sound, not the spelling: "an hour" (silent h), "a university" (sounds like "you").',
      },
      {
        id: 'g-the',
        title: 'the',
        summary: 'Use "the" when the listener knows exactly which thing you mean — because you already mentioned it, or because there is only one.',
        examples: ['I bought a book. The book is good.', 'Please close the door.', 'The sun is bright today.'],
        mistakes: ['Please close a door. (when there is one clear door)', 'I bought the book yesterday. (first time, so "a book")'],
        tip: 'First time → a/an. After that → the.',
      },
      {
        id: 'g-zero',
        title: 'When to use no article',
        summary: 'Do not use a/an/the before general plurals, uncountable words, most country names, languages and meals.',
        examples: ['I like tea.', 'Dogs are friendly.', 'She speaks English.', 'We had lunch at home.', 'I live in India.'],
        mistakes: ['I like the tea. (means one specific tea)', 'She speaks the English.'],
        tip: 'Talking in general? Leave the article out.',
      },
      {
        id: 'g-a-vs-the',
        title: 'a/an vs the in daily talk',
        summary: 'Use a/an to introduce something new, and the when both of you know what you mean.',
        examples: ['There is a new teacher in our class. The teacher is very kind.', 'I need a doctor. The doctor near my house is good.'],
        mistakes: ['I saw a movie. A movie was boring. (should be "The movie")'],
        tip: 'If you can point at it or say "that one", use "the".',
      },
      {
        id: 'g-articles-mistakes',
        title: 'Common article mistakes',
        summary: 'Most article mistakes come from three habits: adding "the" before general things, using "a" before vowel sounds, and forgetting "the" a second time.',
        examples: ['She plays the guitar. (instruments take "the")', 'He goes to school. (place used for its purpose, no article)', 'I have a headache.'],
        mistakes: ['She plays guitar.', 'He goes to the school. (as a student)', 'I have headache.'],
        tip: 'Learn fixed phrases as whole blocks: go to bed, go to work, have breakfast, play the guitar.',
      },
    ],
  },
  {
    id: 'tenses',
    title: 'Tenses',
    emoji: '⏰',
    lessons: [
      {
        id: 'g-present-simple',
        title: 'Present simple',
        summary: 'Habits, routines and facts. Add -s or -es for he, she and it.',
        examples: ['I go to work at 9.', 'She works in a bank.', 'Water boils at 100°C.', 'They do not watch TV.'],
        mistakes: ['She work in a bank.', 'He go to school.'],
        tip: 'Words like always, usually, every day, never usually mean present simple.',
      },
      {
        id: 'g-present-continuous',
        title: 'Present continuous',
        summary: 'Something happening right now, or a plan for the near future. Form: am/is/are + verb-ing.',
        examples: ['I am studying now.', 'She is cooking dinner.', 'They are playing outside.', 'We are meeting tomorrow.'],
        mistakes: ['I studying now.', 'She cooking dinner.'],
        tip: 'Look for now, right now, at the moment — they point to continuous.',
      },
      {
        id: 'g-past-simple',
        title: 'Past simple',
        summary: 'A finished action in the past. Regular verbs add -ed; irregular verbs change (go → went).',
        examples: ['I went to Pune yesterday.', 'She finished her work at 6.', 'We did not see the movie.', 'Did you call him?'],
        mistakes: ['I go to Pune yesterday.', 'She did not went.'],
        tip: 'With did / did not, use the base verb: did you go, did not go.',
      },
      {
        id: 'g-present-perfect',
        title: 'Present perfect',
        summary: 'Past action that matters now: experience, or something just finished. Form: have/has + past participle.',
        examples: ['I have finished my homework.', 'She has visited Delhi twice.', 'We have not eaten yet.', 'Have you seen this movie?'],
        mistakes: ['I have finish my homework.', 'She has visit Delhi.'],
        tip: 'Use with ever, never, already, yet, just, since, for.',
      },
      {
        id: 'g-future',
        title: 'Future: will vs going to',
        summary: 'Use "will" for a decision made now or a promise. Use "going to" for a plan you already made.',
        examples: ['I will help you.', 'It will rain tonight.', 'We are going to start a new course.', 'She is going to buy a bike.'],
        mistakes: ['I will going to help you.', 'We are going start a course.'],
        tip: 'Plan already decided → going to. Decision right now → will.',
      },
    ],
  },
  {
    id: 'prepositions',
    title: 'Prepositions',
    emoji: '📍',
    lessons: [
      {
        id: 'g-in-on-at-time',
        title: 'in / on / at (time)',
        summary: 'at for a clock time, on for a day or date, in for a month, year or longer period.',
        examples: ['The class starts at 9.', 'We meet on Monday.', 'My birthday is in May.', 'He was born in 1998.'],
        mistakes: ['The class starts on 9.', 'We meet in Monday.'],
        tip: 'Small to big: at 9 → on Monday → in May → in 2026.',
      },
      {
        id: 'g-in-on-at-place',
        title: 'in / on / at (place)',
        summary: 'in = inside something, on = on a surface, at = a point or place.',
        examples: ['The keys are in my bag.', 'The book is on the table.', 'I am at the bus stop.', 'She lives in Mumbai.'],
        mistakes: ['The keys are on my bag.', 'I am in the bus stop.'],
        tip: 'Think inside (in), touching top (on), exact spot (at).',
      },
      {
        id: 'g-for-since',
        title: 'for and since',
        summary: '"for" gives a length of time; "since" gives the starting point.',
        examples: ['I have worked here for three years.', 'I have worked here since 2021.', 'She has been waiting for an hour.'],
        mistakes: ['I have worked here since three years.', 'I have worked here for 2021.'],
        tip: 'for + duration (2 days), since + point in time (Monday).',
      },
      {
        id: 'g-by-with-of',
        title: 'by, with and of',
        summary: '"by" shows who did something or a deadline; "with" shows the tool or company; "of" shows belonging or amount.',
        examples: ['The letter was written by Ravi.', 'Please reply by Friday.', 'I cut the bread with a knife.', 'She is a friend of mine.', 'A cup of tea.'],
        mistakes: ['The letter was written with Ravi.', 'Please reply until Friday.'],
        tip: 'by = doer or deadline, with = tool or together, of = belonging.',
      },
      {
        id: 'g-prep-pairs',
        title: 'Fixed preposition pairs',
        summary: 'Some words always take a certain preposition. Learn them as pairs.',
        examples: ['I depend on my family.', 'She is good at maths.', 'Listen to the teacher.', 'We are waiting for the bus.', 'He is interested in music.'],
        mistakes: ['I depend of my family.', 'She is good in maths.'],
        tip: 'Note pairs in a small list and review them weekly.',
      },
    ],
  },
  {
    id: 'nouns',
    title: 'Nouns & Pronouns',
    emoji: '🧩',
    lessons: [
      {
        id: 'g-countable',
        title: 'Countable and uncountable',
        summary: 'Countable nouns have plurals (book → books). Uncountable nouns do not (water, rice, money, information).',
        examples: ['Two books are on the table.', 'I need some water.', 'Can you give me a glass of water?', 'She gave me useful information.'],
        mistakes: ['I need two waters.', 'She gave me an information.'],
        tip: 'Uncountable nouns take some/much/a little, not a/an or numbers.',
      },
      {
        id: 'g-plurals',
        title: 'Plural spelling rules',
        summary: 'Most nouns add -s. Add -es after -s, -sh, -ch, -x. Change -y to -ies. Some are irregular.',
        examples: ['one box → two boxes', 'one city → two cities', 'one baby → two babies', 'one child → two children', 'one man → two men'],
        mistakes: ['two boxs', 'two citys', 'two childs'],
        tip: 'Watch irregulars: child/children, man/men, woman/women, foot/feet, tooth/teeth.',
      },
      {
        id: 'g-pronouns',
        title: 'Subject and object pronouns',
        summary: 'Use I/he/she/we/they as the doer, and me/him/her/us/them as the receiver.',
        examples: ['I called him.', 'She helped us.', 'They invited me.', 'He and I are friends.'],
        mistakes: ['Me called him.', 'She helped we.'],
        tip: 'Remove the other person to test: "Him and I went" → "I went", so "He and I went".',
      },
      {
        id: 'g-possessives',
        title: 'Possessives',
        summary: 'Use my/your/his/her/our/their before a noun, and mine/yours/hers/ours/theirs alone. Add \'s to show ownership.',
        examples: ["This is my phone.", 'That book is hers.', "Ravi's car is new.", "The students' books are here."],
        mistakes: ['This is mine phone.', "That book is her.", 'Ravi car is new.'],
        tip: "Two owners of the same thing: Ravi and Asha's shop. Separate things: Ravi's and Asha's shops.",
      },
      {
        id: 'g-demonstratives',
        title: 'this / that / these / those',
        summary: 'this (one, here), that (one, there), these (many, here), those (many, there).',
        examples: ['This pen is mine.', 'That building is tall.', 'These shoes are new.', 'Those birds are flying.'],
        mistakes: ['This shoes are new.', 'Those bird is flying.'],
        tip: 'Match singular/plural and near/far.',
      },
    ],
  },
  {
    id: 'verbs',
    title: 'Verbs & Agreement',
    emoji: '⚡',
    lessons: [
      {
        id: 'g-agreement',
        title: 'Subject–verb agreement',
        summary: 'The verb must match the subject: he/she/it takes -s in the present; I/you/we/they do not.',
        examples: ['He plays cricket.', 'They play cricket.', 'The list of names is long.', 'My friends are coming.'],
        mistakes: ['He play cricket.', 'My friends is coming.'],
        tip: 'Find the real subject, not the words in between.',
      },
      {
        id: 'g-do-does-did',
        title: 'Questions and negatives with do',
        summary: 'Use do/does for the present and did for the past. After them, the main verb stays in base form.',
        examples: ['Do you like tea?', 'Does she work here?', 'Did they call you?', 'I do not know.', 'She does not eat meat.'],
        mistakes: ['Does she works here?', 'Did they called you?', 'I do not knows.'],
        tip: 'do/does/did + base verb, always.',
      },
      {
        id: 'g-modals',
        title: 'can, must, should',
        summary: 'Modals show ability, obligation or advice. They never take -s, -ed or "to".',
        examples: ['I can swim.', 'You must wear a helmet.', 'You should sleep early.', 'She cannot come today.'],
        mistakes: ['She cans swim.', 'You must to wear a helmet.'],
        tip: 'After a modal, use the base verb: can go, must try, should study.',
      },
      {
        id: 'g-gerund-infinitive',
        title: '-ing or to + verb',
        summary: 'Some verbs take -ing (enjoy, finish, avoid), some take "to" (want, decide, hope). Learn the common ones.',
        examples: ['I enjoy reading.', 'She finished cooking.', 'I want to learn English.', 'They decided to stay.'],
        mistakes: ['I enjoy to read.', 'I want learning English.'],
        tip: 'enjoy / finish / avoid / mind + -ing. want / decide / hope / plan + to.',
      },
      {
        id: 'g-irregular-verbs',
        title: 'Ten irregular verbs to know',
        summary: 'These change in the past and past participle. Learn them by heart — they are the most common verbs in English.',
        examples: ['go → went → gone', 'eat → ate → eaten', 'come → came → come', 'see → saw → seen', 'take → took → taken', 'make → made → made', 'get → got → got', 'give → gave → given', 'know → knew → known', 'write → wrote → written'],
        tip: 'Say each one aloud in a full sentence, e.g. "I went to the market yesterday."',
      },
    ],
  },
  {
    id: 'sentences',
    title: 'Building Sentences',
    emoji: '🧱',
    lessons: [
      {
        id: 'g-word-order',
        title: 'Simple word order',
        summary: 'English order is Subject + Verb + Object, then place, then time.',
        examples: ['I (S) drink (V) tea (O) at home (place) in the morning (time).', 'She reads books every night.', 'We play cricket on Sundays.'],
        mistakes: ['I tea drink.', 'She every night reads books.'],
        tip: 'Who → does what → what → where → when.',
      },
      {
        id: 'g-questions',
        title: 'Making questions',
        summary: 'Move the helping verb (is/are/do/does/did/can/have) before the subject. With be, just swap.',
        examples: ['Are you ready?', 'Do you speak Hindi?', 'Where do you live?', 'Why did she leave?', 'Can you help me?'],
        mistakes: ['You are ready?', 'Where you live?'],
        tip: 'Question word first, then helping verb, then subject, then verb.',
      },
      {
        id: 'g-negatives',
        title: 'Negatives',
        summary: 'Add not after the helping verb. With the present simple and past simple, use do/does/did + not.',
        examples: ['She is not here.', 'I do not like coffee.', 'He does not work on Sunday.', 'They did not come.'],
        mistakes: ['She not here.', 'I not like coffee.'],
        tip: 'Short forms: don\'t, doesn\'t, didn\'t, isn\'t, can\'t.',
      },
      {
        id: 'g-joining',
        title: 'Joining ideas',
        summary: 'and adds, but contrasts, because gives a reason, so gives a result.',
        examples: ['I was tired, so I slept early.', 'She was late because the bus was slow.', 'I like tea, but I do not like coffee.', 'He sings and plays guitar.'],
        mistakes: ['I was tired because I slept early. (meaning flips)', 'I like tea, so I do not like coffee.'],
        tip: 'because = reason, so = result. Say the sentence aloud to feel which one fits.',
      },
      {
        id: 'g-punctuation',
        title: 'Punctuation basics',
        summary: 'Start every sentence with a capital letter and end with a full stop, question mark or exclamation mark. Use a comma for a short pause.',
        examples: ['I live in Pune.', 'Where are you going?', 'What a nice day!', 'After lunch, we went for a walk.'],
        mistakes: ['i live in pune', 'Where are you going.'],
        tip: 'Also capitalise names, days, months, countries and languages.',
      },
    ],
  },
]

// Starter rules first, then the second batch.
export const grammarGroups: GrammarGroup[] = [...baseGrammarGroups, ...extraGrammarGroups]
