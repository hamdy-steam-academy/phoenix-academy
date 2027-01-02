/* Phoenix Academy — university course layer (phase 1).
   Course + Assessment objects for the two term-1 courses: IELTS GT and advanced chemistry.
   Every outcome, reading, problem set and rubric here is written for this platform. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  P.COURSES = P.COURSES || {};

  /* ---------------- one source of truth for the weekly deadline ----------------
     His plan (29 Dec, 9:49): "Problem Set كل أسبوع بموعد ثابت — الخميس ١٠ مساءً".
     Every surface (syllabus, courses, gradebook, week board, iCal, report, mission
     panel) reads this object. Never write the day or the time anywhere else. */
  P.DUE = { dow: 4, h: 22, m: 0 };          /* 4 = Thursday in JS getDay() */
  /* the term opens on Friday 1 Jan 2027, so week 1's deadline is Thu 7 Jan 2027
     22:00 and nothing is overdue the moment the course opens. Week 1 is the seven
     days from the term start; every later week and every exam follows from it. */
  P.TERM_START = '2027-01-01';

  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  P.arNum = arNum;
  P.dueDayAr = function () { return ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'][P.DUE.dow]; };
  P.dueTimeAr = function () { return arNum(P.DUE.h) + ':' + arNum(('0' + P.DUE.m).slice(-2)); };
  P.dueLabel = function () { return P.dueDayAr() + ' ' + P.dueTimeAr(); };
  /* the deadline date for week wn of a course that starts on startISO (local time) */
  P.dueDate = function (startISO, wn) {
    var d = new Date(String(startISO).slice(0, 10) + 'T00:00:00');
    d.setDate(d.getDate() + (wn - 1) * 7);
    d.setDate(d.getDate() + ((P.DUE.dow - d.getDay() + 7) % 7));
    d.setHours(P.DUE.h, P.DUE.m, 0, 0);
    return d;
  };

  function C(o) { P.COURSES[o.id] = o; }

  /* ---------------- IELTS GT (pilot) ---------------- */
  C({
    id: 'ielts',
    sub: 'ielts',
    code: 'ENG 101 · IELTS GT',
    title: { en: 'IELTS General Training — Academic English for Teachers', ar: 'الآيلتس جنرال — إنجليزي أكاديمي للمعلمين' },
    weeks: 8,
    credits: 3,
    start: '2027-01-01',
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
    start: '2027-01-01',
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
      items.push({ id: 'ps' + i, kind: 'ps', week: i, weight: 2.5, due: 'الأسبوع ' + i + ' · ' + P.dueLabel(),
        title: { en: 'Problem set ' + i, ar: 'مسألة ' + i } });
    }
    items.push({ id: 'midterm', kind: 'midterm', week: 4, weight: 20, due: 'آخر الأسبوع ٤ · ' + P.dueLabel(), title: { en: 'Midterm', ar: 'امتحان نصف الفصل' } });
    items.push({ id: 'project', kind: 'project', week: 7, weight: 20, due: 'آخر الأسبوع ٧ · ' + P.dueLabel(), title: { en: 'Project + viva', ar: 'المشروع + مناقشة شفهية' } });
    items.push({ id: 'final', kind: 'final', week: 8, weight: 40, due: 'آخر الأسبوع ٨ · ' + P.dueLabel(), title: { en: 'Final exam', ar: 'الامتحان النهائي' } });
    return { sub: sub, items: items, rubric: rubric, pass: 60, grades: [[90, 'A'], [80, 'B'], [70, 'C'], [60, 'D'], [0, 'F']] };
  }

  P.ASSESS = P.ASSESS || {};
  P.ASSESS.ielts = scheme('ielts', RUBRIC_W);
  P.ASSESS.chem = scheme('chem', RUBRIC_C);

  /* ---------------- problem sets (phase 1b) ---------------- */
  P.PS = {
    ielts: [
      { n: 1, minutes: 40, task: { en: 'Write a letter of at least 150 words to a course provider complaining about a cancelled class and asking for a solution. Cover: what happened, why it mattered to you, what you want them to do.', ar: 'اكتب خطاب ١٥٠ كلمة وأكثر لمزوّد دورة تشتكي من حصة اتلغت وتطلب حل. غطِّ: اللي حصل، وليه فارق معاك، وإيه اللي عايزهم يعملوه.' }, checklist: [{ ar: 'الغرض واضح من أول سطرين' }, { ar: 'التلات نقاط كلهم متغطيين' }, { ar: 'مستوى اللغة مناسب لخطاب رسمي' }, { ar: 'خاتمة فيها طلب محدد' }] },
      { n: 2, minutes: 45, task: { en: 'Write a 250-word opinion essay: "Schools should give less homework and more reading time." Give your position with two reasons and one counter-argument.', ar: 'اكتب مقال رأي ٢٥٠ كلمة: «المدارس لازم تقلل الواجب وتزود وقت القراءة». ادي موقفك بسببين وحجة مضادة واحدة.' }, checklist: [{ ar: 'الموقف ثابت من المقدمة للخاتمة' }, { ar: 'سببين بدليل' }, { ar: 'حجة مضادة ورد عليها' }, { ar: 'فقرات بجملة موضوع واضحة' }] },
      { n: 3, minutes: 35, task: { en: 'Rewrite your essay from set 2 and submit a revision log: five changes, each with the reason.', ar: 'أعد كتابة مقالك من المسألة ٢ وسلّم سجل تعديلات: خمس تغييرات وسبب كل واحد.' }, checklist: [{ ar: 'خمس تغييرات محددة' }, { ar: 'سبب لكل تغيير' }, { ar: 'النسخة الجديدة أفضل في الترابط' }] },
      { n: 4, minutes: 40, task: { en: 'Describe the data in this table (class scores by skill, two terms) in 150 words: report the main pattern, one exception, and one comparison. Then start the midterm.', ar: 'اوصف بيانات الجدول (درجات الفصل حسب المهارة، ترمين) في ١٥٠ كلمة: النمط الأساسي، واستثناء واحد، ومقارنة واحدة. وبعدها ابدأ نصف الفصل.' }, checklist: [{ ar: 'نمط أساسي مذكور بأرقام' }, { ar: 'استثناء واحد' }, { ar: 'مقارنة بلغة دقيقة' }, { ar: 'مفيش رأي شخصي في الوصف' }] },
      { n: 5, minutes: 60, task: { en: 'Timed reading set: two passages, 13 questions, 60 minutes. Record your score and the two question types you lost most marks on.', ar: 'مجموعة قراءة بوقت: نصين، ١٣ سؤال، ٦٠ دقيقة. سجّل درجتك وأكتر نوعين سؤال خسرت فيهم.' }, checklist: [{ ar: 'الوقت محترم' }, { ar: 'الدرجة مسجلة' }, { ar: 'نوعين سؤال محددين' }] },
      { n: 6, minutes: 30, task: { en: 'Record a 2-minute talk: "A lesson that changed how I teach." Then answer four follow-up questions for 4 minutes without notes.', ar: 'سجّل حديث دقيقتين: «حصة غيّرت طريقة تدريسي». وبعدها جاوب أربع أسئلة متابعة في ٤ دقايق من غير ورق.' }, checklist: [{ ar: 'هيكل: مقدمة، مثالين، خاتمة' }, { ar: 'مثالين محددين' }, { ar: 'الإجابة على الأسئلة بدون قراءة' }] },
      { n: 7, minutes: 60, task: { en: 'Project draft (800 words): a proposal to improve science writing in your school, with evidence, method and success measure.', ar: 'مسودة المشروع (٨٠٠ كلمة): مقترح لتحسين الكتابة العلمية في مدرستك، بدليل وطريقة ومقياس نجاح.' }, checklist: [{ ar: 'مشكلة محددة بدليل' }, { ar: 'طريقة تنفيذ' }, { ar: 'مقياس نجاح رقمي' }, { ar: 'مصدرين على الأقل' }] },
      { n: 8, minutes: 90, task: { en: 'Full mock under exam timing, then a 10-line reflection: what moved, what did not, and the single next fix.', ar: 'محاكاة كاملة بتوقيت الامتحان، وبعدها تأمل ١٠ سطور: اللي اتحسن، واللي ما اتحسنش، والتصحيح الواحد الجاي.' }, checklist: [{ ar: 'التوقيت كامل' }, { ar: 'تأمل ١٠ سطور' }, { ar: 'تصحيح واحد محدد' }] }
    ],
    chem: [
      { n: 1, minutes: 45, task: { en: 'Write full electron configurations for Fe, Fe2+ and Cu, explain the two anomalies, and rank four given elements by first ionisation energy with reasons.', ar: 'اكتب التوزيع الإلكتروني الكامل لـ Fe وFe2+ وCu، واشرح الشذوذين، ورتّب أربع عناصر بمعطيات حسب طاقة التأين الأولى مع الأسباب.' }, checklist: [{ ar: 'التوزيعات صح' }, { ar: 'تفسير الشذوذ' }, { ar: 'ترتيب بسبب واضح' }] },
      { n: 2, minutes: 45, task: { en: 'For five given molecules: draw the Lewis structure, state the VSEPR shape, bond angles and polarity, and justify each.', ar: 'لخمس جزيئات معطاة: ارسم لويس، وحدد شكل VSEPR والزوايا والقطبية، وبرّر كل واحد.' }, checklist: [{ ar: 'لويس صح' }, { ar: 'الأشكال والزوايا' }, { ar: 'تبرير القطبية' }] },
      { n: 3, minutes: 40, task: { en: 'Four gas problems: ideal gas law, partial pressures in a mixture, Graham effusion ratio, and a kinetic-theory explanation of one result.', ar: 'أربع مسائل غازات: قانون الغاز المثالي، الضغوط الجزئية في خليط، نسبة الانتشار لجراهام، وتفسير نتيجة واحدة بالنظرية الحركية.' }, checklist: [{ ar: 'خطوات الحل مكتوبة' }, { ar: 'الوحدات صح' }, { ar: 'تفسير حركي' }] },
      { n: 4, minutes: 50, task: { en: 'Calorimetry: calculate enthalpy change from given masses and temperature rise, then state three sources of error and their direction. Then start the midterm.', ar: 'قياس حراري: احسب تغير الإنثالبي من كتل وارتفاع حرارة معطاة، وبعدها اذكر تلات مصادر خطأ واتجاه كل واحد. وبعدها ابدأ نصف الفصل.' }, checklist: [{ ar: 'الحساب صح' }, { ar: 'تلات مصادر خطأ' }, { ar: 'اتجاه الخطأ مبرر' }] },
      { n: 5, minutes: 45, task: { en: 'Equilibrium: calculate K for two systems, predict the shift for four changes (Le Chatelier), and explain one industrial application.', ar: 'الاتزان: احسب K لنظامين، وتوقع الإزاحة لأربع تغييرات، واشرح تطبيق صناعي واحد.' }, checklist: [{ ar: 'K محسوب صح' }, { ar: 'الإزاحات مبررة' }, { ar: 'تطبيق صناعي' }] },
      { n: 6, minutes: 45, task: { en: 'pH: strong acid, weak acid with Ka, and a buffer before and after adding 0.01 mol HCl. Show the approximation you used and its limit.', ar: 'الأس الهيدروجيني: حمض قوي، وحمض ضعيف بـKa، ومنظّم قبل وبعد إضافة ٠٫٠١ مول HCl. وضّح التقريب اللي استخدمته وحدوده.' }, checklist: [{ ar: 'الحسابات صح' }, { ar: 'التقريب مذكور' }, { ar: 'حدود التقريب' }] },
      { n: 7, minutes: 45, task: { en: 'Balance two redox equations in acidic and basic media, then use standard potentials to decide whether two given cells work and calculate E°cell.', ar: 'وازن معادلتين أكسدة واختزال في وسط حمضي وقاعدي، وبعدها استخدم الجهود القياسية لتقرر إذا كانت خليتان معطاتين تعملان واحسب E°cell.' }, checklist: [{ ar: 'الموازنة صح في الوسطين' }, { ar: 'قرار الخلايا' }, { ar: 'E°cell محسوب' }] },
      { n: 8, minutes: 60, task: { en: 'Design a safe procedure to determine the concentration of an unknown acid, with a risk assessment table (hazard, who is at risk, control) and one measurement of uncertainty.', ar: 'صمّم إجراءً آمنًا لتحديد تركيز حمض مجهول، بجدول تقييم مخاطر (الخطر، مين معرض، الضابط)، وقياس واحد لعدم اليقين.' }, checklist: [{ ar: 'خطوات قابلة للتنفيذ' }, { ar: 'جدول مخاطر كامل' }, { ar: 'عدم يقين محسوب' }] }
    ]
  };

  /* ---------------- MATH 101 (course 3) ---------------- */
  C({
    id: 'math',
    sub: 'math',
    code: 'MATH 101 · Foundations of Mathematics',
    title: { en: 'Foundations of Mathematics — arithmetic, algebra and mathematical thinking', ar: 'أساسيات الرياضيات — الحساب والجبر والتفكير الرياضي' },
    weeks: 8,
    credits: 3,
    start: '2027-01-01',
    level: { en: 'Pre-university → first year', ar: 'ما قبل الجامعة → سنة أولى' },
    /* the three sources he named himself, in the order he set: the Professor Dave
       spine easy → hard, the Stanford thinking strand alongside it, Oxford for the
       public once a month and never in the solution path */
    sources: [
      { id: 'dave', name: { en: 'Professor Dave Explains — Mathematics (All Of It)', ar: 'بروفيسور ديف — الرياضيات كاملة' },
        role: { en: 'Spine, easy to hard', ar: 'العمود الفقري، من السهل للصعب' },
        covers: { en: '24 lectures, weeks 1-6: numbers and the four operations → fractions, decimals and percentages → integers, factors and exponents → algebra and linear equations → geometry and data → trigonometry and the basics of calculus.', ar: '٢٤ محاضرة، الأسابيع ١–٦: الأعداد والعمليات الأربع → الكسور والعشريات والنسب → الأعداد الصحيحة والعوامل والأسس → الجبر والمعادلات الخطية → الهندسة والبيانات → المثلثات وأساسات التفاضل.' },
        url: 'https://www.youtube.com/playlist?list=PLybg94GvOJ9FoGQeUMFZ4SWZsr30jlUYK' },
      { id: 'stanford', name: { en: 'Stanford — Introduction to Mathematical Thinking', ar: 'ستانفورد — مقدمة في التفكير الرياضي' },
        role: { en: 'Alongside, every week', ar: 'بالتوازي، كل أسبوع' },
        covers: { en: '6 sessions spread across weeks 1-7, not saved for the end: validity of arguments, conditionals and De Morgan, induction, quantifiers, the shape of a proof, and probability as a way of reasoning.', ar: '٦ حلقات موزعة على الأسابيع ١–٧، مش متجمعة في الآخر: صحة الحجج، الشرط وقوانين دي مورجان، الاستقراء، المكمّمات، شكل البرهان، والاحتمال كطريقة تفكير.' },
        url: 'https://www.coursera.org/learn/mathematical-thinking' },
      { id: 'oxford', name: { en: 'Oxford Mathematics Public Lectures', ar: 'محاضرات أكسفورد الرياضية للعامة' },
        role: { en: 'One a month, off the solution path', ar: 'محاضرة كل شهر، برّه مسار الحل' },
        covers: { en: '3 lectures in the term, at the end of the weeks that carry them: watching a working mathematician choose a question, not a method to memorise. Nothing in the problem sets depends on them.', ar: '٣ محاضرات في الترم، في آخر الأسبوع اللي فيه كل واحدة: تشوف رياضياتي شغّال وهو بيختار سؤال، مش طريقة تتحفظ. مفيش مسألة في المقرر بتعتمد عليهم.' },
        url: 'https://www.maths.ox.ac.uk/events/public-lectures-events/public-lectures' }
    ],
    outcomes: [
      { n: 1, en: 'Evaluate arithmetic expressions exactly, applying the order of operations and the distributive property.', ar: 'تحسب تعبيرات حسابية بدقة بتطبيق ترتيب العمليات وخاصية التوزيع.' },
      { n: 2, en: 'Move between fractions, decimals and percentages, and choose the form that makes the problem simplest.', ar: 'تنتقل بين الكسور والأعداد العشرية والنسب المئوية، وتختار الصورة الأسهل للمسألة.' },
      { n: 3, en: 'Use divisibility rules, prime factorisation, LCM and GCF to simplify computations and justify the result.', ar: 'تستخدم قواعد القسمة والتحليل إلى عوامل أولية والمضاعف المشترك والعامل المشترك لتبسيط الحساب وتبرير الناتج.' },
      { n: 4, en: 'Work confidently with negative numbers, exponents and large numbers using place-value reasoning.', ar: 'تشتغل بثقة مع الأعداد السالبة والأسس والأعداد الكبيرة باستخدام منطق القيمة المكانية.' },
      { n: 5, en: 'Solve linear equations in one variable and justify each step with a named number property.', ar: 'تحل معادلات خطية في متغير واحد وتبرر كل خطوة بخاصية عددية معروفة.' },
      { n: 6, en: 'Test the validity of an argument: conditionals, negation, De Morgan, and the common fallacies.', ar: 'تختبر صحة حجة: الشرط والنفي وقوانين دي مورجان والمغالطات الشائعة.' },
      { n: 7, en: 'Read a data set, table or graph and name the misuse when a claim overstates what the data shows.', ar: 'تقرأ مجموعة بيانات أو جدول أو رسم وتحدد الاستخدام المضلل لما يكون الادعاء أكبر من البيانات.' },
      { n: 8, en: 'Write a short mathematical argument: definitions, a claim, the steps, and a check that the answer is reasonable.', ar: 'تكتب حجة رياضية قصيرة: تعريفات، وادعاء، وخطوات، وفحص إن الناتج معقول.' }
    ],
    readings: [
      { w: 1, title: 'OpenStax Prealgebra 2e — whole numbers and the language of algebra', src: 'OpenStax', url: 'https://openstax.org/details/books/prealgebra-2e' },
      { w: 2, title: 'OpenStax Prealgebra 2e — decimals and percents', src: 'OpenStax', url: 'https://openstax.org/details/books/prealgebra-2e' },
      { w: 3, title: 'OpenStax Prealgebra 2e — integers and the properties of real numbers', src: 'OpenStax', url: 'https://openstax.org/details/books/prealgebra-2e' },
      { w: 4, title: 'OpenStax Prealgebra 2e — fractions, factors and multiples', src: 'OpenStax', url: 'https://openstax.org/details/books/prealgebra-2e' },
      { w: 5, title: 'OpenStax Contemporary Mathematics — sets and logic', src: 'OpenStax', url: 'https://openstax.org/details/books/contemporary-mathematics' },
      { w: 6, title: 'OpenStax Elementary Algebra 2e — variables and linear equations', src: 'OpenStax', url: 'https://openstax.org/details/books/elementary-algebra-2e' },
      { w: 7, title: 'OpenStax Introductory Statistics 2e — describing data', src: 'OpenStax', url: 'https://openstax.org/details/books/introductory-statistics-2e' },
      { w: 8, title: 'OpenStax Contemporary Mathematics — logic and reasoning, review', src: 'OpenStax', url: 'https://openstax.org/details/books/contemporary-mathematics' }
    ],
    weeksPlan: [
      { w: 1, theme: { en: 'Numbers and the four operations', ar: 'الأعداد والعمليات الأربع' }, units: ['l01', 'l02', 'l03', 'l04'], deliverable: { en: 'Problem set 1', ar: 'مسألة ١' } },
      { w: 2, theme: { en: 'Place value, decimals and percentages', ar: 'القيمة المكانية والعشريات والنسب' }, units: ['l05', 'l06', 'l07', 'l08'], deliverable: { en: 'Problem set 2', ar: 'مسألة ٢' } },
      { w: 3, theme: { en: 'Large numbers, distribution and signed numbers', ar: 'الأعداد الكبيرة والتوزيع والأعداد السالبة' }, units: ['l09', 'l10', 'l11', 'l12', 'l13'], deliverable: { en: 'Problem set 3', ar: 'مسألة ٣' } },
      { w: 4, theme: { en: 'Exponents, order of operations, factors', ar: 'الأسس وترتيب العمليات والعوامل' }, units: ['l14', 'l15', 'l16', 'l17'], deliverable: { en: 'Problem set 4 + mid-course review', ar: 'مسألة ٤ + مراجعة منتصف المقرر' } },
      { w: 5, theme: { en: 'Factors, fraction operations and validity of arguments', ar: 'العوامل وعمليات الكسور وصحة الحجج' }, units: ['l18', 'l19', 'l20', 'm01', 'm02'], deliverable: { en: 'Problem set 5', ar: 'مسألة ٥' } },
      { w: 6, theme: { en: 'Data sets, algebra and statements', ar: 'مجموعات البيانات والجبر والعبارات' }, units: ['l21', 'l22', 'l23', 'm03', 'm04'], deliverable: { en: 'Problem set 6', ar: 'مسألة ٦' } },
      { w: 7, theme: { en: 'Equations, statistics in the media, a public lecture', ar: 'المعادلات والإحصاء في الإعلام ومحاضرة عامة' }, units: ['l24', 'm05', 'm06', 'o01'], deliverable: { en: 'Problem set 7 + project', ar: 'مسألة ٧ + المشروع' } },
      { w: 8, theme: { en: 'Two public lectures and the close of the course', ar: 'محاضرتان عامتان وخِتام المقرر' }, units: ['o02', 'o03'], deliverable: { en: 'Problem set 8', ar: 'مسألة ٨' } }
    ]
  });

  /* subjects the exam engine does not draw from yet: weekly work + project only,
     no midterm or final is advertised until the exam scope is settled. */
  function schemeNoExam(sub, rubric) {
    var items = [];
    for (var i = 1; i <= 8; i++) {
      items.push({ id: 'ps' + i, kind: 'ps', week: i, weight: 10, due: 'الأسبوع ' + i + ' · ' + P.dueLabel(),
        title: { en: 'Problem set ' + i, ar: 'مسألة ' + i } });
    }
    items.push({ id: 'project', kind: 'project', week: 7, weight: 20, due: 'آخر الأسبوع ٧ · ' + P.dueLabel(), title: { en: 'Project', ar: 'المشروع' } });
    return { sub: sub, items: items, rubric: rubric, pass: 60, grades: [[90, 'A'], [80, 'B'], [70, 'C'], [60, 'D'], [0, 'F']] };
  }

  P.ASSESS = P.ASSESS || {};
  P.ASSESS.math = schemeNoExam('math', RUBRIC_C);
  P.ASSESS.bio = schemeNoExam('bio', RUBRIC_C);
  P.PS = P.PS || {};
  P.PS.math = [
    { n: 1, minutes: 35, task: { en: 'Evaluate six expressions that mix brackets, multiplication and addition, then rewrite one of them using the distributive property and show the two results are equal.', ar: 'احسب ستة تعبيرات فيها أقواس وضرب وجمع، وبعدين أعد كتابة واحد منهم بخاصية التوزيع وأثبت إن الناتجين متساويين.' }, checklist: [{ ar: 'ترتيب العمليات مطبّق في الستة' }, { ar: 'خاصية التوزيع مكتوبة صريحة' }, { ar: 'إثبات التساوي بخطوات' }] },
    { n: 2, minutes: 35, task: { en: 'Take one price rise of your choice and express it as a fraction, a decimal and a percentage; say which form you would use to explain it to a parent and why.', ar: 'خد زيادة سعر من اختيارك واكتبها كسرًا وعشريًا ونسبة مئوية، وقول أنهي صورة تستخدمها لشرحها لولي أمر وليه.' }, checklist: [{ ar: 'التلات صيغ صحيحة' }, { ar: 'تحويل مبرر' }, { ar: 'اختيار الصورة له سبب' }] },
    { n: 3, minutes: 40, task: { en: 'Compute with two negative numbers and one large number in a single expression, then explain each sign in the result.', ar: 'احسب تعبير فيه عددين سالبين وعدد كبير، وبعدين اشرح إشارة كل ناتج.' }, checklist: [{ ar: 'الإشارات صحيحة' }, { ar: 'شرح لكل إشارة' }, { ar: 'فحص معقولية الناتج' }] },
    { n: 4, minutes: 45, task: { en: 'Factor two numbers into primes, find their LCM and GCF, and use the GCF to simplify a fraction. Submit it as one file with the week-4 review.', ar: 'حلّل عددين لعوامل أولية، وطلع المضاعف المشترك والعامل المشترك، واستخدم العامل المشترك لتبسيط كسر. المسألة دي بتتسلّم مع مراجعة الأسبوع ٤.' }, checklist: [{ ar: 'التحليل لعوامل صحيح' }, { ar: 'LCM وGCF صح' }, { ar: 'التبسيط مبني على GCF' }] },
    { n: 5, minutes: 45, task: { en: 'Take one short argument from a news item, write its premises and conclusion, and say whether it is valid and why (conditionals, negation or De Morgan).', ar: 'خد حجة قصيرة من خبر، واكتب مقدماتها ونتيجتها، وقول هل هي صحيحة وليه (شرط أو نفي أو دي مورجان).' }, checklist: [{ ar: 'المقدمات والنتيجة مفصولة' }, { ar: 'الحكم على الصحة مبرر' }, { ar: 'قاعدة منطقية مسمّاة' }] },
    { n: 6, minutes: 45, task: { en: 'Solve three linear equations and next to each step write the property you used (commutative, associative, distributive, inverse).', ar: 'حل تلات معادلات خطية واكتب جنب كل خطوة الخاصية المستخدمة (إبدال، دمج، توزيع، معكوس).' }, checklist: [{ ar: 'الحل صحيح للتلاتة' }, { ar: 'خاصية مسمّاة لكل خطوة' }, { ar: 'التحقق بالتعويض' }] },
    { n: 7, minutes: 60, task: { en: 'Project: take one media claim built on an average, recompute the mean and median from the numbers given, and write 150 words on whether the claim holds.', ar: 'مشروع: خد ادعاء إعلامي مبني على متوسط، وأعد حساب المتوسط والوسيط من الأرقام المعطاة، واكتب ١٥٠ كلمة عن مدى صحة الادعاء.' }, checklist: [{ ar: 'المتوسط والوسيط محسوبين' }, { ar: 'الفرق بينهم مفسّر' }, { ar: 'الحكم مبني على الأرقام' }] },
    { n: 8, minutes: 40, task: { en: 'Write a full solution to one problem from the term: definitions, the claim, the steps, and a check. Submit it as the closing piece of the course.', ar: 'اكتب حل كامل لمسألة من الترم: تعريفات، الادعاء، الخطوات، وفحص. المسألة دي بتتسلّم كختام المقرر.' }, checklist: [{ ar: 'تعريفات قبل الحل' }, { ar: 'خطوات مرتبة' }, { ar: 'فحص في الآخر' }] }
  ];

  /* ---------------- BIO 101 (course 4) ---------------- */
  C({
    id: 'bio',
    sub: 'bio',
    code: 'BIO 101 · Cell and Molecular Biology',
    title: { en: 'Cell and Molecular Biology — from carbon to ecosystems', ar: 'الأحياء الجزيئية والخلوية — من الكربون إلى النظم البيئية' },
    weeks: 8,
    credits: 3,
    start: '2027-01-01',
    level: { en: 'First year university', ar: 'سنة أولى جامعة' },
    outcomes: [
      { n: 1, en: 'Explain how the bonding of carbon and the polarity of water set the chemistry of life.', ar: 'تشرح إزاي روابط الكربون وقطبية الماء بتحدد كيمياء الحياة.' },
      { n: 2, en: 'Relate the four classes of biological molecules to the cellular job each one does.', ar: 'تربط الأربع عائلات من الجزيئات الحيوية بالوظيفة اللي بتعملها في الخلية.' },
      { n: 3, en: 'Describe eukaryotic cell organisation and how the membrane controls what enters and leaves.', ar: 'توصف تنظيم الخلية حقيقية النواة وإزاي الغشاء بيتحكم في الداخل والخارج.' },
      { n: 4, en: 'Trace energy flow in respiration and photosynthesis: inputs, outputs, and where each step happens.', ar: 'تتبع مسار الطاقة في التنفس والبناء الضوئي: المدخلات والمخرجات ومكان كل خطوة.' },
      { n: 5, en: 'Apply Mendelian heredity to predict offspring ratios and name the exceptions that break the simple model.', ar: 'تطبق وراثة مندل لتوقع نسب الأبناء وتذكر الاستثناءات اللي بتكسر النموذج البسيط.' },
      { n: 6, en: 'Explain DNA structure, replication, and the path from gene to protein.', ar: 'تشرح تركيب DNA وتضاعفه والمسار من الجين إلى البروتين.' },
      { n: 7, en: 'Compare mitosis and meiosis and say exactly what each produces and why the difference matters.', ar: 'تقارن الميتوزا والميوزا وتقول كل واحدة بتنتج إيه وليه الفرق مهم.' },
      { n: 8, en: 'Explain natural selection and evolution as mechanisms, and read the rules that govern an ecosystem.', ar: 'تشرح الانتخاب الطبيعي والتطور كآليات، وتقرأ القواعد اللي بتحكم نظام بيئي.' }
    ],
    readings: [
      { w: 1, title: 'OpenStax Biology 2e — the chemical foundation of life', src: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
      { w: 2, title: 'OpenStax Biology 2e — biological macromolecules and cell structure', src: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
      { w: 3, title: 'OpenStax Biology 2e — structure and function of plasma membranes; cellular respiration', src: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
      { w: 4, title: 'OpenStax Biology 2e — photosynthesis', src: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
      { w: 5, title: 'OpenStax Biology 2e — Mendel and the gene idea', src: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
      { w: 6, title: 'OpenStax Biology 2e — DNA structure and replication; genes and proteins', src: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
      { w: 7, title: 'OpenStax Biology 2e — the cell cycle, mitosis and meiosis', src: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' },
      { w: 8, title: 'OpenStax Biology 2e — evolution and ecology', src: 'OpenStax', url: 'https://openstax.org/details/books/biology-2e' }
    ],
    weeksPlan: [
      { w: 1, theme: { en: 'Carbon and water: the chemistry of life', ar: 'الكربون والماء: كيمياء الحياة' }, units: ['b01', 'b02'], deliverable: { en: 'Problem set 1', ar: 'مسألة ١' } },
      { w: 2, theme: { en: 'Biological molecules and the eukaryotic cell', ar: 'الجزيئات الحيوية والخلية حقيقية النواة' }, units: ['b03', 'b04'], deliverable: { en: 'Problem set 2', ar: 'مسألة ٢' } },
      { w: 3, theme: { en: 'Membranes, transport and respiration', ar: 'الأغشية والنقل والتنفس' }, units: ['b05', 'b07'], deliverable: { en: 'Problem set 3', ar: 'مسألة ٣' } },
      { w: 4, theme: { en: 'Photosynthesis', ar: 'البناء الضوئي' }, units: ['b08'], deliverable: { en: 'Problem set 4 + mid-course review', ar: 'مسألة ٤ + مراجعة منتصف المقرر' } },
      { w: 5, theme: { en: 'Heredity', ar: 'الوراثة' }, units: ['b09'], deliverable: { en: 'Problem set 5', ar: 'مسألة ٥' } },
      { w: 6, theme: { en: 'DNA structure, replication and gene expression', ar: 'تركيب DNA وتضاعفه وتعبير الجين' }, units: ['b10', 'b11'], deliverable: { en: 'Problem set 6', ar: 'مسألة ٦' } },
      { w: 7, theme: { en: 'Mitosis, meiosis and the project', ar: 'الميتوزا والميوزا والمشروع' }, units: ['b12', 'b13'], deliverable: { en: 'Problem set 7 + project', ar: 'مسألة ٧ + المشروع' } },
      { w: 8, theme: { en: 'Natural selection, evolution and ecology', ar: 'الانتخاب الطبيعي والتطور والبيئة' }, units: ['b14', 'b20', 'b40'], deliverable: { en: 'Problem set 8', ar: 'مسألة ٨' } }
    ]
  });


  P.PS.bio = [
    { n: 1, minutes: 35, task: { en: 'Explain in 150 words why water is a solvent for salts but not for oil, naming the property responsible and one consequence for a cell.', ar: 'اشرح في ١٥٠ كلمة ليه الماء مذيب للأملاح ومش مذيب للزيت، وسمّي الخاصية المسؤولة ونتيجة واحدة على الخلية.' }, checklist: [{ ar: 'الخاصية مسمّاة (قطبية/روابط هيدروجينية)' }, { ar: 'تفسير على مستوى الجزيء' }, { ar: 'نتيجة خلوية محددة' }] },
    { n: 2, minutes: 40, task: { en: 'Build a table of the four classes of biological molecules: monomer, polymer, one function, one food source.', ar: 'اعمل جدول بالأربع عائلات الجزيئات الحيوية: المونومر، البوليمر، وظيفة واحدة، مصدر غذائي واحد.' }, checklist: [{ ar: 'الأربع عائلات موجودة' }, { ar: 'المونومر/البوليمر صح' }, { ar: 'وظيفة لكل واحدة' }] },
    { n: 3, minutes: 45, task: { en: 'Compare diffusion, facilitated diffusion and active transport on one table, then explain why a cell would pay ATP for transport.', ar: 'قارن الانتشار والانتشار الميسّر والنقل النشط في جدول واحد، وبعدين اشرح ليه الخلية تدفع ATP في النقل.' }, checklist: [{ ar: 'التلاتة مقارنين' }, { ar: 'اتجاه التدرج مذكور' }, { ar: 'سبب دفع ATP واضح' }] },
    { n: 4, minutes: 45, task: { en: 'Draw the inputs and outputs of respiration and photosynthesis side by side and say where each stage happens. Submit it as one file with the week-4 review.', ar: 'ارسم مدخلات ومخرجات التنفس والبناء الضوئي جنب بعض وقول كل مرحلة بتحصل فين. بتتسلّم مع مراجعة الأسبوع ٤.' }, checklist: [{ ar: 'المدخلات والمخرجات صح' }, { ar: 'مكان كل مرحلة' }, { ar: 'العلاقة بين العمليتين' }] },
    { n: 5, minutes: 40, task: { en: 'Cross two heterozygotes for one trait: give the expected ratio, then name one reason real results differ.', ar: 'اعمل تزاوج بين فردين مختلطين لصفة واحدة: ادي النسبة المتوقعة، وبعدين اذكر سبب واحد يخلي النتائج الحقيقية تختلف.' }, checklist: [{ ar: 'مربع بانيت صح' }, { ar: 'النسبة صحيحة' }, { ar: 'استثناء مسمّى' }] },
    { n: 6, minutes: 45, task: { en: 'Write the path from a gene to a working protein in five numbered steps, naming the molecule that does each job.', ar: 'اكتب المسار من الجين لبروتين شغّال في خمس خطوات مرقّمة، وسمّي الجزيء اللي بيعمل كل خطوة.' }, checklist: [{ ar: 'خمس خطوات مرتبة' }, { ar: 'الجزيئات مسمّاة' }, { ar: 'اتجاه المعلومات واضح' }] },
    { n: 7, minutes: 60, task: { en: 'Project: pick one inherited condition, and write 200 words on what mitosis and meiosis each contribute to how it appears in a family.', ar: 'مشروع: اختر حالة وراثية واحدة، واكتب ٢٠٠ كلمة عن دور الميتوزا والميوزا في ظهورها في عائلة.' }, checklist: [{ ar: 'الحالة محددة' }, { ar: 'الفرق بين الميتوزا والميوزا مستخدم' }, { ar: 'الشرح مبني على الآلية' }] },
    { n: 8, minutes: 40, task: { en: 'Give one concrete example of natural selection acting now, with the variation, the pressure and the result. Submit it as the closing piece of the course.', ar: 'ادي مثال محدد للانتخاب الطبيعي بيحصل دلوقتي، مع التنوع والضغط والنتيجة. بتتسلّم كختام المقرر.' }, checklist: [{ ar: 'التنوع مذكور' }, { ar: 'الضغط محدد' }, { ar: 'النتيجة مرتبطة بالضغط' }] }
  ];

  /* ---------------- PHYS 101 (course 5) ---------------- */
  C({
    id: 'phys',
    sub: 'phys',
    code: 'PHYS 101 · Physics and Nuclear Engineering',
    title: { en: 'Physics — Feynman laws and the nuclear engineering course', ar: 'الفيزياء — قوانين فاينمان ومقرر الهندسة النووية' },
    weeks: 8,
    credits: 4,
    start: '2027-01-01',
    level: { en: 'First year university', ar: 'سنة أولى جامعة' },
    outcomes: [
      { n: 1, en: 'State Newton law of gravitation and use it to compare forces and orbits.', ar: 'تكتب قانون نيوتن للجذب وتستخدمه في مقارنة القوى والمدارات.' },
      { n: 2, en: 'Explain how mathematics relates to physical law, and why conservation principles are stronger than any single model.', ar: 'تشرح علاقة الرياضيات بالقانون الفيزيائي، وليه مبادئ الحفظ أقوى من أي نموذج واحد.' },
      { n: 3, en: 'Use symmetry to constrain a law, and explain the arrow of time and what probability means in physics.', ar: 'تستخدم التماثل لتقييد القانون، وتشرح اتجاه الزمن ومعنى الاحتمال في الفيزياء.' },
      { n: 4, en: 'Read nuclear notation and place a nuclide on the chart of the nuclides by mass and stability.', ar: 'تقرأ الترميز النووي وتحدد مكان النويدة على خريطة النويدات بالكتلة والاستقرار.' },
      { n: 5, en: 'Use binding energy and the semi-empirical mass formula to explain why fission and fusion release energy.', ar: 'تستخدم طاقة الترابط وصيغة الكتلة شبه التجريبية لتفسير إطلاق الطاقة في الانشطار والاندماج.' },
      { n: 6, en: 'Apply the decay law to compute activity and half-life, and identify the decay modes of a given nuclide.', ar: 'تطبق قانون التحلل لحساب النشاط وعمر النصف، وتحدد أنماط تحلل نويدة معطاة.' },
      { n: 7, en: 'Compare photon and ion interactions with matter and choose a shielding argument for a given source.', ar: 'تقارن تفاعل الفوتونات والأيونات مع المادة وتختار حجة تدريع لمصدر معطى.' },
      { n: 8, en: 'Explain reactor criticality and the feedback loops that make a reactor stable or unstable, using Chernobyl as a case.', ar: 'تشرح الحرجية في المفاعل وحلقات التغذية الراجعة اللي تخليه مستقر أو غير مستقر، باستخدام تشيرنوبل كحالة.' }
    ],
    readings: [
      { w: 1, title: 'OpenStax College Physics 2e — Newton law of gravitation', src: 'OpenStax', url: 'https://openstax.org/details/books/college-physics-2e' },
      { w: 2, title: 'OpenStax College Physics 2e — conservation of energy and momentum; MIT 22.01 lecture 1 (radiation history)', src: 'OpenStax + MIT OCW', url: 'https://ocw.mit.edu/courses/22-01-introduction-to-nuclear-engineering-and-ionizing-radiation-fall-2016/' },
      { w: 3, title: 'MIT OCW 22.01 — nuclear mass, stability and notation', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/22-01-introduction-to-nuclear-engineering-and-ionizing-radiation-fall-2016/' },
      { w: 4, title: 'MIT OCW 22.01 — binding energy, the Q-equation and radioactive decay', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/22-01-introduction-to-nuclear-engineering-and-ionizing-radiation-fall-2016/' },
      { w: 5, title: 'MIT OCW 22.01 — photon interactions with matter and shielding', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/22-01-introduction-to-nuclear-engineering-and-ionizing-radiation-fall-2016/' },
      { w: 6, title: 'MIT OCW 22.01 — reactor construction, operation and neutron transport', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/22-01-introduction-to-nuclear-engineering-and-ionizing-radiation-fall-2016/' },
      { w: 7, title: 'MIT OCW 22.01 — materials, damage and the Chernobyl case', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/22-01-introduction-to-nuclear-engineering-and-ionizing-radiation-fall-2016/' },
      { w: 8, title: 'MIT OCW 22.01 — dose, biological effects and medical uses', src: 'MIT OCW', url: 'https://ocw.mit.edu/courses/22-01-introduction-to-nuclear-engineering-and-ionizing-radiation-fall-2016/' }
    ],
    weeksPlan: [
      { w: 1, theme: { en: 'Feynman: gravitation, mathematics and conservation', ar: 'فاينمان: الجذب والرياضيات والحفظ' }, units: ['f01', 'f02', 'f03', 'f04', 'f05'], deliverable: { en: 'Problem set 1', ar: 'مسألة ١' } },
      { w: 2, theme: { en: 'Probability, new laws, and the start of nuclear physics', ar: 'الاحتمال والقوانين الجديدة وبداية الفيزياء النووية' }, units: ['f06', 'f07', 'nu01', 'nu02', 'nu03'], deliverable: { en: 'Problem set 2', ar: 'مسألة ٢' } },
      { w: 3, theme: { en: 'Nuclear mass, stability and the Q-equation', ar: 'الكتلة النووية والاستقرار ومعادلة Q' }, units: ['nu04', 'nu05', 'nu06', 'nu07', 'nu08'], deliverable: { en: 'Problem set 3', ar: 'مسألة ٣' } },
      { w: 4, theme: { en: 'Decay, activity and counting experiments', ar: 'التحلل والنشاط وتجارب العد' }, units: ['nu10', 'nu11', 'nu12', 'nu13', 'nu14'], deliverable: { en: 'Problem set 4 + mid-course review', ar: 'مسألة ٤ + مراجعة منتصف المقرر' } },
      { w: 5, theme: { en: 'Photons and ions in matter; shielding', ar: 'الفوتونات والأيونات في المادة والتدريع' }, units: ['nu15', 'nu16', 'nu17', 'nu18', 'nu19'], deliverable: { en: 'Problem set 5', ar: 'مسألة ٥' } },
      { w: 6, theme: { en: 'Reactors and neutron transport', ar: 'المفاعلات ونقل النيوترونات' }, units: ['nu20', 'nu21', 'nu22', 'nu23', 'nu24'], deliverable: { en: 'Problem set 6', ar: 'مسألة ٦' } },
      { w: 7, theme: { en: 'Materials, Chernobyl and the project', ar: 'المواد وتشيرنوبل والمشروع' }, units: ['nu25', 'nu26', 'nu27', 'nu28', 'nu29'], deliverable: { en: 'Problem set 7 + project', ar: 'مسألة ٧ + المشروع' } },
      { w: 8, theme: { en: 'Dose, biological effects and medical uses', ar: 'الجرعة والآثار البيولوجية والاستخدامات الطبية' }, units: ['nu30', 'nu31', 'nu32', 'nu33', 'nu34', 'nu35'], deliverable: { en: 'Problem set 8', ar: 'مسألة ٨' } }
    ]
  });

  P.ASSESS.phys = schemeNoExam('phys', RUBRIC_C);
  P.PS.phys = [
    { n: 1, minutes: 45, task: { en: 'Two masses at three different separations: compute the gravitational force each time and say what happens to the force when the distance doubles.', ar: 'كتلتين على تلات مسافات مختلفة: احسب قوة الجذب كل مرة وقول إيه اللي يحصل للقوة لما المسافة تتضاعف.' }, checklist: [{ ar: 'التلات حسابات صح' }, { ar: 'قانون التربيع العكسي مستخدم' }, { ar: 'استنتاج مكتوب' }] },
    { n: 2, minutes: 40, task: { en: 'Give one conservation principle and one symmetry, and explain what each forbids.', ar: 'ادي مبدأ حفظ واحد وتماثل واحد، واشرح كل واحد بيمنع إيه.' }, checklist: [{ ar: 'المبدأ مسمّى' }, { ar: 'التماثل مسمّى' }, { ar: 'الممنوع واضح' }] },
    { n: 3, minutes: 45, task: { en: 'Read three nuclides in standard notation, and for one of them state whether it is stable and why.', ar: 'اقرا تلات نويدات بالترميز القياسي، ولواحدة منهم قول هل هي مستقرة وليه.' }, checklist: [{ ar: 'الترميز مقروء صح' }, { ar: 'الاستقرار مبني على نسبة النيوترون/بروتون' }, { ar: 'سبب مكتوب' }] },
    { n: 4, minutes: 50, task: { en: 'From the binding-energy curve, explain why fission of a heavy nucleus and fusion of light nuclei both release energy. One file, submitted with the week-4 review.', ar: 'من منحنى طاقة الترابط، اشرح ليه الانشطار لنواة ثقيلة والاندماج لأنوية خفيفة الاتنين بيطلقوا طاقة. ملف واحد، بيتسلّم مع مراجعة الأسبوع ٤.' }, checklist: [{ ar: 'المنحنى مستخدم' }, { ar: 'الفرق بين الحالتين' }, { ar: 'ربط بطاقة الترابط لكل نيوكليون' }] },
    { n: 5, minutes: 50, task: { en: 'A source has a half-life of 8 days and an initial activity of 4000 Bq: compute the activity after 24 days, and say how much shielding you would add and why.', ar: 'مصدر عمر نصفه ٨ أيام ونشاطه الابتدائي ٤٠٠٠ بيكريل: احسب النشاط بعد ٢٤ يوم، وقول هتضيف قد إيه تدريع وليه.' }, checklist: [{ ar: 'الحساب صح' }, { ar: 'عدد أنصاف العمر مذكور' }, { ar: 'حجة التدريع مرتبطة بنوع الإشعاع' }] },
    { n: 6, minutes: 50, task: { en: 'Explain what makes a reactor critical, and name the two feedback loops that can push it the wrong way.', ar: 'اشرح إيه اللي يخلي المفاعل حرج، وسمّي حلقتين تغذية راجعة ممكن يدفعوه للاتجاه الغلط.' }, checklist: [{ ar: 'تعريف الحرجية' }, { ar: 'حلقتين مسمّيين' }, { ar: 'اتجاه كل حلقة' }] },
    { n: 7, minutes: 60, task: { en: 'Project: write 250 words on the Chernobyl accident as a chain of physics decisions, not as a story: which decision changed which quantity.', ar: 'مشروع: اكتب ٢٥٠ كلمة عن حادثة تشيرنوبل كسلسلة قرارات فيزيائية مش كحكاية: أنهي قرار غيّر أنهي كمية.' }, checklist: [{ ar: 'قرارات مسمّاة' }, { ar: 'الكمية الفيزيائية لكل قرار' }, { ar: 'تسلسل سببي' }] },
    { n: 8, minutes: 45, task: { en: 'Compare two doses in different units, convert them, and state which one carries the higher risk and why.', ar: 'قارن جرعتين بوحدتين مختلفتين، وحوّلهم، وقول أنهي واحدة خطرها أعلى وليه.' }, checklist: [{ ar: 'التحويل صح' }, { ar: 'الوحدة المناسبة مستخدمة' }, { ar: 'سبب الخطر مكتوب' }] }
  ];

  /* ---------------- PHIL 101 (course 6) ---------------- */
  C({
    id: 'phil',
    sub: 'phil',
    code: 'PHIL 101 · Philosophy of Science',
    title: { en: 'Philosophy of Science — how science works and what it can claim', ar: 'فلسفة العلم — إزاي العلم بيشتغل وإيه اللي يقدر يدّعيه' },
    weeks: 8,
    credits: 3,
    start: '2027-01-01',
    level: { en: 'First year university', ar: 'سنة أولى جامعة' },
    outcomes: [
      { n: 1, en: 'Identify cognitive bias and statistical error in a scientific claim and name the error precisely.', ar: 'تحدد التحيز المعرفي والخطأ الإحصائي في ادعاء علمي وتسمّي الخطأ بدقة.' },
      { n: 2, en: 'Explain why the lone-genius story of discovery is a myth, using an actual historical case.', ar: 'تشرح ليه حكاية العبقري المنفرد أسطورة، باستخدام حالة تاريخية حقيقية.' },
      { n: 3, en: 'Describe what peer review does and does not guarantee.', ar: 'توصف إيه اللي بتحققه المراجعة العلمية وإيه اللي مش بتحققه.' },
      { n: 4, en: 'Explain how scientific consensus forms and how it differs from majority opinion.', ar: 'تشرح إزاي بيتكوّن الإجماع العلمي وإزاي يختلف عن رأي الأغلبية.' },
      { n: 5, en: 'Evaluate a source: author, venue, evidence, and what would change your mind.', ar: 'تقيّم مصدر: المؤلف، والمكان، والدليل، وإيه اللي يغيّر رأيك.' },
      { n: 6, en: 'Reconstruct a position from the philosophy of science literature and state its main objection.', ar: 'تعيد بناء موقف من أدبيات فلسفة العلم وتذكر الاعتراض الرئيسي عليه.' },
      { n: 7, en: 'Distinguish realism, instrumentalism and perspectival realism on what a theory says about the world.', ar: 'تفرّق بين الواقعية والأداتية والواقعية المنظورية في ما تقوله النظرية عن العالم.' },
      { n: 8, en: 'Write a philosophical argument with a clear thesis, a premise chain and one objection answered.', ar: 'تكتب حجة فلسفية بأطروحة واضحة وسلسلة مقدمات واعتراض واحد مردود عليه.' }
    ],
    readings: [
      { w: 1, title: 'Stanford Encyclopedia of Philosophy — scientific method and bias', src: 'SEP', url: 'https://plato.stanford.edu/' },
      { w: 2, title: 'SEP — scientific discovery and the social structure of science', src: 'SEP', url: 'https://plato.stanford.edu/' },
      { w: 3, title: 'SEP — peer review and the ethics of science', src: 'SEP', url: 'https://plato.stanford.edu/' },
      { w: 4, title: 'SEP — scientific realism', src: 'SEP', url: 'https://plato.stanford.edu/' },
      { w: 5, title: 'SEP — structural realism and models', src: 'SEP', url: 'https://plato.stanford.edu/' },
      { w: 6, title: 'SEP — laws of nature and scientism', src: 'SEP', url: 'https://plato.stanford.edu/' },
      { w: 7, title: 'SEP — quantum mechanics and interpretation', src: 'SEP', url: 'https://plato.stanford.edu/' },
      { w: 8, title: 'SEP — unity of science and what there is', src: 'SEP', url: 'https://plato.stanford.edu/' }
    ],
    weeksPlan: [
      { w: 1, theme: { en: 'Scientific thinking, bias and statistics', ar: 'التفكير العلمي والتحيز والإحصاء' }, units: ['st01', 'st02', 'st03'], deliverable: { en: 'Problem set 1', ar: 'مسألة ١' } },
      { w: 2, theme: { en: 'Discovery, peer review and consensus', ar: 'الاكتشاف والمراجعة والإجماع' }, units: ['st04', 'st05', 'st06'], deliverable: { en: 'Problem set 2', ar: 'مسألة ٢' } },
      { w: 3, theme: { en: 'Sources, fact-checking and the first seminar', ar: 'المصادر والتحقق وأول محاضرة متخصصة' }, units: ['st07', 'st08', 'p01'], deliverable: { en: 'Problem set 3', ar: 'مسألة ٣' } },
      { w: 4, theme: { en: 'Models and perspectival realism', ar: 'النماذج والواقعية المنظورية' }, units: ['p02', 'p03', 'p04'], deliverable: { en: 'Problem set 4 + mid-course review', ar: 'مسألة ٤ + مراجعة منتصف المقرر' } },
      { w: 5, theme: { en: 'Structural realism and laws of nature', ar: 'الواقعية البنيوية وقوانين الطبيعة' }, units: ['p05', 'p06', 'p07'], deliverable: { en: 'Problem set 5', ar: 'مسألة ٥' } },
      { w: 6, theme: { en: 'Scientism and pragmatism', ar: 'العلموية والذرائعية' }, units: ['p08', 'p09'], deliverable: { en: 'Problem set 6', ar: 'مسألة ٦' } },
      { w: 7, theme: { en: 'Quantum interpretation and the project', ar: 'تفسير الكم والمشروع' }, units: ['p10', 'p11'], deliverable: { en: 'Problem set 7 + project', ar: 'مسألة ٧ + المشروع' } },
      { w: 8, theme: { en: 'Unity, change and what there is', ar: 'الوحدة والتغيّر وما هو موجود' }, units: ['p12'], deliverable: { en: 'Problem set 8', ar: 'مسألة ٨' } }
    ]
  });

  P.ASSESS.phil = schemeNoExam('phil', RUBRIC_C);
  P.PS.phil = [
    { n: 1, minutes: 40, task: { en: 'Take one headline claim and separate what the study measured from what the headline says it measured.', ar: 'خد ادعاء في عنوان خبر وافصل بين اللي الدراسة قاسته واللي العنوان بيقول إنها قاسته.' }, checklist: [{ ar: 'القياس الفعلي مذكور' }, { ar: 'الفرق محدد' }, { ar: 'نوع الخطأ مسمّى' }] },
    { n: 2, minutes: 45, task: { en: 'Describe one discovery usually credited to a single person, and name at least two others whose work it depended on.', ar: 'اوصف اكتشاف عادةً بيتنسب لشخص واحد، وسمّي اتنين على الأقل كان شغلهم أساس فيه.' }, checklist: [{ ar: 'الحالة محددة' }, { ar: 'مساهمات الآخرين مسمّاة' }, { ar: 'استنتاج عن الأسطورة' }] },
    { n: 3, minutes: 40, task: { en: 'State two things peer review does guarantee and two it does not.', ar: 'اذكر حاجتين المراجعة العلمية بتضمنهم واتنين لأ.' }, checklist: [{ ar: 'اتنين في كل جانب' }, { ar: 'كل نقطة مبررة' }, { ar: 'مفيش خلط بين المراجعة والتحقق من البيانات' }] },
    { n: 4, minutes: 50, task: { en: 'Van Fraassen treats a theory as a family of models. Explain what that changes for the question "is the theory true?". One file with the week-4 review.', ar: 'فان فراسن بيعتبر النظرية عيلة من النماذج. اشرح ده بيغيّر إيه في سؤال «هل النظرية صحيحة؟». ملف واحد مع مراجعة الأسبوع ٤.' }, checklist: [{ ar: 'الموقف مشروح' }, { ar: 'السؤال أُعيد صياغته' }, { ar: 'اعتراض واحد مذكور' }] },
    { n: 5, minutes: 50, task: { en: 'Compare structural realism and perspectival realism: what each keeps from a superseded theory and what each gives up.', ar: 'قارن الواقعية البنيوية والمنظورية: كل واحدة بتحتفظ بإيه من نظرية اتجاوزت وبتتنازل عن إيه.' }, checklist: [{ ar: 'الاتنين معرّفين' }, { ar: 'نقطة الاتفاق' }, { ar: 'نقطة الاختلاف' }] },
    { n: 6, minutes: 45, task: { en: 'Haack lists six signs of scientism. Give three and say why each is a mistake rather than a preference.', ar: 'هاك بتذكر ست علامات للعلموية. ادي تلاتة وقول ليه كل واحدة غلطة مش مجرد تفضيل.' }, checklist: [{ ar: 'تلات علامات' }, { ar: 'سبب لكل واحدة' }, { ar: 'الفرق بين الغلطة والتفضيل' }] },
    { n: 7, minutes: 60, task: { en: 'Project: 250 words defending one interpretation of quantum mechanics against its strongest objection, with a real citation.', ar: 'مشروع: ٢٥٠ كلمة تدافع عن تفسير واحد لميكانيكا الكم ضد أقوى اعتراض عليه، مع إحالة حقيقية.' }, checklist: [{ ar: 'التفسير محدد' }, { ar: 'الاعتراض الأقوى مذكور' }, { ar: 'الرد مبني على حجة' }] },
    { n: 8, minutes: 45, task: { en: 'Write a thesis, three premises and one objection answered, on whether science converges on the truth.', ar: 'اكتب أطروحة وتلات مقدمات واعتراض واحد مردود عليه، عن هل العلم بيتقارب نحو الحقيقة.' }, checklist: [{ ar: 'الأطروحة واضحة' }, { ar: 'المقدمات مترابطة' }, { ar: 'الاعتراض والرد' }] }
  ];

  P.courseList = function () { return Object.keys(P.COURSES).map(function (k) { return P.COURSES[k]; }); };
  P.courseOf = function (sub) { return P.COURSES[sub] || null; };
})();
