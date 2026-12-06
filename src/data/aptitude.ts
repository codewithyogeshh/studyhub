import { extraAptitudeQuestions } from './aptitude-extra'

export type Question = {
  id: string
  q: string
  options: string[]
  answer: number
  explain: string
  category: string
}

const baseAptitudeQuestions: Question[] = [
  { id: 'a1', category: 'Percentages', q: 'What is 25% of 200?', options: ['40', '50', '60', '75'], answer: 1, explain: '25% of 200 = (25/100)*200 = 50' },
  { id: 'a2', category: 'Percentages', q: 'If price increases from 80 to 100, percent increase?', options: ['20%', '25%', '30%', '40%'], answer: 1, explain: '(100-80)/80 = 20/80 = 25%' },
  { id: 'a3', category: 'Ratio', q: 'Ratio 2:3, total parts?', options: ['5', '6', '8', '10'], answer: 0, explain: '2+3 = 5 parts' },
  { id: 'a4', category: 'Ratio', q: 'Divide 60 in ratio 2:3. Larger part?', options: ['24', '30', '36', '40'], answer: 2, explain: 'parts 2+3=5; each part 12; larger 3*12=36' },
  { id: 'a5', category: 'Time & Work', q: 'A does work in 10 days, B in 15 days. Together?', options: ['5 days', '6 days', '7 days', '8 days'], answer: 1, explain: '1/10+1/15=1/6 => 6 days' },
  { id: 'a6', category: 'Time & Work', q: 'If 5 men do work in 12 days, 10 men do in?', options: ['4', '5', '6', '8'], answer: 2, explain: 'men*days constant: 5*12=10*x => x=6' },
  { id: 'a7', category: 'Speed', q: 'Speed = distance/time. Distance 120km in 2h, speed?', options: ['50', '60', '70', '80'], answer: 1, explain: '120/2 = 60 km/h' },
  { id: 'a8', category: 'Speed', q: 'Convert 72 km/h to m/s.', options: ['15', '20', '25', '30'], answer: 1, explain: '72*5/18 = 20 m/s' },
  { id: 'a9', category: 'Profit/Loss', q: 'Cost 100, sell 120. Profit %?', options: ['10%', '15%', '20%', '25%'], answer: 2, explain: '(120-100)/100 = 20%' },
  { id: 'a10', category: 'Profit/Loss', q: 'Loss of 20% on 100 cost. Selling price?', options: ['70', '75', '80', '85'], answer: 2, explain: '100 - 20% of 100 = 80' },
  { id: 'a11', category: 'Average', q: 'Average of 10,20,30?', options: ['15', '20', '25', '30'], answer: 1, explain: '(10+20+30)/3 = 20' },
  { id: 'a12', category: 'Simple Interest', q: 'SI on 1000 at 10% for 2 years?', options: ['100', '150', '200', '250'], answer: 2, explain: 'P*R*T/100 = 1000*10*2/100 = 200' },
  { id: 'a13', category: 'Number Series', q: 'Next: 2,4,8,16,?', options: ['24', '32', '48', '64'], answer: 1, explain: 'Each term doubles: 32' },
  { id: 'a14', category: 'Number Series', q: 'Next: 1,4,9,16,?', options: ['20', '25', '36', '49'], answer: 1, explain: 'Squares: 5^2=25' },
  { id: 'a15', category: 'Probability', q: 'Probability of head in coin toss?', options: ['1/4', '1/2', '1', '2'], answer: 1, explain: '1 favorable out of 2 = 1/2' },
]

export const aptitudeQuestions: Question[] = [...baseAptitudeQuestions, ...extraAptitudeQuestions]

export const aptitudeCategories = [...new Set(aptitudeQuestions.map(q => q.category))]
