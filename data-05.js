window.PX = window.PX || {};
PX.bank = [
  /* midterm pool \u2014 lectures 1\u20135 */
  { id:'m01', lec:'l01', q:'Which of these is an equation?', o:['3 + 4 \u00d7 2','2x + 5','3 + 4 = 7','(8 \u2212 2) / 3'], a:2, x:'An equation contains an equals sign between two expressions.' },
  { id:'m02', lec:'l02', q:'68 + 27 = ?', o:['85','95','811','94'], a:1, x:'8+7=15, write 5 carry 1; 6+2+1=9, so 95.' },
  { id:'m03', lec:'l02', q:'84 \u2212 57 = ?', o:['27','33','37','23'], a:0, x:'Borrow: 14\u22127=7, 7\u22125=2, so 27. Check 27+57=84.' },
  { id:'m04', lec:'l02', q:'3 \u2212 11 = ?', o:['8','\u22128','\u221214','14'], a:1, x:'Moving 11 places left from 3 passes zero and lands on \u22128.' },
  { id:'m05', lec:'l03', q:'45 \u00f7 6 gives:', o:['7 remainder 3','6 remainder 9','7 remainder 5','8 remainder 1'], a:0, x:'6 \u00d7 7 = 42 and 45 \u2212 42 = 3.' },
  { id:'m06', lec:'l03', q:'Which is undefined?', o:['0 \u00f7 5','5 \u00f7 0','0 \u00f7 0.5','5 \u00f7 1'], a:1, x:'Division by zero has no value.' },
  { id:'m07', lec:'l04', q:'Write 3 2/5 as an improper fraction.', o:['17/5','11/5','15/5','32/5'], a:0, x:'(3 \u00d7 5 + 2)/5 = 17/5.' },
  { id:'m08', lec:'l04', q:'Write 23/6 as a mixed number.', o:['3 5/6','4 1/6','3 1/6','6 3/4'], a:0, x:'23 \u00f7 6 = 3 remainder 5.' },
  { id:'m09', lec:'l05', q:'The digit 7 in 5,174,000 is worth:', o:['7,000','70,000','700,000','7'], a:1, x:'It sits in the ten-thousands place.' },
  { id:'m10', lec:'l05', q:'Round 8,647 to the nearest hundred.', o:['8,600','8,650','8,700','8,000'], a:0, x:'The tens digit is 4, so round down.' },
  { id:'m11', lec:'l04', q:'Which fraction equals 2/3?', o:['3/4','4/6','6/8','5/7'], a:1, x:'Multiply top and bottom by 2: 4/6.' },

  /* final pool \u2014 lectures 6\u201310 plus mixed */
  { id:'f01', lec:'l06', q:'2.5 + 0.75 = ?', o:['3.25','3.00','2.80','3.5'], a:0, x:'2.50 + 0.75 = 3.25.' },
  { id:'f02', lec:'l06', q:'0.6 \u00d7 0.5 = ?', o:['0.3','3.0','0.03','0.11'], a:0, x:'6 \u00d7 5 = 30 with two decimal places: 0.30.' },
  { id:'f03', lec:'l06', q:'7.2 \u00f7 10 = ?', o:['0.72','72','0.072','7.02'], a:0, x:'The point moves one place left.' },
  { id:'f04', lec:'l07', q:'What is 20% of 150?', o:['30','20','35','45'], a:0, x:'0.20 \u00d7 150 = 30.' },
  { id:'f05', lec:'l07', q:'A price falls from 80 to 60. The percentage decrease is:', o:['20%','25%','33%','75%'], a:1, x:'20/80 = 0.25 = 25%.' },
  { id:'f06', lec:'l07', q:'After a 20% discount an item costs 64. The original price was:', o:['80','84','76','78'], a:0, x:'64 \u00f7 0.80 = 80.' },
  { id:'f07', lec:'l08', q:'5/8 as a decimal is:', o:['0.625','0.58','0.85','0.375'], a:0, x:'5 \u00f7 8 = 0.625.' },
  { id:'f08', lec:'l08', q:'12.5% as a fraction in simplest form is:', o:['1/8','1/4','5/8','12/5'], a:0, x:'0.125 = 125/1000 = 1/8.' },
  { id:'f09', lec:'l09', q:'5,000 \u2212 2,736 = ?', o:['2,264','2,364','3,264','2,164'], a:0, x:'Borrow through the zeros: 2,264. Check 2,264 + 2,736 = 5,000.' },
  { id:'f10', lec:'l10', q:'6 \u00d7 47 using the distributive property is:', o:['282','272','292','242'], a:0, x:'6 \u00d7 40 + 6 \u00d7 7 = 240 + 42 = 282.' },
  { id:'f11', lec:'l10', q:'Factor 24 + 36 by the largest common factor.', o:['12(2 + 3)','6(4 + 6)','4(6 + 9)','2(12 + 18)'], a:0, x:'The largest common factor is 12.' },
  { id:'f12', lec:'l08', q:'Which is largest?', o:['0.7','2/3','65%','3/5'], a:0, x:'0.7 = 70%, the biggest of the four.' }
];

window.PX = window.PX || {};
/* Exam-board style question bank. Each question carries: type, concept, level, marks, mark scheme. */
PX.bank2 = {
 l17: [
  { t:'mcq', c:'LCM by prime factors', lv:'recall', m:1,
    q:'What is the least common multiple of 12 and 18?',
    o:['36','6','216','72'], a:0,
    x:'12 = 2\u00b2\u00b73 and 18 = 2\u00b73\u00b2, so the LCM takes the highest power of each prime: 2\u00b2\u00b73\u00b2 = 36.' },
  { t:'short', c:'Meaning of LCM', lv:'application', m:2, cw:'Describe',
    q:'Describe what the least common multiple of two numbers is, and give one everyday situation where it is needed.',
    ms:['States it is the smallest number that is a multiple of both numbers','Gives a valid situation (e.g. two repeating events lining up again)'],
    model:'The LCM is the smallest number that both numbers divide into exactly. It is needed when two repeating events must coincide again, such as two buses with different route times leaving together.' },
  { t:'calc', c:'LCM of three numbers', lv:'application', m:3,
    q:'Find the LCM of 8, 12 and 18. Show your working.',
    ms:['Writes each number as a product of primes (8 = 2\u00b3, 12 = 2\u00b2\u00b73, 18 = 2\u00b73\u00b2)','Takes the highest power of each prime: 2\u00b3 and 3\u00b2','Multiplies to get 72'],
    model:'8 = 2\u00b3, 12 = 2\u00b2\u00b73, 18 = 2\u00b73\u00b2. Highest powers: 2\u00b3 and 3\u00b2. LCM = 8 \u00d7 9 = 72.' },
  { t:'data', c:'LCM in a timetable problem', lv:'analysis', m:3,
    q:'Machine A restarts every 15 minutes, machine B every 20 minutes. They restart together at 08:00. The table shows restarts: A 08:15, 08:30, 08:45, 09:00; B 08:20, 08:40, 09:00. Use the data to state when they next restart together and explain the pattern.',
    ms:['Identifies 09:00 as the next shared restart from the table','Calculates LCM(15, 20) = 60 minutes','Explains that shared restarts repeat every LCM minutes'],
    model:'From the table both machines restart at 09:00. LCM(15, 20) = 60, so they coincide every 60 minutes and the next shared restart after that is 10:00.' },
  { t:'design', c:'Planning a measurement', lv:'analysis', m:4,
    q:'You want to test how often two flashing lights coincide. Describe how you would plan the test, naming the independent variable, the dependent variable and one variable you must control.',
    ms:['Independent variable: the flash interval of one light','Dependent variable: time between coincidences','Control: keep the other light interval fixed / same stopwatch / same start moment','Describes a repeat or check (e.g. repeat three times and average)'],
    model:'Set light A to a fixed interval and change light B (independent). Measure the time between coincidences with a stopwatch (dependent). Keep light A fixed and start both at the same moment (control). Repeat three times and average.' },
  { t:'eval', c:'Choosing a method', lv:'evaluation', m:4,
    q:'A student says: "To find the LCM I always list multiples until I find a match." Evaluate this method for the numbers 24 and 36.',
    ms:['Recognises listing works but is slow and error-prone for larger numbers','Applies prime factors to 24 and 36 (2\u00b3\u00b73 and 2\u00b2\u00b73\u00b2)','States the LCM is 72','Justifies which method is better and why'],
    model:'Listing works for small numbers but for 24 and 36 it is slow and easy to miss a value. Prime factors give 24 = 2\u00b3\u00b73 and 36 = 2\u00b2\u00b73\u00b2, so the LCM is 2\u00b3\u00b73\u00b2 = 72. The factor method is more reliable because it cannot miss a multiple.' }
 ],
 l18: [
  { t:'mcq', c:'GCF definition', lv:'recall', m:1,
    q:'What is the greatest common factor of 36 and 48?',
    o:['12','6','4','24'], a:0,
    x:'36 = 2\u00b2\u00b73\u00b2 and 48 = 2\u2074\u00b73, so the shared part is 2\u00b2\u00b73 = 12.' },
  { t:'short', c:'Simplifying with the GCF', lv:'application', m:2, cw:'Explain',
    q:'Explain how the greatest common factor is used to simplify the fraction 42/56.',
    ms:['States the GCF of 42 and 56 is 14','Divides numerator and denominator by 14 to get 3/4'],
    model:'The GCF of 42 and 56 is 14. Dividing both parts by 14 gives 3/4, which is the simplest form.' },
  { t:'calc', c:'GCF of three numbers', lv:'application', m:3,
    q:'Find the greatest common factor of 60, 84 and 96. Show your working.',
    ms:['Writes the prime factorisation of each number','Identifies the shared primes with the lowest powers (2\u00b2\u00b73)','States the GCF is 12'],
    model:'60 = 2\u00b2\u00b73\u00b75, 84 = 2\u00b2\u00b73\u00b77, 96 = 2\u2075\u00b73. Shared primes with lowest powers: 2\u00b2\u00b73 = 12.' },
  { t:'data', c:'Equal grouping problem', lv:'analysis', m:3,
    q:'A teacher has 48 pencils, 72 rulers and 96 erasers and wants identical packs with nothing left over. Use the numbers to decide the largest number of packs, and explain what limits the answer.',
    ms:['Recognises the answer is the GCF of the three numbers','Calculates GCF(48, 72, 96) = 24','Explains that a larger number of packs would leave a remainder'],
    model:'The largest number of identical packs is the GCF of 48, 72 and 96, which is 24. Any larger number of packs would leave a remainder from at least one item.' },
  { t:'design', c:'Designing an equal-sharing task', lv:'analysis', m:4,
    q:'Design a classroom task that would require students to use the GCF. State the materials, the question you would ask, and how you would check the answer.',
    ms:['Names concrete quantities of two or more items','Asks for the largest number of identical groups','States the check: no remainder and groups identical','Mentions comparing with the LCM or with a listing method'],
    model:'Give 36 counters and 60 cards. Ask for the largest number of identical packs. Check by dividing both quantities by the answer with no remainder, and compare with listing factors.' },
  { t:'eval', c:'GCF versus LCM', lv:'evaluation', m:4,
    q:'Two students disagree: one says the GCF is always smaller than the LCM, the other says it can be equal. Evaluate both claims with examples.',
    ms:['States GCF \u2264 LCM for positive integers','Gives an example where they are equal (e.g. 6 and 6, or 5 and 5)','Gives an example where GCF is smaller (e.g. 12 and 18: GCF 6, LCM 36)','Reaches a justified conclusion'],
    model:'For positive integers the GCF is never larger than the LCM. They are equal when the numbers are equal, e.g. 6 and 6 give GCF 6 and LCM 6. For 12 and 18 the GCF is 6 and the LCM is 36. So the first student is right except in the equal case.' }
 ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l01'] = {
  id:'l01', n:1, mins:12,
  t:{ en:'Introduction to Mathematics', ar:'\u0645\u0642\u062f\u0645\u0629 \u0641\u064a \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a' },
  yt:'https://www.youtube.com/watch?v=JbhBdOfMEPs',
  s:{
    en:[
      { h:'What mathematics actually is', p:'Mathematics is the study of patterns, quantities and relationships, written in a precise language. It is not a list of rules to memorise; it is a set of tools for turning a messy question into something you can answer exactly.' },
      { h:'The map of the subject', p:'Arithmetic handles numbers and their operations. Algebra replaces numbers with letters so a rule works for every number at once. Geometry studies shape and space, trigonometry connects angles with lengths, and calculus measures change. Everything later in this course is built on the arithmetic in these first lectures.' },
      { h:'Why the order matters', p:'Math is cumulative. A gap in fractions makes algebra confusing, and a gap in algebra makes calculus impossible. That is why this course moves in a strict order: numbers, then operations, then fractions and decimals, then algebra, then geometry and trigonometry, then the beginnings of calculus.' },
      { h:'How to study it', p:'Do the practice, not just the reading. Mathematics is learned by producing steps, not by recognising them. If you can do five problems without looking at a solution, you own the idea.' }
    ],
    ar:[
      { h:'\u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a \u0625\u064a\u0647 \u0628\u0627\u0644\u0638\u0628\u0637', p:'\u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a \u062f\u0631\u0627\u0633\u0629 \u0627\u0644\u0623\u0646\u0645\u0627\u0637 \u0648\u0627\u0644\u0643\u0645\u064a\u0627\u062a \u0648\u0627\u0644\u0639\u0644\u0627\u0642\u0627\u062a \u0628\u0644\u063a\u0629 \u062f\u0642\u064a\u0642\u0629. \u0645\u0634 \u0642\u0627\u0626\u0645\u0629 \u0642\u0648\u0627\u0639\u062f \u062a\u062d\u0641\u0638\u0647\u0627\u061b \u062f\u064a \u0639\u062f\u0629 \u0623\u062f\u0648\u0627\u062a \u062a\u062d\u0648\u0651\u0644 \u0633\u0624\u0627\u0644 \u0645\u0644\u062e\u0628\u0637 \u0644\u062d\u0627\u062c\u0629 \u062a\u0642\u062f\u0631 \u062a\u062c\u0627\u0648\u0628 \u0639\u0644\u064a\u0647\u0627 \u0628\u062f\u0642\u0629.' },
      { h:'\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0645\u0627\u062f\u0629', p:'\u0627\u0644\u062d\u0633\u0627\u0628 \u0628\u064a\u062a\u0639\u0627\u0645\u0644 \u0645\u0639 \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u0648\u0639\u0645\u0644\u064a\u0627\u062a\u0647\u0627. \u0627\u0644\u062c\u0628\u0631 \u0628\u064a\u062d\u0637 \u062d\u0631\u0648\u0641 \u0645\u0643\u0627\u0646 \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u0639\u0634\u0627\u0646 \u0627\u0644\u0642\u0627\u0639\u062f\u0629 \u062a\u0634\u062a\u063a\u0644 \u0645\u0639 \u0623\u064a \u0639\u062f\u062f. \u0627\u0644\u0647\u0646\u062f\u0633\u0629 \u0628\u062a\u062f\u0631\u0633 \u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0641\u0636\u0627\u0621\u060c \u0648\u0627\u0644\u0645\u062b\u0644\u062b\u0627\u062a \u0628\u062a\u0631\u0628\u0637 \u0627\u0644\u0632\u0648\u0627\u064a\u0627 \u0628\u0627\u0644\u0623\u0637\u0648\u0627\u0644\u060c \u0648\u0627\u0644\u062a\u0641\u0627\u0636\u0644 \u0628\u064a\u0642\u064a\u0633 \u0627\u0644\u062a\u063a\u064a\u0651\u0631. \u0643\u0644 \u0627\u0644\u0644\u064a \u062c\u0627\u064a \u0641\u064a \u0627\u0644\u0643\u0648\u0631\u0633 \u0645\u0628\u0646\u064a \u0639\u0644\u0649 \u062d\u0633\u0627\u0628 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0627\u0644\u0623\u0648\u0644\u0649 \u062f\u064a.' },
      { h:'\u0644\u064a\u0647 \u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0645\u0647\u0645', p:'\u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a \u062a\u0631\u0627\u0643\u0645\u064a\u0629. \u0623\u064a \u0641\u062c\u0648\u0629 \u0641\u064a \u0627\u0644\u0643\u0633\u0648\u0631 \u0647\u062a\u062e\u0644\u064a \u0627\u0644\u062c\u0628\u0631 \u0645\u0644\u062e\u0628\u0637\u060c \u0648\u0641\u062c\u0648\u0629 \u0641\u064a \u0627\u0644\u062c\u0628\u0631 \u0647\u062a\u062e\u0644\u064a \u0627\u0644\u062a\u0641\u0627\u0636\u0644 \u0645\u0633\u062a\u062d\u064a\u0644. \u0639\u0634\u0627\u0646 \u0643\u062f\u0647 \u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0635\u0627\u0631\u0645: \u0623\u0639\u062f\u0627\u062f\u060c \u0639\u0645\u0644\u064a\u0627\u062a\u060c \u0643\u0633\u0648\u0631 \u0648\u0623\u0639\u0634\u0627\u0631\u060c \u062c\u0628\u0631\u060c \u0647\u0646\u062f\u0633\u0629 \u0648\u0645\u062b\u0644\u062b\u0627\u062a\u060c \u0648\u0628\u0639\u062f\u0647\u0627 \u0628\u062f\u0627\u064a\u0627\u062a \u0627\u0644\u062a\u0641\u0627\u0636\u0644.' },
      { h:'\u0625\u0632\u0627\u064a \u062a\u062f\u0631\u0633\u0647\u0627', p:'\u062d\u0644 \u0627\u0644\u062a\u062f\u0631\u064a\u0628\u0627\u062a\u060c \u0645\u0634 \u0628\u0633 \u0627\u0642\u0631\u0627. \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a \u0628\u062a\u062a\u0639\u0644\u0645 \u0628\u0625\u0646\u062a\u0627\u062c \u0627\u0644\u062e\u0637\u0648\u0627\u062a \u0645\u0634 \u0628\u0627\u0644\u062a\u0639\u0631\u0651\u0641 \u0639\u0644\u064a\u0647\u0627. \u0644\u0648 \u0642\u062f\u0631\u062a \u062a\u062d\u0644 \u0665 \u0645\u0633\u0627\u0626\u0644 \u0645\u0646 \u063a\u064a\u0631 \u0645\u0627 \u062a\u0628\u0635 \u0644\u0644\u062d\u0644\u060c \u064a\u0628\u0642\u0649 \u0627\u0644\u0641\u0643\u0631\u0629 \u0628\u0642\u062a \u0639\u0646\u062f\u0643.' }
    ]
  },
  defs:[
    { t:'Number', en:'A symbol or word standing for a quantity.', ar:'\u0631\u0645\u0632 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0628\u062a\u0639\u0628\u0651\u0631 \u0639\u0646 \u0643\u0645\u064a\u0629.' },
    { t:'Operation', en:'A rule that combines numbers: addition, subtraction, multiplication, division.', ar:'\u0642\u0627\u0639\u062f\u0629 \u0628\u062a\u062c\u0645\u0639 \u0623\u0639\u062f\u0627\u062f: \u062c\u0645\u0639\u060c \u0637\u0631\u062d\u060c \u0636\u0631\u0628\u060c \u0642\u0633\u0645\u0629.' },
    { t:'Expression', en:'A combination of numbers and operations with no equals sign, such as 3 + 4 \u00d7 2.', ar:'\u0645\u0632\u064a\u062c \u0623\u0639\u062f\u0627\u062f \u0648\u0639\u0645\u0644\u064a\u0627\u062a \u0645\u0646 \u063a\u064a\u0631 \u0639\u0644\u0627\u0645\u0629 \u064a\u0633\u0627\u0648\u064a.' },
    { t:'Equation', en:'A statement that two expressions are equal, such as 3 + 4 = 7.', ar:'\u0639\u0628\u0627\u0631\u0629 \u0625\u0646 \u062a\u0639\u0628\u064a\u0631\u064a\u0646 \u0645\u062a\u0633\u0627\u0648\u064a\u064a\u0646.' },
    { t:'Algebra', en:'The branch where letters stand for numbers so a rule holds generally.', ar:'\u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0644\u064a \u0628\u064a\u0633\u062a\u062e\u062f\u0645 \u062d\u0631\u0648\u0641 \u0645\u0643\u0627\u0646 \u0627\u0644\u0623\u0639\u062f\u0627\u062f.' }
  ],
  eqs:[
    { f:'a + b = b + a', note:{ en:'Addition is commutative: order does not matter.', ar:'\u0627\u0644\u062c\u0645\u0639 \u0625\u0628\u062f\u0627\u0644\u064a: \u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0645\u0634 \u0645\u0647\u0645.' } },
    { f:'a \u00d7 b = b \u00d7 a', note:{ en:'Multiplication is commutative too.', ar:'\u0627\u0644\u0636\u0631\u0628 \u0625\u0628\u062f\u0627\u0644\u064a \u0643\u0630\u0644\u0643.' } },
    { f:'a(b + c) = ab + ac', note:{ en:'The distributive property, the bridge from arithmetic to algebra.', ar:'\u0627\u0644\u062e\u0627\u0635\u064a\u0629 \u0627\u0644\u062a\u0648\u0632\u064a\u0639\u064a\u0629\u060c \u0627\u0644\u062c\u0633\u0631 \u0645\u0646 \u0627\u0644\u062d\u0633\u0627\u0628 \u0644\u0644\u062c\u0628\u0631.' } }
  ],
  pr:[
    { q:'Which of these is an equation, not an expression?', o:['3 + 4 \u00d7 2','2x + 5','3 + 4 = 7','(8 \u2212 2) / 3'], a:2, x:'An equation contains an equals sign stating two things are equal. The others are expressions.' },
    { q:'What does algebra add to arithmetic?', o:['Bigger numbers','Letters that stand for numbers','A faster calculator','Geometry'], a:1, x:'Letters let one rule cover every number at once, which is what makes general statements possible.' },
    { q:'Why does this course start with arithmetic?', o:['Because it is easy','Because later topics depend on it','Because calculators need it','Because it is short'], a:1, x:'Mathematics is cumulative: fractions feed algebra, algebra feeds calculus.' },
    { q:'Which statement is true for all numbers a and b?', o:['a \u2212 b = b \u2212 a','a \u00f7 b = b \u00f7 a','a + b = b + a','a \u2212 b = 0'], a:2, x:'Addition is commutative. Subtraction and division are not: 5 \u2212 3 \u2260 3 \u2212 5.' },
    { q:'The best way to know you have learned a topic is:', o:['Reading the summary twice','Watching the video at 2\u00d7 speed','Doing problems without looking at the solution','Memorising the definitions'], a:2, x:'Producing the steps yourself is the only reliable test of understanding.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l02'] = {
  id:'l02', n:2, mins:10,
  t:{ en:'Addition and Subtraction of Small Numbers', ar:'\u062c\u0645\u0639 \u0648\u0637\u0631\u062d \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u0627\u0644\u0635\u063a\u064a\u0631\u0629' },
  yt:'https://www.youtube.com/watch?v=rV7WjNWHOsI',
  s:{
    en:[
      { h:'Addition as counting on', p:'Adding means combining two quantities. On the number line you start at the first number and move right by the second. 7 + 5 means start at 7 and step 5 places right, landing on 12.' },
      { h:'The number line and negatives', p:'The same picture explains subtraction: 7 \u2212 5 means step 5 places left. It also explains negative results: 3 \u2212 8 steps left past zero and lands on \u22125. A number line turns arithmetic into movement, which makes the rules feel obvious instead of memorised.' },
      { h:'Carrying', p:'In column addition you add digits in the same place value. When a column totals ten or more, you write the ones digit and carry the ten into the next column: 47 + 38 gives 15 in the ones column, so write 5 and carry 1, then 4 + 3 + 1 = 8, giving 85.' },
      { h:'Borrowing', p:'In column subtraction, if the top digit is smaller than the bottom one you borrow one ten from the next column: 52 \u2212 37 becomes 4 tens and 12 ones minus 3 tens and 7 ones, giving 15. Check any subtraction by adding the answer back to the number you subtracted.' }
    ],
    ar:[
      { h:'\u0627\u0644\u062c\u0645\u0639 \u0643\u0639\u062f\u0651 \u0644\u0644\u0623\u0645\u0627\u0645', p:'\u0627\u0644\u062c\u0645\u0639 \u0645\u0639\u0646\u0627\u0647 \u062a\u062c\u0645\u064a\u0639 \u0643\u0645\u064a\u062a\u064a\u0646. \u0639\u0644\u0649 \u062e\u0637 \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u062a\u0628\u062f\u0623 \u0645\u0646 \u0627\u0644\u0639\u062f\u062f \u0627\u0644\u0623\u0648\u0644 \u0648\u062a\u062a\u062d\u0631\u0643 \u064a\u0645\u064a\u0646\u064b\u0627 \u0628\u0645\u0642\u062f\u0627\u0631 \u0627\u0644\u062b\u0627\u0646\u064a. \u0667 + \u0665 \u064a\u0639\u0646\u064a \u0627\u0628\u062f\u0623 \u0645\u0646 \u0667 \u0648\u0627\u062a\u062d\u0631\u0643 \u0665 \u062e\u0637\u0648\u0627\u062a \u064a\u0645\u064a\u0646 \u0648\u062a\u0648\u0635\u0644 \u0661\u0662.' },
      { h:'\u062e\u0637 \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u0648\u0627\u0644\u0633\u0627\u0644\u0628', p:'\u0646\u0641\u0633 \u0627\u0644\u0635\u0648\u0631\u0629 \u062a\u0634\u0631\u062d \u0627\u0644\u0637\u0631\u062d: \u0667 \u2212 \u0665 \u064a\u0639\u0646\u064a \u0665 \u062e\u0637\u0648\u0627\u062a \u0634\u0645\u0627\u0644. \u0648\u062a\u0634\u0631\u062d \u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0644\u0633\u0627\u0644\u0628 \u0643\u0645\u0627\u0646: \u0663 \u2212 \u0668 \u0628\u064a\u062a\u0639\u062f\u0649 \u0627\u0644\u0635\u0641\u0631 \u0648\u064a\u0642\u0641 \u0639\u0646\u062f \u2212\u0665. \u062e\u0637 \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u0628\u064a\u062d\u0648\u0651\u0644 \u0627\u0644\u062d\u0633\u0627\u0628 \u0644\u062d\u0631\u0643\u0629\u060c \u0641\u0627\u0644\u0642\u0648\u0627\u0639\u062f \u062a\u0628\u0642\u0649 \u0628\u062f\u064a\u0647\u064a\u0629 \u0645\u0634 \u0645\u062d\u0641\u0648\u0638\u0629.' },
      { h:'\u0627\u0644\u062a\u0631\u062d\u064a\u0644 (\u0627\u0644\u062d\u0645\u0644)', p:'\u0641\u064a \u0627\u0644\u062c\u0645\u0639 \u0627\u0644\u0639\u0645\u0648\u062f\u064a \u0628\u062a\u062c\u0645\u0639 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0644\u064a \u0641\u064a \u0646\u0641\u0633 \u0627\u0644\u062e\u0627\u0646\u0629. \u0644\u0648 \u0627\u0644\u062e\u0627\u0646\u0629 \u0648\u0635\u0644\u062a \u0661\u0660 \u0623\u0648 \u0623\u0643\u062a\u0631\u060c \u062a\u0643\u062a\u0628 \u062e\u0627\u0646\u0629 \u0627\u0644\u0622\u062d\u0627\u062f \u0648\u062a\u0631\u062d\u0651\u0644 \u0627\u0644\u0639\u0634\u0631\u0629 \u0644\u0644\u062e\u0627\u0646\u0629 \u0627\u0644\u0644\u064a \u0628\u0639\u062f\u0647\u0627: \u0664\u0667 + \u0663\u0668 = \u0661\u0665 \u0641\u064a \u0627\u0644\u0622\u062d\u0627\u062f\u060c \u0641\u062a\u0643\u062a\u0628 \u0665 \u0648\u062a\u0631\u062d\u0651\u0644 \u0661\u060c \u0648\u0628\u0639\u062f\u064a\u0646 \u0664 + \u0663 + \u0661 = \u0668\u060c \u0648\u0627\u0644\u0646\u0627\u062a\u062c \u0668\u0665.' },
      { h:'\u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0641', p:'\u0641\u064a \u0627\u0644\u0637\u0631\u062d \u0627\u0644\u0639\u0645\u0648\u062f\u064a\u060c \u0644\u0648 \u0631\u0642\u0645 \u0641\u0648\u0642 \u0623\u0635\u063a\u0631 \u0645\u0646 \u0627\u0644\u0644\u064a \u062a\u062d\u062a\u0647 \u062a\u0633\u062a\u0644\u0641 \u0639\u0634\u0631\u0629 \u0645\u0646 \u0627\u0644\u062e\u0627\u0646\u0629 \u0627\u0644\u0645\u062c\u0627\u0648\u0631\u0629: \u0665\u0662 \u2212 \u0663\u0667 \u062a\u0628\u0642\u0649 \u0664 \u0639\u0634\u0631\u0627\u062a \u0648\u0661\u0662 \u0622\u062d\u0627\u062f \u0646\u0627\u0642\u0635 \u0663 \u0639\u0634\u0631\u0627\u062a \u0648\u0667 \u0622\u062d\u0627\u062f = \u0661\u0665. \u0648\u0623\u064a \u0637\u0631\u062d \u062a\u062a\u0623\u0643\u062f \u0645\u0646\u0647 \u0628\u0627\u0644\u062c\u0645\u0639: \u0627\u0644\u0646\u0627\u062a\u062c + \u0627\u0644\u0645\u0637\u0631\u0648\u062d = \u0627\u0644\u0623\u0635\u0644.' }
    ]
  },
  defs:[
    { t:'Sum', en:'The result of an addition.', ar:'\u0646\u0627\u062a\u062c \u0627\u0644\u062c\u0645\u0639.' },
    { t:'Difference', en:'The result of a subtraction.', ar:'\u0646\u0627\u062a\u062c \u0627\u0644\u0637\u0631\u062d.' },
    { t:'Carrying', en:'Moving a ten into the next column when a column totals ten or more.', ar:'\u062a\u0631\u062d\u064a\u0644 \u0639\u0634\u0631\u0629 \u0644\u0644\u062e\u0627\u0646\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629.' },
    { t:'Borrowing', en:'Taking a ten from the next column to make a subtraction possible.', ar:'\u0627\u0633\u062a\u0644\u0627\u0641 \u0639\u0634\u0631\u0629 \u0645\u0646 \u0627\u0644\u062e\u0627\u0646\u0629 \u0627\u0644\u0645\u062c\u0627\u0648\u0631\u0629.' },
    { t:'Commutative', en:'Order does not change the result: a + b = b + a. True for addition, false for subtraction.', ar:'\u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0644\u0627 \u064a\u063a\u064a\u0651\u0631 \u0627\u0644\u0646\u0627\u062a\u062c: \u0635\u062d\u064a\u062d \u0644\u0644\u062c\u0645\u0639 \u0648\u063a\u064a\u0631 \u0635\u062d\u064a\u062d \u0644\u0644\u0637\u0631\u062d.' }
  ],
  eqs:[
    { f:'47 + 38 = 85', note:{ en:'Carry 1 from the ones column.', ar:'\u062a\u0631\u062d\u064a\u0644 \u0661 \u0645\u0646 \u062e\u0627\u0646\u0629 \u0627\u0644\u0622\u062d\u0627\u062f.' } },
    { f:'52 \u2212 37 = 15', note:{ en:'Borrow one ten: 12 \u2212 7 = 5, then 4 \u2212 3 = 1.', ar:'\u0627\u0633\u062a\u0644\u0627\u0641 \u0639\u0634\u0631\u0629: \u0661\u0662 \u2212 \u0667 = \u0665 \u062b\u0645 \u0664 \u2212 \u0663 = \u0661.' } },
    { f:'a \u2212 b + b = a', note:{ en:'The check for every subtraction.', ar:'\u0627\u062e\u062a\u0628\u0627\u0631 \u0643\u0644 \u0639\u0645\u0644\u064a\u0629 \u0637\u0631\u062d.' } }
  ],
  pr:[
    { q:'What is 68 + 27?', o:['85','95','811','84'], a:1, x:'8 + 7 = 15, write 5 carry 1; 6 + 2 + 1 = 9, so 95.' },
    { q:'What is 84 \u2212 57?', o:['27','33','37','23'], a:0, x:'Borrow: 14 \u2212 7 = 7; 7 \u2212 5 = 2, giving 27. Check: 27 + 57 = 84.' },
    { q:'What is 3 \u2212 11?', o:['8','\u22128','\u221214','14'], a:1, x:'Start at 3 and move 11 places left, past zero, landing on \u22128.' },
    { q:'Which property fails for subtraction?', o:['Associativity','Commutativity','Neither','Both'], a:1, x:'5 \u2212 3 \u2260 3 \u2212 5, so subtraction is not commutative. (It is not associative either, but commutativity is the standard example.)' },
    { q:'A shop had 250 items and sold 187. How many are left?', o:['63','73','53','137'], a:0, x:'250 \u2212 187 = 63. Check: 63 + 187 = 250.' }
  ]
};
