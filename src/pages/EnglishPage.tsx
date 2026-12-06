import { useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

type SpeechRec = any
import { listeningPassages, englishTopics } from '../data/english'
import { grammarGroups } from '../data/grammar'
import { recordEnglishMessage, getProgress, markGrammar, unmarkGrammar } from '../lib/progress'
import { Play, Pause, Send, Volume2, Mic, MessageCircle, Headphones, Settings, Key, Loader2, Check, Trash2, BookOpen } from 'lucide-react'

type Msg = { role: 'assistant' | 'user'; text: string }

const DEFAULT_BASE = 'https://openrouter.ai/api/v1'
const DEFAULT_MODEL = 'openai/gpt-4o-mini'

const OFFLINE_REPLIES: Record<string, string[]> = {
  greet: ["Hello! Nice to meet you. How are you today?", "Hi there! Great to talk with you. How is your day going?", "Hello! Welcome back. What would you like to talk about?"],
  howareyou: ["I am doing great, thank you! How about you?", "I am happy and ready to practice. How are you feeling?", "I am fine, thanks! Tell me about your day."],
  name: ["My name is StudyBuddy. I am here to help you practice English. What is your name?", "I am StudyBuddy, your English friend. What should I call you?", "Nice to meet you! I am StudyBuddy. What is your name?"],
  weather: ["The weather is lovely today. Do you like sunny or rainy days?", "I enjoy sunny days. What kind of weather do you like?", "Weather is a great topic! Is it sunny or rainy where you are?"],
  food: ["I love pizza! What is your favorite food?", "Food is fun to talk about. What did you eat today?", "Yummy! Do you like cooking or eating out?"],
  work: ["That sounds interesting. What do you do for work?", "Work keeps us busy. What is your job?", "Tell me more about your work. Do you like it?"],
  hobby: ["Hobbies make life fun. I like reading and talking with learners like you!", "What do you like to do in your free time?", "Hobbies are great. Do you have a favorite hobby?"],
  thanks: ["You are welcome! Keep practicing, you are doing well.", "No problem! You are learning fast.", "Happy to help! Keep up the good work."],
  bye: ["Goodbye! Come back anytime to practice. Have a great day!", "See you later! Keep practicing your English.", "Bye! You did a great job today."],
  family: ["Family is important. Tell me about your family.", "I love hearing about families. Do you have brothers or sisters?", "Family time is special. How many people are in your family?"],
  travel: ["Travel is exciting! Have you visited any new places?", "I dream of traveling. Where would you like to go?", "Traveling helps us learn. Do you like trips?"],
  study: ["Studying is great. What are you learning now?", "Keep studying! Practice makes perfect.", "Learning English takes time. You are doing well."],
}

function pick(arr: string[]) { return arr[Math.floor(Math.random() * arr.length)] }

function fallbackReply(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) return pick(OFFLINE_REPLIES.greet)
  if (lower.includes('how are you')) return pick(OFFLINE_REPLIES.howareyou)
  if (lower.includes('name')) return pick(OFFLINE_REPLIES.name)
  if (lower.includes('weather')) return pick(OFFLINE_REPLIES.weather)
  if (lower.includes('food') || lower.includes('eat') || lower.includes('hungry')) return pick(OFFLINE_REPLIES.food)
  if (lower.includes('work') || lower.includes('job')) return pick(OFFLINE_REPLIES.work)
  if (lower.includes('hobby') || lower.includes('like') || lower.includes('enjoy')) return pick(OFFLINE_REPLIES.hobby)
  if (lower.includes('thank')) return pick(OFFLINE_REPLIES.thanks)
  if (lower.includes('bye') || lower.includes('goodbye') || lower.includes('see you')) return pick(OFFLINE_REPLIES.bye)
  if (lower.includes('family') || lower.includes('mother') || lower.includes('father') || lower.includes('brother') || lower.includes('sister')) return pick(OFFLINE_REPLIES.family)
  if (lower.includes('travel') || lower.includes('trip') || lower.includes('visit')) return pick(OFFLINE_REPLIES.travel)
  if (lower.includes('study') || lower.includes('learn') || lower.includes('practice')) return pick(OFFLINE_REPLIES.study)
  const generics = [
    "That is great! Tell me more. Try to use simple sentences. I am listening.",
    "I like that! Can you say it in another way?",
    "Good sentence. What happened next?",
    "Nice! Let us practice more. What do you think about it?",
    "I understand. Try to use short, clear sentences.",
    "That sounds interesting. Tell me more about it.",
  ]
  return pick(generics) + ' (offline mode)'
}

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = 0.95
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

export default function EnglishPage() {
  const [searchParams] = useSearchParams()
  // "?tab=grammar&lesson=g-the" comes from the Today's Plan page.
  const focusGrammar = searchParams.get('lesson')
  const startsInGrammar = searchParams.get('tab') === 'grammar'
  const [tab, setTab] = useState<'listen' | 'grammar' | 'chat'>(startsInGrammar ? 'grammar' : 'listen')
  const [passage, setPassage] = useState(listeningPassages[0])
  const [grammarGroupId, setGrammarGroupId] = useState(
    () => grammarGroups.find(g => g.lessons.some(l => l.id === focusGrammar))?.id ?? grammarGroups[0].id
  )
  const [grammarDone, setGrammarDone] = useState<string[]>(() => getProgress().grammarDone)

  useEffect(() => {
    if (!startsInGrammar || !focusGrammar) return
    const el = document.getElementById(`grammar-${focusGrammar}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [startsInGrammar, focusGrammar])

  const toggleGrammar = (id: string) => {
    if (grammarDone.includes(id)) unmarkGrammar(id)
    else markGrammar(id)
    setGrammarDone(getProgress().grammarDone)
  }
  const allGrammar = grammarGroups.flatMap(g => g.lessons)
  const [playing, setPlaying] = useState(false)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResults, setShowResults] = useState(false)
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null)

  const [msgs, setMsgs] = useState<Msg[]>(() => {
    try {
      const raw = localStorage.getItem('english_chat_history')
      if (raw) { const parsed = JSON.parse(raw); if (Array.isArray(parsed) && parsed.length) return parsed }
    } catch {}
    return [{ role: 'assistant', text: 'Hi! I am your English practice buddy. Let us talk in simple English. Tell me about your day.' }]
  })
  const [input, setInput] = useState('')
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef<SpeechRec>(null)
  const [loading, setLoading] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('ai_api_key') || '')
  const [baseUrl, setBaseUrl] = useState(() => localStorage.getItem('ai_base_url') || DEFAULT_BASE)
  const [model, setModel] = useState(() => localStorage.getItem('ai_model') || DEFAULT_MODEL)
  const chatEnd = useRef<HTMLDivElement>(null)

  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])
  useEffect(() => { try { localStorage.setItem('english_chat_history', JSON.stringify(msgs)) } catch {} }, [msgs])
  useEffect(() => { localStorage.setItem('ai_api_key', apiKey) }, [apiKey])
  useEffect(() => { localStorage.setItem('ai_base_url', baseUrl) }, [baseUrl])
  useEffect(() => { localStorage.setItem('ai_model', model) }, [model])

  const playPassage = () => {
    if (!('speechSynthesis' in window)) { alert('Speech not supported in this browser.'); return }
    if (playing) { window.speechSynthesis.cancel(); setPlaying(false); return }
    const u = new SpeechSynthesisUtterance(passage.text)
    u.lang = 'en-US'
    u.rate = 0.9
    u.onend = () => setPlaying(false)
    utterRef.current = u
    setPlaying(true)
    window.speechSynthesis.speak(u)
  }

  const sendMsg = async () => {
    const t = input.trim()
    if (!t || loading) return
    if (!apiKey) { setShowSettings(true); return }
    recordEnglishMessage()
    setMsgs(m => [...m, { role: 'user', text: t }])
    setInput('')
    if (!navigator.onLine) {
      const reply = fallbackReply(t) + ' (offline mode)'
      setMsgs(m => [...m, { role: 'assistant', text: reply }])
      speak(reply)
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'StudyHub',
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: 'You are a friendly English tutor for absolute beginners. When the user writes something: 1) If there is a grammar or vocabulary mistake, gently correct it. Show the corrected sentence in quotes, then explain the mistake in one very short, simple sentence (use everyday words, no jargon). 2) If the sentence is correct, praise the user briefly. 3) Reply naturally to what they said. 4) Ask one simple follow-up question. Use very simple words and short sentences (max 5 sentences total). Be warm, patient and encouraging. Never shame the user. Format your answer as: Correction: "..." (only if needed) Explanation: ... (only if needed) Reply: ... Question: ...' },
            ...msgs.map(m => ({ role: m.role, content: m.text })),
            { role: 'user', content: t },
          ],
        }),
      })
      if (!res.ok) {
        const err = await res.text()
        throw new Error(err.slice(0, 160))
      }
      const data = await res.json()
      const reply = data.choices?.[0]?.message?.content?.trim() || 'Sorry, I did not get a reply.'
      setMsgs(m => [...m, { role: 'assistant', text: reply }])
      speak(reply)
    } catch (e) {
      const isNetwork = !navigator.onLine || (e instanceof TypeError) || (e instanceof Error && /fetch|network/i.test(e.message))
      if (isNetwork) {
        const reply = fallbackReply(t) + ' (offline mode)'
        setMsgs(m => [...m, { role: 'assistant', text: reply }])
        speak(reply)
      } else {
        const msg = `Could not reach the AI. ${e instanceof Error ? e.message : 'Check your API key and connection.'}`
        setMsgs(m => [...m, { role: 'assistant', text: msg }])
      }
    } finally {
      setLoading(false)
    }
  }

  const toggleMic = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) { alert('Speech recognition is not supported in this browser. Try Chrome.'); return }
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }
    const rec = new SR()
    rec.lang = 'en-US'
    rec.interimResults = true
    rec.continuous = false
    rec.onresult = (e: any) => {
      let transcript = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript
      }
      setInput(transcript)
    }
    rec.onend = () => setListening(false)
    rec.onerror = () => setListening(false)
    recognitionRef.current = rec
    setListening(true)
    rec.start()
  }

  const checkAnswers = () => setShowResults(true)
  const resetQuiz = () => { setAnswers({}); setShowResults(false) }

  const score = passage.questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0)

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">English Learning</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">Listen, learn the grammar rules, and chat with AI in simple words.</p>

        <div className="flex gap-2 mb-6 flex-wrap">
          <button onClick={() => setTab('listen')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm ${tab === 'listen' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400'}`}>
            <Headphones className="h-4 w-4" /> Listening Practice
          </button>
          <button onClick={() => setTab('grammar')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm ${tab === 'grammar' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400'}`}>
            <BookOpen className="h-4 w-4" /> Grammar Rules
          </button>
          <button onClick={() => setTab('chat')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm ${tab === 'chat' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400'}`}>
            <MessageCircle className="h-4 w-4" /> Talk with AI
          </button>
        </div>

        {tab === 'listen' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 flex-wrap">
              <label className="text-sm text-gray-600 dark:text-gray-400">Passage:</label>
              <select value={passage.id} onChange={e => { setPassage(listeningPassages.find(p => p.id === e.target.value)!); resetQuiz() }} className="bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-1.5 text-gray-900 dark:text-white text-sm">
                {listeningPassages.map(p => <option key={p.id} value={p.id}>{p.title} ({p.level})</option>)}
              </select>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{passage.title}</h2>
                <span className="text-xs text-indigo-700 dark:text-indigo-300">{passage.level}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">{passage.text}</p>
              <button onClick={playPassage} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm">
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {playing ? 'Stop' : 'Listen'} <Volume2 className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
              <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-4">Comprehension Questions</h3>
              <div className="space-y-4">
                {passage.questions.map((q, i) => (
                  <div key={i}>
                    <p className="text-gray-900 dark:text-white text-sm mb-2">{i + 1}. {q.q}</p>
                    <div className="space-y-1.5">
                      {q.options.map((opt, j) => {
                        let cls = 'border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5'
                        if (showResults) {
                          if (j === q.answer) cls = 'border-emerald-500/50 bg-emerald-500/10'
                          else if (answers[i] === j) cls = 'border-red-500/50 bg-red-500/10'
                        } else if (answers[i] === j) {
                          cls = 'border-indigo-500/50 bg-indigo-500/10'
                        }
                        return (
                          <button
                            key={j}
                            disabled={showResults}
                            onClick={() => setAnswers(a => ({ ...a, [i]: j }))}
                            className={`w-full text-left px-3 py-2 rounded-lg border text-sm text-gray-900 dark:text-white transition ${cls}`}
                          >
                            {opt}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                <button onClick={checkAnswers} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm">Check Answers</button>
                <button onClick={resetQuiz} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white text-sm">Reset</button>
              </div>
              {showResults && (
                <div className="mt-3 text-sm text-gray-700 dark:text-gray-300">Score: {score} / {passage.questions.length}</div>
              )}
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-6">
              <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-3">Useful Phrases</h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {englishTopics.map(t => (
                  <div key={t.id} className="bg-gray-100 dark:bg-white/5 rounded-xl p-3">
                    <div className="text-gray-900 dark:text-white text-sm font-medium mb-1">{t.title}</div>
                    <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-0.5">
                      {t.examples.map((e, i) => <li key={i}>• {e}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'grammar' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">Short rules with correct examples, common mistakes and a tip. Tap “Mark read” when you finish one.</p>
              <span className="text-xs text-gray-500 shrink-0 ml-3">{allGrammar.filter(l => grammarDone.includes(l.id)).length}/{allGrammar.length} read</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {grammarGroups.map(g => (
                <button
                  key={g.id}
                  onClick={() => setGrammarGroupId(g.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs ${grammarGroupId === g.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                >
                  {g.emoji} {g.title}
                </button>
              ))}
            </div>
            <div className="space-y-4">
              {grammarGroups.find(g => g.id === grammarGroupId)!.lessons.map(l => (
                <div key={l.id} id={`grammar-${l.id}`} className={`rounded-2xl border p-5 ${grammarDone.includes(l.id) ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5'} ${l.id === focusGrammar ? 'ring-2 ring-indigo-500 shadow-lg shadow-indigo-500/10' : ''}`}>
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                      {l.title}
                      {l.id === focusGrammar && (
                        <span className="ml-2 align-middle text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 font-normal">Today's plan</span>
                      )}
                    </h3>
                    <button
                      onClick={() => toggleGrammar(l.id)}
                      className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition ${grammarDone.includes(l.id) ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40' : 'border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                      <Check className="h-3.5 w-3.5" /> {grammarDone.includes(l.id) ? 'Read' : 'Mark read'}
                    </button>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{l.summary}</p>
                  <ul className="mt-3 space-y-1">
                    {l.examples.map((e, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">✓</span> {e}
                      </li>
                    ))}
                  </ul>
                  {l.mistakes && (
                    <ul className="mt-2 space-y-1">
                      {l.mistakes.map((m, i) => (
                        <li key={i} className="text-sm text-red-600 dark:text-red-300 flex items-start gap-2">
                          <span className="mt-0.5">✗</span> {m}
                        </li>
                      ))}
                    </ul>
                  )}
                  {l.tip && (
                    <div className="mt-3 text-sm text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                      Tip: {l.tip}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'chat' && (
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 flex flex-col h-[500px] md:h-[600px]">
            <div className="p-4 border-b border-gray-200 dark:border-white/10 text-sm text-gray-600 dark:text-gray-400 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2"><Mic className="h-4 w-4 text-indigo-600 dark:text-indigo-400" /> Talk in simple English. The AI replies and speaks back.</span>
              <div className="flex items-center gap-1.5">
                <button onClick={() => { setMsgs([{ role: 'assistant', text: 'Hi! I am your English practice buddy. Let us talk in simple English. Tell me about your day.' }]); localStorage.removeItem('english_chat_history') }} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-xs" title="Clear chat">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => setShowSettings(s => !s)} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-xs">
                  <Settings className="h-3.5 w-3.5" /> {apiKey ? 'Settings' : 'Set API key'}
                </button>
              </div>
            </div>
            {showSettings && (
              <div className="p-4 border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0b0f1a] space-y-3">
                <div className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1.5"><Key className="h-3.5 w-3.5" /> Enter your API key (stored locally in your browser).</div>
                <input value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="API key (e.g. sk-or-...)" className="w-full bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm" />
                <div className="flex gap-2">
                  <input value={baseUrl} onChange={e => setBaseUrl(e.target.value)} placeholder="Base URL" className="flex-1 bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm" />
                  <input value={model} onChange={e => setModel(e.target.value)} placeholder="Model" className="flex-1 bg-white dark:bg-[#0d1220] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Works with OpenAI-compatible APIs (OpenRouter, OpenAI, etc.).</span>
                  <button onClick={() => setShowSettings(false)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs">
                    <Check className="h-3.5 w-3.5" /> Done
                  </button>
                </div>
              </div>
            )}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                    m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-white/10 text-gray-800 dark:text-gray-200'
                  }`}>
                    {m.text}
                    {m.role === 'assistant' && (
                      <button onClick={() => speak(m.text)} className="ml-2 text-xs opacity-60 hover:opacity-100">🔊</button>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="max-w-[75%] px-4 py-2.5 rounded-2xl text-sm bg-gray-200 dark:bg-white/10 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" /> Thinking...
                  </div>
                </div>
              )}
              <div ref={chatEnd} />
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-white/10 flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMsg()}
                placeholder={listening ? 'Listening... speak now' : 'Type your message...'}
                className="flex-1 bg-gray-50 dark:bg-[#0b0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-indigo-500"
              />
              <button onClick={toggleMic} className={`px-3 py-2.5 rounded-xl border text-sm ${listening ? 'bg-red-500/20 border-red-500/40 text-red-600 dark:text-red-300' : 'border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300'}`} title="Speak">
                <Mic className="h-4 w-4" />
              </button>
              <button onClick={sendMsg} disabled={loading} className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
