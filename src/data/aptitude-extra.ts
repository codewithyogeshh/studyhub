import type { Question } from './aptitude'

// Extra practice questions. Kept in their own file so the base set stays small.
export const extraAptitudeQuestions: Question[] = [
  // Percentages
  { id: 'a16', category: 'Percentages', q: 'What is 15% of 400?', options: ['45', '50', '60', '70'], answer: 2, explain: '15/100 × 400 = 60' },
  { id: 'a17', category: 'Percentages', q: 'A number is increased by 20% and then decreased by 20%. Net change?', options: ['4% increase', '4% decrease', 'No change', '2% decrease'], answer: 1, explain: '100 → 120 → 96, so 4% less than the start' },
  { id: 'a18', category: 'Percentages', q: 'If 40% of a number is 80, the number is?', options: ['160', '180', '200', '240'], answer: 2, explain: '0.4x = 80 → x = 200' },
  { id: 'a19', category: 'Percentages', q: 'A population of 5000 grows 10% and then 20%. Final population?', options: ['6300', '6400', '6600', '7000'], answer: 2, explain: '5000 × 1.1 × 1.2 = 6600' },
  { id: 'a20', category: 'Percentages', q: 'What is 2/5 as a percentage?', options: ['20%', '40%', '50%', '60%'], answer: 1, explain: '2/5 = 0.4 = 40%' },
  { id: 'a21', category: 'Percentages', q: '60 is what percent of 240?', options: ['20%', '25%', '30%', '40%'], answer: 1, explain: '60/240 = 1/4 = 25%' },
  { id: 'a22', category: 'Percentages', q: 'Price rises from 250 to 300. Percent increase?', options: ['16.6%', '20%', '25%', '30%'], answer: 1, explain: '(300−250)/250 = 50/250 = 20%' },
  { id: 'a23', category: 'Percentages', q: 'A shirt at ₹800 gets 25% off. Final price?', options: ['₹550', '₹600', '₹625', '₹650'], answer: 1, explain: '800 − 200 = 600' },

  // Ratio & Proportion
  { id: 'a24', category: 'Ratio', q: 'Divide 64 in the ratio 3:5. The larger part is?', options: ['24', '32', '40', '48'], answer: 2, explain: 'Parts = 8, one part = 8, larger = 5 × 8 = 40' },
  { id: 'a25', category: 'Ratio', q: 'A:B = 2:3 and B:C = 4:5. Then A:C = ?', options: ['8:15', '2:5', '3:4', '4:5'], answer: 0, explain: 'A:B:C = 8:12:15, so A:C = 8:15' },
  { id: 'a26', category: 'Ratio', q: 'Divide ₹720 in the ratio 5:7. The larger share is?', options: ['₹360', '₹400', '₹420', '₹480'], answer: 2, explain: '12 parts, one part = 60, larger = 7 × 60 = 420' },
  { id: 'a27', category: 'Ratio', q: 'Ratio of 45 minutes to 2 hours?', options: ['3:8', '3:4', '2:5', '9:16'], answer: 0, explain: '45:120 = 3:8' },
  { id: 'a28', category: 'Ratio', q: 'If 5x = 3y, then x:y is?', options: ['3:5', '5:3', '1:1', '9:25'], answer: 0, explain: 'x/y = 3/5' },
  { id: 'a29', category: 'Ratio', q: 'In a class of 40, boys and girls are 3:5. Number of girls?', options: ['15', '20', '25', '30'], answer: 2, explain: '8 parts = 40, one part = 5, girls = 5 × 5 = 25' },

  // Time & Work
  { id: 'a30', category: 'Time & Work', q: 'A finishes work in 12 days, B in 24 days. Together?', options: ['6 days', '8 days', '9 days', '10 days'], answer: 1, explain: '1/12 + 1/24 = 3/24 = 1/8, so 8 days' },
  { id: 'a31', category: 'Time & Work', q: 'A and B finish in 6 days; A alone takes 10 days. B alone takes?', options: ['12 days', '15 days', '18 days', '20 days'], answer: 1, explain: '1/6 − 1/10 = 1/15, so 15 days' },
  { id: 'a32', category: 'Time & Work', q: '12 men finish a job in 15 days. 9 men need?', options: ['18 days', '20 days', '22 days', '24 days'], answer: 1, explain: '12 × 15 = 180 man-days; 180/9 = 20' },
  { id: 'a33', category: 'Time & Work', q: 'A does 1/3 of a job in 5 days. Whole job takes?', options: ['10 days', '12 days', '15 days', '20 days'], answer: 2, explain: '3 × 5 = 15 days' },
  { id: 'a34', category: 'Time & Work', q: 'A and B together take 10 days; B alone 15 days. A alone?', options: ['20 days', '25 days', '30 days', '40 days'], answer: 2, explain: '1/10 − 1/15 = 1/30, so 30 days' },
  { id: 'a35', category: 'Time & Work', q: '5 workers build a wall in 8 days. 10 workers in?', options: ['2 days', '3 days', '4 days', '5 days'], answer: 2, explain: '5 × 8 = 40 worker-days; 40/10 = 4 days' },

  // Speed & Distance
  { id: 'a36', category: 'Speed', q: '90 km/h in m/s is?', options: ['20', '25', '30', '35'], answer: 1, explain: '90 × 5/18 = 25 m/s' },
  { id: 'a37', category: 'Speed', q: 'A train covers 120 m in 6 seconds. Speed in km/h?', options: ['60', '72', '80', '90'], answer: 1, explain: '20 m/s × 18/5 = 72 km/h' },
  { id: 'a38', category: 'Speed', q: 'A car covers 300 km in 4 hours. Average speed?', options: ['60 km/h', '70 km/h', '75 km/h', '80 km/h'], answer: 2, explain: '300/4 = 75 km/h' },
  { id: 'a39', category: 'Speed', q: 'Walking at 5 km/h for 40 minutes covers?', options: ['2.5 km', '3 km', '3.33 km', '4 km'], answer: 2, explain: '5 × 40/60 = 3.33 km' },
  { id: 'a40', category: 'Speed', q: 'If speed doubles, time for the same distance becomes?', options: ['Double', 'Same', 'Half', 'One fourth'], answer: 2, explain: 'time = distance/speed, so it halves' },

  // Profit & Loss
  { id: 'a41', category: 'Profit/Loss', q: 'Cost ₹250, selling price ₹300. Profit percent?', options: ['15%', '18%', '20%', '25%'], answer: 2, explain: '50/250 = 20%' },
  { id: 'a42', category: 'Profit/Loss', q: 'Marked price ₹500 with 20% discount. Selling price?', options: ['₹380', '₹400', '₹420', '₹450'], answer: 1, explain: '500 × 0.8 = 400' },
  { id: 'a43', category: 'Profit/Loss', q: 'Selling at ₹450 gives a 10% loss. Cost price?', options: ['₹480', '₹495', '₹500', '₹520'], answer: 2, explain: '450/0.9 = 500' },
  { id: 'a44', category: 'Profit/Loss', q: '₹1000 rises 20% then falls 10%. Final value?', options: ['₹1080', '₹1100', '₹1090', '₹1120'], answer: 0, explain: '1000 × 1.2 × 0.9 = 1080 (8% profit)' },
  { id: 'a45', category: 'Profit/Loss', q: '12 pens bought for ₹120 and sold at ₹15 each. Profit percent?', options: ['40%', '45%', '50%', '60%'], answer: 2, explain: 'SP = 180, profit = 60 on 120 = 50%' },

  // Average
  { id: 'a46', category: 'Average', q: 'Average of 5 numbers is 20. Sum?', options: ['80', '90', '100', '110'], answer: 2, explain: '5 × 20 = 100' },
  { id: 'a47', category: 'Average', q: 'Average age of 3 people is 24. One more of age 32 joins. New average?', options: ['25', '26', '27', '28'], answer: 1, explain: '(72 + 32)/4 = 26' },
  { id: 'a48', category: 'Average', q: 'Average of the first 10 natural numbers?', options: ['5', '5.5', '6', '6.5'], answer: 1, explain: '(1+10)/2 = 5.5' },
  { id: 'a49', category: 'Average', q: 'Average of 12, 18, 24 and 30?', options: ['18', '20', '21', '22'], answer: 2, explain: '84/4 = 21' },
  { id: 'a50', category: 'Average', q: 'Batsman averages 40 in 10 innings. After scoring 60 in the 11th, average?', options: ['40', '41.8', '42.5', '43'], answer: 1, explain: '(400 + 60)/11 = 41.8' },

  // Interest
  { id: 'a51', category: 'Simple Interest', q: 'SI on ₹5000 at 8% for 3 years?', options: ['₹1000', '₹1100', '₹1200', '₹1300'], answer: 2, explain: '5000 × 8 × 3/100 = 1200' },
  { id: 'a52', category: 'Compound Interest', q: 'CI on ₹1000 at 10% for 2 years?', options: ['₹200', '₹210', '₹220', '₹250'], answer: 1, explain: '1000 × 1.1² − 1000 = 210' },
  { id: 'a53', category: 'Simple Interest', q: 'At what rate does simple interest double money in 8 years?', options: ['10%', '12%', '12.5%', '15%'], answer: 2, explain: '100/R = 8, so R = 12.5%' },
  { id: 'a54', category: 'Compound Interest', q: '₹2000 at 10% compound for 2 years gives?', options: ['₹2400', '₹2420', '₹2440', '₹2450'], answer: 1, explain: '2000 × 1.21 = 2420' },

  // Number Series
  { id: 'a55', category: 'Number Series', q: '3, 6, 11, 18, 27, ?', options: ['36', '38', '39', '40'], answer: 1, explain: 'Differences 3, 5, 7, 9, 11 → 27 + 11 = 38' },
  { id: 'a56', category: 'Number Series', q: '2, 3, 5, 7, 11, ?', options: ['12', '13', '14', '15'], answer: 1, explain: 'Prime numbers, next is 13' },
  { id: 'a57', category: 'Number Series', q: '100, 50, 25, 12.5, ?', options: ['6', '6.25', '6.5', '7'], answer: 1, explain: 'Each term is halved' },
  { id: 'a58', category: 'Number Series', q: '5, 11, 23, 47, ?', options: ['89', '93', '95', '97'], answer: 2, explain: 'Each term ×2 + 1 = 95' },
  { id: 'a59', category: 'Number Series', q: '1, 1, 2, 3, 5, 8, ?', options: ['11', '12', '13', '14'], answer: 2, explain: 'Fibonacci: 5 + 8 = 13' },

  // Probability
  { id: 'a60', category: 'Probability', q: 'Probability of an even number on a die?', options: ['1/6', '1/3', '1/2', '2/3'], answer: 2, explain: '2, 4, 6 → 3/6 = 1/2' },
  { id: 'a61', category: 'Probability', q: 'Probability of two heads with two coins?', options: ['1/4', '1/2', '3/4', '1'], answer: 0, explain: 'HH is 1 out of 4 outcomes' },
  { id: 'a62', category: 'Probability', q: 'Probability of drawing an ace from 52 cards?', options: ['1/52', '1/26', '1/13', '4/13'], answer: 2, explain: '4/52 = 1/13' },
  { id: 'a63', category: 'Probability', q: 'Bag has 3 red and 2 blue balls. P(red)?', options: ['2/5', '3/5', '1/2', '3/2'], answer: 1, explain: '3 red out of 5 = 3/5' },

  // Ages
  { id: 'a64', category: 'Ages', q: 'Ram is 5 years older than Shyam and their ages add to 35. Ram is?', options: ['15', '17', '20', '22'], answer: 2, explain: 'Shyam = 15, Ram = 20' },
  { id: 'a65', category: 'Ages', q: "A father is 3 times his son's age; sum is 48. Father's age?", options: ['32', '34', '36', '40'], answer: 2, explain: '4 parts = 48 → son 12, father 36' },
  { id: 'a66', category: 'Ages', q: 'Mother is 30, daughter 6. Mother is how many times older?', options: ['3', '4', '5', '6'], answer: 2, explain: '30/6 = 5 times' },

  // Pipes & Cisterns
  { id: 'a67', category: 'Pipes & Cisterns', q: 'Pipe A fills a tank in 6 h, B in 12 h. Together?', options: ['3 h', '4 h', '5 h', '6 h'], answer: 1, explain: '1/6 + 1/12 = 3/12 = 1/4 → 4 h' },
  { id: 'a68', category: 'Pipes & Cisterns', q: 'A fills in 10 h, B empties in 15 h. Net time to fill?', options: ['20 h', '25 h', '30 h', '35 h'], answer: 2, explain: '1/10 − 1/15 = 1/30 → 30 h' },
  { id: 'a69', category: 'Pipes & Cisterns', q: 'Two pipes fill in 4 h and 6 h. Together?', options: ['2 h', '2.4 h', '3 h', '3.5 h'], answer: 1, explain: '1/4 + 1/6 = 5/12 → 12/5 = 2.4 h' },

  // Permutations & Combinations
  { id: 'a70', category: 'Permutation', q: 'How many ways to arrange 5 different books?', options: ['25', '60', '120', '720'], answer: 2, explain: '5! = 120' },
  { id: 'a71', category: 'Permutation', q: 'How many 2-letter words from 4 distinct letters (no repeat)?', options: ['8', '12', '16', '24'], answer: 1, explain: '4 × 3 = 12' },
  { id: 'a72', category: 'Permutation', q: 'Handshakes between 6 people (each pair once)?', options: ['12', '15', '18', '30'], answer: 1, explain: '6 × 5 / 2 = 15' },

  // LCM & HCF
  { id: 'a73', category: 'LCM & HCF', q: 'LCM of 12 and 18?', options: ['24', '30', '36', '48'], answer: 2, explain: '12 = 2²·3, 18 = 2·3², LCM = 2²·3² = 36' },
  { id: 'a74', category: 'LCM & HCF', q: 'HCF of 24 and 36?', options: ['6', '8', '12', '18'], answer: 2, explain: 'GCD(24, 36) = 12' },
  { id: 'a75', category: 'LCM & HCF', q: 'LCM of 5 and 7?', options: ['12', '30', '35', '70'], answer: 2, explain: 'Coprime numbers: 5 × 7 = 35' },

  // Boats & Streams
  { id: 'a76', category: 'Boats & Streams', q: 'Boat speed 10 km/h in still water, stream 2 km/h. Downstream speed?', options: ['8', '10', '12', '14'], answer: 2, explain: '10 + 2 = 12 km/h' },
  { id: 'a77', category: 'Boats & Streams', q: 'Downstream 15 km/h, upstream 9 km/h. Boat speed in still water?', options: ['10', '11', '12', '13'], answer: 2, explain: '(15 + 9)/2 = 12 km/h' },

  // Mixtures
  { id: 'a78', category: 'Mixtures', q: '40 L milk mixed with 10 L water. Water percentage?', options: ['10%', '20%', '25%', '40%'], answer: 1, explain: '10/50 = 20%' },
  { id: 'a79', category: 'Mixtures', q: '20 L of a 25% sugar solution contains how much sugar?', options: ['2 L', '4 L', '5 L', '8 L'], answer: 2, explain: '25% of 20 = 5 L' },

  // Partnership
  { id: 'a80', category: 'Partnership', q: 'A invests ₹2000 for 12 months, B ₹3000 for 8 months. Profit ratio?', options: ['1:1', '2:3', '3:4', '1:2'], answer: 0, explain: '2000×12 = 24000 and 3000×8 = 24000 → 1:1' },
  { id: 'a81', category: 'Partnership', q: 'A invests ₹5000, B ₹8000 for the same time. Profit share ratio?', options: ['5:8', '8:5', '1:2', '3:5'], answer: 0, explain: 'Same time, so ratio of investments = 5:8' },
]
