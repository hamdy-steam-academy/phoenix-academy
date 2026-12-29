/* Phoenix Academy — interview training section (teacher interviews).
   All questions, model answers and tips are written for this platform. The uploaded question bank was used as a topic map only. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;

  var AXES = [
    { id: 'phil', en: 'Philosophy of education', ar: 'الفلسفة والتعليم' },
    { id: 'mgmt', en: 'Classroom management', ar: 'إدارة الصف' },
    { id: 'plan', en: 'Planning and curriculum', ar: 'التخطيط والمنهج' },
    { id: 'assess', en: 'Assessment and data', ar: 'التقييم والبيانات' },
    { id: 'diff', en: 'Differentiation and inclusion', ar: 'التمايز وذوي الاحتياجات' },
    { id: 'tech', en: 'Technology', ar: 'التقنية' },
    { id: 'parents', en: 'Parents', ar: 'أولياء الأمور' },
    { id: 'colleagues', en: 'Colleagues and leadership', ar: 'الزملاء والإدارة' },
    { id: 'cpd', en: 'Professional development', ar: 'التطوير المهني' },
    { id: 'closing', en: 'End-of-interview questions', ar: 'أسئلة نهاية المقابلة' },
    { id: 'contract', en: 'Salary and contract', ar: 'الراتب والعقد' },
    { id: 'science', en: 'Science teacher: content and lab', ar: 'معلم ساينس: المحتوى والمعمل' },
    { id: 'intl', en: 'International schools in Saudi Arabia', ar: 'المدارس الدولية في السعودية' }
  ];

  /* 30-day plan: one axis focus per day, three questions each */
  var PLAN = [
    { d: 1, axis: 'phil', topic: { en: 'How you teach and why', ar: 'إزاي بتدرّس وليه' } },
    { d: 2, axis: 'phil', topic: { en: 'Your teaching philosophy in 90 seconds', ar: 'فلسفتك في التدريس في ٩٠ ثانية' } },
    { d: 3, axis: 'mgmt', topic: { en: 'Routines and expectations', ar: 'الروتين والتوقعات' } },
    { d: 4, axis: 'mgmt', topic: { en: 'A difficult class you turned around', ar: 'فصل صعب غيّرته' } },
    { d: 5, axis: 'plan', topic: { en: 'Planning backwards from the objective', ar: 'التخطيط بالعكس من الهدف' } },
    { d: 6, axis: 'plan', topic: { en: 'Scheme of work and pacing', ar: 'خطة المادة وإيقاعها' } },
    { d: 7, axis: 'assess', topic: { en: 'Formative assessment in practice', ar: 'التقييم التكويني عمليًا' } },
    { d: 8, axis: 'assess', topic: { en: 'What you do with data', ar: 'بتعمل إيه بالبيانات' } },
    { d: 9, axis: 'diff', topic: { en: 'One class, many levels', ar: 'فصل واحد ومستويات كتير' } },
    { d: 10, axis: 'diff', topic: { en: 'SEND and support plans', ar: 'ذوو الاحتياجات وخطط الدعم' } },
    { d: 11, axis: 'science', topic: { en: 'Practical work and safety', ar: 'العمل العملي والسلامة' } },
    { d: 12, axis: 'science', topic: { en: 'Inquiry and the 5E model', ar: 'الاستقصاء ونموذج 5E' } },
    { d: 13, axis: 'science', topic: { en: 'STEAM and cross-curricular links', ar: 'STEAM والربط بين المواد' } },
    { d: 14, axis: 'science', topic: { en: 'Practical assessment and skills', ar: 'تقييم المهارات العملية' } },
    { d: 15, axis: 'tech', topic: { en: 'Technology that earns its place', ar: 'تقنية بتستحق مكانها' } },
    { d: 16, axis: 'tech', topic: { en: 'LMS, Classera and blended work', ar: 'منصة التعلم وكلاسيرا والتعلم المدمج' } },
    { d: 17, axis: 'parents', topic: { en: 'A difficult conversation with a parent', ar: 'محادثة صعبة مع ولي أمر' } },
    { d: 18, axis: 'parents', topic: { en: 'Reporting progress honestly', ar: 'تقرير تقدم بصراحة' } },
    { d: 19, axis: 'colleagues', topic: { en: 'Working with a teaching partner', ar: 'الشغل مع زميل في نفس المادة' } },
    { d: 20, axis: 'colleagues', topic: { en: 'Disagreement with a head of department', ar: 'خلاف مع رئيس القسم' } },
    { d: 21, axis: 'cpd', topic: { en: 'Your own development this year', ar: 'تطويرك إنت السنة دي' } },
    { d: 22, axis: 'cpd', topic: { en: 'Feedback you received and used', ar: 'تغذية راجعة أخدتها واستخدمتها' } },
    { d: 23, axis: 'intl', topic: { en: 'IGCSE vs American curriculum', ar: 'IGCSE مقابل المنهج الأمريكي' } },
    { d: 24, axis: 'intl', topic: { en: 'Classroom observation and demo lesson', ar: 'الملاحظة الصفية وحصة العرض' } },
    { d: 25, axis: 'intl', topic: { en: 'Private vs international school', ar: 'مدرسة أهلية مقابل دولية' } },
    { d: 26, axis: 'intl', topic: { en: 'Working with Saudi school culture', ar: 'الشغل داخل ثقافة المدرسة السعودية' } },
    { d: 27, axis: 'closing', topic: { en: 'Questions you ask them', ar: 'الأسئلة اللي تسألها إنت' } },
    { d: 28, axis: 'contract', topic: { en: 'Salary, housing and contract terms', ar: 'الراتب والسكن وشروط العقد' } },
    { d: 29, axis: 'phil', topic: { en: 'Full mock: five questions, timed', ar: 'محاكاة كاملة: خمس أسئلة بوقت' } },
    { d: 30, axis: 'phil', topic: { en: 'Final run: your story in three answers', ar: 'الجولة الأخيرة: قصتك في تلات إجابات' } }
  ];

  /* Days 1–6 fully written: three questions each, STAR model answer, vocabulary */
  var UNITS = {
    1: {
      qs: [
        { q: 'Tell me about yourself as a teacher.',
          star: { s: 'I am a science teacher with nine years in classrooms, the last four teaching chemistry and physics in English.', t: 'My task has been to make science readable for pupils who think in Arabic and are examined in English.', a: 'I plan every unit around one question the pupils can ask, and I scaffold the language before the content: a frame, a diagram, a model answer.', r: 'Last year my Grade 10 class moved from 54% to 78% on the practical paper, and six pupils chose science streams.' },
          follow: 'What would your head of department say about you?' },
        { q: 'Why do you want to work in this school?',
          star: { s: 'Your school teaches the international curriculum to Saudi pupils, which is exactly the gap I have worked in.', t: 'I want to teach where the language demand is real and the science standard is high.', a: 'I read your last inspection summary and your science results; I would want to build the practical strand first, because that is where pupils lose marks.', r: 'That is the work I can start in week one, not in month three.' },
          follow: 'What would you change here in your first term?' },
        { q: 'Describe a lesson that did not work and what you did next.',
          star: { s: 'I taught electrolysis with a demonstration and a worksheet; the class copied the diagram and understood nothing.', t: 'I needed them to explain the movement of ions, not draw it.', a: 'The next lesson I gave each pair one half-equation and made them argue about which electrode they belonged to, then write the explanation in a frame.', r: 'Nine of thirty pupils had it right the first time; after the re-teach, twenty-four did.' },
          follow: 'What did you learn about your own planning?' }
      ],
      vocab: [{ en: 'scaffold', ar: 'سقالة' }, { en: 'practical paper', ar: 'ورقة العملي' }, { en: 'stream', ar: 'مسار دراسي' }]
    },
    2: {
      qs: [
        { q: 'What is your teaching philosophy in one minute?',
          star: { s: 'My starting point is that pupils learn science by doing something with an idea, not by hearing it.', t: 'So every lesson has one idea, one task where they use it, and one check that proves they can.', a: 'I plan backwards: I write the question I will ask at the end, then build the steps that get them there.', r: 'The result is a class that can explain a phenomenon in its own words, which is what the exam and the lab both ask for.' },
          follow: 'How would I see that in a lesson observation?' },
        { q: 'How do you make science relevant to pupils who do not like it?',
          star: { s: 'Most pupils who dislike science dislike being told things they cannot picture.', t: 'I want them to meet the idea through something in their own life.', a: 'I open with a real object: a hot drinks cup, a phone battery, the water tank on the roof. They predict first, then test.', r: 'Predictions make the class care about the answer, and the answer is the science.' },
          follow: 'Give me an example from last month.' },
        { q: 'What do you believe about how pupils learn?',
          star: { s: 'They learn in small steps with feedback, and they forget quickly without retrieval.', t: 'So I build retrieval into the start of every lesson and keep the steps small.', a: 'Five questions from last week, then one new step, then a task where the new step is used.', r: 'Retention in my classes improved when I stopped reviewing at the end and started retrieving at the beginning.' },
          follow: 'How do you know retention improved?' }
      ],
      vocab: [{ en: 'retrieval', ar: 'استرجاع' }, { en: 'predict', ar: 'يتوقع' }, { en: 'backwards planning', ar: 'تخطيط عكسي' }]
    },
    3: {
      qs: [
        { q: 'How do you establish expectations in the first week?',
          star: { s: 'I teach routines, not rules: entering, equipment, practical start, packing away.', t: 'The first week is rehearsal, not content.', a: 'I rehearse each routine twice, narrate the standard out loud, and use one signal for silence.', r: 'By week two the lesson starts without me raising my voice, and the time saved goes into science.' },
          follow: 'What do you do when a routine breaks down in November?' },
        { q: 'A pupil keeps talking over you. What do you do?',
          star: { s: 'I keep the correction private and the standard public.', t: 'The aim is the lesson continuing, not a winner.', a: 'I use proximity and a quiet instruction first, then a short private conversation at the door, and I record it if it repeats.', r: 'In most cases the behaviour stops at the first step because there is no audience for it.' },
          follow: 'What if the whole class is talking?' },
        { q: 'How do you manage a practical lesson safely?',
          star: { s: 'Safety is a routine, not a warning.', t: 'Every practical has the same five steps before anything is lit or poured.', a: 'Goggles on before equipment out, one tray per table, no flame until the word, and a named person per table responsible for clearing.', r: 'No incidents in three years of practical work, and pupils can state the rules themselves.' },
          follow: 'What would you do if a pupil refused to wear goggles?' }
      ],
      vocab: [{ en: 'proximity', ar: 'الاقتراب' }, { en: 'rehearse', ar: 'يتمرن' }, { en: 'goggles', ar: 'نظارة واقية' }]
    },
    4: {
      qs: [
        { q: 'Tell me about a difficult class you turned around.',
          star: { s: 'I inherited a Grade 9 class that had had four teachers in two years.', t: 'They did not trust that any adult would stay, so they tested every one.', a: 'I kept one routine for six weeks without adding anything, greeted each pupil by name at the door, and called home with one positive note per week.', r: 'By half term, disruption had dropped enough that we finished the chemistry unit on time, and two of the loudest pupils ran the practical equipment rota.' },
          follow: 'What would you do differently?' },
        { q: 'How do you handle a pupil who refuses to work?',
          star: { s: 'Refusal is usually about the task being too hard or the pupil not wanting to be seen failing.', t: 'So I change the entry point, not the standard.', a: 'I give the same objective with a frame or a first step already done, and I check in with that pupil first in independent work.', r: 'Most refusals end when the pupil has one success in the first five minutes.' },
          follow: 'And if it continues for a week?' },
        { q: 'What is your approach to praise and sanctions?',
          star: { s: 'Praise the action, not the person, and keep sanctions small and certain.', t: 'Pupils need to know the standard is stable.', a: 'I name what worked specifically, and I use a short, predictable consequence ladder that I never skip steps on.', r: 'Classes become calmer when consequences are boring and consistent.' },
          follow: 'Give an example of specific praise you used recently.' }
      ],
      vocab: [{ en: 'sanction', ar: 'إجراء عقابي' }, { en: 'consistent', ar: 'ثابت' }, { en: 'rota', ar: 'جدول توزيع المهام' }]
    },
    5: {
      qs: [
        { q: 'How do you plan a unit?',
          star: { s: 'I start from the question the unit answers and the assessment that will prove it.', t: 'Then I decide the language and the steps.', a: 'One unit question, four or five steps each with a content objective and a language function, a support in every lesson, and the assessment at the end.', r: 'Planning this way means every lesson has a job, and nothing is taught twice.' },
          follow: 'Show me how you would plan a two-week unit on rates of reaction.' },
        { q: 'How do you decide what to cut when you are behind?',
          star: { s: 'I cut activities, not objectives.', t: 'The outcomes are the contract; the route is mine.', a: 'I look at which objectives the assessment actually tests, and I merge practice stages rather than dropping a whole outcome.', r: 'Pupils still meet every outcome, and the pace recovers in the next unit.' },
          follow: 'Have you ever had to tell a head of department you were behind?' },
        { q: 'How do you use the scheme of work?',
          star: { s: 'As a map, not a script.', t: 'It tells me what must be covered and where the assessment sits; it does not tell me how my class learns.', a: 'I keep the sequence and the assessment points, and I adjust the tasks to the class in front of me.', r: 'That keeps me aligned with the department without teaching a class I do not have.' },
          follow: 'What do you do if you disagree with the scheme?' }
      ],
      vocab: [{ en: 'scheme of work', ar: 'خطة المادة' }, { en: 'outcome', ar: 'مخرج تعلم' }, { en: 'pace', ar: 'إيقاع' }]
    },
    6: {
      qs: [
        { q: 'How do you check that the whole class understood, not just three pupils?',
          star: { s: 'I use all-pupil responses: whiteboards, fingers, cards.', t: 'I need the spread in ten seconds, not a guess.', a: 'Question, thinking time, everyone shows an answer, I read the spread, then I ask one pupil from each side to explain.', r: 'That tells me whether to move on, reteach, or give a second example, and the decision is made before the plenary.' },
          follow: 'What do you do when a third of the class is wrong?' },
        { q: 'What is the difference between formative and summative assessment in your classroom?',
          star: { s: 'Formative changes the next lesson; summative reports the standard reached.', t: 'The mistake is using a summative test to decide what to teach tomorrow.', a: 'I use short checks with a decision rule attached, and I keep tests for reporting.', r: 'Since I separated the two, my reteaching is targeted instead of whole-unit repeats.' },
          follow: 'How do you record formative checks without drowning in marking?' },
        { q: 'How do you use assessment data with a class you have just met?',
          star: { s: 'I look for patterns by question type, not just totals.', t: 'A mark tells me where they are; the pattern tells me why.', a: 'I sort the last assessment by objective, find the two weakest, and teach those first with a different route.', r: 'In my current school, that moved the weakest objective from 41% to 72% in one cycle.' },
          follow: 'What do you do with the pupils who are already secure?' }
      ],
      vocab: [{ en: 'formative', ar: 'تكويني' }, { en: 'summative', ar: 'ختامي' }, { en: 'decision rule', ar: 'قاعدة قرار' }]
    }
  };

  /* Question bank: 60+ questions across the axes, each with a one-line framework */
  function q(cat, text, tip) { return { cat: cat, q: text, tip: tip }; }
  var BANK = [
    q('phil', 'What does good teaching look like in a science classroom?', 'One idea, one use, one check. Give a real example from your class.'),
    q('phil', 'Who was the best teacher you had, and what did they do?', 'Name one specific behaviour, then say how you copied it.'),
    q('phil', 'How do you want pupils to describe your lessons?', 'Answer with what they can do, not how they felt.'),
    q('phil', 'What is the purpose of homework in your subject?', 'Retrieval and practice, not new content.'),
    q('phil', 'How do you teach pupils to think like scientists?', 'Evidence, prediction, and one honest uncertainty.'),
    q('phil', 'What would you do if a pupil asked a question you could not answer?', 'Say you do not know, then show how you would find out.'),
    q('mgmt', 'How do you start a lesson?', 'Routine, retrieval, one clear objective.'),
    q('mgmt', 'How do you handle low-level disruption without stopping the lesson?', 'Proximity, name, quiet instruction, then continue.'),
    q('mgmt', 'What are your three non-negotiables?', 'Pick three you can enforce every day.'),
    q('mgmt', 'How do you manage group work so everyone contributes?', 'Roles, a group product, a time limit.'),
    q('mgmt', 'How do you handle a fight or a serious incident?', 'Safety first, follow policy, document, no audience.'),
    q('mgmt', 'How do you build relationships without losing authority?', 'Warm and specific, predictable consequences.'),
    q('plan', 'How do you write a learning objective?', 'Observable verb, one outcome, measurable.'),
    q('plan', 'How do you plan for a mixed-ability class?', 'Same objective, different route in.'),
    q('plan', 'How do you sequence a unit over six weeks?', 'Question, steps, supports, assessment at the end.'),
    q('plan', 'What do you do in the first lesson with a new class?', 'Routines, a diagnostic, and one thing they can already do.'),
    q('plan', 'How do you integrate practical work into a sequence?', 'Practical answers a question the class already asked.'),
    q('plan', 'How do you plan a demo lesson you have never taught?', 'Ask about the class, plan for their level, prepare the fallback.'),
    q('assess', 'How do you assess practical skills?', 'Criteria on the process, not only the write-up.'),
    q('assess', 'How do you give feedback that pupils act on?', 'One thing, a code, and lesson time to fix it.'),
    q('assess', 'What do you do with a class that failed a test?', 'Find the pattern, reteach, reassess the same objectives.'),
    q('assess', 'How do you keep marking manageable?', 'Focused correction, whole-class reteach for shared errors.'),
    q('assess', 'How do you use a mark book?', 'Track by objective, not only by total.'),
    q('assess', 'How do you prepare pupils for an external exam without teaching to it?', 'Teach the outcomes, practise the format, keep the science.'),
    q('diff', 'How do you support a pupil who reads two years below the class?', 'Same science, different text and a frame.'),
    q('diff', 'How do you challenge the highest attainers?', 'Deeper question, not more of the same.'),
    q('diff', 'What do you know about support plans?', 'Name the barrier, the support, and the review date.'),
    q('diff', 'How do you handle a pupil with ADHD in a practical lesson?', 'Structure, roles, movement with purpose.'),
    q('diff', 'How do you differentiate language in an English-medium class?', 'Pre-teach vocabulary, provide frames, model the sentence.'),
    q('diff', 'How do you make sure support does not become dependence?', 'Fade one support at a time.'),
    q('tech', 'How do you use technology in a science lesson?', 'Only where it does something the room cannot.'),
    q('tech', 'What is your experience with learning platforms?', 'Name the platform, what you did, and the result.'),
    q('tech', 'How do you handle pupils using phones?', 'Clear policy, purposeful use, no negotiation in class.'),
    q('tech', 'How do you teach a practical skill online?', 'Video, simulation, then hands-on when back.'),
    q('tech', 'What would you do if the internet failed mid-lesson?', 'Have the paper version ready.'),
    q('tech', 'How do you use data from an online quiz?', 'Find the two weakest objectives and reteach.'),
    q('parents', 'How do you handle a parent who says your mark was unfair?', 'Listen, show the criteria, agree the next step.'),
    q('parents', 'How do you communicate with parents regularly?', 'Short, specific, positive first.'),
    q('parents', 'What do you do when a parent disagrees with school policy?', 'Explain, escalate through the right person, stay calm.'),
    q('parents', 'How do you report bad news?', 'Facts, impact, plan, offer of support.'),
    q('parents', 'How do you involve parents in practical work at home?', 'One safe task, clear instructions, no cost.'),
    q('colleagues', 'How do you work with a teaching partner?', 'Shared plan, split roles, weekly check.'),
    q('colleagues', 'What do you do if you disagree with your head of department?', 'Private, evidence-based, then follow the decision.'),
    q('colleagues', 'How do you contribute to a department meeting?', 'Bring data and one proposal.'),
    q('colleagues', 'How do you mentor a new teacher?', 'Co-plan, observe one thing, feedback on that one thing.'),
    q('colleagues', 'How do you handle a colleague who is not pulling their weight?', 'Talk directly first, then involve the lead.'),
    q('cpd', 'What did you learn last year that changed your practice?', 'One change, one result.'),
    q('cpd', 'How do you use observation feedback?', 'Pick one action, apply it for three weeks, measure.'),
    q('cpd', 'What are you reading or studying now?', 'Name it and say what you are trying.'),
    q('cpd', 'Where do you want to be in three years?', 'A role that uses your strength, with a reason.'),
    q('cpd', 'How do you keep up with your subject?', 'One source, regular, applied in class.'),
    q('closing', 'Do you have any questions for us?', 'Ask about the science team, the lab, and the first term priorities.'),
    q('closing', 'What would you need from us in your first term?', 'Ask for the scheme, the lab rules, and one mentor.'),
    q('closing', 'Is there anything you want to add?', 'One sentence on what you would start with.'),
    q('contract', 'What are your salary expectations?', 'Give a range, tie it to the role and your experience.'),
    q('contract', 'What do you need to know about the contract?', 'Housing, insurance, probation, notice period.'),
    q('contract', 'When could you start?', 'State your notice period honestly.'),
    q('science', 'How do you teach the difference between heat and temperature?', 'Particles, energy transfer, and a measurement.'),
    q('science', 'How do you run a practical with limited equipment?', 'Stations, roles, and one variable at a time.'),
    q('science', 'How do you assess the 5E model?', 'Evaluate phase: explain and apply, not recall.'),
    q('science', 'How do you link science to pupils daily life in Saudi Arabia?', 'Water, cooling, desalination, driving safety.'),
    q('science', 'How do you teach a topic you find difficult?', 'Prepare the model first, then the explanation.'),
    q('intl', 'What do you know about IGCSE science?', 'Papers, practical alternative, and the command words.'),
    q('intl', 'How would you handle an announced observation?', 'Teach the class you have, show one clear outcome.'),
    q('intl', 'What is the difference between a private and an international school?', 'Curriculum, language, and expectations of parents.'),
    q('intl', 'How do you use Classera or a similar platform?', 'Assignments, resources, and progress data.')
  ];

  P.IV = { axes: AXES, plan: PLAN, units: UNITS, bank: BANK };
  P.ivAxis = function (id) { for (var i = 0; i < AXES.length; i++) if (AXES[i].id === id) return AXES[i]; return null; };
})();
