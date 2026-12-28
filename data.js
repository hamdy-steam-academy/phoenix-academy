/* Phoenix Academy — platform data (v7)
   Subjects → courses → units. Every YouTube link in this file was opened and checked.
   Spine: Professor Dave Explains — Mathematics (All of It) in its own easy-to-hard order,
   plus a Mathematical Thinking strand, Oxford public lectures, and CrashCourse Biology. */
window.PX = window.PX || {};

PX.subjects = [
  { id:'math', name:{ en:'Mathematics', ar:'الرياضيات' }, glyph:'∑',
    desc:{ en:'From arithmetic to algebra, in the order that builds understanding.', ar:'من الحساب للجبر، بالترتيب اللي بيبني الفهم.' } },
  { id:'bio', name:{ en:'Biology', ar:'الأحياء' }, glyph:'🧬',
    desc:{ en:'CrashCourse Biology at AP level: cells, DNA, inheritance, energy, evolution, ecology.', ar:'أحياء بمستوى AP: الخلية، DNA، الوراثة، الطاقة، التطور، البيئة.' } },
  { id:'phys', name:{ en:'Physics', ar:'الفيزياء' }, glyph:'⚛', soon:true,
    desc:{ en:'Mechanics, waves, electricity and modern physics.', ar:'الميكانيكا والموجات والكهرباء والفيزياء الحديثة.' } },
  { id:'chem', name:{ en:'Chemistry', ar:'الكيمياء' }, glyph:'⚗', soon:true,
    desc:{ en:'Shakhashiri experiments, atomic structure and reactions.', ar:'تجارب شاخاشيري والتركيب الذري والتفاعلات.' } },
  { id:'ai', name:{ en:'Artificial Intelligence', ar:'الذكاء الاصطناعي' }, glyph:'◈', soon:true,
    desc:{ en:'How models learn, and how to build with them.', ar:'إزاي الموديلات بتتعلم وإزاي تبني بيها.' } },
  { id:'phil', name:{ en:'Philosophy of Science', ar:'فلسفة العلم' }, glyph:'Φ',
    desc:{ en:'What science is, how theories work, and the values inside them — Rotman Institute, University of Toronto.', ar:'إيه هو العلم، وإزاي بتشتغل النظريات، والقيم اللي جواه — معهد روتمان، جامعة تورونتو.' } },
  { id:'ev3', name:{ en:'Robotics · LEGO EV3', ar:'الروبوتات · LEGO EV3' }, glyph:'⬢', soon:true,
    desc:{ en:'Building and block-programming with EV3 Mindstorms.', ar:'البناء والبرمجة بالبلوكات مع EV3.' } }
];

PX.plan = {
  term: { en:'Phase 01', ar:'المرحلة ٠١' },
  course: { en:'Mathematics from the ground up', ar:'الرياضيات من الأساس' },
  start: '2026-12-28',
  studyDays: [0,1,2,3,4],
  units: [
    { id:'l01', n:1, sub:'math', mins:12, yt:'https://www.youtube.com/watch?v=JbhBdOfMEPs', t:{ en:'Introduction to Mathematics', ar:'مقدمة في الرياضيات' } },
    { id:'l02', n:2, sub:'math', pre:'l01', mins:10, yt:'https://www.youtube.com/watch?v=rV7WjNWHOsI', t:{ en:'Addition and Subtraction of Small Numbers', ar:'جمع وطرح الأعداد الصغيرة' } },
    { id:'l03', n:3, sub:'math', pre:'l02', mins:11, yt:'https://www.youtube.com/watch?v=fr04p6Ar9ic', t:{ en:'Multiplication and Division of Small Numbers', ar:'ضرب وقسمة الأعداد الصغيرة' } },
    { id:'m01', n:'M1', sub:'math', pre:'l03', mins:25, strand:'thinking', yt:'https://www.youtube.com/watch?v=8UgpAm9UH4o', t:{ en:'Mathematical Thinking — Determine Validity of Arguments', ar:'التفكير الرياضي — صحة البرهان' } },
    { id:'l04', n:4, sub:'math', pre:'l03', mins:13, yt:'https://www.youtube.com/watch?v=qyW2mWvvtZ8', t:{ en:'Understanding Fractions: Proper, Improper and Mixed', ar:'فهم الكسور: الصحيحة وغير الصحيحة والمختلطة' } },
    { id:'l05', n:5, sub:'math', pre:'l04', mins:12, yt:'https://www.youtube.com/watch?v=AkWtUOwlUgs', t:{ en:'Large Whole Numbers: Place Values and Estimating', ar:'الأعداد الكبيرة: القيم المكانية والتقدير' } },
    { id:'l06', n:6, sub:'math', pre:'l05', mins:12, yt:'https://www.youtube.com/watch?v=jC4SWFag6Qw', t:{ en:'Decimals: Notation and Operations', ar:'الأعداد العشرية: الكتابة والعمليات' } },
    { id:'m02', n:'M2', sub:'math', pre:'m01', mins:25, strand:'thinking', yt:'https://www.youtube.com/watch?v=eokbYuFc2Qk', t:{ en:'Mathematical Thinking — Conditional Equivalency, De Morgan', ar:'التفكير الرياضي — التكافؤ الشرطي وقوانين دي مورجان' } },
    { id:'l07', n:7, sub:'math', pre:'l06', mins:11, yt:'https://www.youtube.com/watch?v=n9fgcm0Pwgs', t:{ en:'Working With Percentages', ar:'التعامل مع النسب المئوية' } },
    { id:'l08', n:8, sub:'math', pre:'l07', mins:11, yt:'https://www.youtube.com/watch?v=-Xt4UDk7Kzw', t:{ en:'Converting Between Fractions, Decimals and Percentages', ar:'التحويل بين الكسور والأعداد العشرية والنسب' } },
    { id:'l09', n:9, sub:'math', pre:'l08', mins:11, yt:'https://www.youtube.com/watch?v=YFyOsvnr9ig', t:{ en:'Addition and Subtraction of Large Numbers', ar:'جمع وطرح الأعداد الكبيرة' } },
    { id:'m03', n:'M3', sub:'math', pre:'m02', mins:22, strand:'thinking', yt:'https://www.youtube.com/watch?v=Bolgwm02-QE', t:{ en:'Mathematical Thinking — Statements and Negations', ar:'التفكير الرياضي — العبارات والنفي' } },
    { id:'l10', n:10, sub:'math', pre:'l09', mins:12, yt:'https://www.youtube.com/watch?v=LC_R2Zh66fU', t:{ en:'The Distributive Property for Arithmetic', ar:'الخاصية التوزيعية في الحساب' } },
    { id:'l11', n:11, sub:'math', pre:'l10', mins:13, yt:'https://www.youtube.com/watch?v=s1Ly3cX4yHc', t:{ en:'Multiplication of Large Numbers', ar:'ضرب الأعداد الكبيرة' } },
    { id:'l12', n:12, sub:'math', pre:'l11', mins:14, yt:'https://www.youtube.com/watch?v=rI2peJT2Ty8', t:{ en:'Division of Large Numbers: Long Division', ar:'قسمة الأعداد الكبيرة: القسمة المطولة' } },
    { id:'m04', n:'M4', sub:'math', pre:'m03', mins:20, strand:'thinking', yt:'https://www.youtube.com/watch?v=83NjJ12fcxw', t:{ en:'Mathematical Thinking — Common Fallacies', ar:'التفكير الرياضي — المغالطات الشائعة' } },
    { id:'l13', n:13, sub:'math', pre:'l12', mins:12, yt:'https://www.youtube.com/watch?v=3-5DKCLJspM', t:{ en:'Negative Numbers', ar:'الأعداد السالبة' } },
    { id:'l14', n:14, sub:'math', pre:'l13', mins:13, yt:'https://www.youtube.com/watch?v=K_TD9GuP9uQ', t:{ en:'Understanding Exponents and Their Operations', ar:'الأسس وعملياتها' } },
    { id:'l15', n:15, sub:'math', pre:'l14', mins:11, yt:'https://www.youtube.com/watch?v=y_f7c3ztFrI', t:{ en:'Order of Arithmetic Operations: PEMDAS', ar:'ترتيب العمليات الحسابية' } },
    { id:'o01', n:'O1', sub:'math', pre:'l15', mins:55, strand:'oxford', yt:'https://www.youtube.com/watch?v=gnOr9TbViPk', t:{ en:'Oxford Public Lecture — The day mathematics changed: the AI crisis', ar:'محاضرة أكسفورد العامة — اليوم الذي تغيّرت فيه الرياضيات' } },
    { id:'l16', n:16, sub:'math', pre:'l15', mins:13, yt:'https://www.youtube.com/watch?v=WZWKJG9fxnU', t:{ en:'Divisibility, Prime Numbers and Prime Factorization', ar:'القابلية للقسمة والأعداد الأولية والتحليل' } },
    { id:'l17', n:17, sub:'math', pre:'l16', mins:11, yt:'https://www.youtube.com/watch?v=sae1IoToQ0M', t:{ en:'Least Common Multiple (LCM)', ar:'المضاعف المشترك الأصغر' } },
    { id:'l18', n:18, sub:'math', pre:'l17', mins:11, yt:'https://www.youtube.com/watch?v=GFmdqe4z9zU', t:{ en:'Greatest Common Factor (GCF)', ar:'العامل المشترك الأكبر' } },
    { id:'m05', n:'M5', sub:'math', pre:'m04', mins:24, strand:'thinking', yt:'https://www.youtube.com/watch?v=zsOd2ALb9yQ', t:{ en:'Mathematical Thinking — Misuses of Statistics', ar:'التفكير الرياضي — سوء استخدام الإحصاء' } },
    { id:'l19', n:19, sub:'math', pre:'l18', mins:12, yt:'https://www.youtube.com/watch?v=-ijpdtjDNZw', t:{ en:'Addition and Subtraction of Fractions', ar:'جمع وطرح الكسور' } },
    { id:'l20', n:20, sub:'math', pre:'l19', mins:12, yt:'https://www.youtube.com/watch?v=Q9MCRjrrd6E', t:{ en:'Multiplication and Division of Fractions', ar:'ضرب وقسمة الكسور' } },
    { id:'l21', n:21, sub:'math', pre:'l20', mins:12, yt:'https://www.youtube.com/watch?v=FM7Q2yVLZIc', t:{ en:'Analyzing Sets of Data: Range, Mean, Median, Mode', ar:'تحليل البيانات: المدى والمتوسط والوسيط والمنوال' } },
    { id:'m06', n:'M6', sub:'math', pre:'m05', mins:22, strand:'thinking', yt:'https://www.youtube.com/watch?v=OLsO0OsiQHU', t:{ en:'Mathematical Thinking — Tables, Graphs and Media Claims', ar:'التفكير الرياضي — الجداول والرسومات وادعاءات الإعلام' } },
    { id:'l22', n:22, sub:'math', pre:'l21', mins:12, yt:'https://www.youtube.com/watch?v=WZdZhuUSmpM', t:{ en:'Introduction to Algebra: Using Variables', ar:'مقدمة في الجبر: استخدام المتغيرات' } },
    { id:'l23', n:23, sub:'math', pre:'l22', mins:12, yt:'https://www.youtube.com/watch?v=0bZ2GcCTtCA', t:{ en:'Basic Number Properties for Algebra', ar:'خصائص الأعداد الأساسية في الجبر' } },
    { id:'l24', n:24, sub:'math', pre:'l23', mins:13, yt:'https://www.youtube.com/watch?v=2mnQ3t02Tss', t:{ en:'Algebraic Equations and Their Solutions', ar:'المعادلات الجبرية وحلولها' } },
    { id:'o02', n:'O2', sub:'math', pre:'l24', mins:50, strand:'oxford', yt:'https://www.youtube.com/watch?v=v4un2la8eaE', t:{ en:'Oxford Public Lecture — Does mathematics have anything to do with biology?', ar:'محاضرة أكسفورد العامة — هل للرياضيات علاقة بالأحياء؟' } },
    { id:'o03', n:'O3', sub:'math', pre:'l24', mins:55, strand:'oxford', yt:'https://www.youtube.com/watch?v=nncrPbf7CEs', t:{ en:'Oxford Public Lecture — On the origins of Riemann’s Hypothesis', ar:'محاضرة أكسفورد العامة — أصول فرضية ريمان' } },
    { id:'b01', n:'B1', sub:'bio', pre:'', mins:11, yt:'https://www.youtube.com/watch?v=QnQe0xW_JY4', t:{ en:"Carbon... SO SIMPLE: Crash Course Biology #1", ar:"الكربون: أساس الحياة" } },
    { id:'b02', n:'B2', sub:'bio', pre:'b01', mins:11, yt:'https://www.youtube.com/watch?v=HVT3Y3_gHGg', t:{ en:"Water - Liquid Awesome: Crash Course Biology #2", ar:"الماء: سائل مدهش" } },
    { id:'b03', n:'B3', sub:'bio', pre:'b02', mins:11, yt:'https://www.youtube.com/watch?v=H8WJ2KENlK0', t:{ en:"Biological Molecules - You Are What You Eat: Crash Course Biology #3", ar:"الجزيئات الحيوية" } },
    { id:'b04', n:'B4', sub:'bio', pre:'b03', mins:11, yt:'https://www.youtube.com/watch?v=cj8dDTHGJBY', t:{ en:"Eukaryopolis - The City of Animal Cells: Crash Course Biology #4", ar:"الخلية الحيوانية" } },
    { id:'b05', n:'B5', sub:'bio', pre:'b04', mins:11, yt:'https://www.youtube.com/watch?v=dPKvHrD1eS4', t:{ en:"In Da Club - Membranes & Transport: Crash Course Biology #5", ar:"الأغشية والنقل" } },
    { id:'b07', n:'B7', sub:'bio', pre:'b05', mins:11, yt:'https://www.youtube.com/watch?v=00jbG_cfGuQ', t:{ en:"ATP & Respiration: Crash Course Biology #7", ar:"ATP والتنفس الخلوي" } },
    { id:'b08', n:'B8', sub:'bio', pre:'b07', mins:11, yt:'https://www.youtube.com/watch?v=sQK3Yr4Sc_k', t:{ en:"Photosynthesis: Crash Course Biology #8", ar:"البناء الضوئي" } },
    { id:'b09', n:'B9', sub:'bio', pre:'b08', mins:11, yt:'https://www.youtube.com/watch?v=CBezq1fFUEA', t:{ en:"Heredity: Crash Course Biology #9", ar:"الوراثة" } },
    { id:'b10', n:'B10', sub:'bio', pre:'b09', mins:11, yt:'https://www.youtube.com/watch?v=8kK2zwjRV0M', t:{ en:"DNA Structure and Replication: Crash Course Biology #10", ar:"تركيب DNA وتضاعفه" } },
    { id:'b11', n:'B11', sub:'bio', pre:'b10', mins:11, yt:'https://www.youtube.com/watch?v=itsb2SqR-R0', t:{ en:"DNA, Hot Pockets, & The Longest Word Ever: Crash Course Biology #11", ar:"من DNA إلى البروتين" } },
    { id:'b12', n:'B12', sub:'bio', pre:'b11', mins:11, yt:'https://www.youtube.com/watch?v=L0k-enzoeOM', t:{ en:"Mitosis: Splitting Up is Complicated - Crash Course Biology #12", ar:"الانقسام الميتوزي" } },
    { id:'b13', n:'B13', sub:'bio', pre:'b12', mins:11, yt:'https://www.youtube.com/watch?v=qCLmR9-YY7o', t:{ en:"Meiosis: Where the Sex Starts - Crash Course Biology #13", ar:"الانقسام الميوزي" } },
    { id:'b14', n:'B14', sub:'bio', pre:'b13', mins:11, yt:'https://www.youtube.com/watch?v=aTftyFboC_M', t:{ en:"Natural Selection - Crash Course Biology #14", ar:"الانتخاب الطبيعي" } },
    { id:'b20', n:'B20', sub:'bio', pre:'b14', mins:11, yt:'https://www.youtube.com/watch?v=P3GagfbA2vo', t:{ en:"Evolution: It's a Thing - Crash Course Biology #20", ar:"التطور: الحقيقة" } },
    { id:'b40', n:'B40', sub:'bio', pre:'b20', mins:11, yt:'https://www.youtube.com/watch?v=izRvPaAWgyw', t:{ en:"Ecology - Rules for Living on Earth: Crash Course Biology #40", ar:"البيئة: قواعد الحياة" } },
    { id:'f01', n:'F1', sub:'phys', extra:true, pre:'', mins:60, yt:'https://www.youtube.com/watch?v=-kFOXP026eE', t:{ en:"Feynman — Part 1 The Law of Gravitation", ar:"فاينمان — الجاذبية" } },
    { id:'f02', n:'F2', sub:'phys', extra:true, pre:'f01', mins:60, yt:'https://www.youtube.com/watch?v=zesyeIvbjLQ', t:{ en:"Feynman — Part 2 The Relation of Mathematics to Physics", ar:"فاينمان — علاقة الرياضيات بالفيزياء" } },
    { id:'f03', n:'F3', sub:'phys', extra:true, pre:'f02', mins:60, yt:'https://www.youtube.com/watch?v=ZDI7D6H0N7U', t:{ en:"Feynman — 3 The Great Conservation Principles", ar:"فاينمان — مبادئ الحفظ العظمى" } },
    { id:'f04', n:'F4', sub:'phys', extra:true, pre:'f03', mins:60, yt:'https://www.youtube.com/watch?v=tGsYbK-Chkg', t:{ en:"Feynman — Part 4 Symmetry in Physical Law", ar:"فاينمان — التماثل في القوانين الفيزيائية" } },
    { id:'f05', n:'F5', sub:'phys', extra:true, pre:'f04', mins:60, yt:'https://www.youtube.com/watch?v=Ozjb6kQvBpc', t:{ en:"Feynman — Part 5 The Distinction of Past and Future", ar:"فاينمان — التمييز بين الماضي والمستقبل" } },
    { id:'f06', n:'F6', sub:'phys', extra:true, pre:'f05', mins:60, yt:'https://www.youtube.com/watch?v=Ja0HSFj8Imc', t:{ en:"Feynman — Part 6 Probability and Uncertainty", ar:"فاينمان — الاحتمال وعدم اليقين" } },
    { id:'f07', n:'F7', sub:'phys', extra:true, pre:'f06', mins:60, yt:'https://www.youtube.com/watch?v=-2NnquxdWFk', t:{ en:"Feynman — Part 7 Seeking New Laws", ar:"فاينمان — البحث عن قوانين جديدة" } }
,
    { id:'p01', n:'P1', sub:'phil', pre:'', mins:60, yt:'https://www.youtube.com/watch?v=w5NNtv_kDug', t:{ en:"Peter Achinstein — Who Needs Proof? Maxwell on Scientific Method", ar:"أكينستين — مين محتاج برهان؟ منهج ماكسويل" } },
    { id:'p02', n:'P2', sub:'phil', pre:'p01', mins:60, yt:'https://www.youtube.com/watch?v=6oM7-Wa_tAs', t:{ en:"Bas van Fraassen — The Semantic Approach to Science", ar:"فان فراسين — المقاربة الدلالية للعلم" } },
    { id:'p03', n:'P3', sub:'phil', pre:'p02', mins:60, yt:'https://www.youtube.com/watch?v=VjtqGGaHQeU', t:{ en:"Michela Massimi — Perspectival Realism", ar:"ماسيمي — الواقعية المنظورية" } },
    { id:'p04', n:'P4', sub:'phil', pre:'p03', mins:60, yt:'https://www.youtube.com/watch?v=631gObE7ctA', t:{ en:"Helen Longino — Perspectives and Pluralities", ar:"لانجينو — المنظورات والتعددية" } },
    { id:'p05', n:'P5', sub:'phil', pre:'p04', mins:60, yt:'https://www.youtube.com/watch?v=XSTY-xQSzpQ', t:{ en:"John Worrall — Structural Realism", ar:"وورال — الواقعية البنيوية" } },
    { id:'p06', n:'P6', sub:'phil', pre:'p05', mins:60, yt:'https://www.youtube.com/watch?v=4ajX47HfaZ8', t:{ en:"Stathis Psillos — From Natures to Laws of Nature", ar:"بسيلوس — من الطبائع إلى قوانين الطبيعة" } },
    { id:'p07', n:'P7', sub:'phil', pre:'p06', mins:60, yt:'https://www.youtube.com/watch?v=fjDT0CSkapo', t:{ en:"Anjan Chakravartty — Scientific Ontology", ar:"تشاكرافارتي — الأنطولوجيا العلمية" } },
    { id:'p08', n:'P8', sub:'phil', pre:'p07', mins:60, yt:'https://www.youtube.com/watch?v=Ssfobphv7zA', t:{ en:"Susan Haack — Six Signs of Scientism", ar:"هاك — ست علامات للعلموية" } },
    { id:'p09', n:'P9', sub:'phil', pre:'p08', mins:60, yt:'https://www.youtube.com/watch?v=NhZYvzrSMJA', t:{ en:"Jim Woodward — Pragmatism and the Philosophy of Science", ar:"وودوارد — البراجماتية وفلسفة العلم" } },
    { id:'p10', n:'P10', sub:'phil', pre:'p09', mins:60, yt:'https://www.youtube.com/watch?v=FyEBmnbXsOc', t:{ en:"Craig Callender — Lost in Space: is the quantum state It or Bit?", ar:"كالمندر — الحالة الكمومية" } },
    { id:'p11', n:'P11', sub:'phil', pre:'p10', mins:60, yt:'https://www.youtube.com/watch?v=rfIRwXkVo-0', t:{ en:"Carlo Rovelli — Pragmatism and the Philosophy of Science", ar:"روفيللي — البراجماتية وفلسفة العلم" } },
    { id:'p12', n:'P12', sub:'phil', pre:'p11', mins:60, yt:'https://www.youtube.com/watch?v=Y93n_DKOXRo', t:{ en:"Katherine Brading — Unity, Change and What There Is", ar:"برادينج — الوحدة والتغيّر" } }
  ]
};
window.PX = window.PX || {};
PX.think = {
  l01: { en:'Mathematics is described here as a language of patterns. Write down one pattern you have noticed in your own daily life, and state it precisely enough that someone else could predict the next value.',
         ar:'الرياضيات لغة أنماط. اكتب نمط لاحظته في حياتك اليومية، وصيغه بدقة كفاية إن حد تاني يتوقع القيمة اللي بعده.' },
  l02: { en:'Why does carrying work? Explain in one sentence why moving a ten to the next column does not change the value of the sum.',
         ar:'ليه الترحيل بيشتغل؟ اشرح في جملة ليه نقل عشرة للخانة التالية مبيغيّرش قيمة المجموع.' },
  l03: { en:'Is 0 ÷ 0 equal to 0, 1, or undefined? Argue your answer using the definition of division as the inverse of multiplication.',
         ar:'هل ٠ ÷ ٠ = ٠ أم ١ أم غير معرّفة؟ برّر إجابتك باستخدام تعريف القسمة كعكس الضرب.' },
  l04: { en:'A pizza is cut into 8 slices and you eat 3. Write the amount in three ways (fraction, decimal, percent) and say which is most useful for ordering a second pizza, and why.',
         ar:'بيتزا اتقسمت ٨ قطع وأكلت ٣. اكتب المقدار بثلاث طرق (كسر، عشري، نسبة) وقول أنهي أنفع لطلب بيتزا تانية وليه.' },
  l05: { en:'Estimate the population of your city to the nearest hundred thousand, and list the three estimates you chained together to get there.',
         ar:'قدّر سكان مدينتك لأقرب مائة ألف، واذكر التقديرات التلاتة اللي استخدمتها للوصول.' },
  l06: { en:'Why does multiplying by 0.5 make a number smaller while multiplying by 5 makes it bigger? Explain using place value.',
         ar:'ليه الضرب في ٠٫٥ بيصغّر العدد والضرب في ٥ بيكبّره؟ اشرح بالقيمة المكانية.' },
  l07: { en:'A shop advertises "50% off, then an extra 50% off". Is that the same as free? Compute the true total discount.',
         ar:'محل بيعلن «خصم ٥٠٪ وبعدها خصم ٥٠٪ إضافي». هل ده مجاني؟ احسب الخصم الحقيقي.' },
  l08: { en:'Which fractions produce terminating decimals and which repeat? Test 1/2, 1/3, 1/4, 1/5, 1/6, 1/7 and look for the rule.',
         ar:'أنهي كسور بتحوّل لعشري بينتهي وأنهي بتتكرر؟ جرّب ١/٢، ١/٣، ١/٤، ١/٥، ١/٦، ١/٧ ودوّر على القاعدة.' },
  l09: { en:'Explain to a 10-year-old why you cannot simply subtract the smaller digit from the larger in each column, with an example that goes wrong.',
         ar:'اشرح لطفل عنده ١٠ سنين ليه مينفعش تطرح الرقم الأصغر من الأكبر في كل خانة، مع مثال بيغلط.' },
  l10: { en:'Invent two mental-math shortcuts using the distributive property, then check them against a calculator.',
         ar:'ابتكر طريقتين للحساب الذهني بالخاصية التوزيعية، وتأكد منهم بالآلة الحاسبة.' }
};

Object.assign(PX.think, {
  l11: { en:'Pick any two-digit number and multiply it by 11 in your head. Find the rule that makes it fast, then prove the rule works for every two-digit number.',
         ar:'خد أي عدد من رقمين واضربه في ١١ في دماغك. لاقي القاعدة اللي بتخليها سريعة، وبعدين أثبت إن القاعدة شغالة مع أي عدد من رقمين.' },
  l12: { en:'Long division produces one digit of the quotient at a time. Explain why the algorithm is guaranteed to stop, and why the remainder is always smaller than the divisor.',
         ar:'القسمة المطولة بتطلع رقم من الخارج كل مرة. اشرح ليه الخوارزمية مضمون إنها تقف، وليه الباقي دايمًا أصغر من المقسوم عليه.' },
  m04: { en:'Find one fallacy in an advert or a headline you saw this week. Name it, and write the counterexample that shows the reasoning fails.',
         ar:'لاقي مغالطة في إعلان أو عنوان خبر شفته الأسبوع ده. سمّيها، واكتب المثال الناقض اللي بيوضح إن الاستدلال باطل.' },
  l13: { en:'Explain to someone who has never seen it why a negative times a negative must be positive, using only the distributive property.',
         ar:'اشرح لحد ما شافش الحكاية دي قبل كده ليه سالب في سالب لازم يطلع موجب، باستخدام الخاصية التوزيعية بس.' }
});

Object.assign(PX.think, {
  l14: { en:'Why must a⁰ equal 1 for every non-zero base, and why does the same argument fail for 0⁰?',
         ar:'ليه لازم a⁰ تساوي ١ لأي أساس مش صفر، وليه نفس الاستدلال بيفشل مع 0⁰؟' },
  l15: { en:'Write an expression using only the digits 1, 2, 3 and 4 (each once) that equals 24, then explain which order rules you used.',
         ar:'اكتب تعبير بالأرقام ١، ٢، ٣، ٤ (كل رقم مرة) يساوي ٢٤، وبعدين اشرح استخدمت أنهي قواعد ترتيب.' },
  l16: { en:'Prove that every number greater than 1 has a prime factor, and explain why 1 is excluded from the primes.',
         ar:'أثبت إن أي عدد أكبر من ١ له عامل أولي، واشرح ليه الواحد مستبعد من الأولية.' },
  m05: { en:'Find one statistic in an advert this week. Write the absolute numbers behind the percentage, and say what the advert left out.',
         ar:'لاقي إحصائية في إعلان الأسبوع ده. اكتب الأرقام المطلقة ورا النسبة، وقول الإعلان ساب إيه.' }
});

/* "Try it yourself" — free, no-signup, mobile-friendly resources. All three URLs verified. */
window.PX = window.PX || {};
PX.res = {
  geogebra: { name:'GeoGebra Calculator Suite', url:'https://www.geogebra.org/calculator' },
  phet:     { name:'PhET — Calculus Grapher',   url:'https://phet.colorado.edu/en/simulations/calculus-grapher' },
  wolfram:  { name:'Wolfram|Alpha',             url:'https://www.wolframalpha.com/' }
};
PX.try = {
  l01: { links:[
      { r:'wolfram', task:{ en:'Type: 3+4*2 and compare with (3+4)*2', ar:'اكتب 3+4*2 وقارن بـ (3+4)*2' } },
      { r:'geogebra', task:{ en:'Use the calculator as a scientific calculator and check three sums by hand first.', ar:'استخدم الحاسبة كآلة علمية وتحقق من تلات جمعات بإيدك الأول.' } } ],
    today:{ en:'Write down five places you used arithmetic today (money, time, cooking, distances) and one where you got it wrong.', ar:'اكتب ٥ مواضع استخدمت فيها الحساب النهاردة، وواحد غلطت فيه.' } },
  l02: { links:[
      { r:'wolfram', task:{ en:'Type: 47+38 and then 52-37 to check your column work.', ar:'اكتب 47+38 وبعدها 52-37 للتحقق من شغلك بالعمود.' } },
      { r:'geogebra', task:{ en:'Plot the points 3 and 8 on the number line and count the steps between them.', ar:'حدد ٣ و٨ على خط الأعداد وعدّ الخطوات بينهم.' } } ],
    today:{ en:'Do today’s shopping total by hand, then check with the calculator and note the difference.', ar:'اجمع مشترياتك النهاردة بإيدك، وبعدين راجع بالآلة وسجّل الفرق.' } },
  l03: { links:[
      { r:'wolfram', task:{ en:'Type: 45/6 and read the quotient and remainder.', ar:'اكتب 45/6 واقرا الناتج والباقي.' } } ],
    today:{ en:'Find one real division with a remainder in your day (boxes, chairs, minutes) and write the equation dividend = divisor × quotient + remainder.', ar:'لاقي قسمة حقيقية فيها باقي في يومك واكتب المعادلة كاملة.' } },
  l04: { links:[
      { r:'geogebra', task:{ en:'Type 7/4 and switch the display to mixed number to see 1 3/4.', ar:'اكتب 7/4 وحوّل العرض لعدد مختلط وشوف ١¾.' } },
      { r:'wolfram', task:{ en:'Type: 13/5 as a mixed number', ar:'اكتب: 13/5 as a mixed number' } } ],
    today:{ en:'Cut something real (a fruit, a page, a pizza) into eighths and write the fraction you ate.', ar:'اقسم حاجة حقيقية لـ٨ أجزاء واكتب الكسر اللي أكلته.' } },
  l05: { links:[
      { r:'wolfram', task:{ en:'Type: round 4582307 to the nearest thousand', ar:'اكتب: round 4582307 to the nearest thousand' } } ],
    today:{ en:'Round three real numbers you meet today (a price, a distance, a population) to a sensible place value and say why that place.', ar:'قرّب ٣ أعداد حقيقية تقابلها النهاردة وقل ليه اخترت الخانة دي.' } },
  l06: { links:[
      { r:'wolfram', task:{ en:'Type: 0.3*0.4 and check the number of decimal places.', ar:'اكتب 0.3*0.4 وتحقق من عدد المنازل العشرية.' } },
      { r:'geogebra', task:{ en:'Enter 4.5/100 and watch where the decimal point moves.', ar:'اكتب 4.5/100 وشوف العلامة العشرية اتحركت فين.' } } ],
    today:{ en:'Add up a receipt by hand, lining up the decimal points, then check it.', ar:'اجمع فاتورة بإيدك مع ترتيب العلامات، وبعدين راجع.' } },
  l07: { links:[
      { r:'wolfram', task:{ en:'Type: 15% of 240', ar:'اكتب: 15% of 240' } },
      { r:'geogebra', task:{ en:'Use the calculator to apply a 20% discount to a real price you know.', ar:'استخدم الحاسبة لتطبيق خصم ٢٠٪ على سعر حقيقي تعرفه.' } } ],
    today:{ en:'Take one real price, apply a 25% discount and then 25% off the result, and write the true total discount.', ar:'خد سعر حقيقي، طبّق خصم ٢٥٪ وبعدها ٢٥٪ على الناتج، واكتب الخصم الحقيقي.' } },
  l08: { links:[
      { r:'wolfram', task:{ en:'Type: 3/8 as a decimal and as a percentage', ar:'اكتب: 3/8 as a decimal and as a percentage' } } ],
    today:{ en:'Convert five fractions you meet today into decimals and percentages without a calculator.', ar:'حوّل ٥ كسور تقابلها النهاردة لعشري ونسبة من غير آلة.' } },
  l09: { links:[
      { r:'wolfram', task:{ en:'Type: 5000-2736 to check your borrowing.', ar:'اكتب 5000-2736 للتحقق من الاستلاف.' } } ],
    today:{ en:'Add two four-digit numbers by hand and check with an estimate and with the reverse operation.', ar:'اجمع عددين من ٤ أرقام بإيدك وتحقّق بالتقدير وبالعملية العكسية.' } },
  l10: { links:[
      { r:'wolfram', task:{ en:'Type: 7*(100-1) and confirm it equals 693.', ar:'اكتب 7*(100-1) وتأكد إنها ٦٩٣.' } },
      { r:'geogebra', task:{ en:'Enter 35+21 and then 7*(5+3) to see they are the same.', ar:'اكتب 35+21 وبعدها 7*(5+3) وشوف إنهم نفس الحاجة.' } } ],
    today:{ en:'Do three multiplications today by splitting the number (distributive property) instead of using the calculator.', ar:'اعمل ٣ عمليات ضرب النهاردة بتقسيم العدد بدل الآلة.' } }
};

Object.assign(PX.try, {
  l11: { links:[
      { r:'wolfram', task:{ en:'Type: 47*23 and compare with your hand answer.', ar:'اكتب 47*23 وقارن بإجابتك اليدوية.' } },
      { r:'geogebra', task:{ en:'Use the calculator to check three of your practice answers.', ar:'استخدم الحاسبة تتحقق من تلات إجابات من التدريب.' } } ],
    today:{ en:'Multiply the price of something you bought by the quantity, by hand, then check with a calculator.', ar:'اضرب سعر حاجة اشتريتها في الكمية بإيدك، وبعدين راجع بالحاسبة.' } },
  l12: { links:[
      { r:'wolfram', task:{ en:'Type: 4872/6 and then 9137/7 to see quotient and remainder.', ar:'اكتب 4872/6 وبعدين 9137/7 تشوف الخارج والباقي.' } },
      { r:'geogebra', task:{ en:'Check two of your long divisions by multiplying back.', ar:'راجع قسمتين من اللي حلّيتهم بالضرب من تاني.' } } ],
    today:{ en:'Split a bill of 137 riyals between 4 people by hand and say what the remainder means in money.', ar:'اقسم فاتورة ١٣٧ ريال على ٤ أفراد بإيدك وقول الباقي معناه إيه بالفلوس.' } },
  m04: { links:[
      { r:'wolfram', task:{ en:'Test a conditional claim: ask whether the converse is true.', ar:'اختبر جملة شرطية: اسأل هل العكس صحيح.' } } ],
    today:{ en:'Take one argument you heard today and write its premises and conclusion in two separate lines.', ar:'خد حجة سمعتها النهاردة واكتب مقدماتها ونتيجتها في سطرين منفصلين.' } },
  l13: { links:[
      { r:'wolfram', task:{ en:'Type: -7+4 and then 5-(-3) to check the sign rules.', ar:'اكتب -7+4 وبعدين 5-(-3) تتأكد من قواعد الإشارة.' } },
      { r:'geogebra', task:{ en:'Plot the points -7 and 4 on the number line and count the steps between them.', ar:'حدد النقطتين -7 و4 على خط الأعداد وعدّ الخطوات بينهم.' } } ],
    today:{ en:'Write down three real quantities in your day that can go below zero, and one that cannot.', ar:'اكتب ٣ كميات حقيقية في يومك ممكن تنزل تحت الصفر، وواحدة مستحيل.' } }
});

Object.assign(PX.try, {
  l14: { links:[
      { r:'wolfram', task:{ en:'Type: 2^5 and then 5^-2 to compare with your answers.', ar:'اكتب 2^5 وبعدين 5^-2 وقارن بإجاباتك.' } },
      { r:'geogebra', task:{ en:'Use the calculator to check three exponent simplifications.', ar:'استخدم الحاسبة تتأكد من تلات تبسيطات للأسس.' } } ],
    today:{ en:'Write one quantity that doubles every step (money, bacteria, paper folds) and compute it for 10 steps.', ar:'اكتب كمية بتتضاعف كل خطوة (فلوس، بكتيريا، طي ورق) واحسبها لعشر خطوات.' } },
  l15: { links:[
      { r:'wolfram', task:{ en:'Type: 18/3*2 and see which answer the machine gives, then explain it.', ar:'اكتب 18/3*2 وشوف الآلة بتدي إيه، وبعدين اشرحه.' } } ],
    today:{ en:'Take three sums from your day and write them with full brackets so nobody could read them two ways.', ar:'خد تلات حسابات من يومك واكتبهم بأقواس كاملة بحيث محدش يقرأهم بطريقتين.' } },
  l16: { links:[
      { r:'wolfram', task:{ en:'Type: factor 360 and compare with your hand factorization.', ar:'اكتب factor 360 وقارن بتحليلك اليدوي.' } } ],
    today:{ en:'Factorize three numbers from your day (a price, a time, a page number) into primes.', ar:'حلل تلات أرقام من يومك (سعر، وقت، رقم صفحة) لعوامل أولية.' } },
  m05: { links:[
      { r:'wolfram', task:{ en:'Enter a list of five numbers and compare mean and median.', ar:'أدخل قائمة بخمسة أرقام وقارن المتوسط والوسيط.' } } ],
    today:{ en:'Take one percentage claim from a news story and convert it to absolute numbers.', ar:'خد نسبة مئوية من خبر وحوّلها لأرقام مطلقة.' } }
});

/* Think questions + Try-it tasks for every unit that did not have them yet. */
window.PX = window.PX || {};
PX.think = PX.think || {}; PX.try = PX.try || {};
Object.assign(PX.think, {
  l17:{ en:'Find the LCM of 12 and 18 two ways: by listing multiples and by prime factorization. Which is faster, and why do both give the same number?',
        ar:'لاقي المضاعف المشترك الأصغر لـ١٢ و١٨ بطريقتين: بسرد المضاعفات وبالتحليل لعوامل أولية. أنهي أسرع، وليه الاتنين بيدّوا نفس الرقم؟' },
  l18:{ en:'Why does dividing by the GCF turn a fraction into its simplest form in one step?',
        ar:'ليه القسمة على العامل المشترك الأكبر بتحوّل الكسر لأبسط صورة في خطوة واحدة؟' },
  l19:{ en:'Explain why 1/2 + 1/3 is not 2/5, using a drawing or a story about slices of bread.',
        ar:'اشرح ليه ١/٢ + ١/٣ مش ٢/٥، برسمة أو حكاية عن شرائح العيش.' },
  l20:{ en:'Why is dividing by 1/2 the same as multiplying by 2? Give a real example with quantities.',
        ar:'ليه القسمة على ١/٢ زي الضرب في ٢؟ ادّي مثال حقيقي بكميات.' },
  l21:{ en:'Give a data set of five numbers where the mean is much larger than the median, and explain what makes them differ.',
        ar:'ادّي خمسة أرقام المتوسط فيها أكبر بكتير من الوسيط، واشرح إيه اللي بيخليهم يختلفوا.' },
  l22:{ en:'A taxi charges 5 plus 3 per kilometre. Write the cost for k kilometres as an expression, and say what the 5 and the 3 mean.',
        ar:'تاكسي بياخد ٥ زائد ٣ لكل كيلومتر. اكتب التكلفة لـ k كيلومتر كتعبير، وقول الـ٥ والـ٣ معناهم إيه.' },
  l23:{ en:'Which number property lets you compute 4 × 27 × 25 quickly? Write the steps you used.',
        ar:'أنهي خاصية أعداد بتخليك تحسب ٤ × ٢٧ × ٢٥ بسرعة؟ اكتب الخطوات اللي استخدمتها.' },
  l24:{ en:'Solve 3x + 7 = 25 and explain why each step keeps the two sides equal.',
        ar:'حل 3x + 7 = 25 واشرح ليه كل خطوة بتحافظ على تساوي الطرفين.' },
  m01:{ en:'Take one argument you read today and rewrite it in the form "premises therefore conclusion". Is it valid?',
        ar:'خد حجة قريتها النهاردة واكتبها على شكل «مقدمات إذن نتيجة». هل هي صحيحة صوريًا؟' },
  m02:{ en:'Write the negation of "all students passed" and of "if it rains, the ground is wet".',
        ar:'اكتب نفي «كل الطلبة نجحوا» ونفي «لو مطرت الأرض تبتل».' },
  m03:{ en:'Turn "some birds cannot fly" into a statement about all birds, and check the two forms say the same thing.',
        ar:'حوّل «بعض الطيور مش بتطير» لجملة عن كل الطيور، وتأكد إن الصيغتين بيقولوا نفس الحاجة.' },
  m06:{ en:'Find a graph in a news story this week and say what its axes are, whether it starts at zero, and what it wants you to feel.',
        ar:'لاقي رسم بياني في خبر الأسبوع ده وقول محاوره إيه، وهل بيبدأ من صفر، وعايز يخليك تحس بإيه.' },
  o01:{ en:'Alain Goriely argues mathematics changed when machines entered it. Write one thing that stays human in mathematics, and defend it.',
        ar:'ألان جوريللي بيقول إن الرياضيات اتغيرت لما دخلتها الآلات. اكتب حاجة واحدة بتفضل إنسانية في الرياضيات، ودافع عنها.' },
  o02:{ en:'Name one place where mathematics appears in biology, and describe the pattern it describes.',
        ar:'سمّي موضع واحد بتظهر فيه الرياضيات في الأحياء، ووصف النمط اللي بتوصفه.' },
  o03:{ en:'Riemann hypothesis: state in one sentence what it claims, and why a proof would matter outside mathematics.',
        ar:'فرضية ريمان: اكتب في جملة واحدة بتقول إيه، وليه إثباتها مهم بره الرياضيات.' }
});
Object.assign(PX.try, {
  l17:{ links:[{r:'wolfram',task:{en:'Type: lcm 12, 18 and compare with your two methods.',ar:'اكتب lcm 12, 18 وقارن بطريقتيك.'}}],
        today:{ en:'Find two events in your week that repeat on different cycles and work out when they next coincide.', ar:'لاقي حدثين في أسبوعك بيتكرروا بدورات مختلفة واحسب إمتى هيتقابلوا تاني.' } },
  l18:{ links:[{r:'wolfram',task:{en:'Type: gcd 84, 120 and simplify 84/120 with it.',ar:'اكتب gcd 84, 120 وبسّط 84/120 بيه.'}}],
        today:{ en:'Simplify three fractions you meet today (a price, a recipe, a discount) by hand.', ar:'بسّط تلات كسور تقابلها النهاردة (سعر، وصفة، خصم) بإيدك.' } },
  l19:{ links:[{r:'geogebra',task:{en:'Draw 1/2 and 1/3 as bars and add them visually.',ar:'ارسم ١/٢ و١/٣ كأعمدة واجمعهم بصريًا.'}}],
        today:{ en:'Add two fractions from a recipe by hand and check the total with a calculator.', ar:'اجمع كسرين من وصفة بإيدك وراجع المجموع بالحاسبة.' } },
  l20:{ links:[{r:'wolfram',task:{en:'Type: (3/4)/(1/2) and explain the result with a picture.',ar:'اكتب (3/4)/(1/2) واشرح الناتج برسمة.'}}],
        today:{ en:'Halve a recipe that uses 3/4 cup, and write the new amount as a fraction.', ar:'نصّف وصفة فيها ٣/٤ كوب، واكتب الكمية الجديدة ككسر.' } },
  l21:{ links:[{r:'wolfram',task:{en:'Enter five numbers and compare mean, median and mode.',ar:'أدخل خمسة أرقام وقارن المتوسط والوسيط والمنوال.'}}],
        today:{ en:'Take one average you saw in the news and ask whether the median would tell a different story.', ar:'خد متوسط شفته في الأخبار واسأل هل الوسيط هيحكي حكاية مختلفة.' } },
  l22:{ links:[{r:'geogebra',task:{en:'Plot y = 5 + 3x and read the cost at 10 km from the graph.',ar:'ارسم y = 5 + 3x واقرأ التكلفة عند ١٠ كم من الرسم.'}}],
        today:{ en:'Write one daily cost as an expression with a fixed part and a per-unit part.', ar:'اكتب تكلفة يومية كتعبير فيه جزء ثابت وجزء لكل وحدة.' } },
  l23:{ links:[{r:'wolfram',task:{en:'Type: 4*27*25 and then 4*25*27 to see the same answer.',ar:'اكتب 4*27*25 وبعدين 4*25*27 تشوف نفس الناتج.'}}],
        today:{ en:'Use one property to compute a shopping total in your head, then check it.', ar:'استخدم خاصية واحدة لتحسب مجموع مشترياتات في دماغك، وبعدين راجعه.' } },
  l24:{ links:[{r:'wolfram',task:{en:'Type: solve 3x+7=25 and compare with your steps.',ar:'اكتب solve 3x+7=25 وقارن بخطواتك.'}},{r:'geogebra',task:{en:'Plot both sides of the equation and find where they cross.',ar:'ارسم طرفي المعادلة ولاقي نقطة تقاطعهم.'}}],
        today:{ en:'Write one situation from your day as an equation with an unknown, then solve it.', ar:'اكتب موقف من يومك كمعادلة فيها مجهول، وبعدين حلها.' } },
  m01:{ links:[{r:'wolfram',task:{en:'Test a conditional and its converse on a simple example.',ar:'اختبر جملة شرطية وعكسها على مثال بسيط.'}}],
        today:{ en:'Write down one claim you accepted today and the premise it actually rested on.', ar:'اكتب ادعاء قبلته النهاردة والمقدمة اللي كان قايم عليها فعلاً.' } },
  m02:{ links:[{r:'wolfram',task:{en:'Check De Morgan with a truth table by hand, then verify one case.',ar:'تحقق من دي مورجان بجدول صواب بإيدك، وبعدين راجع حالة واحدة.'}}],
        today:{ en:'Rewrite one instruction you gave someone so it cannot be misread.', ar:'أعد كتابة تعليمة ادّيتها لحد بحيث مينفعش تتفهم غلط.' } },
  m03:{ links:[{r:'wolfram',task:{en:'Negate a "for all" sentence and a "there exists" sentence.',ar:'انفي جملة «لكل» وجملة «يوجد».'}}],
        today:{ en:'Find one "always" claim in an advert and write its negation precisely.', ar:'لاقي جملة «دايمًا» في إعلان واكتب نفيها بدقة.' } },
  m06:{ links:[{r:'geogebra',task:{en:'Rebuild one news chart with a zero axis and compare the impression.',ar:'أعد بناء رسم بياني من الأخبار بمحور من الصفر وقارن الانطباع.'}}],
        today:{ en:'Sketch one chart from your own data (sleep, study, steps) and label the axes honestly.', ar:'ارسم رسم بياني من بياناتك (نوم، مذاكرة، خطوات) وسمّي المحاور بصدق.' } },
  o01:{ links:[{r:'wolfram',task:{en:'Ask the engine to prove a simple identity and read what it returns.',ar:'اطلب من المحرك يثبت متطابقة بسيطة واقرا اللي بيرجعه.'}}],
        today:{ en:'Write three sentences on what you want mathematics to do for you this year.', ar:'اكتب تلات جمل عن اللي عايز الرياضيات تعمله ليك السنة دي.' } },
  o02:{ links:[{r:'wolfram',task:{en:'Look up the Fibonacci numbers and find where they appear in a plant.',ar:'شوف أرقام فيبوناتشي ولاقي فين بتظهر في نبات.'}}],
        today:{ en:'Count a real pattern in a plant or a shell and write the numbers you found.', ar:'عدّ نمط حقيقي في نبات أو صدفة واكتب الأرقام اللي لقيتها.' } },
  o03:{ links:[{r:'wolfram',task:{en:'Type: first 10 zeros of the Riemann zeta function.',ar:'اكتب: first 10 zeros of the Riemann zeta function.'}}],
        today:{ en:'Write one open question you would like answered in mathematics.', ar:'اكتب سؤال مفتوح واحد نفسك يتجاوب في الرياضيات.' } }
});

/* Real photographs used on the site. Every entry carries author + licence + source. */
window.PX = window.PX || {};
PX.imgcredits = {
  sunflower:{ author:'Macdon', license:'CC0 1.0', source:'https://commons.wikimedia.org/wiki/File:%27ProCut_Plum%27_sunflower_IMG_4911.jpg', title:'Sunflower seed head' },
  abacus:{ author:'Syced', license:'CC0 1.0', source:'https://commons.wikimedia.org/wiki/File:Abacus_actually_in_use_at_kimono_shop_in_Otaru.jpg', title:'Abacus in a shop, Otaru' },
  hall:{ author:'Anonymous (Wikimedia Commons)', license:'Public domain', source:'https://commons.wikimedia.org/wiki/File:Auditorium_-_amphith%C3%A9%C3%A2tres_de_l%27europe_ULg.JPG', title:'University lecture hall' },
  chalk:{ author:'simpleinsomnia (Flickr)', license:'CC BY 2.0', source:'https://www.flickr.com/photos/95329455@N02/11125348744', title:'Students working an equation on a chalkboard' },
  compass:{ author:'chimpwithcan (Flickr)', license:'CC BY 2.0', source:'https://www.flickr.com/photos/188454520@N02/49906792107', title:'Drawing a circle with compasses' }
};
PX.imgs = {
  l01: {
    hero:'img/hall.webp',
    photos:[
      { k:'sunflower', src:'img/sunflower.webp', w:1200, h:1200, cap:{ en:'Sunflower seed head: two spiral families, 34 and 55.', ar:'رأس عبّاد الشمس: عائلتان من الحلزونات، ٣٤ و٥٥.' } },
      { k:'abacus', src:'img/abacus.webp', w:1200, h:900, cap:{ en:'Abacus in daily use, Otaru, Japan.', ar:'معداد مستخدم فعليًا في محل بأوتارو، اليابان.' } },
      { k:'chalk', src:'img/chalk.webp', w:1023, h:748, cap:{ en:'An equation worked through on a chalkboard.', ar:'معادلة بتتحل على السبورة خطوة بخطوة.' } },
      { k:'compass', src:'img/compass.webp', w:799, h:558, cap:{ en:'Compasses drawing a circle you can repeat exactly.', ar:'فرجار بيرسم دايرة تقدر تكررها بالظبط.' } }
    ]
  }
};
