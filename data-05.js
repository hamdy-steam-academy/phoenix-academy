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
PX.lectures['b01'] = {
  id:'b01', n:'B1', mins:11,
  t:{ en:"Carbon... SO SIMPLE", ar:"\u0627\u0644\u0643\u0631\u0628\u0648\u0646: \u0623\u0633\u0627\u0633 \u0627\u0644\u062d\u064a\u0627\u0629" },
  yt:'https://www.youtube.com/watch?v=QnQe0xW_JY4',
  s:{
    en:[{ h:"Four bonds, endless shapes", p:"Carbon has four valence electrons, so it forms four covalent bonds and can bond to other carbons. That gives chains, branches and rings, which is why carbon chemistry covers millions of compounds." },
      { h:"The building blocks", p:"Living things are built from four groups of carbon compounds: carbohydrates for energy, lipids for membranes and storage, proteins for structure and catalysis, and nucleic acids for information." },
      { h:"Carbon in the environment", p:"Carbon cycles between the atmosphere, living things, oceans and rocks. Photosynthesis takes carbon dioxide in and respiration and burning release it, so the amount in the atmosphere depends on the balance of those flows." }],
    ar:[{ h:"\u0623\u0631\u0628\u0639 \u0631\u0648\u0627\u0628\u0637 \u0648\u0623\u0634\u0643\u0627\u0644 \u0644\u0627 \u062a\u0646\u062a\u0647\u064a", p:"\u0627\u0644\u0643\u0631\u0628\u0648\u0646 \u0639\u0646\u062f\u0647 \u0623\u0631\u0628\u0639 \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u0627\u062a \u062a\u0643\u0627\u0641\u0624 \u0641\u0628\u064a\u0643\u0648\u0651\u0646 \u0623\u0631\u0628\u0639 \u0631\u0648\u0627\u0628\u0637 \u062a\u0633\u0627\u0647\u0645\u064a\u0629 \u0648\u064a\u0642\u062f\u0631 \u064a\u062a\u0631\u0627\u0628\u0637 \u0645\u0639 \u0643\u0631\u0628\u0648\u0646 \u062a\u0627\u0646\u064a. \u0648\u062f\u0647 \u0628\u064a\u062f\u064a \u0633\u0644\u0627\u0633\u0644 \u0648\u062a\u0641\u0631\u0639\u0627\u062a \u0648\u062d\u0644\u0642\u0627\u062a\u060c \u0648\u0639\u0634\u0627\u0646 \u0643\u062f\u0647 \u0643\u064a\u0645\u064a\u0627\u0621 \u0627\u0644\u0643\u0631\u0628\u0648\u0646 \u0641\u064a\u0647\u0627 \u0645\u0644\u0627\u064a\u064a\u0646 \u0627\u0644\u0645\u0631\u0643\u0628\u0627\u062a." },
      { h:"\u0648\u062d\u062f\u0627\u062a \u0627\u0644\u0628\u0646\u0627\u0621", p:"\u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062a \u0627\u0644\u062d\u064a\u0629 \u0645\u0628\u0646\u064a\u0629 \u0645\u0646 \u0623\u0631\u0628\u0639 \u0645\u062c\u0645\u0648\u0639\u0627\u062a: \u0627\u0644\u0643\u0631\u0628\u0648\u0647\u064a\u062f\u0631\u0627\u062a \u0644\u0644\u0637\u0627\u0642\u0629\u060c \u0648\u0627\u0644\u062f\u0647\u0648\u0646 \u0644\u0644\u0623\u063a\u0634\u064a\u0629 \u0648\u0627\u0644\u062a\u062e\u0632\u064a\u0646\u060c \u0648\u0627\u0644\u0628\u0631\u0648\u062a\u064a\u0646\u0627\u062a \u0644\u0644\u0628\u0646\u0627\u0621 \u0648\u0627\u0644\u062a\u062d\u0641\u064a\u0632\u060c \u0648\u0627\u0644\u0623\u062d\u0645\u0627\u0636 \u0627\u0644\u0646\u0648\u0648\u064a\u0629 \u0644\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062a." },
      { h:"\u0627\u0644\u0643\u0631\u0628\u0648\u0646 \u0641\u064a \u0627\u0644\u0628\u064a\u0626\u0629", p:"\u0627\u0644\u0643\u0631\u0628\u0648\u0646 \u0628\u064a\u062f\u0648\u0631 \u0628\u064a\u0646 \u0627\u0644\u063a\u0644\u0627\u0641 \u0627\u0644\u062c\u0648\u064a \u0648\u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062a \u0648\u0627\u0644\u0645\u062d\u064a\u0637\u0627\u062a \u0648\u0627\u0644\u0635\u062e\u0648\u0631. \u0648\u0627\u0644\u0628\u0646\u0627\u0621 \u0627\u0644\u0636\u0648\u0626\u064a \u0628\u064a\u0627\u062e\u062f\u0647 \u0648\u0627\u0644\u062a\u0646\u0641\u0633 \u0648\u0627\u0644\u062d\u0631\u0642 \u0628\u064a\u0631\u062c\u0651\u0639\u0648\u0647\u060c \u0641\u0643\u0645\u064a\u062a\u0647 \u0641\u064a \u0627\u0644\u062c\u0648 \u0628\u062a\u0639\u062a\u0645\u062f \u0639\u0644\u0649 \u062a\u0648\u0627\u0632\u0646 \u0627\u0644\u062a\u062f\u0641\u0642\u0627\u062a \u062f\u064a." }]
  },
  defs:[{ t:"Covalent bond", ar:"\u0631\u0627\u0628\u0637\u0629 \u062a\u0633\u0627\u0647\u0645\u064a\u0629", en:"A bond formed by sharing a pair of electrons." },
    { t:"Organic compound", ar:"\u0645\u0631\u0643\u0628 \u0639\u0636\u0648\u064a", en:"A carbon-based compound, usually with hydrogen." },
    { t:"Carbohydrate", ar:"\u0643\u0631\u0628\u0648\u0647\u064a\u062f\u0631\u0627\u062a", en:"A carbon compound used mainly for energy, such as glucose." },
    { t:"Carbon cycle", ar:"\u062f\u0648\u0631\u0629 \u0627\u0644\u0643\u0631\u0628\u0648\u0646", en:"The movement of carbon between atmosphere, life, oceans and rocks." }],
  eqs:[{ f:"6 CO2 + 6 H2O -> C6H12O6 + 6 O2", note:{ ar:"\u0627\u0644\u0628\u0646\u0627\u0621 \u0627\u0644\u0636\u0648\u0626\u064a \u0628\u064a\u062b\u0628\u062a \u0627\u0644\u0643\u0631\u0628\u0648\u0646." } },
    { f:"C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O", note:{ ar:"\u0627\u0644\u062a\u0646\u0641\u0633 \u0628\u064a\u062d\u0631\u0631 \u0627\u0644\u0637\u0627\u0642\u0629." } }],
  pr:[{ q:"Carbon forms how many covalent bonds?", o:["1", "2", "3", "4"], a:3, x:"Four valence electrons give four bonds." },
    { q:"Which group of molecules stores genetic information?", o:["carbohydrates", "lipids", "nucleic acids", "proteins"], a:2, x:"DNA and RNA carry the information." },
    { q:"Photosynthesis does what to carbon dioxide?", o:["removes it from the atmosphere", "converts it to nitrogen", "releases it", "nothing"], a:0, x:"It fixes carbon into glucose." }]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['b02'] = {
  id:'b02', n:'B2', mins:11,
  t:{ en:"Water - Liquid Awesome", ar:"\u0627\u0644\u0645\u0627\u0621: \u0633\u0627\u0626\u0644 \u0645\u062f\u0647\u0634" },
  yt:'https://www.youtube.com/watch?v=HVT3Y3_gHGg',
  s:{
    en:[{ h:"A polar molecule", p:"Water is bent and polar, so it forms hydrogen bonds with its neighbours. Those bonds explain its unusually high boiling point, its high heat capacity and its ability to dissolve ions." },
      { h:"Cohesion and adhesion", p:"Water molecules stick to each other (cohesion) and to other surfaces (adhesion). Together they let water climb narrow tubes, which is how plants move water from root to leaf." },
      { h:"Water in cells", p:"Because water is a solvent and resists temperature change, it buffers cells against sudden heat. Ice floating is also a consequence of hydrogen bonding, and it lets life survive under frozen surfaces." }],
    ar:[{ h:"\u062c\u0632\u064a\u0621 \u0642\u0637\u0628\u064a", p:"\u0627\u0644\u0645\u0627\u0621 \u0645\u0646\u062d\u0646\u064a \u0648\u0642\u0637\u0628\u064a\u060c \u0641\u0628\u064a\u0639\u0645\u0644 \u0631\u0648\u0627\u0628\u0637 \u0647\u064a\u062f\u0631\u0648\u062c\u064a\u0646\u064a\u0629 \u0645\u0639 \u062c\u064a\u0631\u0627\u0646\u0647. \u0648\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u062f\u064a \u0628\u062a\u0641\u0633\u0651\u0631 \u0646\u0642\u0637\u0629 \u063a\u0644\u064a\u0627\u0646\u0647 \u0627\u0644\u0639\u0627\u0644\u064a\u0629 \u0648\u062d\u0631\u0627\u0631\u062a\u0647 \u0627\u0644\u0646\u0648\u0639\u064a\u0629 \u0627\u0644\u0643\u0628\u064a\u0631\u0629 \u0648\u0642\u062f\u0631\u062a\u0647 \u0639\u0644\u0649 \u0625\u0630\u0627\u0628\u0629 \u0627\u0644\u0623\u064a\u0648\u0646\u0627\u062a." },
      { h:"\u0627\u0644\u062a\u0645\u0627\u0633\u0643 \u0648\u0627\u0644\u0627\u0644\u062a\u0635\u0627\u0642", p:"\u062c\u0632\u064a\u0626\u0627\u062a \u0627\u0644\u0645\u0627\u0621 \u0628\u062a\u062a\u0645\u0633\u0643 \u0628\u0628\u0639\u0636\u0647\u0627 (\u062a\u0645\u0627\u0633\u0643) \u0648\u0628\u0627\u0644\u0623\u0633\u0637\u062d \u0627\u0644\u062a\u0627\u0646\u064a\u0629 (\u0627\u0644\u062a\u0635\u0627\u0642). \u0648\u0627\u0644\u0627\u062a\u0646\u064a\u0646 \u0645\u0639 \u0628\u0639\u0636 \u0628\u064a\u062e\u0644\u0648\u0627 \u0627\u0644\u0645\u0627\u0621 \u064a\u0637\u0644\u0639 \u0641\u064a \u0623\u0646\u0627\u0628\u064a\u0628 \u0636\u064a\u0642\u0629\u060c \u0648\u062f\u0647 \u0625\u0632\u0627\u064a \u0627\u0644\u0646\u0628\u0627\u062a \u0628\u064a\u0646\u0642\u0644 \u0627\u0644\u0645\u0627\u0621 \u0645\u0646 \u0627\u0644\u062c\u0630\u0631 \u0644\u0644\u0648\u0631\u0642\u0629." },
      { h:"\u0627\u0644\u0645\u0627\u0621 \u0641\u064a \u0627\u0644\u062e\u0644\u0627\u064a\u0627", p:"\u0644\u0623\u0646 \u0627\u0644\u0645\u0627\u0621 \u0645\u0630\u064a\u0628 \u0648\u0645\u0642\u0627\u0648\u0645 \u0644\u062a\u063a\u064a\u0651\u0631 \u0627\u0644\u062d\u0631\u0627\u0631\u0629\u060c \u0641\u0647\u0648 \u0628\u064a\u062d\u0645\u064a \u0627\u0644\u062e\u0644\u0627\u064a\u0627 \u0645\u0646 \u0627\u0644\u062a\u0633\u062e\u064a\u0646 \u0627\u0644\u0645\u0641\u0627\u062c\u0626. \u0648\u0637\u0641\u0648 \u0627\u0644\u062c\u0644\u064a\u062f \u0646\u062a\u064a\u062c\u0629 \u0644\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0647\u064a\u062f\u0631\u0648\u062c\u064a\u0646\u064a\u0629\u060c \u0648\u0628\u064a\u0633\u0645\u062d \u0628\u0627\u0644\u062d\u064a\u0627\u0629 \u062a\u062d\u062a \u0627\u0644\u0623\u0633\u0637\u062d \u0627\u0644\u0645\u062a\u062c\u0645\u062f\u0629." }]
  },
  defs:[{ t:"Hydrogen bond", ar:"\u0631\u0627\u0628\u0637\u0629 \u0647\u064a\u062f\u0631\u0648\u062c\u064a\u0646\u064a\u0629", en:"A weak attraction between a hydrogen bonded to O or N and another atom." },
    { t:"Cohesion", ar:"\u062a\u0645\u0627\u0633\u0643", en:"Attraction between molecules of the same substance." },
    { t:"Adhesion", ar:"\u0627\u0644\u062a\u0635\u0627\u0642", en:"Attraction between molecules of different substances." },
    { t:"Specific heat capacity", ar:"\u0627\u0644\u062d\u0631\u0627\u0631\u0629 \u0627\u0644\u0646\u0648\u0639\u064a\u0629", en:"The energy needed to raise 1 g of a substance by 1 C." }],
  eqs:[{ f:"water: high specific heat (4.18 J/g C)", note:{ ar:"\u0627\u0644\u0645\u0627\u0621 \u0628\u064a\u0642\u0627\u0648\u0645 \u062a\u063a\u064a\u0651\u0631 \u0627\u0644\u062d\u0631\u0627\u0631\u0629." } },
    { f:"cohesion + adhesion -> capillary action", note:{ ar:"\u0627\u0644\u062a\u0645\u0627\u0633\u0643 \u0648\u0627\u0644\u0627\u0644\u062a\u0635\u0627\u0642 \u0628\u064a\u0631\u0641\u0639\u0648\u0627 \u0627\u0644\u0645\u0627\u0621 \u0641\u064a \u0627\u0644\u0623\u0646\u0627\u0628\u064a\u0628." } }],
  pr:[{ q:"Water has a high boiling point because of:", o:["its small size", "its low mass", "ionic bonds", "hydrogen bonds"], a:3, x:"Hydrogen bonds need a lot of energy to break." },
    { q:"Water climbing a narrow tube is due to:", o:["cohesion and adhesion", "freezing", "gravity", "evaporation only"], a:0, x:"Both forces act together." },
    { q:"Ice floats because:", o:["it has no bonds", "it is heavier", "it dissolves in water", "its hydrogen bonds hold molecules further apart"], a:3, x:"The lattice in ice is less dense than liquid water." }]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['b03'] = {
  id:'b03', n:'B3', mins:11,
  t:{ en:"Biological Molecules - You Are What You Eat", ar:"\u0627\u0644\u062c\u0632\u064a\u0626\u0627\u062a \u0627\u0644\u062d\u064a\u0648\u064a\u0629" },
  yt:'https://www.youtube.com/watch?v=H8WJ2KENlK0',
  s:{
    en:[{ h:"Four families", p:"Carbohydrates, lipids, proteins and nucleic acids are built from smaller units joined by condensation reactions, which release water. Breaking them apart is hydrolysis, which adds water." },
      { h:"What each family does", p:"Carbohydrates are quick energy and structure, lipids store energy and form membranes, proteins do almost every job in the cell, and nucleic acids store and copy information." },
      { h:"Shape follows function", p:"A protein works only when it folds into the right shape, and that shape comes from its sequence of amino acids. Heat or the wrong pH changes the shape and the protein stops working, which is why enzymes are so sensitive." }],
    ar:[{ h:"\u0623\u0631\u0628\u0639 \u0639\u0627\u0626\u0644\u0627\u062a", p:"\u0627\u0644\u0643\u0631\u0628\u0648\u0647\u064a\u062f\u0631\u0627\u062a \u0648\u0627\u0644\u062f\u0647\u0648\u0646 \u0648\u0627\u0644\u0628\u0631\u0648\u062a\u064a\u0646\u0627\u062a \u0648\u0627\u0644\u0623\u062d\u0645\u0627\u0636 \u0627\u0644\u0646\u0648\u0648\u064a\u0629 \u0645\u0628\u0646\u064a\u0629 \u0645\u0646 \u0648\u062d\u062f\u0627\u062a \u0623\u0635\u063a\u0631 \u0628\u062a\u062a\u0631\u0627\u0628\u0637 \u0628\u062a\u0641\u0627\u0639\u0644\u0627\u062a \u062a\u0643\u0627\u062b\u0641 \u0628\u062a\u0637\u0644\u0642 \u0645\u0627\u0621. \u0648\u062a\u0641\u0643\u064a\u0643\u0647\u0627 \u062a\u062d\u0644\u0644 \u0645\u0627\u0626\u064a \u0628\u064a\u0636\u064a\u0641 \u0645\u0627\u0621." },
      { h:"\u0643\u0644 \u0639\u0627\u0626\u0644\u0629 \u0628\u062a\u0639\u0645\u0644 \u0625\u064a\u0647", p:"\u0627\u0644\u0643\u0631\u0628\u0648\u0647\u064a\u062f\u0631\u0627\u062a \u0637\u0627\u0642\u0629 \u0633\u0631\u064a\u0639\u0629 \u0648\u0628\u0646\u0627\u0621\u060c \u0648\u0627\u0644\u062f\u0647\u0648\u0646 \u062a\u062e\u0632\u064a\u0646 \u0637\u0627\u0642\u0629 \u0648\u0623\u063a\u0634\u064a\u0629\u060c \u0648\u0627\u0644\u0628\u0631\u0648\u062a\u064a\u0646\u0627\u062a \u0628\u062a\u0639\u0645\u0644 \u062a\u0642\u0631\u064a\u0628\u064b\u0627 \u0643\u0644 \u0648\u0638\u0627\u0626\u0641 \u0627\u0644\u062e\u0644\u064a\u0629\u060c \u0648\u0627\u0644\u0623\u062d\u0645\u0627\u0636 \u0627\u0644\u0646\u0648\u0648\u064a\u0629 \u0628\u062a\u062e\u0632\u0646 \u0648\u062a\u0646\u0633\u062e \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062a." },
      { h:"\u0627\u0644\u0634\u0643\u0644 \u0628\u064a\u062a\u0628\u0639 \u0627\u0644\u0648\u0638\u064a\u0641\u0629", p:"\u0627\u0644\u0628\u0631\u0648\u062a\u064a\u0646 \u0628\u064a\u0634\u062a\u063a\u0644 \u0644\u0645\u0627 \u0628\u064a\u062a\u0637\u0628\u0642 \u0628\u0627\u0644\u0634\u0643\u0644 \u0627\u0644\u0635\u062d\u060c \u0648\u0627\u0644\u0634\u0643\u0644 \u062f\u0647 \u062c\u0627\u064a \u0645\u0646 \u062a\u062a\u0627\u0628\u0639 \u0627\u0644\u0623\u062d\u0645\u0627\u0636 \u0627\u0644\u0623\u0645\u064a\u0646\u064a\u0629. \u0648\u0627\u0644\u062d\u0631\u0627\u0631\u0629 \u0623\u0648 pH \u0627\u0644\u063a\u0644\u0637 \u0628\u064a\u063a\u064a\u0651\u0631\u0648\u0627 \u0627\u0644\u0634\u0643\u0644 \u0641\u0627\u0644\u0628\u0631\u0648\u062a\u064a\u0646 \u0628\u064a\u0628\u0637\u0644 \u064a\u0634\u062a\u063a\u0644\u060c \u0648\u0639\u0634\u0627\u0646 \u0643\u062f\u0647 \u0627\u0644\u0625\u0646\u0632\u064a\u0645\u0627\u062a \u062d\u0633\u0627\u0633\u0629." }]
  },
  defs:[{ t:"Monomer", ar:"\u0645\u0648\u0646\u0648\u0645\u0631", en:"A small unit that joins to form a polymer." },
    { t:"Condensation reaction", ar:"\u062a\u0641\u0627\u0639\u0644 \u062a\u0643\u0627\u062b\u0641", en:"A joining reaction that releases a small molecule such as water." },
    { t:"Enzyme", ar:"\u0625\u0646\u0632\u064a\u0645", en:"A protein that catalyses a biochemical reaction." },
    { t:"Denaturation", ar:"\u0641\u0642\u062f\u0627\u0646 \u0627\u0644\u0628\u0646\u064a\u0629", en:"Loss of a protein shape and function by heat or pH change." }],
  eqs:[{ f:"amino acids -> protein + water", note:{ ar:"\u062a\u0643\u0627\u062b\u0641 \u0627\u0644\u0623\u062d\u0645\u0627\u0636 \u0627\u0644\u0623\u0645\u064a\u0646\u064a\u0629." } },
    { f:"glucose + glucose -> maltose + water", note:{ ar:"\u0645\u062b\u0627\u0644 \u0639\u0644\u0649 \u062a\u0643\u0648\u064a\u0646 \u0633\u0643\u0631 \u062b\u0646\u0627\u0626\u064a." } }],
  pr:[{ q:"Proteins are made of:", o:["fatty acids", "monosaccharides", "amino acids", "nucleotides"], a:2, x:"Amino acids are the monomers of proteins." },
    { q:"A reaction that releases water when joining units is:", o:["hydrolysis", "oxidation", "neutralisation", "condensation"], a:3, x:"Condensation joins and releases water." },
    { q:"Heating an enzyme usually:", o:["turns it into DNA", "has no effect", "makes it work faster forever", "changes its shape and stops its action"], a:3, x:"Heat denatures the protein." }]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['b04'] = {
  id:'b04', n:'B4', mins:11,
  t:{ en:"Eukaryopolis - The City of Animal Cells", ar:"\u0627\u0644\u062e\u0644\u064a\u0629 \u0627\u0644\u062d\u064a\u0648\u0627\u0646\u064a\u0629" },
  yt:'https://www.youtube.com/watch?v=cj8dDTHGJBY',
  s:{
    en:[{ h:"A cell with compartments", p:"A eukaryotic cell has a nucleus and membrane-bound organelles, so different jobs happen in separate spaces. That separation is what makes a large complex cell possible." },
      { h:"Who does what", p:"The nucleus holds DNA, mitochondria release energy, ribosomes build proteins, the endoplasmic reticulum and Golgi process and ship them, and lysosomes break down waste." },
      { h:"Why size matters", p:"A cell cannot grow indefinitely: as it grows, its volume rises faster than its surface area, so exchange through the membrane cannot keep up. Staying small or dividing keeps the ratio workable." }],
    ar:[{ h:"\u062e\u0644\u064a\u0629 \u0628\u0623\u0642\u0633\u0627\u0645", p:"\u0627\u0644\u062e\u0644\u064a\u0629 \u062d\u0642\u064a\u0642\u064a\u0629 \u0627\u0644\u0646\u0648\u0627\u0629 \u0641\u064a\u0647\u0627 \u0646\u0648\u0627\u0629 \u0648\u0639\u0636\u064a\u0627\u062a \u0645\u062d\u0627\u0637\u0629 \u0628\u0623\u063a\u0634\u064a\u0629\u060c \u0641\u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u062e\u062a\u0644\u0641\u0629 \u0628\u062a\u062d\u0635\u0644 \u0641\u064a \u0623\u0645\u0627\u0643\u0646 \u0645\u0646\u0641\u0635\u0644\u0629. \u0648\u0627\u0644\u0641\u0635\u0644 \u062f\u0647 \u0647\u0648 \u0627\u0644\u0644\u064a \u0628\u064a\u062e\u0644\u064a \u062e\u0644\u064a\u0629 \u0643\u0628\u064a\u0631\u0629 \u0645\u0639\u0642\u062f\u0629 \u0645\u0645\u0643\u0646\u0629." },
      { h:"\u0645\u064a\u0646 \u0628\u064a\u0639\u0645\u0644 \u0625\u064a\u0647", p:"\u0627\u0644\u0646\u0648\u0627\u0629 \u0641\u064a\u0647\u0627 DNA\u060c \u0648\u0627\u0644\u0645\u064a\u062a\u0648\u0643\u0648\u0646\u062f\u0631\u064a\u0627 \u0628\u062a\u0637\u0644\u0642 \u0627\u0644\u0637\u0627\u0642\u0629\u060c \u0648\u0627\u0644\u0631\u064a\u0628\u0648\u0633\u0648\u0645\u0627\u062a \u0628\u062a\u0628\u0646\u064a \u0627\u0644\u0628\u0631\u0648\u062a\u064a\u0646\u0627\u062a\u060c \u0648\u0627\u0644\u0634\u0628\u0643\u0629 \u0627\u0644\u0625\u0646\u062f\u0648\u0628\u0644\u0627\u0632\u0645\u064a\u0629 \u0648\u062c\u0647\u0627\u0632 \u062c\u0648\u0644\u062c\u064a \u0628\u064a\u0635\u0646\u0639\u0648\u0627 \u0648\u064a\u0634\u062d\u0646\u0648\u0627\u060c \u0648\u0627\u0644\u0644\u064a\u0633\u0648\u0633\u0648\u0645\u0627\u062a \u0628\u062a\u0641\u0643\u0643 \u0627\u0644\u0645\u062e\u0644\u0641\u0627\u062a." },
      { h:"\u0644\u064a\u0647 \u0627\u0644\u062d\u062c\u0645 \u0645\u0647\u0645", p:"\u0627\u0644\u062e\u0644\u064a\u0629 \u0645\u0634 \u0628\u062a\u0643\u0628\u0631 \u0628\u0644\u0627 \u0646\u0647\u0627\u064a\u0629: \u0644\u0645\u0627 \u062a\u0643\u0628\u0631 \u0627\u0644\u062d\u062c\u0645 \u0628\u064a\u0632\u064a\u062f \u0623\u0633\u0631\u0639 \u0645\u0646 \u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0633\u0637\u062d\u060c \u0641\u0627\u0644\u062a\u0628\u0627\u062f\u0644 \u0639\u0628\u0631 \u0627\u0644\u063a\u0634\u0627\u0621 \u0645\u0634 \u0628\u064a\u0644\u062d\u0642. \u0648\u0627\u0644\u0628\u0642\u0627\u0621 \u0635\u063a\u064a\u0631\u0629 \u0623\u0648 \u0627\u0644\u0627\u0646\u0642\u0633\u0627\u0645 \u0628\u064a\u062d\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u0646\u0633\u0628\u0629." }]
  },
  defs:[{ t:"Organelle", ar:"\u0639\u0636\u064a\u0629", en:"A specialised structure inside a eukaryotic cell." },
    { t:"Mitochondrion", ar:"\u0645\u064a\u062a\u0648\u0643\u0648\u0646\u062f\u0631\u064a\u0627", en:"The organelle where aerobic respiration releases energy." },
    { t:"Ribosome", ar:"\u0631\u064a\u0628\u0648\u0633\u0648\u0645", en:"The structure that builds proteins." },
    { t:"Surface area to volume ratio", ar:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0633\u0637\u062d \u0625\u0644\u0649 \u0627\u0644\u062d\u062c\u0645", en:"A measure that limits how large a cell can grow." }],
  eqs:[{ f:"surface area / volume falls as size rises", note:{ ar:"\u0627\u0644\u0646\u0633\u0628\u0629 \u0628\u062a\u0642\u0644 \u0645\u0639 \u0627\u0644\u0643\u0628\u0631 \u0641\u062a\u0628\u0627\u062f\u0644 \u0627\u0644\u0645\u0648\u0627\u062f \u0628\u064a\u0635\u0639\u0628." } },
    { f:"C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O + energy", note:{ ar:"\u0627\u0644\u062a\u0646\u0641\u0633 \u0627\u0644\u0647\u0648\u0627\u0626\u064a \u0641\u064a \u0627\u0644\u0645\u064a\u062a\u0648\u0643\u0648\u0646\u062f\u0631\u064a\u0627." } }],
  pr:[{ q:"Which organelle releases energy?", o:["ribosome", "nucleus", "mitochondrion", "Golgi"], a:2, x:"Mitochondria carry out aerobic respiration." },
    { q:"Proteins are built by:", o:["ribosomes", "the nucleus", "lysosomes", "the membrane"], a:0, x:"Ribosomes are the site of protein synthesis." },
    { q:"A cell cannot grow very large because:", o:["its surface area to volume ratio falls", "it loses its membrane", "its DNA runs out", "organelles disappear"], a:0, x:"Exchange cannot keep up with the volume." }]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['b05'] = {
  id:'b05', n:'B5', mins:11,
  t:{ en:"In Da Club - Membranes & Transport", ar:"\u0627\u0644\u0623\u063a\u0634\u064a\u0629 \u0648\u0627\u0644\u0646\u0642\u0644" },
  yt:'https://www.youtube.com/watch?v=dPKvHrD1eS4',
  s:{
    en:[{ h:"A fluid mosaic", p:"The membrane is a double layer of phospholipids with proteins floating in it. The phosphate heads face water and the tails face each other, which makes the membrane a barrier to large or charged molecules." },
      { h:"Passive transport", p:"Diffusion moves substances from high to low concentration without energy. Osmosis is the diffusion of water across a membrane, and facilitated diffusion uses channel proteins for substances that cannot cross the lipid layer." },
      { h:"Active transport", p:"Active transport moves substances against the concentration gradient and needs energy from ATP. It is how cells keep the inside different from the outside, which is essential for nerves and for absorbing nutrients." }],
    ar:[{ h:"\u0641\u0633\u064a\u0641\u0633\u0627\u0621 \u0645\u0627\u0626\u0639\u0629", p:"\u0627\u0644\u063a\u0634\u0627\u0621 \u0637\u0628\u0642\u0629 \u0645\u0632\u062f\u0648\u062c\u0629 \u0645\u0646 \u0627\u0644\u062f\u0647\u0648\u0646 \u0627\u0644\u0641\u0648\u0633\u0641\u0648\u0631\u064a\u0629 \u0641\u064a\u0647\u0627 \u0628\u0631\u0648\u062a\u064a\u0646\u0627\u062a \u0639\u0627\u0626\u0645\u0629. \u0631\u0624\u0648\u0633 \u0627\u0644\u0641\u0648\u0633\u0641\u0627\u062a \u0628\u062a\u0628\u0635 \u0644\u0644\u0645\u0627\u0621 \u0648\u0627\u0644\u0623\u0630\u064a\u0627\u0644 \u0644\u0628\u0639\u0636\u0647\u0627\u060c \u0641\u0627\u0644\u063a\u0634\u0627\u0621 \u062d\u0627\u062c\u0632 \u0644\u0644\u062c\u0632\u064a\u0626\u0627\u062a \u0627\u0644\u0643\u0628\u064a\u0631\u0629 \u0623\u0648 \u0627\u0644\u0645\u0634\u062d\u0648\u0646\u0629." },
      { h:"\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0633\u0644\u0628\u064a", p:"\u0627\u0644\u0627\u0646\u062a\u0634\u0627\u0631 \u0628\u064a\u0646\u0642\u0644 \u0627\u0644\u0645\u0648\u0627\u062f \u0645\u0646 \u062a\u0631\u0643\u064a\u0632 \u0639\u0627\u0644\u064a \u0644\u0645\u0646\u062e\u0641\u0636 \u0628\u062f\u0648\u0646 \u0637\u0627\u0642\u0629. \u0648\u0627\u0644\u0627\u0633\u0645\u0648\u0632\u064a\u0629 \u0627\u0646\u062a\u0634\u0627\u0631 \u0627\u0644\u0645\u0627\u0621 \u0639\u0628\u0631 \u0627\u0644\u063a\u0634\u0627\u0621\u060c \u0648\u0627\u0644\u0627\u0646\u062a\u0634\u0627\u0631 \u0627\u0644\u0645\u064a\u0633\u0631 \u0628\u064a\u0633\u062a\u062e\u062f\u0645 \u0628\u0631\u0648\u062a\u064a\u0646\u0627\u062a \u0642\u0646\u0648\u0627\u062a \u0644\u0644\u0645\u0648\u0627\u062f \u0627\u0644\u0644\u064a \u0645\u0634 \u0628\u062a\u0639\u062f\u064a \u0627\u0644\u0637\u0628\u0642\u0629 \u0627\u0644\u062f\u0647\u0646\u064a\u0629." },
      { h:"\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0646\u0634\u0637", p:"\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0646\u0634\u0637 \u0628\u064a\u0646\u0642\u0644 \u0636\u062f \u0627\u0644\u062a\u062f\u0631\u062c \u0648\u064a\u062d\u062a\u0627\u062c \u0637\u0627\u0642\u0629 \u0645\u0646 ATP. \u0648\u0628\u064a\u0647 \u0627\u0644\u062e\u0644\u064a\u0629 \u0628\u062a\u062d\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u062e\u062a\u0644\u0627\u0641 \u0627\u0644\u062f\u0627\u062e\u0644 \u0639\u0646 \u0627\u0644\u062e\u0627\u0631\u062c\u060c \u0648\u062f\u0647 \u0623\u0633\u0627\u0633\u064a \u0644\u0644\u0623\u0639\u0635\u0627\u0628 \u0648\u0627\u0645\u062a\u0635\u0627\u0635 \u0627\u0644\u063a\u0630\u0627\u0621." }]
  },
  defs:[{ t:"Phospholipid", ar:"\u062f\u0647\u0648\u0646 \u0641\u0648\u0633\u0641\u0648\u0631\u064a\u0629", en:"A lipid with a phosphate head and two tails, forming membranes." },
    { t:"Osmosis", ar:"\u0627\u0633\u0645\u0648\u0632\u064a\u0629", en:"The diffusion of water across a partially permeable membrane." },
    { t:"Facilitated diffusion", ar:"\u0627\u0646\u062a\u0634\u0627\u0631 \u0645\u064a\u0633\u0631", en:"Passive transport through a channel protein." },
    { t:"Active transport", ar:"\u0646\u0642\u0644 \u0646\u0634\u0637", en:"Movement against a gradient using energy from ATP." }],
  eqs:[{ f:"diffusion: high -> low concentration", note:{ ar:"\u0627\u0644\u0627\u0646\u062a\u0634\u0627\u0631 \u0628\u062f\u0648\u0646 \u0637\u0627\u0642\u0629." } },
    { f:"active transport: low -> high, uses ATP", note:{ ar:"\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0646\u0634\u0637 \u0636\u062f \u0627\u0644\u062a\u062f\u0631\u062c." } }],
  pr:[{ q:"Osmosis is the movement of:", o:["salts only", "proteins", "water across a membrane", "glucose only"], a:2, x:"Osmosis concerns water." },
    { q:"Active transport requires:", o:["energy from ATP", "a high temperature only", "no energy", "light"], a:0, x:"Moving against a gradient costs energy." },
    { q:"The membrane is described as a fluid mosaic because:", o:["proteins float in a lipid bilayer", "it is solid", "it contains only water", "it has one layer"], a:0, x:"The mosaic of proteins moves in the fluid lipid layer." }]
};
