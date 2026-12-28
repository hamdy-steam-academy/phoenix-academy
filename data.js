/* ---- plan.js ---- */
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
    { id:'b06', n:'B6', sub:'bio', pre:'b05', mins:11, yt:'https://www.youtube.com/watch?v=9UvlqAVCoqY', t:{ en:"Plant Cells: Crash Course Biology #6", ar:"الخلية النباتية" } },
    { id:'b07', n:'B7', sub:'bio', pre:'b06', mins:11, yt:'https://www.youtube.com/watch?v=00jbG_cfGuQ', t:{ en:"ATP & Respiration: Crash Course Biology #7", ar:"ATP والتنفس الخلوي" } },
    { id:'b08', n:'B8', sub:'bio', pre:'b07', mins:11, yt:'https://www.youtube.com/watch?v=sQK3Yr4Sc_k', t:{ en:"Photosynthesis: Crash Course Biology #8", ar:"البناء الضوئي" } },
    { id:'b09', n:'B9', sub:'bio', pre:'b08', mins:11, yt:'https://www.youtube.com/watch?v=CBezq1fFUEA', t:{ en:"Heredity: Crash Course Biology #9", ar:"الوراثة" } },
    { id:'b10', n:'B10', sub:'bio', pre:'b09', mins:11, yt:'https://www.youtube.com/watch?v=8kK2zwjRV0M', t:{ en:"DNA Structure and Replication: Crash Course Biology #10", ar:"تركيب DNA وتضاعفه" } },
    { id:'b11', n:'B11', sub:'bio', pre:'b10', mins:11, yt:'https://www.youtube.com/watch?v=itsb2SqR-R0', t:{ en:"DNA, Hot Pockets, & The Longest Word Ever: Crash Course Biology #11", ar:"من DNA إلى البروتين" } },
    { id:'b12', n:'B12', sub:'bio', pre:'b11', mins:11, yt:'https://www.youtube.com/watch?v=L0k-enzoeOM', t:{ en:"Mitosis: Splitting Up is Complicated - Crash Course Biology #12", ar:"الانقسام الميتوزي" } },
    { id:'b13', n:'B13', sub:'bio', pre:'b12', mins:11, yt:'https://www.youtube.com/watch?v=qCLmR9-YY7o', t:{ en:"Meiosis: Where the Sex Starts - Crash Course Biology #13", ar:"الانقسام الميوزي" } },
    { id:'b14', n:'B14', sub:'bio', pre:'b13', mins:11, yt:'https://www.youtube.com/watch?v=aTftyFboC_M', t:{ en:"Natural Selection - Crash Course Biology #14", ar:"الانتخاب الطبيعي" } },
    { id:'b15', n:'B15', sub:'bio', pre:'b14', mins:11, yt:'https://www.youtube.com/watch?v=2oKlKmrbLoU', t:{ en:"Speciation: Of Ligers & Men - Crash Course Biology #15", ar:"الانتواع" } },
    { id:'b16', n:'B16', sub:'bio', pre:'b15', mins:11, yt:'https://www.youtube.com/watch?v=k_9MTZgAhv0', t:{ en:"Animal Development: We're Just Tubes - Crash Course Biology #16", ar:"تطور الأجنة" } },
    { id:'b17', n:'B17', sub:'bio', pre:'b16', mins:11, yt:'https://www.youtube.com/watch?v=9sjwlxQ_6LI', t:{ en:"Evolutionary Development: Chicken Teeth - Crash Course Biology #17", ar:"التطور والجينات" } },
    { id:'b18', n:'B18', sub:'bio', pre:'b17', mins:11, yt:'https://www.youtube.com/watch?v=WhFKPaRnTdQ', t:{ en:"Population Genetics: When Darwin Met Mendel - Crash Course Biology #18", ar:"جينات المجتمعات" } },
    { id:'b19', n:'B19', sub:'bio', pre:'b18', mins:11, yt:'https://www.youtube.com/watch?v=F38BmgPcZ_I', t:{ en:"Taxonomy: Life's Filing System - Crash Course Biology #19", ar:"التصنيف" } },
    { id:'b20', n:'B20', sub:'bio', pre:'b19', mins:11, yt:'https://www.youtube.com/watch?v=P3GagfbA2vo', t:{ en:"Evolution: It's a Thing - Crash Course Biology #20", ar:"التطور: الحقيقة" } },
    { id:'b21', n:'B21', sub:'bio', pre:'b20', mins:11, yt:'https://www.youtube.com/watch?v=7ABSjKS0hic', t:{ en:"Comparative Anatomy: What Makes Us Animals - Crash Course Biology #21", ar:"التشريح المقارن" } },
    { id:'b22', n:'B22', sub:'bio', pre:'b21', mins:11, yt:'https://www.youtube.com/watch?v=tIfsHPpkSPs', t:{ en:"Simple Animals: Sponges, Jellies, & Octopuses - Crash Course Biology #22", ar:"الحيوانات البسيطة" } },
    { id:'b23', n:'B23', sub:'bio', pre:'b22', mins:11, yt:'https://www.youtube.com/watch?v=YQb7Xq0enTI', t:{ en:"Complex Animals: Annelids & Arthropods - CrashCourse Biology #23", ar:"الحيوانات المعقدة" } },
    { id:'b24', n:'B24', sub:'bio', pre:'b23', mins:11, yt:'https://www.youtube.com/watch?v=kgZRZmEc9j4', t:{ en:"Chordates - CrashCourse Biology #24", ar:"الحبليات" } },
    { id:'b25', n:'B25', sub:'bio', pre:'b24', mins:11, yt:'https://www.youtube.com/watch?v=EyyDq19Mi3A', t:{ en:"Animal Behavior - CrashCourse Biology #25", ar:"سلوك الحيوان" } },
    { id:'b26', n:'B26', sub:'bio', pre:'b25', mins:11, yt:'https://www.youtube.com/watch?v=x4PPZCLnVkA', t:{ en:"The Nervous System - CrashCourse Biology #26", ar:"الجهاز العصبي" } },
    { id:'b27', n:'B27', sub:'bio', pre:'b26', mins:11, yt:'https://www.youtube.com/watch?v=9fxm85Fy4sQ', t:{ en:"Circulatory & Respiratory Systems - CrashCourse Biology #27", ar:"الدوران والتنفس" } },
    { id:'b28', n:'B28', sub:'bio', pre:'b27', mins:11, yt:'https://www.youtube.com/watch?v=s06XzaKqELk', t:{ en:"The Digestive System: CrashCourse Biology #28", ar:"الجهاز الهضمي" } },
    { id:'b29', n:'B29', sub:'bio', pre:'b28', mins:11, yt:'https://www.youtube.com/watch?v=WtrYotjYvtU', t:{ en:"The Excretory System: From Your Heart to the Toilet - CrashCourse Biology #29", ar:"الجهاز الإخراجي" } },
    { id:'b30', n:'B30', sub:'bio', pre:'b29', mins:11, yt:'https://www.youtube.com/watch?v=RW46rQKWa-g', t:{ en:"The Skeletal System: It's ALIVE! - CrashCourse Biology #30", ar:"الجهاز الهيكلي" } },
    { id:'b31', n:'B31', sub:'bio', pre:'b30', mins:11, yt:'https://www.youtube.com/watch?v=jqy0i1KXUO4', t:{ en:"Big Guns: The Muscular System - CrashCourse Biology #31", ar:"الجهاز العضلي" } },
    { id:'b32', n:'B32', sub:'bio', pre:'b31', mins:11, yt:'https://www.youtube.com/watch?v=CeVtPDjJBPU', t:{ en:"Your Immune System: Natural Born Killer - Crash Course Biology #32", ar:"المناعة" } },
    { id:'b33', n:'B33', sub:'bio', pre:'b32', mins:11, yt:'https://www.youtube.com/watch?v=WVrlHH14q3o', t:{ en:"Great Glands - Your Endocrine System: CrashCourse Biology #33", ar:"الغدد الصماء" } },
    { id:'b34', n:'B34', sub:'bio', pre:'b33', mins:11, yt:'https://www.youtube.com/watch?v=_7rsH2loIY8', t:{ en:"The Reproductive System: How Gonads Go - CrashCourse Biology #34", ar:"الجهاز التناسلي" } },
    { id:'b35', n:'B35', sub:'bio', pre:'b34', mins:11, yt:'https://www.youtube.com/watch?v=vAR47-g6tlA', t:{ en:"Old & Odd: Archaea, Bacteria & Protists - CrashCourse Biology #35", ar:"البدائيات والبكتيريا والطلائعيات" } },
    { id:'b36', n:'B36', sub:'bio', pre:'b35', mins:11, yt:'https://www.youtube.com/watch?v=iWaX97p6y9U', t:{ en:"The Reproductive Lives of Nonvascular Plants: Alternation of Generations - Crash Course Biology #36", ar:"تكاثر النباتات اللازهرية" } },
    { id:'b37', n:'B37', sub:'bio', pre:'b36', mins:11, yt:'https://www.youtube.com/watch?v=h9oDTMXM7M8', t:{ en:"Vascular Plants = Winning! - Crash Course Biology #37", ar:"النباتات الوعائية" } },
    { id:'b38', n:'B38', sub:'bio', pre:'b37', mins:11, yt:'https://www.youtube.com/watch?v=ExaQ8shhkw8', t:{ en:"The Plants & The Bees: Plant Reproduction - CrashCourse Biology #38", ar:"تكاثر النباتات والملقحات" } },
    { id:'b39', n:'B39', sub:'bio', pre:'b38', mins:11, yt:'https://www.youtube.com/watch?v=m4DUZhnNo4s', t:{ en:"Fungi: Death Becomes Them - CrashCourse Biology #39", ar:"الفطريات" } },
    { id:'b40', n:'B40', sub:'bio', pre:'b39', mins:11, yt:'https://www.youtube.com/watch?v=izRvPaAWgyw', t:{ en:"Ecology - Rules for Living on Earth: Crash Course Biology #40", ar:"البيئة: قواعد الحياة" } }
  ]
};

/* ---- think.js ---- */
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

/* ---- try.js ---- */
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

/* ---- sets.js ---- */
window.PX = window.PX || {};
PX.sets = [
  {
    id:'ps1', week:1, title:{ en:'Problem Set 1 — Number sense: the four operations', ar:'مجموعة مسائل ١ — الحس الإددي: العمليات الأربع' },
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

/* ---- project.js ---- */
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

/* ---- exams.js ---- */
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

/* ---- l01.js ---- */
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

/* ---- l02.js ---- */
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

/* ---- l03.js ---- */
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

/* ---- l04.js ---- */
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

/* ---- l05.js ---- */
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

/* ---- l06.js ---- */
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

/* ---- l07.js ---- */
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

/* ---- l08.js ---- */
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

/* ---- l09.js ---- */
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

/* ---- l10.js ---- */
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
