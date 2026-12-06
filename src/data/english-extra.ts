import type { ListeningPassage } from './english'

export type EnglishTopic = { id: string; title: string; examples: string[] }

export const extraListeningPassages: ListeningPassage[] = [
  {
    id: 'l6', title: 'Asking for Directions', level: 'Beginner',
    text: 'Excuse me, could you tell me how to get to the railway station? Sure. Walk straight for two minutes, then turn left at the traffic light. The station is on your right, next to a small park. Thank you so much. You are welcome. It is about a ten minute walk.',
    questions: [
      { q: 'Where does the person want to go?', options: ['Bus stand', 'Railway station', 'Airport', 'Market'], answer: 1 },
      { q: 'Where should they turn?', options: ['At the park', 'At the traffic light', 'At the bank', 'At the school'], answer: 1 },
      { q: 'How long is the walk?', options: ['Two minutes', 'Five minutes', 'Ten minutes', 'Twenty minutes'], answer: 2 },
    ],
  },
  {
    id: 'l7', title: 'Ordering Food on the Phone', level: 'Beginner',
    text: 'Good evening, this is Green Leaf Restaurant. I would like to order one veg biryani and two rotis, please. Anything to drink? Yes, one bottle of water. Your address? Flat 302, Sunrise Apartments. Your order will arrive in thirty minutes.',
    questions: [
      { q: 'What main dish was ordered?', options: ['Pizza', 'Veg biryani', 'Noodles', 'Paneer'], answer: 1 },
      { q: 'How many rotis?', options: ['One', 'Two', 'Three', 'Four'], answer: 1 },
      { q: 'Delivery time?', options: ['Ten minutes', 'Twenty minutes', 'Thirty minutes', 'One hour'], answer: 2 },
    ],
  },
  {
    id: 'l8', title: 'At the Doctor', level: 'Beginner',
    text: 'What seems to be the problem? I have had a headache since yesterday and I feel tired. Do you have a fever? No, but my throat hurts a little. Take this medicine twice a day after food and drink plenty of water. Come back if it does not improve in three days.',
    questions: [
      { q: 'Main problem?', options: ['Stomach pain', 'Headache', 'Back pain', 'Tooth pain'], answer: 1 },
      { q: 'Does the patient have a fever?', options: ['Yes', 'No', 'Only at night', 'Not mentioned'], answer: 1 },
      { q: 'How often to take medicine?', options: ['Once a day', 'Twice a day', 'Three times a day', 'Weekly'], answer: 1 },
    ],
  },
  {
    id: 'l9', title: 'A Job Interview', level: 'Intermediate',
    text: 'Why did you apply for this position? I have been working as a junior developer for two years and I want to grow into backend work. What is your strongest skill? Problem solving, especially debugging. I enjoy finding the reason behind a bug. Where do you see yourself in three years? Leading a small team and mentoring new joiners.',
    questions: [
      { q: 'Current role of the candidate?', options: ['Designer', 'Junior developer', 'Manager', 'Tester'], answer: 1 },
      { q: 'Strongest skill?', options: ['Design', 'Problem solving and debugging', 'Sales', 'Writing'], answer: 1 },
      { q: 'Goal in three years?', options: ['Change field', 'Lead a small team', 'Start a business', 'Study abroad'], answer: 1 },
    ],
  },
  {
    id: 'l10', title: 'Bank Visit', level: 'Intermediate',
    text: 'Good morning. How can I help you? I would like to open a savings account. Do you have your identity proof and address proof? Yes, I have my passport and electricity bill. Please fill this form and take a token. The account will be active within two working days.',
    questions: [
      { q: 'What does the customer want?', options: ['Loan', 'Savings account', 'Fixed deposit', 'Credit card'], answer: 1 },
      { q: 'Which address proof was given?', options: ['Rent agreement', 'Passport', 'Electricity bill', 'Driving licence'], answer: 2 },
      { q: 'When does the account become active?', options: ['Same day', 'Two working days', 'One week', 'One month'], answer: 1 },
    ],
  },
  {
    id: 'l11', title: 'Team Meeting Update', level: 'Intermediate',
    text: 'Let us start with the weekly update. The design is complete and the app is in testing. We found three bugs, two are fixed and one is being checked today. The release is planned for Friday, so please finish your reviews by Thursday evening. If anything blocks you, message me on the team channel.',
    questions: [
      { q: 'Current stage of the project?', options: ['Design', 'Testing', 'Released', 'Planning'], answer: 1 },
      { q: 'How many bugs are fixed?', options: ['One', 'Two', 'Three', 'None'], answer: 1 },
      { q: 'Deadline for reviews?', options: ['Wednesday', 'Thursday evening', 'Friday morning', 'Saturday'], answer: 1 },
    ],
  },
  {
    id: 'l12', title: 'University Lecture', level: 'Advanced',
    text: 'Today we will look at how memory is managed in modern operating systems. Each process receives a virtual address space, which the hardware maps to physical memory using page tables. When a process accesses a page that is not in memory, the system raises a page fault and loads the page from disk. This mechanism allows programs to use more memory than physically available, but excessive page faults cause a performance problem known as thrashing.',
    questions: [
      { q: 'What does each process receive?', options: ['A physical page', 'A virtual address space', 'A disk partition', 'A cache'], answer: 1 },
      { q: 'What happens when a page is not in memory?', options: ['Program stops', 'Page fault', 'Reboot', 'Cache clear'], answer: 1 },
      { q: 'Excessive page faults cause?', options: ['Thrashing', 'Fragmentation', 'Deadlock', 'Starvation'], answer: 0 },
    ],
  },
  {
    id: 'l13', title: 'Climate Podcast', level: 'Advanced',
    text: 'The last decade was the warmest on record, and the effects are already visible: glaciers are retreating, rainfall patterns are shifting, and coastal cities face rising sea levels. The good news is that renewable energy is now cheaper than fossil fuels in many regions. What is missing is not technology but the political will to scale it quickly, along with support for workers whose jobs depend on older industries.',
    questions: [
      { q: 'The last decade was the?', options: ['Coldest', 'Warmest on record', 'Wettest', 'Driest'], answer: 1 },
      { q: 'What is now cheaper in many regions?', options: ['Coal', 'Renewable energy', 'Nuclear fuel', 'Gas'], answer: 1 },
      { q: 'What is missing, according to the speaker?', options: ['Technology', 'Money', 'Political will and worker support', 'Scientists'], answer: 2 },
    ],
  },
]

export const extraEnglishTopics: EnglishTopic[] = [
  { id: 'present', title: 'Present Tense', examples: ['I work in a shop.', 'She goes to college every day.', 'They are playing cricket.', 'I am learning English.'] },
  { id: 'past', title: 'Past Tense', examples: ['I went to Pune yesterday.', 'She studied for three hours.', 'We were watching a movie.', 'He did not call me.'] },
  { id: 'future', title: 'Future Plans', examples: ['I will call you tonight.', 'We are going to start a project.', 'I plan to learn Java next month.', 'The class starts at 9 tomorrow.'] },
  { id: 'directions', title: 'Asking the Way', examples: ['How do I get to the bus stand?', 'Is it far from here?', 'Turn left at the signal.', 'It is opposite the bank.'] },
  { id: 'doctor', title: 'At the Doctor', examples: ['I have a headache since morning.', 'My throat hurts when I swallow.', 'Should I take this medicine after food?', 'I feel better now, thank you.'] },
  { id: 'phone', title: 'Phone Calls', examples: ['Hello, may I speak to Ravi?', 'Who is calling, please?', 'Can you call back in ten minutes?', 'Sorry, I think you have the wrong number.'] },
  { id: 'requests', title: 'Requests & Politeness', examples: ['Could you please help me?', 'Would you mind waiting a little?', 'Is it possible to change the time?', 'Thank you for your help.'] },
  { id: 'opinions', title: 'Opinions & Feelings', examples: ['In my opinion, this is better.', 'I feel nervous before interviews.', 'I agree with you completely.', 'I am not sure about that.'] },
  { id: 'work', title: 'Work & Office', examples: ['I have a meeting at 11.', 'Could you share the report?', 'The deadline is next Friday.', 'I am working from home today.'] },
  { id: 'numbers', title: 'Numbers, Time & Money', examples: ['It costs two hundred rupees.', 'The train leaves at half past six.', 'I need change for fifty.', 'It takes about twenty minutes.'] },
]
