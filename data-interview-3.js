/* Phoenix Academy — interview training, days 19–30. */
(function () {
  'use strict';
  var P = window.PX; if (!P || !P.IV) return;
  var U = P.IV.units;

  U[19] = { qs: [
    { q: 'How do you work with a teaching partner on the same class?',
      star: { s: 'Two adults in one room works when the plan is shared before the lesson.', t: 'The pupils should not be able to play one adult against the other.', a: 'We agree who leads each stage, who checks the room, and we share the same standard and consequences.', r: 'Lessons run with one voice and no gaps for pupils to exploit.' },
      follow: 'What if you disagree about a pupil?' },
    { q: 'How do you share resources in a department?',
      star: { s: 'Shared, not hoarded.', t: 'A department gets better when good materials move.', a: 'I put my plans and rubrics in the shared folder with the objective named, and I credit what I borrow.', r: 'New teachers start from something solid instead of building from zero.' },
      follow: 'How do you handle a colleague who does not share?' },
    { q: 'How do you support a new teacher in your department?',
      star: { s: 'Co-plan one lesson, watch one thing, feedback on that one thing.', t: 'New teachers drown when feedback is broad.', a: 'I co-plan a lesson, observe the one routine we agreed, and give two specifics in ten minutes.', r: 'They change one thing a week, which is sustainable.' },
      follow: 'How do you find the time?' }
  ], vocab: [{ en: 'co-plan', ar: 'تخطيط مشترك' }, { en: 'shared folder', ar: 'مجلد مشترك' }, { en: 'mentor', ar: 'مرشد' }] };

  U[20] = { qs: [
    { q: 'What do you do when you disagree with your head of department?',
      star: { s: 'I raise it privately, with evidence.', t: 'A public disagreement costs the department more than the decision.', a: 'I bring the pupil data and my concern in one sentence, listen, and then follow the decision once it is made.', r: 'The department stays aligned and the concern is on record.' },
      follow: 'What if the decision harms pupils?' },
    { q: 'How do you handle a colleague who is not meeting expectations?',
      star: { s: 'Direct first, and privately.', t: 'Gossip solves nothing and poisons the corridor.', a: 'I ask what is getting in the way, offer one concrete help, and say clearly what I will do if it continues.', r: 'Most issues end there; if not, the lead has a clear record.' },
      follow: 'When do you escalate?' },
    { q: 'How do you contribute to department meetings?',
      star: { s: 'Data and one proposal.', t: 'Meetings without evidence become opinions.', a: 'I bring the question-level results and one concrete change we could try next unit.', r: 'Decisions get made in the meeting instead of being deferred.' },
      follow: 'Give an example of a change you proposed.' }
  ], vocab: [{ en: 'evidence-based', ar: 'قائم على دليل' }, { en: 'escalate', ar: 'يُصعِّد' }, { en: 'alignment', ar: 'توافق' }] };

  U[21] = { qs: [
    { q: 'What have you done for your own development this year?',
      star: { s: 'I worked on questioning and on practical assessment.', t: 'I wanted fewer hands up and better evidence of skill.', a: 'I read one source a month, tried one change for three weeks, and kept a short log of what happened.', r: 'My classes now answer with evidence, and my practical grades match what pupils can do.' },
      follow: 'What did you stop doing as a result?' },
    { q: 'How do you use observation feedback?',
      star: { s: 'One action, three weeks, then measure.', t: 'Ten targets means none are followed.', a: 'I pick the one with the biggest effect on pupils, write what success looks like, and ask a colleague to watch for it.', r: 'The change sticks because it is measured.' },
      follow: 'What was the last thing you changed?' },
    { q: 'Where do you want to be in three years?',
      star: { s: 'A stronger science teacher with responsibility for practical work.', t: 'I want the lab to be the strongest part of the department.', a: 'I am building the assessment checklists and the safety routines now, so the role would follow the work.', r: 'The school gets the system whether or not the title arrives.' },
      follow: 'What would you need from us?' }
  ], vocab: [{ en: 'professional development', ar: 'تطوير مهني' }, { en: 'action research', ar: 'بحث إجرائي' }, { en: 'log', ar: 'سجل' }] };

  U[22] = { qs: [
    { q: 'Tell me about feedback you received that changed your practice.',
      star: { s: 'I was told my explanations were long and my pupils passive.', t: 'I needed them to talk more than me.', a: 'I cut every explanation to three minutes, added thinking time, and used pair talk before whole-class answers.', r: 'Pupil talk in my lessons roughly doubled and my observation grade moved up.' },
      follow: 'How did you measure that?' },
    { q: 'How do you handle criticism you disagree with?',
      star: { s: 'I take it away and check it against evidence.', t: 'My first reaction is not data.', a: 'I ask for one specific example, watch that moment in my next lesson, and decide.', r: 'Sometimes the feedback was right, and once it was not, but I had evidence either way.' },
      follow: 'Give me the case where it was wrong.' },
    { q: 'How do you keep learning when you are busy?',
      star: { s: 'Small and regular beats a course once a year.', t: 'An hour a week applied in class is worth more than a certificate.', a: 'One article or video a week, one change in the next lesson, one line in my log.', r: 'Over a term that is ten changes, most of which stick.' },
      follow: 'What are you reading now?' }
  ], vocab: [{ en: 'observation', ar: 'ملاحظة صفية' }, { en: 'thinking time', ar: 'وقت تفكير' }, { en: 'stick', ar: 'يستمر' }] };

  U[23] = { qs: [
    { q: 'What do you know about IGCSE science?',
      star: { s: 'It is content plus command words, with a practical component.', t: 'Pupils lose marks on the verb, not the science.', a: 'I teach the command words explicitly, run the practical skills against a checklist, and practise past-paper structure.', r: 'Pupils answer the question asked instead of writing everything they know.' },
      follow: 'How is that different from the American curriculum?' },
    { q: 'How would you move from a national curriculum to an international one?',
      star: { s: 'Same science, different assessment language.', t: 'The gap is usually in the exam technique and the English demand.', a: 'I map the outcomes, identify the language each objective needs, and add exam-style practice from week two.', r: 'Pupils adjust in one term instead of one year.' },
      follow: 'What support would you need?' },
    { q: 'What do you know about the American curriculum (NGSS style)?',
      star: { s: 'It is built on practices, not only content.', t: 'Pupils are asked to argue from evidence.', a: 'I plan tasks where pupils design, test and justify, and I assess the practice separately from the content.', r: 'That fits the same pupils who will later sit a skills-heavy exam.' },
      follow: 'Which do you prefer, and why?' }
  ], vocab: [{ en: 'command word', ar: 'كلمة مفتاحية في السؤال' }, { en: 'practical component', ar: 'الجزء العملي' }, { en: 'practices', ar: 'ممارسات علمية' }] };

  U[24] = { qs: [
    { q: 'How do you prepare for a lesson observation?',
      star: { s: 'I teach the class I have, not a show lesson.', t: 'Observers want to see learning, not choreography.', a: 'I choose an objective with a clear check, prepare the support for the pupils who need it, and keep the routine.', r: 'The lesson looks like every other lesson, which is what convinces an observer.' },
      follow: 'What do you do if the observation goes badly?' },
    { q: 'How would you plan a demo lesson for a class you have never met?',
      star: { s: 'Ask three questions first.', t: 'Level, prior knowledge, and behaviour routine decide the plan.', a: 'I ask what they have covered, how many need support, and what the routine for starting is; then I plan one idea with a quick check.', r: 'The lesson lands because it fits the class rather than my assumptions.' },
      follow: 'What would you do if the class is far below the level you planned?' },
    { q: 'What do you want an observer to see in your classroom?',
      star: { s: 'Pupils working harder than me.', t: 'That is the evidence of good teaching.', a: 'A clear objective, pupils talking about science, a check that shows the spread, and one correction acted on.', r: 'Those four things show learning without a performance.' },
      follow: 'What do you want feedback on?' }
  ], vocab: [{ en: 'demo lesson', ar: 'حصة عرض' }, { en: 'prior knowledge', ar: 'معرفة سابقة' }, { en: 'choreography', ar: 'ترتيب شكلي' }] };

  U[25] = { qs: [
    { q: 'What is the difference between a private and an international school here?',
      star: { s: 'Curriculum, language and parent expectations.', t: 'The teaching is similar; the accountability is not.', a: 'International schools expect English-medium teaching and external exam results, private schools often follow the national curriculum with more local flexibility.', r: 'I plan for the exam and the language together, which is what both need.' },
      follow: 'Which environment suits you, and why?' },
    { q: 'How do you handle high parent expectations in a fee-paying school?',
      star: { s: 'Show the evidence early.', t: 'Parents paying fees want to see progress, not promises.', a: 'Short monthly updates with one specific gain, and the criteria attached to every marked task.', r: 'Expectations stay high and complaints drop because the standard is visible.' },
      follow: 'What if a parent demands a higher grade?' },
    { q: 'What do you know about working in a Saudi school culture?',
      star: { s: 'Relationships and respect come before task.', t: 'A teacher who ignores that loses the room.', a: 'I greet pupils and colleagues properly, keep communication with families formal and warm, and respect school routines and prayer times in planning.', r: 'The class cooperates because the relationship is right first.' },
      follow: 'How would you handle a cultural difference with a pupil?' }
  ], vocab: [{ en: 'fee-paying', ar: 'بمقابل مالي' }, { en: 'accountability', ar: 'مساءلة' }, { en: 'formal register', ar: 'أسلوب رسمي' }] };

  U[26] = { qs: [
    { q: 'How do you build relationships in your first month?',
      star: { s: 'Names, routines and one success per pupil.', t: 'Pupils work for teachers who they believe see them.', a: 'I learn names in week one, keep the same routine, and make sure every pupil has one thing they did well that I can name.', r: 'By week four the class is settled and I am teaching, not managing.' },
      follow: 'How do you handle a class that resists?' },
    { q: 'How do you work with an Arabic-speaking teaching assistant?',
      star: { s: 'Shared plan, clear roles.', t: 'The assistant is not a translator, they are a second teacher.', a: 'We agree who supports which group and what language support looks like, and I ask for feedback on the pupils I cannot hear.', r: 'Support is targeted and the pupils who need help get it in the right language.' },
      follow: 'What if they are used to a different role?' },
    { q: 'How do you handle a cultural misunderstanding with a pupil?',
      star: { s: 'Quietly, and without an audience.', t: 'A public correction can become a loss of face.', a: 'I take the pupil aside, ask what happened, explain the expectation, and agree the next step.', r: 'The relationship survives and the behaviour changes.' },
      follow: 'When would you involve the head?' }
  ], vocab: [{ en: 'teaching assistant', ar: 'مساعد تدريس' }, { en: 'expectation', ar: 'توقع' }, { en: 'face', ar: 'احترام/مكانة' }] };

  U[27] = { qs: [
    { q: 'What questions do you have for us?',
      star: { s: 'I have three.', t: 'I want to know what success looks like in the first term.', a: 'What are the science results like now, what is the lab provision, and what would you want me to fix first?', r: 'Those answers tell me whether I can do the job well here.' },
      follow: 'What would make you turn this job down?' },
    { q: 'What would you need from us in your first term?',
      star: { s: 'The scheme of work, the lab rules, and one mentor.', t: 'I can build the rest.', a: 'Access to the curriculum documents, a walk-through of the lab and safety policy, and a named person for the first month.', r: 'That turns a good start into a fast one.' },
      follow: 'What can you bring from day one?' },
    { q: 'Is there anything you would like to add?',
      star: { s: 'One sentence on where I would start.', t: 'The panel remembers the close.', a: 'I would start with the practical strand and the language of explanation, because that is where science marks and pupil confidence are won.', r: 'That is the work I would like to do here.' },
      follow: 'Anything else?' }
  ], vocab: [{ en: 'lab provision', ar: 'تجهيزات المعمل' }, { en: 'mentor', ar: 'مرشد' }, { en: 'panel', ar: 'لجنة المقابلة' }] };

  U[28] = { qs: [
    { q: 'What are your salary expectations?',
      star: { s: 'I am looking at the range for a science teacher with nine years and English-medium experience.', t: 'I want to be fair to both sides.', a: 'I would say a range rather than a number, and I would ask what the package includes.', r: 'That keeps the conversation professional and avoids a mismatch later.' },
      follow: 'What if we offer less than your range?' },
    { q: 'What do you need to know about the contract?',
      star: { s: 'Housing, insurance, probation, notice period, and the end-of-service terms.', t: 'These decide the real value of the offer.', a: 'I ask for the contract in writing before signing and check the probation length and the notice period.', r: 'No surprises in month three.' },
      follow: 'How long is your notice period?' },
    { q: 'When could you start?',
      star: { s: 'My notice period is thirty days.', t: 'I would not leave my current school without handing over properly.', a: 'I would give the full notice and finish the term plan for whoever takes over.', r: 'They get a clean start and I keep a good reference.' },
      follow: 'Could you start earlier for training days?' }
  ], vocab: [{ en: 'package', ar: 'إجمالي العرض' }, { en: 'probation', ar: 'فترة تجربة' }, { en: 'notice period', ar: 'مدة الإخطار' }] };

  U[29] = { qs: [
    { q: 'Full mock: tell me about yourself, then why this school.',
      star: { s: 'Two answers, ninety seconds each.', t: 'The panel is testing structure under time.', a: 'Answer one: role, years, subject, one result. Answer two: what the school needs, what I bring, one thing I would start.', r: 'Both answers end with something the panel can follow up on, which is the point.' },
      follow: 'Now do it in sixty seconds each.' },
    { q: 'Full mock: a lesson that failed, and a class you turned around.',
      star: { s: 'Two stories, same shape.', t: 'They want the diagnosis, not the drama.', a: 'Situation in one line, what I decided, what I did differently, what changed.', r: 'Each story ends with a number or a visible change.' },
      follow: 'What did both stories teach you?' },
    { q: 'Full mock: a parent complaint and a disagreement with a colleague.',
      star: { s: 'Two conflicts, calm endings.', t: 'They are checking you can hold a boundary without heat.', a: 'Listen, show evidence, agree one next step, escalate if needed.', r: 'The relationship survives and the standard holds.' },
      follow: 'What would you do differently in either?' }
  ], vocab: [{ en: 'structure', ar: 'هيكل الإجابة' }, { en: 'follow-up', ar: 'سؤال متابعة' }, { en: 'boundary', ar: 'حد' }] };

  U[30] = { qs: [
    { q: 'Your story in three answers: who you are, what you do well, what you are working on.',
      star: { s: 'Nine years, science in English, practical work.', t: 'A panel remembers three clean lines.', a: 'Who: a science teacher who teaches in English. Strength: making practical work and explanation meet. Working on: faster feedback at scale.', r: 'Three lines they can repeat to each other after I leave.' },
      follow: 'Which of the three would you change?' },
    { q: 'Why should we choose you over another science teacher?',
      star: { s: 'Because the gap in most science departments is the practical strand and the language of explanation.', t: 'That is exactly what I have built.', a: 'Checklists, safety routines, frames for explanation, and evidence that marks moved.', r: 'I bring a working system, not a promise.' },
      follow: 'What if we need someone for a different subject?' },
    { q: 'Where do you see yourself in this school in two years?',
      star: { s: 'Running the practical work and mentoring one new teacher.', t: 'I want the lab to be the strongest part of the department.', a: 'Year one: build the routines and the assessment. Year two: train others and review the results.', r: 'The school keeps the system when I am not in the room.' },
      follow: 'What would stop that happening?' }
  ], vocab: [{ en: 'closing answer', ar: 'إجابة الختام' }, { en: 'system', ar: 'نظام' }, { en: 'succession', ar: 'تسليم للمسؤولية' }] };
})();
