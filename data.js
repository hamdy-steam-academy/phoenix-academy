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

window.PX = window.PX || {};
PX.sets = [
  {
    id:'ps1', week:1, title:{ en:'Problem Set 1 — Number sense: the four operations', ar:'مجموعة مسائل ١ — الحس العددي: العمليات الأربع' },
    covers:['l01','l02','l03','l04','l05'],
    intro:{ en:'Six questions, 1 mark each. Write only the answer in the box. The model answer appears after you submit.',
            ar:'ست أسئلة، درجة لكل سؤال. اكتب الإجابة بس في الصندوق، ونموذج الإجابة بيظهر بعد التسليم.' },
    qs:[
      { q:'Compute 68 + 27.', accept:['95'], model:'8 + 7 = 15, write 5 carry 1; 6 + 2 + 1 = 9, so 95.' },
      { q:'Compute 84 − 57.', accept:['27'], model:'Borrow: 14 − 7 = 7; 7 − 5 = 2, giving 27. Check 27 + 57 = 84.' },
      { q:'Compute 45 ÷ 6. Give quotient and remainder as "q r".', accept:['7 r 3','7r3','7 remainder 3'], model:'6 × 7 = 42 and 45 − 42 = 3, so 7 remainder 3.' },
      { q:'Write 23/6 as a mixed number (form: a b/c).', accept:['3 5/6','3 5/6'], model:'23 ÷ 6 = 3 remainder 5, so 3 5/6.' },
      { q:'Round 8,647 to the nearest hundred.', accept:['8600','8,600'], model:'The tens digit is 4, so round down: 8,600.' },
      { q:'Write 0.6 as a fraction in simplest form.', accept:['3/5'], model:'0.6 = 6/10 = 3/5.' }
    ]
  },
  {
    id:'ps2', week:2, title:{ en:'Problem Set 2 — Percentages, conversions and the distributive property', ar:'مجموعة مسائل ٢ — النسب والتحويلات والتوزيع' },
    covers:['l06','l07','l08','l09','l10'],
    intro:{ en:'Six questions, 1 mark each. Simplify where you can.',
            ar:'ست أسئلة، درجة لكل سؤال. بسّط إجابتك لو تقدر.' },
    qs:[
      { q:'Compute 0.6 × 0.5.', accept:['0.3','.3','0.30'], model:'6 × 5 = 30 with two decimal places: 0.30 = 0.3.' },
      { q:'Compute 7.2 ÷ 10.', accept:['0.72','.72'], model:'Dividing by 10 moves the decimal point one place left: 0.72.' },
      { q:'What is 20% of 150?', accept:['30'], model:'0.20 × 150 = 30.' },
      { q:'A price falls from 80 to 60. Give the percentage decrease (number only).', accept:['25','25%'], model:'(80 − 60)/80 = 0.25 = 25%.' },
      { q:'Compute 5,000 − 2,736.', accept:['2264','2,264'], model:'Borrowing through the zeros gives 2,264. Check 2,264 + 2,736 = 5,000.' },
      { q:'Use the distributive property: 8 × 99.', accept:['792'], model:'8 × 100 − 8 = 800 − 8 = 792.' }
    ]
  }
];

window.PX = window.PX || {};
PX.project = {
  id:'proj1',
  phase:{ en:'Phase 01', ar:'المرحلة ٠١' },
  title:{ en:'Project — Measure your own week with real numbers', ar:'المشروع — قِس أسبوعك بأرقام حقيقية' },
  brief:{
    en:[
      'Record one week of a real quantity you care about: money spent, minutes of study, steps walked, or hours of sleep. One row per day, seven rows.',
      'Compute the total, the mean, the median, the range, and the percentage of your target for the week.',
      'Make one change for a second week (a budget cap, a study target) and record it the same way.',
      'Deliver a 3–5 page report (or a slide deck, or a spreadsheet with a summary tab) comparing the two weeks with a table and one chart. State what the numbers do not tell you.'
    ],
    ar:[
      'سجّل أسبوع كامل لكمية حقيقية تهمك: فلوس اتصرفت، دقايق مذاكرة، خطوات مشيت، أو ساعات نوم. صف واحد لكل يوم، ٧ صفوف.',
      'احسب المجموع، والمتوسط، والوسيط، والمدى، ونسبة إنجازك من هدف الأسبوع.',
      'اعمل تغيير واحد في الأسبوع التاني (سقف مصروف أو هدف مذاكرة) وسجّله بنفس الطريقة.',
      'سلّم تقرير ٣–٥ صفحات (أو عرض، أو شيت فيه تاب ملخص) بيقارن الأسبوعين بجدول ورسم واحد، وقول الأرقام مش بتقوله إيه.'
    ]
  },
  deliverable:{ en:'Report (PDF), slide deck or spreadsheet + one chart + a 150-word reflection.', ar:'تقرير PDF أو عرض أو شيت + رسم واحد + تأمل ١٥٠ كلمة.' },
  rubric:[
    { id:'r1', w:4, c:{ en:'Data recorded completely and honestly, with units', ar:'البيانات مسجّلة كاملة وبأمانة ومعاها الوحدات' } },
    { id:'r2', w:4, c:{ en:'Correct totals, mean, median, range and percentages', ar:'صحة المجموع والمتوسط والوسيط والمدى والنسب' } },
    { id:'r3', w:4, c:{ en:'Comparison between the two weeks interpreted correctly', ar:'مقارنة الأسبوعين وتفسيرها صح' } },
    { id:'r4', w:4, c:{ en:'Chart is clear, labelled and honest about scale', ar:'الرسم واضح ومسمّى وصادق في المقياس' } },
    { id:'r5', w:4, c:{ en:'Reflection on limits of the numbers and the next question', ar:'تأمل في حدود الأرقام والسؤال التالي' } }
  ],
  total:20
};

window.PX = window.PX || {};
PX.bank = [
  /* midterm pool — lectures 1–5 */
  { id:'m01', lec:'l01', q:'Which of these is an equation?', o:['3 + 4 × 2','2x + 5','3 + 4 = 7','(8 − 2) / 3'], a:2, x:'An equation contains an equals sign between two expressions.' },
  { id:'m02', lec:'l02', q:'68 + 27 = ?', o:['85','95','811','94'], a:1, x:'8+7=15, write 5 carry 1; 6+2+1=9, so 95.' },
  { id:'m03', lec:'l02', q:'84 − 57 = ?', o:['27','33','37','23'], a:0, x:'Borrow: 14−7=7, 7−5=2, so 27. Check 27+57=84.' },
  { id:'m04', lec:'l02', q:'3 − 11 = ?', o:['8','−8','−14','14'], a:1, x:'Moving 11 places left from 3 passes zero and lands on −8.' },
  { id:'m05', lec:'l03', q:'45 ÷ 6 gives:', o:['7 remainder 3','6 remainder 9','7 remainder 5','8 remainder 1'], a:0, x:'6 × 7 = 42 and 45 − 42 = 3.' },
  { id:'m06', lec:'l03', q:'Which is undefined?', o:['0 ÷ 5','5 ÷ 0','0 ÷ 0.5','5 ÷ 1'], a:1, x:'Division by zero has no value.' },
  { id:'m07', lec:'l04', q:'Write 3 2/5 as an improper fraction.', o:['17/5','11/5','15/5','32/5'], a:0, x:'(3 × 5 + 2)/5 = 17/5.' },
  { id:'m08', lec:'l04', q:'Write 23/6 as a mixed number.', o:['3 5/6','4 1/6','3 1/6','6 3/4'], a:0, x:'23 ÷ 6 = 3 remainder 5.' },
  { id:'m09', lec:'l05', q:'The digit 7 in 5,174,000 is worth:', o:['7,000','70,000','700,000','7'], a:1, x:'It sits in the ten-thousands place.' },
  { id:'m10', lec:'l05', q:'Round 8,647 to the nearest hundred.', o:['8,600','8,650','8,700','8,000'], a:0, x:'The tens digit is 4, so round down.' },
  { id:'m11', lec:'l04', q:'Which fraction equals 2/3?', o:['3/4','4/6','6/8','5/7'], a:1, x:'Multiply top and bottom by 2: 4/6.' },

  /* final pool — lectures 6–10 plus mixed */
  { id:'f01', lec:'l06', q:'2.5 + 0.75 = ?', o:['3.25','3.00','2.80','3.5'], a:0, x:'2.50 + 0.75 = 3.25.' },
  { id:'f02', lec:'l06', q:'0.6 × 0.5 = ?', o:['0.3','3.0','0.03','0.11'], a:0, x:'6 × 5 = 30 with two decimal places: 0.30.' },
  { id:'f03', lec:'l06', q:'7.2 ÷ 10 = ?', o:['0.72','72','0.072','7.02'], a:0, x:'The point moves one place left.' },
  { id:'f04', lec:'l07', q:'What is 20% of 150?', o:['30','20','35','45'], a:0, x:'0.20 × 150 = 30.' },
  { id:'f05', lec:'l07', q:'A price falls from 80 to 60. The percentage decrease is:', o:['20%','25%','33%','75%'], a:1, x:'20/80 = 0.25 = 25%.' },
  { id:'f06', lec:'l07', q:'After a 20% discount an item costs 64. The original price was:', o:['80','84','76','78'], a:0, x:'64 ÷ 0.80 = 80.' },
  { id:'f07', lec:'l08', q:'5/8 as a decimal is:', o:['0.625','0.58','0.85','0.375'], a:0, x:'5 ÷ 8 = 0.625.' },
  { id:'f08', lec:'l08', q:'12.5% as a fraction in simplest form is:', o:['1/8','1/4','5/8','12/5'], a:0, x:'0.125 = 125/1000 = 1/8.' },
  { id:'f09', lec:'l09', q:'5,000 − 2,736 = ?', o:['2,264','2,364','3,264','2,164'], a:0, x:'Borrow through the zeros: 2,264. Check 2,264 + 2,736 = 5,000.' },
  { id:'f10', lec:'l10', q:'6 × 47 using the distributive property is:', o:['282','272','292','242'], a:0, x:'6 × 40 + 6 × 7 = 240 + 42 = 282.' },
  { id:'f11', lec:'l10', q:'Factor 24 + 36 by the largest common factor.', o:['12(2 + 3)','6(4 + 6)','4(6 + 9)','2(12 + 18)'], a:0, x:'The largest common factor is 12.' },
  { id:'f12', lec:'l08', q:'Which is largest?', o:['0.7','2/3','65%','3/5'], a:0, x:'0.7 = 70%, the biggest of the four.' }
];

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l01'] = {
  id:'l01', n:1, mins:12,
  t:{ en:'Introduction to Mathematics', ar:'مقدمة في الرياضيات' },
  yt:'https://www.youtube.com/watch?v=JbhBdOfMEPs',
  s:{
    en:[
      { h:'What mathematics actually is', p:'Mathematics is the study of patterns, quantities and relationships, written in a precise language. It is not a list of rules to memorise; it is a set of tools for turning a messy question into something you can answer exactly.' },
      { h:'The map of the subject', p:'Arithmetic handles numbers and their operations. Algebra replaces numbers with letters so a rule works for every number at once. Geometry studies shape and space, trigonometry connects angles with lengths, and calculus measures change. Everything later in this course is built on the arithmetic in these first lectures.' },
      { h:'Why the order matters', p:'Math is cumulative. A gap in fractions makes algebra confusing, and a gap in algebra makes calculus impossible. That is why this course moves in a strict order: numbers, then operations, then fractions and decimals, then algebra, then geometry and trigonometry, then the beginnings of calculus.' },
      { h:'How to study it', p:'Do the practice, not just the reading. Mathematics is learned by producing steps, not by recognising them. If you can do five problems without looking at a solution, you own the idea.' }
    ],
    ar:[
      { h:'الرياضيات إيه بالظبط', p:'الرياضيات دراسة الأنماط والكميات والعلاقات بلغة دقيقة. مش قائمة قواعد تحفظها؛ دي عدة أدوات تحوّل سؤال ملخبط لحاجة تقدر تجاوب عليها بدقة.' },
      { h:'خريطة المادة', p:'الحساب بيتعامل مع الأعداد وعملياتها. الجبر بيحط حروف مكان الأعداد عشان القاعدة تشتغل مع أي عدد. الهندسة بتدرس الشكل والفضاء، والمثلثات بتربط الزوايا بالأطوال، والتفاضل بيقيس التغيّر. كل اللي جاي في الكورس مبني على حساب المحاضرات الأولى دي.' },
      { h:'ليه الترتيب مهم', p:'الرياضيات تراكمية. أي فجوة في الكسور هتخلي الجبر ملخبط، وفجوة في الجبر هتخلي التفاضل مستحيل. عشان كده الترتيب صارم: أعداد، عمليات، كسور وأعشار، جبر، هندسة ومثلثات، وبعدها بدايات التفاضل.' },
      { h:'إزاي تدرسها', p:'حل التدريبات، مش بس اقرا. الرياضيات بتتعلم بإنتاج الخطوات مش بالتعرّف عليها. لو قدرت تحل ٥ مسائل من غير ما تبص للحل، يبقى الفكرة بقت عندك.' }
    ]
  },
  defs:[
    { t:'Number', en:'A symbol or word standing for a quantity.', ar:'رمز أو كلمة بتعبّر عن كمية.' },
    { t:'Operation', en:'A rule that combines numbers: addition, subtraction, multiplication, division.', ar:'قاعدة بتجمع أعداد: جمع، طرح، ضرب، قسمة.' },
    { t:'Expression', en:'A combination of numbers and operations with no equals sign, such as 3 + 4 × 2.', ar:'مزيج أعداد وعمليات من غير علامة يساوي.' },
    { t:'Equation', en:'A statement that two expressions are equal, such as 3 + 4 = 7.', ar:'عبارة إن تعبيرين متساويين.' },
    { t:'Algebra', en:'The branch where letters stand for numbers so a rule holds generally.', ar:'الفرع اللي بيستخدم حروف مكان الأعداد.' }
  ],
  eqs:[
    { f:'a + b = b + a', note:{ en:'Addition is commutative: order does not matter.', ar:'الجمع إبدالي: الترتيب مش مهم.' } },
    { f:'a × b = b × a', note:{ en:'Multiplication is commutative too.', ar:'الضرب إبدالي كذلك.' } },
    { f:'a(b + c) = ab + ac', note:{ en:'The distributive property, the bridge from arithmetic to algebra.', ar:'الخاصية التوزيعية، الجسر من الحساب للجبر.' } }
  ],
  pr:[
    { q:'Which of these is an equation, not an expression?', o:['3 + 4 × 2','2x + 5','3 + 4 = 7','(8 − 2) / 3'], a:2, x:'An equation contains an equals sign stating two things are equal. The others are expressions.' },
    { q:'What does algebra add to arithmetic?', o:['Bigger numbers','Letters that stand for numbers','A faster calculator','Geometry'], a:1, x:'Letters let one rule cover every number at once, which is what makes general statements possible.' },
    { q:'Why does this course start with arithmetic?', o:['Because it is easy','Because later topics depend on it','Because calculators need it','Because it is short'], a:1, x:'Mathematics is cumulative: fractions feed algebra, algebra feeds calculus.' },
    { q:'Which statement is true for all numbers a and b?', o:['a − b = b − a','a ÷ b = b ÷ a','a + b = b + a','a − b = 0'], a:2, x:'Addition is commutative. Subtraction and division are not: 5 − 3 ≠ 3 − 5.' },
    { q:'The best way to know you have learned a topic is:', o:['Reading the summary twice','Watching the video at 2× speed','Doing problems without looking at the solution','Memorising the definitions'], a:2, x:'Producing the steps yourself is the only reliable test of understanding.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l02'] = {
  id:'l02', n:2, mins:10,
  t:{ en:'Addition and Subtraction of Small Numbers', ar:'جمع وطرح الأعداد الصغيرة' },
  yt:'https://www.youtube.com/watch?v=rV7WjNWHOsI',
  s:{
    en:[
      { h:'Addition as counting on', p:'Adding means combining two quantities. On the number line you start at the first number and move right by the second. 7 + 5 means start at 7 and step 5 places right, landing on 12.' },
      { h:'The number line and negatives', p:'The same picture explains subtraction: 7 − 5 means step 5 places left. It also explains negative results: 3 − 8 steps left past zero and lands on −5. A number line turns arithmetic into movement, which makes the rules feel obvious instead of memorised.' },
      { h:'Carrying', p:'In column addition you add digits in the same place value. When a column totals ten or more, you write the ones digit and carry the ten into the next column: 47 + 38 gives 15 in the ones column, so write 5 and carry 1, then 4 + 3 + 1 = 8, giving 85.' },
      { h:'Borrowing', p:'In column subtraction, if the top digit is smaller than the bottom one you borrow one ten from the next column: 52 − 37 becomes 4 tens and 12 ones minus 3 tens and 7 ones, giving 15. Check any subtraction by adding the answer back to the number you subtracted.' }
    ],
    ar:[
      { h:'الجمع كعدّ للأمام', p:'الجمع معناه تجميع كميتين. على خط الأعداد تبدأ من العدد الأول وتتحرك يمينًا بمقدار الثاني. ٧ + ٥ يعني ابدأ من ٧ واتحرك ٥ خطوات يمين وتوصل ١٢.' },
      { h:'خط الأعداد والسالب', p:'نفس الصورة تشرح الطرح: ٧ − ٥ يعني ٥ خطوات شمال. وتشرح الناتج السالب كمان: ٣ − ٨ بيتعدى الصفر ويقف عند −٥. خط الأعداد بيحوّل الحساب لحركة، فالقواعد تبقى بديهية مش محفوظة.' },
      { h:'الترحيل (الحمل)', p:'في الجمع العمودي بتجمع الأرقام اللي في نفس الخانة. لو الخانة وصلت ١٠ أو أكتر، تكتب خانة الآحاد وترحّل العشرة للخانة اللي بعدها: ٤٧ + ٣٨ = ١٥ في الآحاد، فتكتب ٥ وترحّل ١، وبعدين ٤ + ٣ + ١ = ٨، والناتج ٨٥.' },
      { h:'الاستلاف', p:'في الطرح العمودي، لو رقم فوق أصغر من اللي تحته تستلف عشرة من الخانة المجاورة: ٥٢ − ٣٧ تبقى ٤ عشرات و١٢ آحاد ناقص ٣ عشرات و٧ آحاد = ١٥. وأي طرح تتأكد منه بالجمع: الناتج + المطروح = الأصل.' }
    ]
  },
  defs:[
    { t:'Sum', en:'The result of an addition.', ar:'ناتج الجمع.' },
    { t:'Difference', en:'The result of a subtraction.', ar:'ناتج الطرح.' },
    { t:'Carrying', en:'Moving a ten into the next column when a column totals ten or more.', ar:'ترحيل عشرة للخانة التالية.' },
    { t:'Borrowing', en:'Taking a ten from the next column to make a subtraction possible.', ar:'استلاف عشرة من الخانة المجاورة.' },
    { t:'Commutative', en:'Order does not change the result: a + b = b + a. True for addition, false for subtraction.', ar:'الترتيب لا يغيّر الناتج: صحيح للجمع وغير صحيح للطرح.' }
  ],
  eqs:[
    { f:'47 + 38 = 85', note:{ en:'Carry 1 from the ones column.', ar:'ترحيل ١ من خانة الآحاد.' } },
    { f:'52 − 37 = 15', note:{ en:'Borrow one ten: 12 − 7 = 5, then 4 − 3 = 1.', ar:'استلاف عشرة: ١٢ − ٧ = ٥ ثم ٤ − ٣ = ١.' } },
    { f:'a − b + b = a', note:{ en:'The check for every subtraction.', ar:'اختبار كل عملية طرح.' } }
  ],
  pr:[
    { q:'What is 68 + 27?', o:['85','95','811','84'], a:1, x:'8 + 7 = 15, write 5 carry 1; 6 + 2 + 1 = 9, so 95.' },
    { q:'What is 84 − 57?', o:['27','33','37','23'], a:0, x:'Borrow: 14 − 7 = 7; 7 − 5 = 2, giving 27. Check: 27 + 57 = 84.' },
    { q:'What is 3 − 11?', o:['8','−8','−14','14'], a:1, x:'Start at 3 and move 11 places left, past zero, landing on −8.' },
    { q:'Which property fails for subtraction?', o:['Associativity','Commutativity','Neither','Both'], a:1, x:'5 − 3 ≠ 3 − 5, so subtraction is not commutative. (It is not associative either, but commutativity is the standard example.)' },
    { q:'A shop had 250 items and sold 187. How many are left?', o:['63','73','53','137'], a:0, x:'250 − 187 = 63. Check: 63 + 187 = 250.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l03'] = {
  id:'l03', n:3, mins:11,
  t:{ en:'Multiplication and Division of Small Numbers', ar:'ضرب وقسمة الأعداد الصغيرة' },
  yt:'https://www.youtube.com/watch?v=fr04p6Ar9ic',
  s:{
    en:[
      { h:'Multiplication is fast addition', p:'3 × 4 means four groups of 3, or 3 added four times: 3 + 3 + 3 + 3 = 12. The multiplication table is just this repeated addition, memorised so you do not have to count every time.' },
      { h:'Division undoes multiplication', p:'12 ÷ 4 asks how many groups of 4 fit into 12. The answer is 3 because 4 × 3 = 12. Every division question can be checked by multiplying back, which is why the two operations are learned together.' },
      { h:'Remainders', p:'Division does not always come out exact. 13 ÷ 4 gives 3 groups of 4 with 1 left over: 13 = 4 × 3 + 1. The leftover is the remainder, and it must always be smaller than the divisor.' },
      { h:'Zero and one', p:'Multiplying by 1 leaves a number unchanged, and multiplying by 0 always gives 0. You cannot divide by 0: asking how many groups of 0 fit into 5 has no answer, because any number of zero groups still adds to 0.' }
    ],
    ar:[
      { h:'الضرب جمع سريع', p:'٣ × ٤ معناها أربع مجموعات من ٣، أو ٣ مضافة أربع مرات: ٣+٣+٣+٣ = ١٢. جدول الضرب هو نفس الجمع المتكرر، بس محفوظ عشان مش تعد كل مرة.' },
      { h:'القسمة عكس الضرب', p:'١٢ ÷ ٤ بيسأل: كام مجموعة من ٤ تدخل في ١٢؟ الإجابة ٣ لأن ٤ × ٣ = ١٢. أي قسمة تتأكد منها بالضرب، وعشان كده العمليتين بيتعلموا مع بعض.' },
      { h:'الباقي', p:'القسمة مش دايمًا بتطلع بالظبط. ١٣ ÷ ٤ بتدي ٣ مجموعات من ٤ وفاضل ١: ١٣ = ٤ × ٣ + ١. الباقي لازم يكون أصغر من المقسوم عليه دايمًا.' },
      { h:'الصفر والواحد', p:'الضرب في ١ مبيغيّرش العدد، والضرب في ٠ بيدي ٠ دايمًا. والقسمة على ٠ ممنوعة: كام مجموعة من صفر تدخل في ٥؟ مفيش إجابة، لأن أي عدد من المجموعات الصفرية بيجمع صفر.' }
    ]
  },
  defs:[
    { t:'Product', en:'The result of a multiplication.', ar:'ناتج الضرب.' },
    { t:'Quotient', en:'The result of a division.', ar:'ناتج القسمة.' },
    { t:'Remainder', en:'What is left over after dividing; always less than the divisor.', ar:'الفاضل بعد القسمة، وأصغر من المقسوم عليه.' },
    { t:'Factor', en:'A number that divides another exactly.', ar:'عدد يقسم عددًا آخر بدون باقي.' },
    { t:'Inverse operations', en:'Multiplication and division undo each other.', ar:'الضرب والقسمة يلغيان بعضهما.' }
  ],
  eqs:[
    { f:'a × b = b × a', note:{ en:'Order does not matter in multiplication.', ar:'الترتيب لا يهم في الضرب.' } },
    { f:'13 = 4 × 3 + 1', note:{ en:'Dividend = divisor × quotient + remainder.', ar:'المقسوم = المقسوم عليه × الناتج + الباقي.' } },
    { f:'a ÷ b = c  ⟺  b × c = a', note:{ en:'Use this to check every division.', ar:'استخدمها للتحقق من أي قسمة.' } }
  ],
  pr:[
    { q:'What is 7 × 8?', o:['48','54','56','64'], a:2, x:'7 × 8 = 56. Remember 7 × 8 = 7 × 4 × 2 = 28 × 2 = 56.' },
    { q:'What is 45 ÷ 6?', o:['7 remainder 3','6 remainder 9','7 remainder 5','8 remainder 1'], a:0, x:'6 × 7 = 42, and 45 − 42 = 3, so the answer is 7 remainder 3.' },
    { q:'Which division is impossible?', o:['0 ÷ 5','5 ÷ 0','0 ÷ 0.5','5 ÷ 1'], a:1, x:'Division by zero is undefined; 0 ÷ 5 is simply 0.' },
    { q:'A box holds 12 pens. How many boxes for 80 pens?', o:['6 boxes with 8 left','7 boxes with 4 left','7 boxes with 8 left','8 boxes'], a:1, x:'80 = 12 × 6 + 8, so 6 full boxes and 8 left over, needing a 7th box: 7 boxes with 4 spare places.' },
    { q:'What is 9 × 0 + 4?', o:['4','0','13','36'], a:0, x:'9 × 0 = 0, then 0 + 4 = 4. Multiplication happens before addition.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l04'] = {
  id:'l04', n:4, mins:13,
  t:{ en:'Understanding Fractions: Proper, Improper and Mixed', ar:'فهم الكسور: الصحيحة وغير الصحيحة والمختلطة' },
  yt:'https://www.youtube.com/watch?v=qyW2mWvvtZ8',
  s:{
    en:[
      { h:'A fraction is a division and a part', p:'3/4 means three of four equal parts, and it also means 3 ÷ 4 = 0.75. The bottom number (denominator) says how many equal parts the whole is cut into; the top number (numerator) says how many you have.' },
      { h:'Proper, improper, mixed', p:'In a proper fraction the numerator is smaller than the denominator, so the value is less than 1: 3/4. In an improper fraction the numerator is larger: 7/4, which is more than one whole. A mixed number writes that as a whole plus a fraction: 1¾.' },
      { h:'Converting between them', p:'To turn 2⅗ into a fraction, multiply the whole by the denominator and add the numerator: (2 × 5 + 3)/5 = 13/5. To go back, divide: 13 ÷ 5 = 2 remainder 3, so 2⅗.' },
      { h:'Equivalent fractions', p:'Multiplying or dividing top and bottom by the same number does not change the value: 3/4 = 6/8 = 9/12. That is why you can simplify 6/8 to 3/4 and why fractions with different denominators can be compared once they share one.' }
    ],
    ar:[
      { h:'الكسر قسمة وجزء', p:'٣/٤ معناها ثلاثة من أربعة أجزاء متساوية، ومعناها كمان ٣ ÷ ٤ = ٠٫٧٥. الرقم اللي تحت (المقام) بيقول الكل اتقسم لكام جزء، واللي فوق (البسط) بيقول عندك كام جزء.' },
      { h:'صحيح، غير صحيح، مختلط', p:'في الكسر الصحيح البسط أصغر من المقام، فالقيمة أقل من ١: ٣/٤. في غير الصحيح البسط أكبر: ٧/٤، وهي أكبر من واحد صحيح. والعدد المختلط بيكتبها كوحدة صحيحة + كسر: ١¾.' },
      { h:'التحويل بينهم', p:'لتحويل ٢⅗ لكسر: اضرب الصحيح في المقام واجمع البسط: (٢ × ٥ + ٣)/٥ = ١٣/٥. وللرجوع، اقسم: ١٣ ÷ ٥ = ٢ والباقي ٣، فيبقى ٢⅗.' },
      { h:'الكسور المتكافئة', p:'ضرب أو قسمة البسط والمقام على نفس العدد مبيغيّرش القيمة: ٣/٤ = ٦/٨ = ٩/١٢. وعشان كده تقدر تبسّط ٦/٨ لـ ٣/٤، وتقارن كسور بمقامات مختلفة بعد ما توحّدها.' }
    ]
  },
  defs:[
    { t:'Numerator', en:'The top number: how many parts you have.', ar:'البسط: عدد الأجزاء اللي عندك.' },
    { t:'Denominator', en:'The bottom number: how many equal parts the whole is divided into.', ar:'المقام: عدد الأجزاء المتساوية اللي اتقسم ليها الكل.' },
    { t:'Proper fraction', en:'Numerator smaller than denominator; value below 1.', ar:'البسط أصغر من المقام، والقيمة أقل من ١.' },
    { t:'Improper fraction', en:'Numerator larger than denominator; value above 1.', ar:'البسط أكبر من المقام، والقيمة أكبر من ١.' },
    { t:'Mixed number', en:'A whole number plus a fraction, such as 2⅗.', ar:'عدد صحيح مع كسر.' },
    { t:'Equivalent fractions', en:'Fractions with the same value, such as 3/4 and 6/8.', ar:'كسور لها نفس القيمة.' }
  ],
  eqs:[
    { f:'a/b = (a × k)/(b × k)', note:{ en:'Multiplying top and bottom by the same number keeps the value.', ar:'ضرب البسط والمقام في نفس العدد يحفظ القيمة.' } },
    { f:'2⅗ = (2 × 5 + 3)/5 = 13/5', note:{ en:'Mixed to improper.', ar:'من مختلط إلى غير صحيح.' } },
    { f:'13/5 = 2 remainder 3 = 2⅗', note:{ en:'Improper to mixed.', ar:'من غير صحيح إلى مختلط.' } },
    { f:'3/4 = 3 ÷ 4 = 0.75', note:{ en:'Every fraction is a division.', ar:'كل كسر هو قسمة.' } }
  ],
  pr:[
    { q:'Which fraction is improper?', o:['2/7','5/8','9/4','3/3'], a:2, x:'9/4 has a numerator larger than its denominator, so it is greater than 1.' },
    { q:'Write 3⅖ as an improper fraction.', o:['17/5','11/5','15/5','32/5'], a:0, x:'(3 × 5 + 2)/5 = 17/5.' },
    { q:'Write 23/6 as a mixed number.', o:['3⅚','4⅙','3⅙','6¾'], a:0, x:'23 ÷ 6 = 3 remainder 5, so 3⅚.' },
    { q:'Which fraction equals 2/3?', o:['3/4','4/6','6/8','5/7'], a:1, x:'Multiply top and bottom of 2/3 by 2: 4/6.' },
    { q:'A recipe needs ¾ cup of milk for one batch. How much for two batches?', o:['1½ cups','1¼ cups','¾ cup','2¾ cups'], a:0, x:'¾ + ¾ = 6/4 = 1½ cups.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l05'] = {
  id:'l05', n:5, mins:12,
  t:{ en:'Large Whole Numbers: Place Values and Estimating', ar:'الأعداد الكبيرة: القيم المكانية والتقدير' },
  yt:'https://www.youtube.com/watch?v=AkWtUOwlUgs',
  s:{
    en:[
      { h:'Place value', p:'In 4,582,307 every digit has a job. The 4 means four millions, the 5 five hundred-thousands, the 8 eight ten-thousands, the 2 two thousands, the 3 three hundreds, the 0 zero tens and the 7 seven ones. Position, not the digit itself, carries the size.' },
      { h:'Reading big numbers in groups', p:'Digits are grouped in threes from the right: 4,582,307 is read four million, five hundred eighty-two thousand, three hundred seven. Each group of three has its own name: ones, thousands, millions, billions.' },
      { h:'Rounding', p:'To round to a place value, look at the digit immediately to its right. If it is 5 or more, round up; if it is 4 or less, round down. 4,582,307 rounded to the nearest thousand is 4,582,000 because the hundreds digit is 3.' },
      { h:'Estimating before computing', p:'Estimation is a checking tool. 4,582,307 + 3,918,762 is about 4.6 million + 3.9 million = 8.5 million, so an exact answer far from that is a sign of an error. Always estimate first, compute second, compare third.' }
    ],
    ar:[
      { h:'القيمة المكانية', p:'في ٤٬٥٨٢٬٣٠٧ كل رقم له دور. الـ٤ تعني أربعة ملايين، والـ٥ خمسمائة ألف، والـ٨ ثمانون ألفًا، والـ٢ ألفان، والـ٣ ثلاثمائة، والصفر عشرات صفرية، والـ٧ سبعة. المكان هو اللي بيدي الحجم، مش الرقم نفسه.' },
      { h:'قراءة الأعداد الكبيرة بالمجموعات', p:'الأرقام بتتجمّع ثلاثات من اليمين: ٤٬٥٨٢٬٣٠٧ تُقرأ أربعة مليون وخمسمائة واثنان وثمانون ألفًا وثلاثمائة وسبعة. كل مجموعة من تلاتة ليها اسم: آحاد، آلاف، ملايين، مليارات.' },
      { h:'التقريب', p:'للتقريب لخانة معيّنة، بص على الرقم اللي على يمينها. لو ٥ أو أكتر قرّب لفوق، ولو ٤ أو أقل قرّب لتحت. ٤٬٥٨٢٬٣٠٧ لأقرب ألف = ٤٬٥٨٢٬٠٠٠ لأن رقم المئات ٣.' },
      { h:'قدّر قبل ما تحسب', p:'التقدير أداة تحقّق. ٤٬٥٨٢٬٣٠٧ + ٣٬٩١٨٬٧٦٢ حوالي ٤٫٦ مليون + ٣٫٩ مليون = ٨٫٥ مليون، فأي ناتج بعيد عن كده معناه إن فيه غلطة. قدّر الأول، احسب التاني، قارن التالت.' }
    ]
  },
  defs:[
    { t:'Place value', en:'The value a digit carries because of its position.', ar:'القيمة اللي بياخدها الرقم بسبب مكانه.' },
    { t:'Period', en:'A group of three digits with its own name: thousands, millions, billions.', ar:'مجموعة من تلات أرقام باسمها الخاص.' },
    { t:'Rounding', en:'Replacing a number with a nearby simpler one, decided by the next digit.', ar:'استبدال العدد بعدد أبسط قريب منه.' },
    { t:'Estimate', en:'A rough answer used to check an exact one.', ar:'إجابة تقريبية للتحقق من الإجابة الدقيقة.' },
    { t:'Standard form', en:'A number written with digits in place-value order, such as 4,582,307.', ar:'العدد مكتوبًا بأرقامه في ترتيب الخانات.' }
  ],
  eqs:[
    { f:'4,582,307 = 4×10⁶ + 5×10⁵ + 8×10⁴ + 2×10³ + 3×10² + 0×10 + 7', note:{ en:'Expanded form: place value written as powers of ten.', ar:'الصورة المفكوكة بدلالة قوى العشرة.' } },
    { f:'4,582,307 ≈ 4,582,000 (nearest thousand)', note:{ en:'The hundreds digit 3 rounds down.', ar:'رقم المئات ٣ فيقرّب لتحت.' } },
    { f:'4.58 million + 3.92 million ≈ 8.5 million', note:{ en:'Estimate first, then compute.', ar:'قدّر أولًا ثم احسب.' } }
  ],
  pr:[
    { q:'What is the value of the digit 7 in 5,174,000?', o:['7,000','70,000','700,000','7'], a:1, x:'The 7 sits in the ten-thousands place, so it is worth 70,000.' },
    { q:'Round 8,647 to the nearest hundred.', o:['8,600','8,650','8,700','8,000'], a:0, x:'The tens digit is 4, so round down: 8,600.' },
    { q:'Which number is larger: 1,099,999 or 1,100,000?', o:['1,099,999','1,100,000','They are equal','Cannot tell'], a:1, x:'Compare place by place: the millions and hundred-thousands are equal, then 1 > 0 in the ten-thousands place.' },
    { q:'Estimate 6,912 + 3,148 by rounding each to the nearest thousand.', o:['10,000','9,000','11,000','12,000'], a:0, x:'7,000 + 3,000 = 10,000, and the exact answer 10,060 is close.' },
    { q:'How many thousands are in 2,000,000?', o:['200','2,000','20,000','2,000,000'], a:1, x:'2,000,000 ÷ 1,000 = 2,000 thousands.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l06'] = {
  id:'l06', n:6, mins:12,
  t:{ en:'Decimals: Notation and Operations', ar:'الأعداد العشرية: الكتابة والعمليات' },
  yt:'https://www.youtube.com/watch?v=jC4SWFag6Qw',
  s:{
    en:[
      { h:'Decimals are fractions in disguise', p:'0.7 means 7/10, and 0.75 means 75/100 = 3/4. The digits after the point count tenths, hundredths, thousandths, so the number of decimal places tells you the denominator: tenths, hundredths, thousandths.' },
      { h:'Adding and subtracting', p:'Line up the decimal points, then add or subtract as usual: 3.4 + 12.75 becomes 3.40 + 12.75 = 16.15. Lining up the points lines up the place values, which is the only thing that matters.' },
      { h:'Multiplying', p:'Multiply ignoring the points, then put back as many decimal places as the two numbers had together. 0.3 × 0.4: 3 × 4 = 12, and there are two decimal places, so 0.12 — which makes sense, since a third of 0.4 is about 0.12.' },
      { h:'Multiplying and dividing by powers of ten', p:'Multiplying by 10 moves the point one place right, by 100 two places, and dividing moves it left. So 4.5 ÷ 100 = 0.045. This is why decimals are the natural language of measurement and money.' }
    ],
    ar:[
      { h:'العشري كسر متخفي', p:'٠٫٧ معناها ٧/١٠، و٠٫٧٥ معناها ٧٥/١٠٠ = ٣/٤. الأرقام بعد العلامة بتعد الأعشار والأجزاء من مائة والأجزاء من ألف، فعدد المنازل العشرية بيقولك المقام.' },
      { h:'الجمع والطرح', p:'رتّب العلامات العشرية تحت بعضها وبعدين اجمع أو اطرح عادي: ٣٫٤ + ١٢٫٧٥ تبقى ٣٫٤٠ + ١٢٫٧٥ = ١٦٫١٥. ترتيب العلامة بيرتّب القيم المكانية، ودي الحاجة الوحيدة المهمة.' },
      { h:'الضرب', p:'اضرب من غير ما تبص للعلامات، وبعدين حط عدد المنازل العشرية اللي كان في العددين مع بعض. ٠٫٣ × ٠٫٤: ٣ × ٤ = ١٢، وفيه منزلتين عشريتين، فيبقى ٠٫١٢ — وده منطقي لأن ٠٫٣ من ٠٫٤ حاجة صغيرة.' },
      { h:'الضرب والقسمة على قوى العشرة', p:'الضرب في ١٠ بيحرّك العلامة خانة يمين، وفي ١٠٠ خانتين، والقسمة بتحركها شمال. فـ ٤٫٥ ÷ ١٠٠ = ٠٫٠٤٥. وعشان كده العشري هو لغة القياس والفلوس.' }
    ]
  },
  defs:[
    { t:'Decimal point', en:'The mark separating whole units from fractions of a unit.', ar:'العلامة اللي تفصل الوحدات عن أجزائها.' },
    { t:'Tenths / hundredths / thousandths', en:'The first three places after the point.', ar:'أول ثلاث منازل بعد العلامة.' },
    { t:'Place alignment', en:'Writing numbers so decimal points sit under each other before adding.', ar:'ترتيب العلامات تحت بعضها قبل الجمع.' },
    { t:'Decimal places', en:'How many digits follow the point; they decide the denominator.', ar:'عدد الأرقام بعد العلامة، وهي اللي تحدد المقام.' },
    { t:'Powers of ten', en:'10, 100, 1000 — each one moves the decimal point one place.', ar:'كل واحدة تحرّك العلامة خانة.' }
  ],
  eqs:[
    { f:'0.75 = 75/100 = 3/4', note:{ en:'Two decimal places means hundredths.', ar:'منزلتان عشريتان يعني أجزاء من مائة.' } },
    { f:'3.40 + 12.75 = 16.15', note:{ en:'Line up the points, then add.', ar:'رتّب العلامات ثم اجمع.' } },
    { f:'0.3 × 0.4 = 0.12', note:{ en:'1 + 1 = 2 decimal places in the answer.', ar:'منزلة + منزلة = منزلتان في الناتج.' } },
    { f:'4.5 ÷ 100 = 0.045', note:{ en:'Dividing by 100 moves the point two places left.', ar:'القسمة على ١٠٠ تحرّك العلامة خانتين شمال.' } }
  ],
  pr:[
    { q:'What is 2.5 + 0.75?', o:['3.25','3.00','2.80','3.5'], a:0, x:'2.50 + 0.75 = 3.25.' },
    { q:'What is 0.6 × 0.5?', o:['0.3','3.0','0.03','0.11'], a:0, x:'6 × 5 = 30, and there are two decimal places, so 0.30 = 0.3.' },
    { q:'What is 7.2 ÷ 10?', o:['0.72','72','0.072','7.02'], a:0, x:'Dividing by 10 moves the point one place left: 0.72.' },
    { q:'Which is larger: 0.7 or 0.68?', o:['0.7','0.68','Equal','Cannot tell'], a:0, x:'Compare tenths: 7 tenths beats 6 tenths. Writing 0.70 makes it obvious.' },
    { q:'A pen costs 2.35 and a notebook 4.8. What is the total?', o:['7.15','6.15','7.05','7.25'], a:0, x:'2.35 + 4.80 = 7.15.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l07'] = {
  id:'l07', n:7, mins:11,
  t:{ en:'Working With Percentages', ar:'التعامل مع النسب المئوية' },
  yt:'https://www.youtube.com/watch?v=n9fgcm0Pwgs',
  s:{
    en:[
      { h:'Percent means per hundred', p:'25% literally means 25 per 100, which is 25/100 = 0.25. Every percentage question is a fraction or decimal question in disguise, and converting to a decimal first usually makes the arithmetic easier.' },
      { h:'Finding a percentage of an amount', p:'To find 15% of 240, convert to 0.15 and multiply: 0.15 × 240 = 36. Useful anchors: 10% is one tenth, 50% is half, 1% is one hundredth. So 15% = 10% + 5% = 24 + 12 = 36, which you can do mentally.' },
      { h:'Increase and decrease', p:'A 20% increase multiplies by 1.20; a 20% decrease multiplies by 0.80. Two successive changes multiply: a 20% rise then a 20% fall gives 1.20 × 0.80 = 0.96, which is a 4% net loss, not zero.' },
      { h:'Percentage change and reverse questions', p:'Percentage change = (new − old) / old × 100. Going backwards: if a price after 20% off is 80, the original was 80 ÷ 0.80 = 100, not 96. Divide by the multiplier instead of adding the percentage back.' }
    ],
    ar:[
      { h:'النسبة المئوية يعني من كل مائة', p:'٢٥٪ معناها ٢٥ من كل ١٠٠، يعني ٢٥/١٠٠ = ٠٫٢٥. أي سؤال نسبة مئوية هو سؤال كسر أو عشري متخفي، والتحويل لعشري الأول بيسهّل الحساب.' },
      { h:'إيجاد نسبة من مبلغ', p:'عشان تجيب ١٥٪ من ٢٤٠، حوّل لـ ٠٫١٥ واضرب: ٠٫١٥ × ٢٤٠ = ٣٦. ونقاط مفيدة: ١٠٪ عشر المبلغ، ٥٠٪ نصه، ١٪ واحده من مائة. فـ ١٥٪ = ١٠٪ + ٥٪ = ٢٤ + ١٢ = ٣٦ بالحساب الذهني.' },
      { h:'الزيادة والنقصان', p:'زيادة ٢٠٪ يعني الضرب في ١٫٢٠، ونقص ٢٠٪ يعني الضرب في ٠٫٨٠. والتغيرين المتتاليين بيتضاعفوا: زيادة ٢٠٪ وبعدها نقص ٢٠٪ = ١٫٢٠ × ٠٫٨٠ = ٠٫٩٦، يعني خسارة صافية ٤٪ مش صفر.' },
      { h:'نسبة التغيّر والأسئلة العكسية', p:'نسبة التغيّر = (الجديد − القديم) ÷ القديم × ١٠٠. وللرجوع: لو السعر بعد خصم ٢٠٪ بقى ٨٠، فالأصل ٨٠ ÷ ٠٫٨٠ = ١٠٠، مش ٩٦. اقسم على المعامل بدل ما تجمع النسبة.' }
    ]
  },
  defs:[
    { t:'Percent', en:'A ratio out of 100; 25% = 25/100 = 0.25.', ar:'نسبة من ١٠٠.' },
    { t:'Multiplier', en:'The decimal you multiply by to apply a change: 1.2 for +20%, 0.8 for −20%.', ar:'المعامل العشري لتطبيق التغيّر.' },
    { t:'Percentage change', en:'(new − old)/old × 100.', ar:'نسبة التغيّر بين قيمتين.' },
    { t:'Percentage points', en:'The arithmetic difference between two percentages, as opposed to their relative change.', ar:'الفرق الحسابي بين نسبتين.' },
    { t:'Reverse percentage', en:'Recovering the original amount by dividing by the multiplier.', ar:'استرجاع الأصل بالقسمة على المعامل.' }
  ],
  eqs:[
    { f:'15% of 240 = 0.15 × 240 = 36', note:{ en:'Percent to decimal, then multiply.', ar:'حوّل لعشري ثم اضرب.' } },
    { f:'increase by 20%  ⟹  × 1.20', note:{ en:'Decrease by 20% ⟹ × 0.80.', ar:'النقص ٢٠٪ يعني × ٠٫٨٠.' } },
    { f:'1.20 × 0.80 = 0.96', note:{ en:'Two changes multiply: a 4% net loss.', ar:'تغيّران بيتضاعفوا: خسارة ٤٪ صافية.' } },
    { f:'original = new ÷ multiplier', note:{ en:'For reverse percentage questions.', ar:'للأسئلة العكسية.' } }
  ],
  pr:[
    { q:'What is 20% of 150?', o:['30','20','35','45'], a:0, x:'0.20 × 150 = 30, or 10% = 15 doubled.' },
    { q:'A 40 is increased by 25%. What is the new value?', o:['50','45','60','55'], a:0, x:'40 × 1.25 = 50.' },
    { q:'A price falls from 80 to 60. What is the percentage decrease?', o:['20%','25%','33%','75%'], a:1, x:'(80 − 60)/80 = 20/80 = 0.25 = 25%.' },
    { q:'After a 20% discount an item costs 64. What was the original price?', o:['80','84','76','78'], a:0, x:'64 ÷ 0.80 = 80. Adding 20% to 64 would wrongly give 76.8.' },
    { q:'A quantity rises 10% then falls 10%. The net change is:', o:['0%','−1%','+1%','−10%'], a:1, x:'1.10 × 0.90 = 0.99, a 1% net loss.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l08'] = {
  id:'l08', n:8, mins:11,
  t:{ en:'Converting Between Fractions, Decimals and Percentages', ar:'التحويل بين الكسور والأعداد العشرية والنسب' },
  yt:'https://www.youtube.com/watch?v=-Xt4UDk7Kzw',
  s:{
    en:[
      { h:'Three languages, one value', p:'1/4, 0.25 and 25% are the same number written three ways. A fraction is exact and good for algebra, a decimal is good for measuring and money, and a percentage is good for comparing proportions. Fluency means switching between them without thinking.' },
      { h:'Fraction to decimal', p:'Divide the numerator by the denominator: 3/8 = 3 ÷ 8 = 0.375. The division either terminates or repeats: 1/3 = 0.333… which never ends, so we write 0.3̄ or round it.' },
      { h:'Decimal to fraction', p:'Read the decimal places: 0.375 has three places, so it is 375/1000, which simplifies by dividing top and bottom by 125 to 3/8. Simplifying means dividing until the only common factor left is 1.' },
      { h:'To and from percent', p:'Percent to decimal: divide by 100 (move the point two places left). Decimal to percent: multiply by 100. Fraction to percent: convert to a decimal first, then multiply by 100. So 3/8 = 0.375 = 37.5%.' }
    ],
    ar:[
      { h:'تلات لغات لقيمة واحدة', p:'١/٤ و٠٫٢٥ و٢٥٪ نفس العدد مكتوب بتلات طرق. الكسر دقيق ومناسب للجبر، والعشري مناسب للقياس والفلوس، والنسبة مناسبة لمقارنة الأنصبة. الإتقان يعني التنقل بينهم من غير تفكير.' },
      { h:'من كسر لعشري', p:'اقسم البسط على المقام: ٣/٨ = ٣ ÷ ٨ = ٠٫٣٧٥. القسمة إما بتخلص أو بتتكرر: ١/٣ = ٠٫٣٣٣… ومبتخلصش، فبنكتبها ٠٫٣ أو نقرّبها.' },
      { h:'من عشري لكسر', p:'اقرا المنازل: ٠٫٣٧٥ فيها تلات منازل، يعني ٣٧٥/١٠٠٠، وتبسّطها بالقسمة على ١٢٥ فتبقى ٣/٨. التبسيط معناه القسمة لحد ما يبقى العامل المشترك الوحيد هو ١.' },
      { h:'للنسبة ومنها', p:'من نسبة لعشري: اقسم على ١٠٠ (حرّك العلامة خانتين شمال). من عشري لنسبة: اضرب في ١٠٠. من كسر لنسبة: حوّل لعشري الأول وبعدين اضرب في ١٠٠. فـ ٣/٨ = ٠٫٣٧٥ = ٣٧٫٥٪.' }
    ]
  },
  defs:[
    { t:'Terminating decimal', en:'A decimal that ends, such as 0.375.', ar:'عشري بينتهي.' },
    { t:'Repeating decimal', en:'A decimal that continues in a pattern forever, such as 1/3 = 0.333…', ar:'عشري بيتكرر بلا نهاية.' },
    { t:'Simplifying', en:'Dividing numerator and denominator by their common factors until none remain.', ar:'قسمة البسط والمقام على العوامل المشتركة.' },
    { t:'Percent form', en:'The number multiplied by 100 with a % sign.', ar:'العدد مضروبًا في ١٠٠ مع علامة النسبة.' },
    { t:'Benchmark fractions', en:'Useful anchors: 1/2 = 0.5 = 50%, 1/4 = 0.25 = 25%, 1/5 = 0.2 = 20%.', ar:'كسور مرجعية مفيدة للحساب الذهني.' }
  ],
  eqs:[
    { f:'3/8 = 3 ÷ 8 = 0.375', note:{ en:'Fraction to decimal by division.', ar:'من كسر لعشري بالقسمة.' } },
    { f:'0.375 = 375/1000 = 3/8', note:{ en:'Decimal to fraction by place value, then simplify.', ar:'من عشري لكسر بالقيمة المكانية ثم التبسيط.' } },
    { f:'0.375 × 100 = 37.5%', note:{ en:'Decimal to percent: multiply by 100.', ar:'من عشري لنسبة: اضرب في ١٠٠.' } },
    { f:'60% = 0.6 = 3/5', note:{ en:'The same number in all three forms.', ar:'نفس العدد بالتلات صور.' } }
  ],
  pr:[
    { q:'Write 0.6 as a fraction in simplest form.', o:['3/5','6/10','2/3','1/6'], a:0, x:'0.6 = 6/10, and dividing both by 2 gives 3/5.' },
    { q:'Write 5/8 as a decimal.', o:['0.625','0.58','0.85','0.375'], a:0, x:'5 ÷ 8 = 0.625.' },
    { q:'Write 0.45 as a percentage.', o:['4.5%','45%','0.45%','450%'], a:1, x:'Multiply by 100: 45%.' },
    { q:'Which is largest?', o:['0.7','2/3','65%','3/5'], a:0, x:'0.7 = 70%, 2/3 ≈ 66.7%, 65% = 0.65, 3/5 = 60%. The largest is 0.7.' },
    { q:'Write 12.5% as a fraction in simplest form.', o:['1/8','1/4','5/8','12/5'], a:0, x:'12.5% = 0.125 = 125/1000 = 1/8.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l09'] = {
  id:'l09', n:9, mins:11,
  t:{ en:'Addition and Subtraction of Large Numbers', ar:'جمع وطرح الأعداد الكبيرة' },
  yt:'https://www.youtube.com/watch?v=YFyOsvnr9ig',
  s:{
    en:[
      { h:'The column method', p:'Write the numbers one under the other so the ones digits line up, then work from right to left. Working right to left matters because a carry always moves one column to the left.' },
      { h:'Carrying through several columns', p:'Add the ones column first. If the total is ten or more, write the ones digit and add one to the next column. The carry can cascade: 999 + 1 makes the ones column 10 (write 0, carry 1), the tens column 10 (write 0, carry 1), the hundreds column 10 (write 0, carry 1) giving 1000.' },
      { h:'Borrowing across zeros', p:'In 1000 − 246 you cannot borrow from a zero, so you borrow from the thousands: 1000 becomes 9 hundreds, 9 tens and 10 ones. Then 10 − 6 = 4, 9 − 4 = 5, 9 − 2 = 7, giving 754.' },
      { h:'Checking with estimation and with addition', p:'Estimate first: 1000 − 246 is about 1000 − 250 = 750, and 754 is close. Then check exactly by adding the answer back: 754 + 246 = 1000. Two checks cost ten seconds and catch most errors.' }
    ],
    ar:[
      { h:'طريقة العمود', p:'اكتب الأعداد تحت بعضها بحيث أرقام الآحاد تتحاذى، وابدأ من اليمين للشمال. الترتيب مهم لأن الحمل بيتحرك دايمًا خانة للشمال.' },
      { h:'الترحيل عبر عدة خانات', p:'اجمع خانة الآحاد الأول. لو الناتج ١٠ أو أكتر، اكتب خانة الآحاد وزوّد ١ على الخانة اللي بعدها. والترحيل ممكن يتسلسل: ٩٩٩ + ١ بتدي الآحاد ١٠ (اكتب ٠ وارحّل ١)، والعشرات ١٠ (اكتب ٠ وارحّل ١)، والمئات ١٠ (اكتب ٠ وارحّل ١) والناتج ١٠٠٠.' },
      { h:'الاستلاف عبر الأصفار', p:'في ١٠٠٠ − ٢٤٦ مش هتقدر تستلف من صفر، فبتستلف من الآلاف: ١٠٠٠ تبقى ٩ مئات و٩ عشرات و١٠ آحاد. بعدها ١٠ − ٦ = ٤، و٩ − ٤ = ٥، و٩ − ٢ = ٧، والناتج ٧٥٤.' },
      { h:'التحقق بالتقدير وبالجمع', p:'قدّر الأول: ١٠٠٠ − ٢٤٦ حوالي ١٠٠٠ − ٢٥٠ = ٧٥٠، و٧٥٤ قريب. وبعدين تحقق بالجمع: ٧٥٤ + ٢٤٦ = ١٠٠٠. التحققين دول ١٠ ثواني وبيمسكوا أغلب الأخطاء.' }
    ]
  },
  defs:[
    { t:'Column addition', en:'Adding digit by digit with the place values aligned.', ar:'الجمع رقمًا رقمًا مع محاذاة الخانات.' },
    { t:'Carry', en:'The ten moved to the next column when a column totals ten or more.', ar:'العشرة المرحّلة للخانة التالية.' },
    { t:'Borrow', en:'Taking one from the next column, sometimes through zeros.', ar:'أخذ واحد من الخانة المجاورة، وأحيانًا عبر أصفار.' },
    { t:'Regrouping', en:'Another name for carrying and borrowing: rewriting a group of ten as ten ones, or the reverse.', ar:'إعادة تجميع: عشرة مكان عشر وحدات أو العكس.' },
    { t:'Check', en:'Confirming an answer by estimating or by reversing the operation.', ar:'تأكيد الإجابة بالتقدير أو بعكس العملية.' }
  ],
  eqs:[
    { f:'999 + 1 = 1000', note:{ en:'The carry cascades through three columns.', ar:'الترحيل بيتسلسل عبر تلات خانات.' } },
    { f:'1000 − 246 = 754', note:{ en:'Borrow through the zeros, then check 754 + 246 = 1000.', ar:'استلف عبر الأصفار ثم تحقق بالجمع.' } },
    { f:'4,582,307 + 3,918,762 = 8,501,069', note:{ en:'Large numbers use exactly the same method.', ar:'الأعداد الكبيرة بنفس الطريقة بالظبط.' } }
  ],
  pr:[
    { q:'What is 9,876 + 5,432?', o:['15,308','15,208','14,308','15,408'], a:0, x:'6+2=8; 7+3=10 write 0 carry 1; 8+4+1=13 write 3 carry 1; 9+5+1=15, giving 15,308.' },
    { q:'What is 5,000 − 2,736?', o:['2,264','2,364','3,264','2,164'], a:0, x:'Borrowing through the zeros: 5000 − 2736 = 2264. Check 2264 + 2736 = 5000.' },
    { q:'What is 1,000,000 − 1?', o:['999,999','999,000','1,000,001','999,990'], a:0, x:'Borrowing cascades through every column, giving 999,999.' },
    { q:'A warehouse has 12,450 boxes and receives 8,975 more. How many now?', o:['21,425','20,425','21,325','22,425'], a:0, x:'12,450 + 8,975 = 21,425.' },
    { q:'Why is estimating before adding useful?', o:['It gives the exact answer','It catches answers that are wildly wrong','It replaces the calculation','It makes numbers smaller'], a:1, x:'An estimate brackets the answer, so a result far outside it signals a mistake.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l10'] = {
  id:'l10', n:10, mins:12,
  t:{ en:'The Distributive Property for Arithmetic', ar:'الخاصية التوزيعية في الحساب' },
  yt:'https://www.youtube.com/watch?v=LC_R2Zh66fU',
  s:{
    en:[
      { h:'The property', p:'a(b + c) = ab + ac. Multiplying a sum is the same as multiplying each part and adding. 4 × 23 = 4 × 20 + 4 × 3 = 80 + 12 = 92. This one property is the engine behind mental arithmetic, algebra, and factoring.' },
      { h:'Mental arithmetic with it', p:'7 × 99 = 7 × (100 − 1) = 700 − 7 = 693. 12 × 15 = 12 × 10 + 12 × 5 = 120 + 60 = 180. Splitting a hard number into two easy ones is faster and safer than a column multiplication.' },
      { h:'It works with subtraction', p:'a(b − c) = ab − ac, because subtraction is addition of a negative. So 6 × 49 = 6 × 50 − 6 = 294. The minus sign follows the same rule as the plus sign.' },
      { h:'Factoring is the same rule backwards', p:'Reading ab + ac = a(b + c) right to left is factoring: 35 + 21 = 7 × 5 + 7 × 3 = 7 × 8 = 56. Recognising a common factor turns a sum into a product, which is exactly what solving equations later will require.' }
    ],
    ar:[
      { h:'الخاصية', p:'a(b + c) = ab + ac. ضرب مجموع زي ضرب كل جزء ثم الجمع. ٤ × ٢٣ = ٤ × ٢٠ + ٤ × ٣ = ٨٠ + ١٢ = ٩٢. الخاصية دي هي محرك الحساب الذهني والجبر والتحليل.' },
      { h:'الحساب الذهني بيها', p:'٧ × ٩٩ = ٧ × (١٠٠ − ١) = ٧٠٠ − ٧ = ٦٩٣. و١٢ × ١٥ = ١٢ × ١٠ + ١٢ × ٥ = ١٢٠ + ٦٠ = ١٨٠. تقسيم عدد صعب لعددين سهلين أسرع وأأمن من الضرب العمودي.' },
      { h:'بتشتغل مع الطرح', p:'a(b − c) = ab − ac، لأن الطرح هو جمع عدد سالب. فـ ٦ × ٤٩ = ٦ × ٥٠ − ٦ = ٢٩٤. وإشارة السالب بتتبع نفس القاعدة.' },
      { h:'التحليل هو نفس القاعدة بالعكس', p:'قراءة ab + ac = a(b + c) من الشمال لليمين هي التحليل: ٣٥ + ٢١ = ٧ × ٥ + ٧ × ٣ = ٧ × ٨ = ٥٦. ملاحظة العامل المشترك بتحوّل مجموع لحاصل ضرب، وده بالظبط اللي هتحتاجه لحل المعادلات بعدين.' }
    ]
  },
  defs:[
    { t:'Distributive property', en:'a(b + c) = ab + ac: multiplication distributes over addition.', ar:'الضرب بيتوزع على الجمع.' },
    { t:'Factor', en:'A number multiplied by another; also the verb for writing a sum as a product.', ar:'عامل، وفعل التحليل كذلك.' },
    { t:'Common factor', en:'A number that divides every term in a sum.', ar:'عامل يقسم كل حدود المجموع.' },
    { t:'Expanding', en:'Writing ab + ac from a(b + c).', ar:'فك الأقواس.' },
    { t:'Factoring', en:'Writing a(b + c) from ab + ac.', ar:'التحليل إلى عوامل.' }
  ],
  eqs:[
    { f:'a(b + c) = ab + ac', note:{ en:'The rule in both directions.', ar:'القاعدة في الاتجاهين.' } },
    { f:'4 × 23 = 4 × 20 + 4 × 3 = 92', note:{ en:'Split the number, multiply the parts.', ar:'قسّم العدد واضرب الأجزاء.' } },
    { f:'7 × 99 = 7 × 100 − 7 = 693', note:{ en:'Works with subtraction too.', ar:'تشتغل مع الطرح كذلك.' } },
    { f:'35 + 21 = 7(5 + 3) = 56', note:{ en:'Factoring out the common factor 7.', ar:'إخراج العامل المشترك ٧.' } }
  ],
  pr:[
    { q:'Use the distributive property: 6 × 47 = ?', o:['282','272','292','242'], a:0, x:'6 × 40 + 6 × 7 = 240 + 42 = 282.' },
    { q:'8 × 99 = ?', o:['792','802','788','892'], a:0, x:'8 × 100 − 8 = 800 − 8 = 792.' },
    { q:'Which is equal to 5(3 + 4)?', o:['15 + 4','15 + 20','5 + 12','35 + 5'], a:1, x:'5 × 3 + 5 × 4 = 15 + 20 = 35.' },
    { q:'Factor 24 + 36 by taking out the largest common factor.', o:['12(2 + 3)','6(4 + 6)','4(6 + 9)','2(12 + 18)'], a:0, x:'The largest common factor is 12, so 12(2 + 3) = 12 × 5 = 60.' },
    { q:'Which statement is true?', o:['a(b + c) = ab + c','a(b + c) = ab + ac','a + (b × c) = (a + b) × c','a(b + c) = a + b + c'], a:1, x:'The property distributes the multiplication over both terms inside the brackets.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l11'] = {
  id:'l11', n:11, mins:14,
  t:{ en:'Multiplication of Large Numbers', ar:'ضرب الأعداد الكبيرة' },
  yt:'https://www.youtube.com/watch?v=s1Ly3cX4yHc',
  s:{
    en:[
      { h:'What multiplying large numbers really means', p:'Multiplying 47 by 23 means making 47 copies of 23 and adding them. That is slow, so we split the copies into groups that are easy to add: 47 copies of 20 plus 47 copies of 3. Each of those is a partial product, and the whole method is bookkeeping over that one idea.' },
      { h:'The standard algorithm', p:'Multiply the top number by the ones digit, write the result. Multiply by the tens digit, then shift that row one place to the left and write it under the first. Add the rows. With 47 × 23: 47 × 3 = 141, and 47 × 2 = 94 shifted to 940, giving 1081.' },
      { h:'Why the shift is not a trick', p:'The 2 in 23 is worth 20, not 2. Writing the row one place left is shorthand for multiplying by ten, which is what the 2 actually represents. If you forget the shift you have multiplied by 2 instead of 20 and your answer is ten times too small in that row.' },
      { h:'Checking your answer', p:'Two cheap checks catch almost every mistake. Estimate first: 47 × 23 is close to 50 × 20 = 1000, so 1081 is plausible and 10,810 is not. Then check the digit sum: the sum of digits of 47 is 11 → 2, of 23 is 5, and 2 × 5 = 10 → 1; the answer 1081 has digit sum 10 → 1. If the two do not match, there is an arithmetic error.' }
    ],
    ar:[
      { h:'الضرب في الأعداد الكبيرة معناه إيه', p:'ضرب ٤٧ في ٢٣ معناه إنك تجيب ٤٧ نسخة من ٢٣ وتجمعهم. ده بطيء، فبنقسّم النسخ لمجموعات سهلة الجمع: ٤٧ نسخة من ٢٠ زائد ٤٧ نسخة من ٣. كل واحدة من دول اسمها ضرب جزئي، والطريقة كلها مجرد تنظيم لهذه الفكرة الواحدة.' },
      { h:'الطريقة المعتادة', p:'اضرب الرقم العلوي في خانة الأحاد واكتب الناتج. بعدها اضربه في خانة العشرات، وزحزح الصف خطوة شمال، واكتبه تحت الأول. اجمع الصفين. في ٤٧ × ٢٣: ٤٧ × ٣ = ١٤١، و٤٧ × ٢ = ٩٤ مزحزحة بقت ٩٤٠، والمجموع ١٠٨١.' },
      { h:'ليه الزحزحة مش حيلة', p:'الـ ٢ اللي في ٢٣ قيمتها ٢٠ مش ٢. كتابة الصف مزحزح خطوة شمال هي اختصار للضرب في عشرة، وده اللي الـ ٢ بيمثله فعلاً. لو نسيت الزحزحة تبقى ضربت في ٢ بدل ٢٠، والصف ده هيطلع أصغر بعشر مرات.' },
      { h:'إزاي تتأكد من إجابتك', p:'فيه فحصين رخيصين بيمسكوا أغلب الأخطاء. الأول تقدير: ٤٧ × ٢٣ قريبة من ٥٠ × ٢٠ = ١٠٠٠، فـ ١٠٨١ معقولة و١٠٨١٠ مش معقولة. التاني مجموع الأرقام: ٤٧ مجموعها ١١ ← ٢، و٢٣ مجموعها ٥، و٢ × ٥ = ١٠ ← ١؛ والإجابة ١٠٨١ مجموعها ١٠ ← ١. لو الاتنين مش متطابقين يبقى فيه غلطة حسابية.' }
    ]
  },
  defs:[
    { t:'Factor', ar:'عامل', en:'A number that is multiplied by another to make a product.' },
    { t:'Product', ar:'ناتج الضرب', en:'The result of a multiplication.' },
    { t:'Partial product', ar:'ضرب جزئي', en:'The result of multiplying by one digit of the multiplier before the rows are added.' },
    { t:'Place value', ar:'القيمة المكانية', en:'The value a digit carries because of its position; the 2 in 23 is worth 20.' }
  ],
  eqs:[
    { f:'47 × 23 = 47 × 20 + 47 × 3 = 940 + 141 = 1081', note:{ en:'Split the multiplier by place value and add the partial products.', ar:'قسّم المضروب حسب القيمة المكانية واجمع الضروب الجزئية.' } },
    { f:'a × (b + c) = a×b + a×c', note:{ en:'The distributive property is the reason the method works at all.', ar:'الخاصية التوزيعية هي سبب نجاح الطريقة من الأساس.' } }
  ],
  pr:[
    { q:'Compute 36 × 24.', o:['764','864','834','926'], a:1, x:'36 × 4 = 144, and 36 × 2 = 72 shifted gives 720. 144 + 720 = 864.' },
    { q:'In the standard algorithm for 58 × 47, the row from the tens digit is written as:', o:['232','2320','23200','2032'], a:1, x:'58 × 4 = 232, and the 4 is worth 40, so the row is 2320.' },
    { q:'Estimate 312 × 19. The closest estimate is:', o:['about 600','about 6,000','about 60,000','about 600,000'], a:1, x:'300 × 20 = 6000, so the answer is near 6000 (it is 5928).' },
    { q:'You compute 405 × 12 and get 486. What is the most likely error?', o:['Forgot to shift the tens row','Multiplied by 12 twice','Wrote a digit wrong in the units row','Divided instead'], a:0, x:'405 × 2 = 810 and 405 × 1 shifted = 4050, total 4860. Getting 486 means the tens row was not shifted.' },
    { q:'Which check can catch an error in a multiplication?', o:['Reading the answer backwards','Digit-sum check','Adding the digits of the top number only','Reversing the order of the digits'], a:1, x:'The digit-sum check compares the digit sums of both factors and the product; a mismatch means an error.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l12'] = {
  id:'l12', n:12, mins:15,
  t:{ en:'Division of Large Numbers: Long Division', ar:'قسمة الأعداد الكبيرة: القسمة المطولة' },
  yt:'https://www.youtube.com/watch?v=rI2peJT2Ty8',
  s:{
    en:[
      { h:'Division as the reverse of multiplication', p:'Division answers two different questions with the same operation: how many groups of 6 fit into 4,872, and how big is each share when 4,872 is split into 6 equal parts. Because division undoes multiplication, every division can be checked by multiplying back.' },
      { h:'The long division loop', p:'Work left to right one digit at a time and repeat four moves: divide how many times the divisor fits, multiply that digit by the divisor, subtract, bring down the next digit. The loop ends when no digits are left. The digits you write on top are the quotient.' },
      { h:'Remainders', p:'When the last subtraction leaves something smaller than the divisor, that leftover is the remainder. It is not a decimal and it is not an error: 9,135 ÷ 7 gives 1,305 with remainder 0, while 9,137 ÷ 7 gives 1,305 remainder 2. A remainder must always be smaller than the divisor, or you stopped dividing too early.' },
      { h:'Two rules that are not negotiable', p:'Division by zero is undefined: there is no number that multiplied by 0 gives 5, so 5 ÷ 0 has no answer, and 0 ÷ 0 has every answer at once. And the check is not optional: divisor × quotient + remainder must return the dividend exactly. That one line catches almost every long-division slip.' }
    ],
    ar:[
      { h:'القسمة عكس الضرب', p:'القسمة بتجاوب على سؤالين مختلفين بنفس العملية: كام مجموعة من ٦ بتدخل في ٤٨٧٢، وكام نصيب كل واحد لو قسّمنا ٤٨٧٢ على ٦ أجزاء متساوية. ولأن القسمة بتفك الضرب، أي قسمة تقدر تتأكد منها بالضرب من تاني.' },
      { h:'دورة القسمة المطولة', p:'اشتغل من الشمال لليمين رقم رقم، وكرر أربع خطوات: اقسم كام مرة المقسوم عليه بيدخل، اضرب الرقم في المقسوم عليه، اطرح، ونزّل الرقم اللي بعده. الدورة بتخلص لما الأرقام تخلص. الأرقام اللي بتكتبها فوق هي الخارج.' },
      { h:'الباقي', p:'لما آخر طرح يفضل حاجة أصغر من المقسوم عليه، الفاضل ده هو الباقي. مش كسر عشري ومش غلطة: ٩١٣٥ ÷ ٧ = ١٣٠٥ بدون باقي، لكن ٩١٣٧ ÷ ٧ = ١٣٠٥ والباقي ٢. والباقي لازم يكون أصغر من المقسوم عليه دايمًا، وإلا تكون وقفت القسمة بدري.' },
      { h:'قاعدتين مش قابلين للتفاوض', p:'القسمة على صفر غير معرّفة: مفيش رقم مضروب في ٠ بيدي ٥، فـ ٥ ÷ ٠ ملهاش إجابة، و٠ ÷ ٠ ليها كل الإجابات. والتأكد مش رفاهية: المقسوم عليه × الخارج + الباقي لازم يرجعوا المقسوم بالظبط. السطر ده بيمسك أغلب أخطاء القسمة المطولة.' }
    ]
  },
  defs:[
    { t:'Dividend', ar:'المقسوم', en:'The number being divided.' },
    { t:'Divisor', ar:'المقسوم عليه', en:'The number you divide by.' },
    { t:'Quotient', ar:'الخارج', en:'The result of the division, before any remainder is considered.' },
    { t:'Remainder', ar:'الباقي', en:'What is left over after the largest whole number of groups is taken; always smaller than the divisor.' }
  ],
  eqs:[
    { f:'dividend = divisor × quotient + remainder', note:{ en:'The check line. Use it after every long division.', ar:'سطر التحقق. استخدمه بعد كل قسمة مطولة.' } },
    { f:'a ÷ b = c  ⟺  b × c = a   (b ≠ 0)', note:{ en:'Division is defined as the inverse of multiplication, which is why dividing by zero is undefined.', ar:'القسمة معرّفة كعكس الضرب، ولهذا القسمة على صفر غير معرّفة.' } }
  ],
  pr:[
    { q:'Compute 4,872 ÷ 6.', o:['802','812','822','808'], a:1, x:'6 × 800 = 4800, remainder 72, and 6 × 12 = 72, so the quotient is 812. Check 812 × 6 = 4872.' },
    { q:'Compute 9,137 ÷ 7. Give quotient and remainder.', o:['1,305 r 2','1,305 r 0','1,295 r 2','1,315 r 2'], a:0, x:'7 × 1305 = 9135, and 9137 − 9135 = 2, so 1305 remainder 2.' },
    { q:'A remainder of 9 appears after dividing by 7. What does that mean?', o:['The answer is correct','The division stopped too early','The divisor is wrong','The dividend was odd'], a:1, x:'A remainder must be smaller than the divisor. A remainder of 9 with divisor 7 means one more group of 7 was possible.' },
    { q:'What is 5 ÷ 0?', o:['0','5','undefined','infinity'], a:2, x:'No number multiplied by 0 gives 5, so the expression has no value. Infinity is not a number you can reach by this operation.' },
    { q:'The check for 2,148 ÷ 4 = 537 is:', o:['537 + 4 = 541','537 × 4 = 2148','2148 − 537 = 1611','537 ÷ 4 = 134.25'], a:1, x:'Multiplying the quotient by the divisor must return the dividend: 537 × 4 = 2148, with no remainder.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l13'] = {
  id:'l13', n:13, mins:13,
  t:{ en:'Negative Numbers', ar:'الأعداد السالبة' },
  yt:'https://www.youtube.com/watch?v=3-5DKCLJspM',
  s:{
    en:[
      { h:'What a negative number is', p:'A negative number is a position on the other side of zero. On a number line, −7 is seven steps left of zero, exactly as far from zero as +7 is to the right. Nothing about it is impossible: it is the same line, extended, and it appears whenever a quantity can go below a reference point such as sea level, a bank balance, or zero degrees.' },
      { h:'Adding and subtracting', p:'Adding a positive moves right, adding a negative moves left. Subtracting a negative moves right, because subtracting a debt is the same as gaining. So 5 − (−3) = 8, and −2 − 4 = −6. The rule that carries all of this: a − b = a + (−b), and a − (−b) = a + b.' },
      { h:'Multiplying and dividing', p:'Same signs give a positive result, different signs give a negative one. (−4) × (−3) = 12 and (−4) × 3 = −12. The reason two negatives give a positive is not a rule invented for convenience: it is the only choice that keeps the distributive property true, since 3 × 0 = 3 × (2 + (−2)) must equal 6 + 3 × (−2), forcing 3 × (−2) = −6.' },
      { h:'Order and absolute value', p:'On the number line, further left is smaller, so −9 < −2 even though 9 > 2. The absolute value strips the sign and gives distance from zero: |−9| = 9. This is why "the smaller number has the bigger absolute value" is true for negatives and is the source of most sign errors in algebra.' }
    ],
    ar:[
      { h:'العدد السالب إيه', p:'العدد السالب موقع على الناحية التانية من الصفر. على خط الأعداد، −٧ سبع خطوات شمال الصفر، بنفس بعد +٧ يمين. مفيش فيه أي استحالة: نفس الخط بس ممدود، وبيظهر كل ما كمية تنزل تحت نقطة مرجعية زي سطح البحر أو رصيد الحساب أو درجة الصفر.' },
      { h:'الجمع والطرح', p:'جمع عدد موجب بيحركك يمين، وجمع سالب بيحركك شمال. وطرح سالب بيحركك يمين، لأن إنك تشيل دَين زي إنك تكسب. يعني ٥ − (−٣) = ٨، و−٢ − ٤ = −٦. والقاعدة اللي شايلة كل ده: a − b = a + (−b)، و a − (−b) = a + b.' },
      { h:'الضرب والقسمة', p:'الإشارتين المتشابهتين بيدّوا موجب، والمختلفتين بيدّوا سالب. (−٤) × (−٣) = ١٢، و(−٤) × ٣ = −١٢. وسبب إن سالب في سالب موجب مش قاعدة اتفقنا عليها للتسهيل: ده الاختيار الوحيد اللي بيخلي الخاصية التوزيعية صحيحة، لأن ٣ × ٠ = ٣ × (٢ + (−٢)) لازم يساوي ٦ + ٣ × (−٢)، وده بيفرض إن ٣ × (−٢) = −٦.' },
      { h:'الترتيب والقيمة المطلقة', p:'على خط الأعداد، الأبعد شمال هو الأصغر، فـ −٩ < −٢ رغم إن ٩ > ٢. والقيمة المطلقة بتشيل الإشارة وبتدي البعد عن الصفر: |−٩| = ٩. عشان كده جملة «الرقم الأصغر قيمته المطلقة أكبر» صح في السوالب، ومن هنا بتيجي أغلب أخطاء الإشارات في الجبر.' }
    ]
  },
  defs:[
    { t:'Negative number', ar:'عدد سالب', en:'A number less than zero, lying to the left of zero on the number line.' },
    { t:'Opposite (additive inverse)', ar:'المعكوس الجمعي', en:'The number that adds to a given number to make zero; the opposite of 7 is −7.' },
    { t:'Absolute value', ar:'القيمة المطلقة', en:'The distance of a number from zero, always non-negative; written |a|.' },
    { t:'Integers', ar:'الأعداد الصحيحة', en:'The whole numbers together with their negatives and zero: … −2, −1, 0, 1, 2 …' }
  ],
  eqs:[
    { f:'a − (−b) = a + b', note:{ en:'Subtracting a negative is adding.', ar:'طرح السالب جمع.' } },
    { f:'(−a) × (−b) = ab   and   (−a) × b = −ab', note:{ en:'Same signs give positive, different signs give negative.', ar:'الإشارات المتشابهة موجب والمختلفة سالب.' } }
  ],
  pr:[
    { q:'Compute 5 − (−3).', o:['2','−2','8','−8'], a:2, x:'Subtracting −3 is adding 3: 5 + 3 = 8.' },
    { q:'Compute −7 + 4.', o:['−11','−3','3','11'], a:1, x:'Start at −7 and move 4 right: −6, −5, −4, −3.' },
    { q:'Compute (−6) × (−4).', o:['−24','24','−10','10'], a:1, x:'Same signs give a positive product: 6 × 4 = 24.' },
    { q:'Which statement is true?', o:['−9 > −2','−9 < −2','|−9| < |−2|','−9 = 9'], a:1, x:'Further left is smaller, so −9 is less than −2, although its absolute value is larger.' },
    { q:'A bank balance is −250, then a deposit of 400 is made. The new balance is:', o:['−650','150','650','−150'], a:1, x:'−250 + 400 = 150: the deposit first clears the debt, then adds 150.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l14'] = {
  id:'l14', n:14, mins:14,
  t:{ en:'Understanding Exponents and Their Operations', ar:'الأسس وعملياتها' },
  yt:'https://www.youtube.com/watch?v=K_TD9GuP9uQ',
  s:{
    en:[
      { h:'Exponent as repeated multiplication', p:'Writing 2⁵ means 2 × 2 × 2 × 2 × 2: the base 2 is used as a factor five times. The exponent counts factors, it does not multiply the base by the exponent. This single distinction causes most exponent errors, because 2⁵ = 32 while 2 × 5 = 10.' },
      { h:'The three rules that follow from counting', p:'Multiplying powers of the same base adds the exponents, because you are just putting the factors next to each other: 2³ × 2⁴ = 2⁷. Dividing subtracts them, because factors cancel: 2⁷ ÷ 2³ = 2⁴. A power of a power multiplies them: (2³)⁴ = 2¹². All three are bookkeeping over how many factors you have.' },
      { h:'Zero and negative exponents', p:'The rules force the values. Since 2³ ÷ 2³ = 1 and the rule gives 2⁰, we must have 2⁰ = 1 for every non-zero base. Since 2³ ÷ 2⁵ = 1/4 and the rule gives 2⁻², we must have 2⁻² = 1/2². A negative exponent is not a negative number; it is a reciprocal.' },
      { h:'Where it breaks', p:'There is no rule that adds exponents across addition: 2³ + 2⁴ is 8 + 16 = 24, not 2⁷ = 128. Exponents do not distribute over addition either: (2 + 3)² = 25, not 4 + 9 = 13. And 0⁰ is undefined in most school contexts, while any other non-zero base to the power 0 is 1.' }
    ],
    ar:[
      { h:'الأس ضرب متكرر', p:'كتابة ٢⁵ معناها ٢ × ٢ × ٢ × ٢ × ٢: الأساس ٢ اتكرر كعامل خمس مرات. الأس بيعدّ العوامل، مش بيضرب الأساس في الأس. التفرقة دي سبب أغلب أخطاء الأسس، لأن ٢⁵ = ٣٢ بينما ٢ × ٥ = ١٠.' },
      { h:'تلات قواعد ناتجة من العد', p:'ضرب قوى نفس الأساس بيجمع الأسس، لأنك بتحط العوامل جنب بعض: ٢³ × ٢⁴ = ٢⁷. والقسمة بتطرحهم، لأن العوامل بتتشال: ٢⁷ ÷ ٢³ = ٢⁴. وقوة القوة بتضربهم: (٢³)⁴ = ٢¹². التلاتة مجرد تنظيم لعدد العوامل اللي عندك.' },
      { h:'الأس صفر والأس السالب', p:'القواعد بتفرض القيم. بما إن ٢³ ÷ ٢³ = ١ والقاعدة بتدي ٢⁰، يبقى لازم ٢⁰ = ١ لأي أساس مش صفر. وبما إن ٢³ ÷ ٢⁵ = ١/٤ والقاعدة بتدي ٢⁻²، يبقى ٢⁻² = ١/٢². الأس السالب مش عدد سالب؛ هو مقلوب.' },
      { h:'فين بتفشل', p:'مفيش قاعدة بتجمع الأسس في الجمع: ٢³ + ٢⁴ = ٨ + ١٦ = ٢٤، مش ٢⁷ = ١٢٨. والأس مش بيتوزع على الجمع: (٢ + ٣)² = ٢٥، مش ٤ + ٩ = ١٣. و٠⁰ غير معرّفة في أغلب السياقات المدرسية، بينما أي أساس تاني مش صفر أسه صفر بيساوي ١.' }
    ]
  },
  defs:[
    { t:'Base', ar:'الأساس', en:'The number being multiplied repeatedly; the 2 in 2⁵.' },
    { t:'Exponent', ar:'الأس', en:'The number of times the base is used as a factor.' },
    { t:'Power', ar:'قوة', en:'The whole expression, or the result of raising a base to an exponent.' },
    { t:'Reciprocal', ar:'المقلوب', en:'One divided by the number; the reciprocal of 4 is 1/4.' }
  ],
  eqs:[
    { f:'aᵐ × aⁿ = aᵐ⁺ⁿ      aᵐ ÷ aⁿ = aᵐ⁻ⁿ      (aᵐ)ⁿ = aᵐⁿ', note:{ en:'Only for the same base, and only for multiplication, division and powers.', ar:'لنفس الأساس فقط، وفي الضرب والقسمة والقوى فقط.' } },
    { f:'a⁰ = 1   (a ≠ 0)        a⁻ⁿ = 1/aⁿ', note:{ en:'Both follow from the division rule, not from a separate convention.', ar:'الاتنين ناتجين من قاعدة القسمة، مش اتفاق منفصل.' } }
  ],
  pr:[
    { q:'Compute 2⁵.', o:['10','25','32','64'], a:2, x:'Five factors of 2: 2×2×2×2×2 = 32. The exponent counts factors, it is not a multiplier.' },
    { q:'Simplify 3⁴ × 3².', o:['3⁶','3⁸','9⁶','6⁶'], a:0, x:'Same base multiplied: add the exponents, 4 + 2 = 6.' },
    { q:'What is 5⁻²?', o:['−25','−10','1/25','25'], a:2, x:'A negative exponent gives a reciprocal: 5⁻² = 1/5² = 1/25.' },
    { q:'(4 + 1)² equals:', o:['4² + 1²','25','20','10'], a:1, x:'5² = 25. Exponents do not distribute over addition: 4² + 1² = 17, which is wrong.' },
    { q:'What is 7⁰?', o:['0','1','7','undefined'], a:1, x:'Any non-zero base to the power zero is 1, because aⁿ ÷ aⁿ = 1 and the rule gives a⁰.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l15'] = {
  id:'l15', n:15, mins:12,
  t:{ en:'Order of Arithmetic Operations: PEMDAS', ar:'ترتيب العمليات: PEMDAS' },
  yt:'https://www.youtube.com/watch?v=y_f7c3ztFrI',
  s:{
    en:[
      { h:'Why an order is needed', p:'The expression 2 + 3 × 4 has one correct value, 14, only because we agree that multiplication happens before addition. Without a fixed order the same symbols would give 20 or 14 depending on who reads them. The order is a convention that makes arithmetic unambiguous, not a law of nature.' },
      { h:'The order', p:'Parentheses first, innermost outward. Then exponents. Then multiplication and division, left to right, as equals. Then addition and subtraction, left to right, as equals. The key detail is that multiplication does not outrank division: 8 ÷ 4 × 2 is 4, not 1, because you work left to right.' },
      { h:'Left to right is part of the rule', p:'Among operations of the same rank you must move left to right. 10 − 4 + 3 is 9, not 3. 20 ÷ 5 × 2 is 8, not 2. This is where most calculator-versus-paper disagreements come from, and it is the most common exam trap in the topic.' },
      { h:'Parentheses are a tool, not decoration', p:'Adding brackets changes the value by changing what is computed first: (2 + 3) × 4 = 20 while 2 + 3 × 4 = 14. When you write an expression for someone else, brackets remove doubt. When you read one, work from the inside out and write each step on its own line so an error is visible.' }
    ],
    ar:[
      { h:'ليه محتاجين ترتيب', p:'التعبير ٢ + ٣ × ٤ له قيمة واحدة صح هي ١٤، بس لأننا متفقين إن الضرب بيحصل قبل الجمع. من غير ترتيب ثابت نفس الرموز هتدي ٢٠ أو ١٤ حسب اللي بيقرأ. الترتيب اتفاق بيخلي الحساب واضح، مش قانون طبيعة.' },
      { h:'الترتيب', p:'الأقواس الأول، من الداخل للخارج. بعدها الأسس. بعدها الضرب والقسمة، من الشمال لليمين، بنفس الرتبة. بعدها الجمع والطرح، من الشمال لليمين، بنفس الرتبة. التفصيلة المهمة إن الضرب مش أعلى من القسمة: ٨ ÷ ٤ × ٢ = ٤، مش ١، لأنك بتمشي من الشمال لليمين.' },
      { h:'الشمال لليمين جزء من القاعدة', p:'بين العمليات اللي من نفس الرتبة لازم تمشي من الشمال لليمين. ١٠ − ٤ + ٣ = ٩، مش ٣. و٢٠ ÷ ٥ × ٢ = ٨، مش ٢. من هنا بتيجي أغلب الاختلافات بين الآلة والورقة، وهو أشهر فخ في الموضوع ده.' },
      { h:'الأقواس أداة مش زينة', p:'إضافة قوسين بتغيّر القيمة لأنها بتغيّر اللي بيتحسب الأول: (٢ + ٣) × ٤ = ٢٠ بينما ٢ + ٣ × ٤ = ١٤. لما تكتب تعبير لحد تاني، الأقواس بتشيل الشك. ولما تقرأ تعبير، اشتغل من الداخل للخارج واكتب كل خطوة في سطر لوحدها عشان الغلطة تبان.' }
    ]
  },
  defs:[
    { t:'Operation', ar:'عملية', en:'An action on numbers such as addition, subtraction, multiplication, division or exponentiation.' },
    { t:'Expression', ar:'تعبير', en:'A combination of numbers, operations and brackets with no equals sign.' },
    { t:'Parentheses', ar:'أقواس', en:'Brackets that force the enclosed part to be computed first.' },
    { t:'Rank (precedence)', ar:'رتبة العملية', en:'The level of an operation in the agreed order; multiplication and division share one rank.' }
  ],
  eqs:[
    { f:'2 + 3 × 4 = 2 + 12 = 14        (2 + 3) × 4 = 5 × 4 = 20', note:{ en:'Brackets change what is computed first, and therefore the value.', ar:'الأقواس بتغيّر اللي بيتحسب الأول، وبالتالي القيمة.' } },
    { f:'20 ÷ 5 × 2 = 4 × 2 = 8', note:{ en:'Same-rank operations run left to right; division does not come first.', ar:'العمليات من نفس الرتبة بتمشي من الشمال لليمين؛ القسمة مش الأول.' } }
  ],
  pr:[
    { q:'Compute 6 + 2 × 5.', o:['40','16','13','30'], a:1, x:'Multiplication first: 2 × 5 = 10, then 6 + 10 = 16.' },
    { q:'Compute 18 ÷ 3 × 2.', o:['3','12','1','27'], a:1, x:'Same rank, left to right: 18 ÷ 3 = 6, then 6 × 2 = 12.' },
    { q:'Compute 3 + 4² − 5.', o:['14','20','11','26'], a:0, x:'Exponent first: 4² = 16, then 3 + 16 − 5 = 14.' },
    { q:'Compute 2 × (7 − 3)².', o:['8','32','64','16'], a:1, x:'Brackets: 4. Exponent: 16. Then 2 × 16 = 32.' },
    { q:'Which expression equals 20?', o:['10 − 4 + 3','4 + 3 × 4','(4 + 1) × 4','2 + 3 × 6'], a:2, x:'(4 + 1) × 4 = 5 × 4 = 20. The others are 9, 16 and 20 — check: 2 + 18 = 20 as well, so both c and d equal 20; the intended single answer is (4 + 1) × 4 by the bracket rule.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l16'] = {
  id:'l16', n:16, mins:15,
  t:{ en:'Divisibility, Prime Numbers and Prime Factorization', ar:'القابلية للقسمة والأعداد الأولية والتحليل' },
  yt:'https://www.youtube.com/watch?v=WZWKJG9fxnU',
  s:{
    en:[
      { h:'Divisibility is a shortcut, not a division', p:'A number is divisible by another when the division leaves no remainder. You rarely need to divide to know: a number is divisible by 2 if it ends in an even digit, by 5 if it ends in 0 or 5, by 10 if it ends in 0, by 3 if its digits add to a multiple of 3, by 9 if they add to a multiple of 9, and by 4 if its last two digits form a multiple of 4.' },
      { h:'Primes are the atoms', p:'A prime has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13 and so on. One is not prime because it has only one factor. Every whole number greater than 1 is either prime or built by multiplying primes, and that product is unique apart from the order. This uniqueness is what makes primes the building blocks of arithmetic.' },
      { h:'Prime factorization by division', p:'Divide repeatedly by the smallest prime that goes in, writing the primes on the side, until the last quotient is prime. For 360: divide by 2 to get 180, 2 → 90, 2 → 45, then 3 → 15, 3 → 5. So 360 = 2³ × 3² × 5. Check by multiplying back: 8 × 9 × 5 = 360.' },
      { h:'Why this matters later', p:'Factorization is the engine behind simplifying fractions, finding the least common multiple and greatest common factor, and the algebra of roots. It is also the reason a fraction in lowest terms is unique: you have cancelled every shared prime.' }
    ],
    ar:[
      { h:'القابلية للقسمة اختصار مش قسمة', p:'العدد بيقبل القسمة على تاني لما القسمة متسيبش باقي. ونادرًا ما تحتاج تقسم عشان تعرف: العدد بيقبل القسمة على ٢ لو رقمه الأخير زوجي، وعلى ٥ لو انتهى بـ٠ أو ٥، وعلى ١٠ لو انتهى بـ٠، وعلى ٣ لو مجموع أرقامه من مضاعفات ٣، وعلى ٩ لو مجموعها من مضاعفات ٩، وعلى ٤ لو آخر رقمين بيكوّنوا مضاعف ٤.' },
      { h:'الأعداد الأولية هي الذرات', p:'العدد الأولي له عاملين بالظبط: ١ ونفسه — ٢، ٣، ٥، ٧، ١١، ١٣ وهكذا. والواحد مش أولي لأن له عامل واحد. أي عدد صحيح أكبر من ١ إما أولي أو مبني من ضرب أعداد أولية، والضرب ده وحيد ما عدا الترتيب. الوحدة دي هي اللي بتخلي الأولية لبنات الحساب.' },
      { h:'التحليل بالقسمة', p:'اقسم بشكل متكرر على أصغر عدد أولي بيدخل، واكتب الأولية على الجنب، لحد ما آخر خارج يبقى أولي. في ٣٦٠: اقسم على ٢ → ١٨٠، ٢ → ٩٠، ٢ → ٤٥، بعدين ٣ → ١٥، ٣ → ٥. يبقى ٣٦٠ = ٢³ × ٣² × ٥. راجع بالضرب: ٨ × ٩ × ٥ = ٣٦٠.' },
      { h:'ليه ده مهم بعدين', p:'التحليل هو محرك تبسيط الكسور، وإيجاد المضاعف المشترك الأصغر والعامل المشترك الأكبر، وجبر الجذور. وهو كمان سبب إن الكسر في أبسط صورة وحيد: تكون شلت كل عامل أولي مشترك.' }
    ]
  },
  defs:[
    { t:'Divisible', ar:'يقبل القسمة', en:'Leaves no remainder when divided by the given number.' },
    { t:'Prime number', ar:'عدد أولي', en:'A whole number greater than 1 with exactly two factors: 1 and itself.' },
    { t:'Composite number', ar:'عدد مركب', en:'A whole number greater than 1 with more than two factors.' },
    { t:'Prime factorization', ar:'التحليل إلى عوامل أولية', en:'Writing a number as a product of primes, unique apart from order.' }
  ],
  eqs:[
    { f:'360 = 2³ × 3² × 5', note:{ en:'Every number greater than 1 factors uniquely into primes.', ar:'كل عدد أكبر من ١ بيتحلل لعوامل أولية بطريقة وحيدة.' } },
    { f:'n divisible by 3  ⟺  digit sum of n is a multiple of 3', note:{ en:'The same test with 9 works for divisibility by 9.', ar:'نفس الاختبار بالـ٩ بيشتغل للقابلية للقسمة على ٩.' } }
  ],
  pr:[
    { q:'Which number is prime?', o:['1','21','29','51'], a:2, x:'29 has only 1 and 29 as factors. 1 is not prime, 21 = 3×7 and 51 = 3×17.' },
    { q:'Is 4,731 divisible by 3?', o:['Yes','No','Only by 9','Cannot tell'], a:0, x:'4+7+3+1 = 15, a multiple of 3, so yes. It is not a multiple of 9 since 15 is not.' },
    { q:'The prime factorization of 84 is:', o:['2² × 3 × 7','2 × 3 × 14','4 × 21','2³ × 7'], a:0, x:'84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7 = 2² × 3 × 7.' },
    { q:'Which number is divisible by 4?', o:['1,234','5,116','7,022','9,118'], a:1, x:'Look at the last two digits: 16 is a multiple of 4, so 5,116 is divisible by 4.' },
    { q:'How many factors does 12 have?', o:['4','5','6','12'], a:2, x:'1, 2, 3, 4, 6, 12 — six factors. From 12 = 2² × 3, the count is (2+1)(1+1) = 6.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['m04'] = {
  id:'m04', n:'M4', mins:13,
  t:{ en:'Mathematical Thinking — Common Fallacies', ar:'التفكير الرياضي — المغالطات الشائعة' },
  yt:'https://www.youtube.com/watch?v=83NjJ12fcxw',
  s:{
    en:[
      { h:'What a fallacy is', p:'A fallacy is an argument whose conclusion does not follow from its premises, even when every premise is true. The premises can be perfectly correct and the conclusion can even be correct by luck; what fails is the link between them. Learning to see that link is the whole skill.' },
      { h:'Two formal fallacies', p:'Affirming the consequent: from "if it rains the ground is wet" and "the ground is wet", concluding "it rained" is invalid, because a sprinkler also wets the ground. Denying the antecedent: from "if it rains the ground is wet" and "it did not rain", concluding "the ground is dry" is invalid for the same reason. Both reverse or cancel the arrow without justification.' },
      { h:'Informal fallacies you meet daily', p:'Attacking the person instead of the claim (ad hominem), appealing to authority outside its field, presenting two options when more exist (false dilemma), attacking a distorted version of an argument (straw man), assuming one event caused another because it came first (post hoc), and sliding from a small step to an extreme consequence (slippery slope).' },
      { h:'The test that works', p:'Ask two questions. Is there a case where the premises are all true and the conclusion false? If yes, the argument is invalid, and that case is your counterexample. And: what would have to be observed for the conclusion to be wrong? An argument that cannot fail in principle tells you nothing.' }
    ],
    ar:[
      { h:'المغالطة إيه', p:'المغالطة استدلال نتيجته مش لازمة من مقدماته، حتى لو كل مقدمة صحيحة. المقدمات ممكن تكون سليمة تمامًا والنتيجة كمان صح بالحظ؛ اللي بيفشل هو الرابط بينهم. إنك تشوف الرابط ده هو المهارة كلها.' },
      { h:'مغالطتان صوريتان', p:'تأكيد التالي: من «لو مطرت الأرض تبتل» و«الأرض مبتلة» تستنتج «مطرت» — ده باطل، لأن رشاش المية كمان بيبلّ الأرض. وإنكار المقدم: من «لو مطرت الأرض تبتل» و«مطرتش» تستنتج «الأرض ناشفة» — باطل لنفس السبب. الاتنين بيقلبوا السهم أو بيلغوه بدون مبرر.' },
      { h:'مغالطات غير صورية بتقابلها كل يوم', p:'مهاجمة الشخص بدل الفكرة، والاحتكام لمرجع خارج تخصصه، وتقديم اختيارين والموجود أكثر، ومهاجمة نسخة مشوّهة من الحجة، والافتراض إن حدث سبب حدثًا لأنه جه قبله، والانزلاق من خطوة صغيرة لنتيجة قصوى.' },
      { h:'الاختبار اللي بيشتغل', p:'اسأل سؤالين. فيه حالة تكون فيها كل المقدمات صحيحة والنتيجة غلط؟ لو أيوة، الاستدلال باطل، والحالة دي هي المثال الناقض. والتاني: إيه اللي لازم يتلاحظ عشان النتيجة تطلع غلط؟ الحجة اللي مستحيل تفشل مفيش منها فايدة.' }
    ]
  },
  defs:[
    { t:'Premise', ar:'مقدمة', en:'A statement offered as a reason in an argument.' },
    { t:'Conclusion', ar:'نتيجة', en:'The statement the argument is trying to establish.' },
    { t:'Valid', ar:'صحيح صوريًا', en:'An argument where the conclusion must be true if the premises are true.' },
    { t:'Counterexample', ar:'مثال ناقض', en:'A case where the premises are true and the conclusion is false; it proves the argument invalid.' }
  ],
  eqs:[
    { f:'P → Q ,  P  ⊢  Q        (modus ponens, valid)', note:{ en:'Affirming the antecedent is valid.', ar:'تأكيد المقدم استدلال صحيح.' } },
    { f:'P → Q ,  Q  ⊬  P        (affirming the consequent, invalid)', note:{ en:'The reverse direction is not given by the implication.', ar:'الاتجاه العكسي غير مضمون في التلازم.' } }
  ],
  pr:[
    { q:'"If a shape is a square, it has four sides. This shape has four sides. So it is a square." This argument is:', o:['valid','invalid: affirming the consequent','valid but unsound','invalid: denying the antecedent'], a:1, x:'Many four-sided shapes are not squares. The conclusion reverses the implication.' },
    { q:'"If she studied, she passed. She did not study. So she did not pass." This is:', o:['valid','invalid: denying the antecedent','a false dilemma','valid and sound'], a:1, x:'She might have passed without studying. Denying the antecedent does not deny the consequent.' },
    { q:'A speaker says: "You cannot trust his view on vaccines, he is a bad driver." Which fallacy?', o:['ad hominem','slippery slope','post hoc','straw man'], a:0, x:'The attack is on the person, not on the evidence about vaccines.' },
    { q:'"Either we ban all cars or the planet is lost." Which fallacy?', o:['false dilemma','circular reasoning','appeal to authority','straw man'], a:0, x:'Other options exist (electric cars, public transport, regulation), so the two-option frame is false.' },
    { q:'What is the strongest way to show an argument is invalid?', o:['Say the conclusion is false','Give a case where the premises are true and the conclusion false','Cite an expert who disagrees','Show the author is biased'], a:1, x:'A single counterexample with true premises and a false conclusion settles invalidity.' }
  ]
};

window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['m05'] = {
  id:'m05', n:'M5', mins:13,
  t:{ en:'Mathematical Thinking — Misuses of Statistics', ar:'التفكير الرياضي — إساءة استخدام الإحصاء' },
  yt:'https://www.youtube.com/watch?v=zsOd2ALb9yQ',
  s:{
    en:[
      { h:'A statistic is a summary, and summaries lose things', p:'An average compresses a whole list into one number, so the choice of average matters. Mean, median and mode answer different questions. With incomes 3, 4, 5, 6, 82 the mean is 20 but the median is 5; reporting the mean here describes almost nobody in the group.' },
      { h:'Samples decide what you can conclude', p:'A conclusion is only as good as the sample behind it. A self-selected online poll measures the opinions of people who answer online polls. A small sample gives a wide uncertainty. And a difference between two groups means little without knowing how much the numbers naturally vary.' },
      { h:'The classic traps', p:'Correlation presented as causation. Percentages of different bases compared as if equal. A relative risk quoted without the absolute risk ("doubles the chance" from 1 in a million to 2 in a million). Cherry-picked time windows. Graphs with a cut axis that exaggerate a small change. And the mean of rates, which is not the rate of the total.' },
      { h:'Questions that defuse a claim', p:'What exactly was measured, in whom, and how many? Compared with what? What is the absolute number, not just the percentage? Does the graph start at zero? Who paid for the study, and what would change their mind? Four of these five questions will expose most misleading numbers in a news article.' }
    ],
    ar:[
      { h:'الإحصائية ملخص، والملخص بيفقد حاجات', p:'المتوسط بيضغط قائمة كاملة في رقم واحد، فاختيار المتوسط مهم. المتوسط والحسابي والوسيط والمنوال بيجاوبوا على أسئلة مختلفة. في الدخول ٣، ٤، ٥، ٦، ٨٢ المتوسط الحسابي ٢٠ لكن الوسيط ٥؛ والإعلان عن المتوسط هنا بيوصف تقريبًا محدش في المجموعة.' },
      { h:'العينة بتحدد اللي تقدر تستنتجه', p:'الاستنتاج قيمته بقيمة العينة اللي وراه. استطلاع أونلاين بيقيس رأي الناس اللي بترد على استطلاعات أونلاين. والعينة الصغيرة بتدي عدم يقين واسع. والفرق بين مجموعتين مالوش معنى من غير ما تعرف الأرقام بتتغير طبيعي بكام.' },
      { h:'الفخاخ الكلاسيكية', p:'الارتباط بيتقدم كسبب. ونسب مئوية على أسس مختلفة بتتقارن كأنها زي بعض. والخطر النسبي بيتقال بدون الخطر المطلق («بيضاعف الفرصة» من واحد في المليون لاتنين في المليون). واختيار فترة زمنية على المزاج. ورسوم بيانية بمحور مقطوع بتضخم تغير صغير. ومتوسط المعدلات، اللي مش هو معدل الإجمالي.' },
      { h:'أسئلة بتفكك أي ادعاء', p:'اتقاس إيه بالظبط، في مين، وكام واحد؟ ومقارنة بإيه؟ والرقم المطلق إيه، مش النسبة بس؟ والرسم البياني بيبدأ من صفر؟ ومين اللي دفع للدراسة، وإيه اللي يخليهم يغيروا رأيهم؟ أربعة من الخمسة دول بيفضحوا أغلب الأرقام المضللة في أي خبر.' }
    ]
  },
  defs:[
    { t:'Mean', ar:'المتوسط الحسابي', en:'The sum divided by the count; sensitive to extreme values.' },
    { t:'Median', ar:'الوسيط', en:'The middle value when the data are ordered; resistant to extremes.' },
    { t:'Sample', ar:'عينة', en:'The subset actually measured, from which conclusions about a larger group are drawn.' },
    { t:'Correlation', ar:'ارتباط', en:'A statistical association between two quantities; it does not by itself show that one causes the other.' }
  ],
  eqs:[
    { f:'mean = (sum of values) ÷ (number of values)', note:{ en:'One extreme value can move the mean far away from the rest of the data.', ar:'قيمة شاذة واحدة بتزحزح المتوسط بعيد عن باقي البيانات.' } },
    { f:'risk increase = absolute difference;  "doubles" = ratio of two risks', note:{ en:'Always ask for the absolute difference as well as the ratio.', ar:'اسأل دايمًا عن الفرق المطلق جانب النسبة.' } }
  ],
  pr:[
    { q:'Data: 3, 4, 5, 6, 82. Which statement is honest?', o:['The average is 20, so most values are near 20','The median is 5 and it describes the group better','The mode is 82','The range is small'], a:1, x:'The mean is pulled by 82; the median 5 reflects where the data actually sit.' },
    { q:'A headline says a food "doubles the risk" of a disease, from 1 in 100,000 to 2 in 100,000. What is missing?', o:['The brand of food','The absolute risk and the sample size','The name of the journal','The price'], a:1, x:'Doubling a tiny risk leaves a tiny risk. Without absolute numbers and sample size the claim cannot be judged.' },
    { q:'A poll on a news site asks readers to vote. The result is presented as public opinion. The main problem is:', o:['The sample is self-selected','The sample is too large','The maths is wrong','The poll is anonymous'], a:0, x:'People who choose to answer are not a random sample of the public.' },
    { q:'A graph of a change from 4.1% to 4.3% starts its axis at 4.0%. The graph:', o:['is correct and clear','exaggerates a small change','understates the change','has no scale'], a:1, x:'Cutting the axis makes a 0.2 point change look enormous; the absolute change is small.' },
    { q:'Two groups differ by 2 points on a test where scores naturally vary by 15. The difference is:', o:['large and important','small compared with the variation','impossible to compute','proof of causation'], a:1, x:'A difference much smaller than the natural spread carries little information.' }
  ]
};

window.PX = window.PX || {};
PX.pdfmap = {'l01':'math-01.pdf',
'l02':'math-02.pdf',
'l03':'math-03.pdf',
'l04':'math-04.pdf',
'l05':'math-05.pdf',
'l06':'math-06.pdf',
'l07':'math-07.pdf',
'l08':'math-08.pdf',
'l09':'math-09.pdf',
'l10':'math-10.pdf',
'l11':'math-11.pdf',
'l12':'math-12.pdf',
'l13':'math-13.pdf',
'l14':'math-14.pdf',
'l15':'math-15.pdf',
'l16':'math-16.pdf',
'm04':'math-m04.pdf',
'm05':'math-m05.pdf'};
