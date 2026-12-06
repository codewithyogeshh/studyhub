export type TrickTag = 'Memory' | 'Focus' | 'Revision' | 'English' | 'Coding' | 'Exam'

export type Trick = {
  id: string
  tag: TrickTag
  title: string
  why: string
  steps: string[]
  real: string
  inApp: string
}

export const trickTags: TrickTag[] = ['Memory', 'Focus', 'Revision', 'English', 'Coding', 'Exam']

export const tricks: Trick[] = [
  {
    id: 't-active-recall',
    tag: 'Memory',
    title: 'Close the book and say it out loud',
    why: 'Reading again feels easy, so the brain stops working. Trying to remember without looking is harder, and that effort is what makes the memory stick.',
    steps: [
      'Read one lesson once.',
      'Close it and say the idea out loud in your own words.',
      'Open the lesson and check what you missed.',
      'Write only the missed part on a small card.',
    ],
    real: 'A nursing student remembers drug doses by saying them aloud from memory, then checking — not by re-reading the chart ten times.',
    inApp: 'Read a lesson, close the app, explain it to a friend, then tap "Mark done" only if you could explain it.',
  },
  {
    id: 't-spaced',
    tag: 'Memory',
    title: 'Revise on day 1, 3, 7',
    why: 'Memories fade fastest in the first two days. A short review just before you would forget it makes the memory much stronger than one long session.',
    steps: [
      'Write today\'s topic name on a paper list with the date.',
      'Revise it for 5 minutes tomorrow.',
      'Revise again on day 3 and day 7.',
      'After day 7, it only needs a monthly glance.',
    ],
    real: 'A bank exam aspirant keeps a dated list on the wall and revises only the topics due today — 20 minutes instead of 3 hours.',
    inApp: 'Keep a small notebook: "1 Dec – Articles, 3 Dec – Percentages". Open the same lesson in the app on those days.',
  },
  {
    id: 't-teach',
    tag: 'Memory',
    title: 'Teach it to someone who knows nothing',
    why: 'Explaining forces you to find the gaps. If you cannot explain a step simply, you do not know it yet.',
    steps: [
      'Pick one topic you studied today.',
      'Explain it to a friend, a younger sibling, or even an empty chair.',
      'Notice where you get stuck.',
      'Go back only to that part.',
    ],
    real: 'A trainer learns a new software feature by teaching it to a colleague — the questions asked reveal exactly what was unclear.',
    inApp: 'Use the English "Talk with AI" tab in simple words; if you cannot explain a topic in 5 sentences, revise it.',
  },
  {
    id: 't-feynman',
    tag: 'Memory',
    title: 'Write it like a story, not a list',
    why: 'The brain remembers stories and causes, not bullet points. "Because" and "so" glue ideas together.',
    steps: [
      'Take three facts from a lesson.',
      'Join them into one sentence using because / so / but.',
      'Say the sentence from memory.',
    ],
    real: 'A mechanic remembers engine faults by the story "car shakes → so the mount is loose → because rubber wears out" instead of a list of parts.',
    inApp: 'After a DSA problem, write one line: "We use a hash map because lookup becomes O(1)." Keep these lines in a notebook.',
  },
  {
    id: 't-pomodoro',
    tag: 'Focus',
    title: '25 minutes, then stand up',
    why: 'Attention drops sharply after about half an hour. Short focused blocks with real breaks keep quality high.',
    steps: [
      'Choose one small task (not a whole subject).',
      'Set 25 minutes and keep the phone in another room.',
      'Stand, walk, drink water for 5 minutes.',
      'Repeat 4 times, then take a 20-minute break.',
    ],
    real: 'A developer fixes three bugs in four short blocks instead of staring at the screen for three hours.',
    inApp: 'Open Focus, start the timer, and do one lesson or one aptitude category per block.',
  },
  {
    id: 't-one-tab',
    tag: 'Focus',
    title: 'One screen, one task',
    why: 'Every switch (phone, chat, new tab) costs minutes of re-focusing. Multitasking here is really fast switching.',
    steps: [
      'Close every other tab and app.',
      'Keep only the lesson you are reading.',
      'Put the phone face down or in another room.',
      'If a thought comes, write it on paper and continue.',
    ],
    real: 'A student who studies with the phone in another room finishes a chapter in 40 minutes that earlier took two hours.',
    inApp: 'Use the app offline: one lesson at a time, no other tabs. Write distracting thoughts on paper, not in chat.',
  },
  {
    id: 't-morning-hard',
    tag: 'Focus',
    title: 'Hardest topic first',
    why: 'Willpower and freshness are highest early. Weak topics need that freshness; easy revision does not.',
    steps: [
      'Pick the topic you dislike most.',
      'Study it first, for 25 minutes, before anything easy.',
      'Keep easy revision for the tired evening hours.',
    ],
    real: 'A CA student does accounts (hardest) at 6 am and revision of theory at night — scores rose without extra hours.',
    inApp: 'Check Progress → "Weakest aptitude categories" and study that category first the next morning.',
  },
  {
    id: 't-sleep',
    tag: 'Memory',
    title: 'Sleep is part of studying',
    why: 'The brain files the day\'s learning into long-term memory during sleep. Cutting sleep to study more usually lowers the result.',
    steps: [
      'Fix a sleep time and wake time.',
      'Revise the hardest topic in the evening, then sleep properly.',
      'Avoid scrolling in bed — it delays sleep.',
    ],
    real: 'Students who sleep 7-8 hours recall more the next morning than those who study till 2 am.',
    inApp: 'Watch one lesson in the evening, then test yourself the next morning without opening the lesson first.',
  },
  {
    id: 't-mistake-list',
    tag: 'Revision',
    title: 'Keep a mistake notebook',
    why: 'You repeat the same mistakes because you never review them. A short list of your own errors is the highest-value revision material you own.',
    steps: [
      'Every wrong answer goes into one notebook with one line why.',
      'Revise the list before every test.',
      'Cross out an item only after getting it right twice.',
    ],
    real: 'A cricket coach keeps a notebook of each player\'s repeated errors; practice then targets those, not random drills.',
    inApp: 'Progress page shows questions you answered wrong. Note the category, revise that lesson, then answer again.',
  },
  {
    id: 't-test-yourself',
    tag: 'Revision',
    title: 'Test before you feel ready',
    why: 'Testing shows what you actually know. Waiting to "feel ready" wastes time, because feeling ready is not knowledge.',
    steps: [
      'After one lesson, answer 3 questions without looking.',
      'Check the answers.',
      'Study only what you got wrong.',
    ],
    real: 'A driving student practises the reverse-parking test itself, not just reading the manual, because the test reveals the real gap.',
    inApp: 'Aptitude quiz right after a lesson, with the category filter set to that topic.',
  },
  {
    id: 't-summary-page',
    tag: 'Revision',
    title: 'One page per subject',
    why: 'Condensing forces you to decide what matters. A single page can be revised in 5 minutes before an exam.',
    steps: [
      'After finishing a topic, write the whole topic on one A4 page.',
      'Use arrows and short phrases, not full sentences.',
      'Nothing new may be added later — only corrected.',
    ],
    real: 'A topper\'s last-week revision is 20 one-page sheets, not 20 books.',
    inApp: 'Make one page per grammar group and one per language topic you finish.',
  },
  {
    id: 't-english-shadow',
    tag: 'English',
    title: 'Shadow the audio',
    why: 'Speaking improves by copying real speech, not by reading rules. Repeating immediately trains rhythm, stress and confidence.',
    steps: [
      'Play one listening passage.',
      'Pause after each sentence and repeat it exactly, copying the rhythm.',
      'Record yourself once and compare.',
      'Do 5 minutes daily, not one hour weekly.',
    ],
    real: 'Call-centre trainees improve accent by shadowing recorded calls for 10 minutes a day.',
    inApp: 'English → Listening Practice: press Listen, pause after a sentence, repeat it aloud.',
  },
  {
    id: 't-english-switch',
    tag: 'English',
    title: 'Five sentences about your own day',
    why: 'Grammar rules stick when attached to your own life, because the sentence has meaning for you.',
    steps: [
      'Each day, write 5 sentences about what you actually did.',
      'Use the grammar rule you learned that day.',
      'Say them aloud twice.',
    ],
    real: 'A shopkeeper learned past tense by describing his day\'s sales every night in five sentences.',
    inApp: 'Learn one Grammar Rule, then send those 5 sentences to the AI tutor and read the corrections.',
  },
  {
    id: 't-english-label',
    tag: 'English',
    title: 'Label your room in English',
    why: 'Seeing words in context every day builds vocabulary without study time.',
    steps: [
      'Write English names on 10 objects you use daily.',
      'Add one new word each week.',
      'Say the word when you touch the object.',
    ],
    real: 'A beginner learned 200 household words in two months just from sticky notes.',
    inApp: 'Add the new words as phrases in English → Useful Phrases, and use them in a chat message.',
  },
  {
    id: 't-code-by-hand',
    tag: 'Coding',
    title: 'Trace code on paper',
    why: 'Reading code feels like understanding, but running it in your head is the real skill — and that is what interviews test.',
    steps: [
      'Take a short program from a lesson.',
      'Write a table: line, variable values.',
      'Step through by hand and predict the output.',
      'Then run it and compare.',
    ],
    real: 'Engineers debug a payment bug by tracing values on a whiteboard faster than by adding print statements.',
    inApp: 'Open any lesson with code, cover the output comment, predict it, then check.',
  },
  {
    id: 't-code-build',
    tag: 'Coding',
    title: 'Rebuild a tiny version',
    why: 'You only own what you can build. Copying a lesson is not learning; rebuilding it from memory is.',
    steps: [
      'Study a small example (a to-do list, a bill calculator).',
      'Close the lesson and write it again from scratch.',
      'When stuck, look at only that one line, then continue.',
    ],
    real: 'A junior developer learns a framework by rebuilding a small internal tool, not by watching 10 hours of videos.',
    inApp: 'After the Python "Files & Data" lessons, rebuild the shopping list example without looking.',
  },
  {
    id: 't-code-explain-line',
    tag: 'Coding',
    title: 'Explain every line in one word-tag',
    why: 'Naming each line\'s job ("read", "check", "store") exposes lines you only skimmed.',
    steps: [
      'Take a code block.',
      'Write a short tag at the end of each line.',
      'Any line you cannot tag is the line you do not understand.',
    ],
    real: 'Code reviewers leave one-word comments per line; the uncommented lines are usually the risky ones.',
    inApp: 'Use the points under each code block as your tags, then add your own.',
  },
  {
    id: 't-past-papers',
    tag: 'Exam',
    title: 'Solve the paper in real time',
    why: 'Knowing the subject and finishing on time are two different skills. Only timed practice builds the second one.',
    steps: [
      'Take a full paper and a timer set to the real duration.',
      'No phone, no notes, no pauses.',
      'Mark it honestly, then list where time was lost.',
    ],
    real: 'Students who do three timed mock papers usually score higher than those who only revise notes, with the same knowledge.',
    inApp: 'Time yourself through one full aptitude category (All), then check the Progress page for weak areas.',
  },
  {
    id: 't-exam-keywords',
    tag: 'Exam',
    title: 'Read the question twice, underline the ask',
    why: 'Most lost marks are misread questions, not unknown answers. Underlining forces you to notice "not", "except", "best".',
    steps: [
      'Read the question once quickly.',
      'Read again and underline the exact thing asked.',
      'Check your answer against that underlined part.',
    ],
    real: 'In a bank exam, "which is NOT true" questions cause the biggest avoidable loss every year.',
    inApp: 'In aptitude, read the question and options fully before tapping — the explanation shows why the trap option is wrong.',
  },
]
