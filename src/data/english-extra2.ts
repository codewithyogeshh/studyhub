import type { ListeningPassage } from './english'

// Real situations you actually face: hotel, interview, doctor, bank, phone
// support and an office meeting.
export const extraListeningPassages2: ListeningPassage[] = [
  {
    id: 'l14', title: 'Hotel Check-in', level: 'Beginner',
    text: 'Good evening. Welcome to Hotel Sunrise. I have a booking for two nights. May I have your name, please? It is Ravi Patil. Thank you. Your room is 302 on the third floor. Breakfast is from seven to ten in the morning. The Wi-Fi password is on the card. Is there anything else you need? No, thank you. That is all.',
    questions: [
      { q: 'How many nights is the booking for?', options: ['One', 'Two', 'Three', 'Four'], answer: 1 },
      { q: 'What is the room number?', options: ['203', '302', '320', '230'], answer: 1 },
      { q: 'When is breakfast?', options: ['6 to 9', '7 to 10', '8 to 11', '9 to 12'], answer: 1 },
    ],
  },
  {
    id: 'l15', title: 'A Job Interview', level: 'Intermediate',
    text: 'Please tell me about yourself. I have two years of experience in customer support. I answer calls and solve billing problems. Why do you want to join us? I have heard good things about your training, and I want to grow into a team leader role. What is your biggest strength? I stay calm with angry customers and I always follow up. That sounds good. We will call you by Friday.',
    questions: [
      { q: 'How much experience does the speaker have?', options: ['Six months', 'One year', 'Two years', 'Five years'], answer: 2 },
      { q: 'What does the speaker want to become?', options: ['Manager of sales', 'Team leader', 'Trainer', 'Accountant'], answer: 1 },
      { q: 'When will they call with a decision?', options: ['Today', 'Tomorrow', 'By Friday', 'Next month'], answer: 2 },
    ],
  },
  {
    id: 'l16', title: 'At the Doctor', level: 'Beginner',
    text: 'What is the problem? I have had a headache and a fever since Tuesday. Do you have any body pain? Yes, my shoulders ache. Let me check your temperature. It is 101. Take this tablet twice a day after food for three days. Drink plenty of water and rest. If the fever is still there on Friday, come back.',
    questions: [
      { q: 'Since when is the patient unwell?', options: ['Monday', 'Tuesday', 'Thursday', 'Friday'], answer: 1 },
      { q: 'What is the temperature?', options: ['99', '100', '101', '103'], answer: 2 },
      { q: 'How often should the tablet be taken?', options: ['Once a day', 'Twice a day', 'Three times a day', 'Only at night'], answer: 1 },
    ],
  },
  {
    id: 'l17', title: 'Opening a Bank Account', level: 'Intermediate',
    text: 'I would like to open a savings account. Sure. Please give me your ID proof and one address proof. I have my Aadhaar card and a recent electricity bill. Thank you. Do you want an ATM card as well? Yes, please. It will reach your address in about seven working days. There is a minimum balance of one thousand rupees. Would you like to make the first deposit now? Yes, two thousand rupees.',
    questions: [
      { q: 'What account does the customer want?', options: ['Current', 'Savings', 'Fixed deposit', 'Loan'], answer: 1 },
      { q: 'How long does the ATM card take?', options: ['Two days', 'Seven working days', 'One month', 'Same day'], answer: 1 },
      { q: 'How much is the first deposit?', options: ['1000', '1500', '2000', '2500'], answer: 2 },
    ],
  },
  {
    id: 'l18', title: 'Calling Customer Care', level: 'Intermediate',
    text: 'Thank you for calling Bright Internet. My name is Anita. How can I help you? My internet has been slow for three days. I cannot even open videos. I am sorry about that. Let me check your connection. Your plan is fine, but the router signal is weak. Please switch it off for thirty seconds and start it again. Okay, it looks better now. Great. If it happens again, we can send a technician tomorrow between ten and twelve.',
    questions: [
      { q: 'How long has the problem lasted?', options: ['One day', 'Two days', 'Three days', 'A week'], answer: 2 },
      { q: 'What was the fix suggested?', options: ['Pay the bill', 'Restart the router', 'Change the plan', 'Buy a new cable'], answer: 1 },
      { q: 'When could a technician come?', options: ['Today 4-6', 'Tomorrow 10-12', 'Tomorrow 6-8', 'Next week'], answer: 1 },
    ],
  },
  {
    id: 'l19', title: 'A Team Meeting', level: 'Advanced',
    text: 'Let us start. The client wants the report by Thursday instead of Monday. That is tight. I can finish the charts today, but I need the numbers from accounting. I will email them this afternoon. Priya, can you check the spelling and formatting once the draft is ready? Yes, I will do it tomorrow morning. Good. Send the final file to the client by three on Thursday and copy me. If anything is delayed, message the group immediately.',
    questions: [
      { q: 'When does the client want the report?', options: ['Monday', 'Wednesday', 'Thursday', 'Friday'], answer: 2 },
      { q: 'Who will send the numbers?', options: ['Priya', 'Accounting', 'The client', 'The speaker'], answer: 1 },
      { q: 'What should happen if there is a delay?', options: ['Call the client', 'Message the group', 'Work late', 'Cancel the report'], answer: 1 },
    ],
  },
]

export const extraEnglishTopics2 = [
  { id: 'office', title: 'At the Office', examples: ['Could you please share the file?', 'I will get back to you by evening.', 'Sorry, I am in a meeting.', 'Let us discuss this tomorrow.'] },
  { id: 'phone', title: 'On the Phone', examples: ['Hello, this is Ravi speaking.', 'Can I speak to Mr. Sharma?', 'Sorry, the line is not clear.', 'I will call you back.'] },
  { id: 'hospital', title: 'Health & Doctor', examples: ['I have a headache.', 'I feel dizzy.', 'Is this medicine after food?', 'I need an appointment.'] },
  { id: 'directions', title: 'Asking Directions', examples: ['How do I get to the market?', 'Is it far from here?', 'Turn left at the signal.', 'It is next to the bank.'] },
  { id: 'polite', title: 'Being Polite', examples: ['Excuse me, could you help me?', 'Thank you so much.', 'Sorry to disturb you.', 'No problem at all.'] },
  { id: 'interview', title: 'Interview English', examples: ['Tell me about yourself.', 'I have two years of experience.', 'My strength is patience.', 'I am a quick learner.'] },
]
