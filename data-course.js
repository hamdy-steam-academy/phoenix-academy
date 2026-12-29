/* Phoenix Academy — university course layer (phase 1).
   Course + Assessment objects for the two term-1 courses: IELTS GT and advanced chemistry.
   Every outcome, reading, problem set and rubric here is written for this platform. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  P.COURSES = P.COURSES || {};

  function C(o) { P.COURSES[o.id] = o; }

  /* ---------------- IELTS GT (pilot) ---------------- */
  C({
    id: 'ielts',
    sub: 'ielts',
    code: 'ENG 101 · IELTS GT',
    title: { en: 'IELTS General Training — Academic English for Teachers', ar: 'الآيلتس جنرال — إنجليزي أكاديمي للمعلمين' },
    weeks: 8,
    credits: 3,
    start: '2026-12-29',
    level: { en: 'B2 → C1', ar: 'من B2 إلى C1' },
    outcomes: [
      { n: 1, en: 'Write a General Training Task 1 letter of 150+ words that covers all three bullets with a clear purpose and register.', ar: 'تكتب خطاب Task 1 جنرال ١٥٠ كلمة وأكثر، يغطي التلات نقاط بغرض ولغة مناسبة.' },
      { n: 2, en: 'Write Task 2 essays of 250+ words with a position that holds from introduction to conclusion.', ar: 'تكتب مقال Task 2 بـ٢٥٠ كلمة وأكثر بموقف ثابت من المقدمة للخاتمة.' },
      { n: 3, en: 'Use cohesion devices accurately: reference, substitution, and paragraph topic sentences.', ar: 'تستخدم أدوات الربط بدقة: الإحالة والاستبدال وجملة الموضوع في كل فقرة.' },
      { n: 4, en: 'Select and report data from a chart or process in writing, with accurate comparison language.', ar: 'تختار وتبلّغ بيانات من رسم أو عملية كتابةً، بلغة مقارنة دقيقة.' },
      { n: 5, en: 'Read 900-word academic passages and answer 13 question types under time pressure.', ar: 'تقرأ نصًا أكاديميًا ٩٠٠ كلمة وتجاوب ١٣ نوع سؤال تحت ضغط الوقت.' },
      { n: 6, en: 'Produce a 2-minute spoken answer with a clear structure and at least two supporting examples.', ar: 'تقدم إجابة منطوقة دقيقتين بهيكل واضح ومثالين داعمين على الأقل.' },
      { n: 7, en: 'Self-assess a piece of own writing against band descriptors and name the next fix.', ar: 'تقيّم كتابتك على معايير الدرجات وتحدد التصحيح التالي.' },
      { n: 8, en: 'Sustain a 15-minute academic discussion in English on a science-education topic.', ar: 'تدير مناقشة أكاديمية ١٥ دقيقة بالإنجليزية عن موضوع في تعليم الساينس.' }
    ],
    readings: [
      { w: 1, title: 'British Council — IELTS General Training test format', src: 'British Council', url: 'https://takeielts.britishcouncil.org/take-ielts/test-types/ielts-general-training' },
      { w: 1, title: 'MIT OpenCourseWare — 21G.222 Expository Writing (unit 1: audience and purpose)', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/21g-222-expository-writing-for-bilingual-students-fall-2002/' },
      { w: 2, title: 'OpenStax — Writing Guide with Handbook, ch. 5 (drafting and organisation)', src: 'OpenStax', url: 'https://openstax.org/details/books/writing-guide' },
      { w: 3, title: 'OpenStax — Writing Guide with Handbook, ch. 7 (revision)', src: 'OpenStax', url: 'https://openstax.org/details/books/writing-guide' },
      { w: 4, title: 'MIT OCW — 21G.222, unit on argument and evidence', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/21g-222-expository-writing-for-bilingual-students-fall-2002/' },
      { w: 5, title: 'British Council — IELTS practice tests (reading)', src: 'British Council', url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests' },
      { w: 6, title: 'OpenStax — Writing Guide with Handbook, ch. 9 (research and sources)', src: 'OpenStax', url: 'https://openstax.org/details/books/writing-guide' },
      { w: 7, title: 'MIT OCW — 21G.222, unit on style and register', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/21g-222-expository-writing-for-bilingual-students-fall-2002/' },
      { w: 8, title: 'British Council — band descriptors (writing and speaking)', src: 'British Council', url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests' }
    ],
    weeksPlan: [
      { w: 1, theme: { en: 'Task 1 letters: purpose, bullets, register', ar: 'خطابات Task 1: الغرض والنقاط ومستوى اللغة' }, units: ['ielts01', 'ielts02'], deliverable: { en: 'Diagnostic letter + self-assessment', ar: 'خطاب تشخيصي + تقييم ذاتي' } },
      { w: 2, theme: { en: 'Task 2 essays: position and paragraph logic', ar: 'مقال Task 2: الموقف ومنطق الفقرات' }, units: ['ielts03', 'ielts04'], deliverable: { en: 'Opinion essay 250 words', ar: 'مقال رأي ٢٥٠ كلمة' } },
      { w: 3, theme: { en: 'Cohesion and range without error creep', ar: 'الربط والتنويع من غير زيادة أخطاء' }, units: ['ielts05', 'ielts06'], deliverable: { en: 'Rewrite of essay 1 with a revision log', ar: 'إعادة كتابة المقال الأول مع سجل تعديلات' } },
      { w: 4, theme: { en: 'Data and process description; midterm', ar: 'وصف البيانات والعمليات؛ امتحان نصف الفصل' }, units: ['ielts07', 'ielts08'], deliverable: { en: 'Midterm (writing + reading, timed)', ar: 'امتحان نصف الفصل (كتابة وقراءة بوقت)' } },
      { w: 5, theme: { en: 'Reading under time: 13 question types', ar: 'القراءة تحت الوقت: ١٣ نوع سؤال' }, units: ['ielts09', 'ielts10'], deliverable: { en: 'Timed reading set, 60 minutes', ar: 'مجموعة قراءة بوقت ٦٠ دقيقة' } },
      { w: 6, theme: { en: 'Speaking part 2 and 3: structure and evidence', ar: 'التحدث ٢ و٣: الهيكل والدليل' }, units: ['ielts11', 'ielts12'], deliverable: { en: 'Recorded 2-minute talk + 4-minute discussion', ar: 'تسجيل حديث دقيقتين + مناقشة ٤ دقائق' } },
      { w: 7, theme: { en: 'Listening and integrated skills', ar: 'الاستماع والمهارات المدمجة' }, units: ['ielts13', 'ielts14'], deliverable: { en: 'Project draft (science-education topic)', ar: 'مسودة المشروع (موضوع تعليم ساينس)' } },
      { w: 8, theme: { en: 'Full mock and final', ar: 'محاكاة كاملة والامتحان النهائي' }, units: ['ielts15', 'ielts16'], deliverable: { en: 'Final exam + project submission', ar: 'الامتحان النهائي + تسليم المشروع' } }
    ]
  });

  /* ---------------- Advanced chemistry ---------------- */
  C({
    id: 'chem',
    sub: 'chem',
    code: 'CHEM 111 · Advanced Chemistry',
    title: { en: 'Advanced Chemistry — MIT 5.111 track', ar: 'كيمياء متقدمة — مسار MIT 5.111' },
    weeks: 8,
    credits: 4,
    start: '2026-12-29',
    level: { en: 'first-year university', ar: 'سنة أولى جامعة' },
    outcomes: [
      { n: 1, en: 'Explain atomic structure and electron configuration using quantum numbers.', ar: 'تشرح تركيب الذرة وتوزيع الإلكترونات بأرقام الكم.' },
      { n: 2, en: 'Predict molecular shape and polarity from VSEPR and electronegativity.', ar: 'تتوقع شكل الجزيء وقطبيته من VSEPR والكهروسلبية.' },
      { n: 3, en: 'Use the ideal gas law and kinetic theory to solve state problems.', ar: 'تستخدم قانون الغاز المثالي والنظرية الحركية لحل مسائل الحالة.' },
      { n: 4, en: 'Apply the first law of thermodynamics to enthalpy and calorimetry data.', ar: 'تطبق القانون الأول للديناميكا الحرارية على الإنثالبي وبيانات القياس الحراري.' },
      { n: 5, en: 'Predict equilibrium shifts and calculate K and reaction quotients.', ar: 'تتوقع إزاحة الاتزان وتحسب K وحاصل التفاعل.' },
      { n: 6, en: 'Calculate pH for strong and weak acid systems including buffers.', ar: 'تحسب الأس الهيدروجيني للأحماض القوية والضعيفة والمنظمات.' },
      { n: 7, en: 'Balance redox reactions and apply electrode potentials.', ar: 'توازن تفاعلات الأكسدة والاختزال وتطبق جهود الأقطاب.' },
      { n: 8, en: 'Design a safe laboratory procedure and justify each safety control.', ar: 'تصمم إجراءً معمليًا آمنًا وتبرر كل ضابط سلامة.' }
    ],
    readings: [
      { w: 1, title: 'MIT OCW 5.111 — lecture 1–3 (atomic structure)', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/' },
      { w: 2, title: 'OpenStax Chemistry 2e — ch. 7 (chemical bonding)', src: 'OpenStax', url: 'https://openstax.org/details/books/chemistry-2e' },
      { w: 3, title: 'OpenStax Chemistry 2e — ch. 9 (gases)', src: 'OpenStax', url: 'https://openstax.org/details/books/chemistry-2e' },
      { w: 4, title: 'MIT OCW 5.111 — thermodynamics lectures', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/' },
      { w: 5, title: 'OpenStax Chemistry 2e — ch. 13 (equilibrium)', src: 'OpenStax', url: 'https://openstax.org/details/books/chemistry-2e' },
      { w: 6, title: 'OpenStax Chemistry 2e — ch. 14 (acid-base)', src: 'OpenStax', url: 'https://openstax.org/details/books/chemistry-2e' },
      { w: 7, title: 'OpenStax Chemistry 2e — ch. 17 (electrochemistry)', src: 'OpenStax', url: 'https://openstax.org/details/books/chemistry-2e' },
      { w: 8, title: 'MIT OCW 5.111 — laboratory safety and techniques', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/' }
    ],
    weeksPlan: [
      { w: 1, theme: { en: 'Atomic structure and periodicity', ar: 'تركيب الذرة والدورية' }, units: ['cm01'], deliverable: { en: 'Problem set 1', ar: 'مسألة ١' } },
      { w: 2, theme: { en: 'Bonding and molecular shape', ar: 'الرابطة وشكل الجزيء' }, units: ['cm02'], deliverable: { en: 'Problem set 2', ar: 'مسألة ٢' } },
      { w: 3, theme: { en: 'Gases and kinetic theory', ar: 'الغازات والنظرية الحركية' }, units: ['cm03'], deliverable: { en: 'Problem set 3', ar: 'مسألة ٣' } },
      { w: 4, theme: { en: 'Thermodynamics; midterm', ar: 'الديناميكا الحرارية؛ نصف الفصل' }, units: ['cm04'], deliverable: { en: 'Midterm (weeks 1–4)', ar: 'امتحان نصف الفصل (أسابيع ١–٤)' } },
      { w: 5, theme: { en: 'Equilibrium', ar: 'الاتزان' }, units: ['cm05'], deliverable: { en: 'Problem set 4', ar: 'مسألة ٤' } },
      { w: 6, theme: { en: 'Acids, bases and buffers', ar: 'الأحماض والقواعد والمنظمات' }, units: ['cm06'], deliverable: { en: 'Problem set 5', ar: 'مسألة ٥' } },
      { w: 7, theme: { en: 'Electrochemistry', ar: 'الكيمياء الكهربية' }, units: ['cm07'], deliverable: { en: 'Problem set 6', ar: 'مسألة ٦' } },
      { w: 8, theme: { en: 'Lab design; final', ar: 'تصميم تجربة؛ الامتحان النهائي' }, units: ['cm08'], deliverable: { en: 'Final exam + project', ar: 'الامتحان النهائي + المشروع' } }
    ]
  });

  /* ---------------- assessment scheme (shared shape) ---------------- */
  var RUBRIC_W = [
    { id: 'ta', en: 'Task achievement', ar: 'تحقيق المطلوب', w: 25 },
    { id: 'cc', en: 'Coherence and cohesion', ar: 'الترابط والتماسك', w: 25 },
    { id: 'lr', en: 'Lexical resource', ar: 'الثروة اللغوية', w: 25 },
    { id: 'gra', en: 'Grammar and accuracy', ar: 'القواعد والدقة', w: 25 }
  ];
  var RUBRIC_C = [
    { id: 'acc', en: 'Accuracy of the answer', ar: 'صحة الإجابة', w: 40 },
    { id: 'work', en: 'Working shown and units', ar: 'خطوات الحل والوحدات', w: 25 },
    { id: 'reason', en: 'Reasoning and explanation', ar: 'الاستدلال والتفسير', w: 25 },
    { id: 'neat', en: 'Presentation and legibility', ar: 'العرض والوضوح', w: 10 }
  ];

  function scheme(sub, rubric) {
    var items = [];
    for (var i = 1; i <= 8; i++) {
      items.push({ id: 'ps' + i, kind: 'ps', week: Math.ceil(i / 1), weight: 2.5, due: 'الخميس ٢٢:٠٠',
        title: { en: 'Problem set ' + i, ar: 'مسألة ' + i } });
    }
    items.push({ id: 'midterm', kind: 'midterm', week: 4, weight: 20, due: 'آخر الأسبوع ٤', title: { en: 'Midterm', ar: 'امتحان نصف الفصل' } });
    items.push({ id: 'project', kind: 'project', week: 7, weight: 20, due: 'آخر الأسبوع ٧', title: { en: 'Project + viva', ar: 'المشروع + مناقشة شفهية' } });
    items.push({ id: 'final', kind: 'final', week: 8, weight: 40, due: 'آخر الأسبوع ٨', title: { en: 'Final exam', ar: 'الامتحان النهائي' } });
    return { sub: sub, items: items, rubric: rubric, pass: 60, grades: [[90, 'A'], [80, 'B'], [70, 'C'], [60, 'D'], [0, 'F']] };
  }

  P.ASSESS = P.ASSESS || {};
  P.ASSESS.ielts = scheme('ielts', RUBRIC_W);
  P.ASSESS.chem = scheme('chem', RUBRIC_C);

  P.courseList = function () { return Object.keys(P.COURSES).map(function (k) { return P.COURSES[k]; }); };
  P.courseOf = function (sub) { return P.COURSES[sub] || null; };
})();
