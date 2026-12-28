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

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l03'] = {
  id:'l03', n:3, mins:11,
  t:{ en:'Multiplication and Division of Small Numbers', ar:'\u0636\u0631\u0628 \u0648\u0642\u0633\u0645\u0629 \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u0627\u0644\u0635\u063a\u064a\u0631\u0629' },
  yt:'https://www.youtube.com/watch?v=fr04p6Ar9ic',
  s:{
    en:[
      { h:'Multiplication is fast addition', p:'3 \u00d7 4 means four groups of 3, or 3 added four times: 3 + 3 + 3 + 3 = 12. The multiplication table is just this repeated addition, memorised so you do not have to count every time.' },
      { h:'Division undoes multiplication', p:'12 \u00f7 4 asks how many groups of 4 fit into 12. The answer is 3 because 4 \u00d7 3 = 12. Every division question can be checked by multiplying back, which is why the two operations are learned together.' },
      { h:'Remainders', p:'Division does not always come out exact. 13 \u00f7 4 gives 3 groups of 4 with 1 left over: 13 = 4 \u00d7 3 + 1. The leftover is the remainder, and it must always be smaller than the divisor.' },
      { h:'Zero and one', p:'Multiplying by 1 leaves a number unchanged, and multiplying by 0 always gives 0. You cannot divide by 0: asking how many groups of 0 fit into 5 has no answer, because any number of zero groups still adds to 0.' }
    ],
    ar:[
      { h:'\u0627\u0644\u0636\u0631\u0628 \u062c\u0645\u0639 \u0633\u0631\u064a\u0639', p:'\u0663 \u00d7 \u0664 \u0645\u0639\u0646\u0627\u0647\u0627 \u0623\u0631\u0628\u0639 \u0645\u062c\u0645\u0648\u0639\u0627\u062a \u0645\u0646 \u0663\u060c \u0623\u0648 \u0663 \u0645\u0636\u0627\u0641\u0629 \u0623\u0631\u0628\u0639 \u0645\u0631\u0627\u062a: \u0663+\u0663+\u0663+\u0663 = \u0661\u0662. \u062c\u062f\u0648\u0644 \u0627\u0644\u0636\u0631\u0628 \u0647\u0648 \u0646\u0641\u0633 \u0627\u0644\u062c\u0645\u0639 \u0627\u0644\u0645\u062a\u0643\u0631\u0631\u060c \u0628\u0633 \u0645\u062d\u0641\u0648\u0638 \u0639\u0634\u0627\u0646 \u0645\u0634 \u062a\u0639\u062f \u0643\u0644 \u0645\u0631\u0629.' },
      { h:'\u0627\u0644\u0642\u0633\u0645\u0629 \u0639\u0643\u0633 \u0627\u0644\u0636\u0631\u0628', p:'\u0661\u0662 \u00f7 \u0664 \u0628\u064a\u0633\u0623\u0644: \u0643\u0627\u0645 \u0645\u062c\u0645\u0648\u0639\u0629 \u0645\u0646 \u0664 \u062a\u062f\u062e\u0644 \u0641\u064a \u0661\u0662\u061f \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0663 \u0644\u0623\u0646 \u0664 \u00d7 \u0663 = \u0661\u0662. \u0623\u064a \u0642\u0633\u0645\u0629 \u062a\u062a\u0623\u0643\u062f \u0645\u0646\u0647\u0627 \u0628\u0627\u0644\u0636\u0631\u0628\u060c \u0648\u0639\u0634\u0627\u0646 \u0643\u062f\u0647 \u0627\u0644\u0639\u0645\u0644\u064a\u062a\u064a\u0646 \u0628\u064a\u062a\u0639\u0644\u0645\u0648\u0627 \u0645\u0639 \u0628\u0639\u0636.' },
      { h:'\u0627\u0644\u0628\u0627\u0642\u064a', p:'\u0627\u0644\u0642\u0633\u0645\u0629 \u0645\u0634 \u062f\u0627\u064a\u0645\u064b\u0627 \u0628\u062a\u0637\u0644\u0639 \u0628\u0627\u0644\u0638\u0628\u0637. \u0661\u0663 \u00f7 \u0664 \u0628\u062a\u062f\u064a \u0663 \u0645\u062c\u0645\u0648\u0639\u0627\u062a \u0645\u0646 \u0664 \u0648\u0641\u0627\u0636\u0644 \u0661: \u0661\u0663 = \u0664 \u00d7 \u0663 + \u0661. \u0627\u0644\u0628\u0627\u0642\u064a \u0644\u0627\u0632\u0645 \u064a\u0643\u0648\u0646 \u0623\u0635\u063a\u0631 \u0645\u0646 \u0627\u0644\u0645\u0642\u0633\u0648\u0645 \u0639\u0644\u064a\u0647 \u062f\u0627\u064a\u0645\u064b\u0627.' },
      { h:'\u0627\u0644\u0635\u0641\u0631 \u0648\u0627\u0644\u0648\u0627\u062d\u062f', p:'\u0627\u0644\u0636\u0631\u0628 \u0641\u064a \u0661 \u0645\u0628\u064a\u063a\u064a\u0651\u0631\u0634 \u0627\u0644\u0639\u062f\u062f\u060c \u0648\u0627\u0644\u0636\u0631\u0628 \u0641\u064a \u0660 \u0628\u064a\u062f\u064a \u0660 \u062f\u0627\u064a\u0645\u064b\u0627. \u0648\u0627\u0644\u0642\u0633\u0645\u0629 \u0639\u0644\u0649 \u0660 \u0645\u0645\u0646\u0648\u0639\u0629: \u0643\u0627\u0645 \u0645\u062c\u0645\u0648\u0639\u0629 \u0645\u0646 \u0635\u0641\u0631 \u062a\u062f\u062e\u0644 \u0641\u064a \u0665\u061f \u0645\u0641\u064a\u0634 \u0625\u062c\u0627\u0628\u0629\u060c \u0644\u0623\u0646 \u0623\u064a \u0639\u062f\u062f \u0645\u0646 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0627\u062a \u0627\u0644\u0635\u0641\u0631\u064a\u0629 \u0628\u064a\u062c\u0645\u0639 \u0635\u0641\u0631.' }
    ]
  },
  defs:[
    { t:'Product', en:'The result of a multiplication.', ar:'\u0646\u0627\u062a\u062c \u0627\u0644\u0636\u0631\u0628.' },
    { t:'Quotient', en:'The result of a division.', ar:'\u0646\u0627\u062a\u062c \u0627\u0644\u0642\u0633\u0645\u0629.' },
    { t:'Remainder', en:'What is left over after dividing; always less than the divisor.', ar:'\u0627\u0644\u0641\u0627\u0636\u0644 \u0628\u0639\u062f \u0627\u0644\u0642\u0633\u0645\u0629\u060c \u0648\u0623\u0635\u063a\u0631 \u0645\u0646 \u0627\u0644\u0645\u0642\u0633\u0648\u0645 \u0639\u0644\u064a\u0647.' },
    { t:'Factor', en:'A number that divides another exactly.', ar:'\u0639\u062f\u062f \u064a\u0642\u0633\u0645 \u0639\u062f\u062f\u064b\u0627 \u0622\u062e\u0631 \u0628\u062f\u0648\u0646 \u0628\u0627\u0642\u064a.' },
    { t:'Inverse operations', en:'Multiplication and division undo each other.', ar:'\u0627\u0644\u0636\u0631\u0628 \u0648\u0627\u0644\u0642\u0633\u0645\u0629 \u064a\u0644\u063a\u064a\u0627\u0646 \u0628\u0639\u0636\u0647\u0645\u0627.' }
  ],
  eqs:[
    { f:'a \u00d7 b = b \u00d7 a', note:{ en:'Order does not matter in multiplication.', ar:'\u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0644\u0627 \u064a\u0647\u0645 \u0641\u064a \u0627\u0644\u0636\u0631\u0628.' } },
    { f:'13 = 4 \u00d7 3 + 1', note:{ en:'Dividend = divisor \u00d7 quotient + remainder.', ar:'\u0627\u0644\u0645\u0642\u0633\u0648\u0645 = \u0627\u0644\u0645\u0642\u0633\u0648\u0645 \u0639\u0644\u064a\u0647 \u00d7 \u0627\u0644\u0646\u0627\u062a\u062c + \u0627\u0644\u0628\u0627\u0642\u064a.' } },
    { f:'a \u00f7 b = c  \u27fa  b \u00d7 c = a', note:{ en:'Use this to check every division.', ar:'\u0627\u0633\u062a\u062e\u062f\u0645\u0647\u0627 \u0644\u0644\u062a\u062d\u0642\u0642 \u0645\u0646 \u0623\u064a \u0642\u0633\u0645\u0629.' } }
  ],
  pr:[
    { q:'What is 7 \u00d7 8?', o:['48','54','56','64'], a:2, x:'7 \u00d7 8 = 56. Remember 7 \u00d7 8 = 7 \u00d7 4 \u00d7 2 = 28 \u00d7 2 = 56.' },
    { q:'What is 45 \u00f7 6?', o:['7 remainder 3','6 remainder 9','7 remainder 5','8 remainder 1'], a:0, x:'6 \u00d7 7 = 42, and 45 \u2212 42 = 3, so the answer is 7 remainder 3.' },
    { q:'Which division is impossible?', o:['0 \u00f7 5','5 \u00f7 0','0 \u00f7 0.5','5 \u00f7 1'], a:1, x:'Division by zero is undefined; 0 \u00f7 5 is simply 0.' },
    { q:'A box holds 12 pens. How many boxes for 80 pens?', o:['6 boxes with 8 left','7 boxes with 4 left','7 boxes with 8 left','8 boxes'], a:1, x:'80 = 12 \u00d7 6 + 8, so 6 full boxes and 8 left over, needing a 7th box: 7 boxes with 4 spare places.' },
    { q:'What is 9 \u00d7 0 + 4?', o:['4','0','13','36'], a:0, x:'9 \u00d7 0 = 0, then 0 + 4 = 4. Multiplication happens before addition.' }
  ]
};
