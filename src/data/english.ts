import { extraListeningPassages, extraEnglishTopics } from './english-extra'
import { extraListeningPassages2, extraEnglishTopics2 } from './english-extra2'

export type ListeningPassage = {
  id: string
  title: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  text: string
  questions: { q: string; options: string[]; answer: number }[]
}

const baseListeningPassages: ListeningPassage[] = [
  {
    id: 'l1', title: 'At the Coffee Shop', level: 'Beginner',
    text: 'Hello! Welcome to our coffee shop. Can I take your order? I would like a large cappuccino and a blueberry muffin, please. That will be seven dollars and fifty cents. Here you go. Thank you! Have a nice day.',
    questions: [
      { q: 'What drink was ordered?', options: ['Tea', 'Cappuccino', 'Latte', 'Juice'], answer: 1 },
      { q: 'What food was ordered?', options: ['Croissant', 'Donut', 'Muffin', 'Sandwich'], answer: 2 },
      { q: 'How much did it cost?', options: ['$5.50', '$6.00', '$7.50', '$8.00'], answer: 2 },
    ],
  },
  {
    id: 'l2', title: 'Meeting a Friend', level: 'Beginner',
    text: 'Hi Sarah! How are you? I am good, thanks. It has been a long time. Yes, almost six months. Shall we grab lunch? Sure, I know a great Italian place nearby. Perfect, let us go.',
    questions: [
      { q: 'Who is speaking?', options: ['Two strangers', 'Two friends', 'A teacher and student', 'A doctor and patient'], answer: 1 },
      { q: 'How long since they met?', options: ['One month', 'Three months', 'Six months', 'One year'], answer: 2 },
      { q: 'Where are they going?', options: ['Cinema', 'Park', 'Italian restaurant', 'Mall'], answer: 2 },
    ],
  },
  {
    id: 'l3', title: 'Weather Report', level: 'Intermediate',
    text: 'Good morning. Today the weather will be partly cloudy with a high of twenty-four degrees. There is a thirty percent chance of rain in the afternoon, so carry an umbrella. Winds will be light from the southwest. Tomorrow looks sunny and warmer.',
    questions: [
      { q: 'High temperature today?', options: ['20', '22', '24', '26'], answer: 2 },
      { q: 'Chance of rain?', options: ['10%', '20%', '30%', '50%'], answer: 2 },
      { q: 'Tomorrow will be?', options: ['Rainy', 'Cloudy', 'Sunny and warmer', 'Stormy'], answer: 2 },
    ],
  },
  {
    id: 'l4', title: 'Job Interview', level: 'Intermediate',
    text: 'Thank you for coming in. Please tell me about yourself. I am a software developer with three years of experience in web development. I enjoy solving problems and working in teams. Why do you want this job? I admire your company culture and the products you build.',
    questions: [
      { q: 'Candidate experience?', options: ['One year', 'Two years', 'Three years', 'Five years'], answer: 2 },
      { q: 'Field of work?', options: ['Design', 'Web development', 'Marketing', 'Sales'], answer: 1 },
      { q: 'Why this job?', options: ['Salary', 'Location', 'Company culture and products', 'Remote work'], answer: 2 },
    ],
  },
  {
    id: 'l5', title: 'Travel Announcement', level: 'Advanced',
    text: 'Attention passengers. Flight AB123 to London is now boarding at gate fourteen. Please have your boarding pass and passport ready. We expect a slight delay of fifteen minutes due to weather. We apologize for the inconvenience and thank you for your patience.',
    questions: [
      { q: 'Destination?', options: ['Paris', 'London', 'New York', 'Tokyo'], answer: 1 },
      { q: 'Gate number?', options: ['12', '14', '16', '18'], answer: 1 },
      { q: 'Delay reason?', options: ['Technical', 'Weather', 'Crew', 'Security'], answer: 1 },
    ],
  },
]

export const listeningPassages: ListeningPassage[] = [...baseListeningPassages, ...extraListeningPassages, ...extraListeningPassages2]

export const englishChatPrompts = [
  { role: 'assistant', text: 'Hi! I am your English practice buddy. Let us talk in simple English. Tell me about your day.' },
]

const baseEnglishTopics = [
  { id: 'greetings', title: 'Greetings', examples: ['Hello!', 'How are you?', 'Nice to meet you.', 'Good morning!'] },
  { id: 'introduce', title: 'Introduce Yourself', examples: ['My name is ...', 'I am from ...', 'I work as ...', 'I like ...'] },
  { id: 'daily', title: 'Daily Activities', examples: ['I wake up at 7.', 'I go to work.', 'I eat lunch at 1.', 'I sleep at 10.'] },
  { id: 'shopping', title: 'Shopping', examples: ['How much is this?', 'Can I get a discount?', 'I will take it.', 'Do you have another size?'] },
  { id: 'travel', title: 'Travel', examples: ['Where is the station?', 'One ticket please.', 'Is this seat free?', 'How far is it?'] },
]

export const englishTopics = [...baseEnglishTopics, ...extraEnglishTopics, ...extraEnglishTopics2]
