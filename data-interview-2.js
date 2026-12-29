/* Phoenix Academy — interview training, days 7–18.
   Written for this platform: three questions, a STAR model answer, a likely follow-up and three terms per day. */
(function () {
  'use strict';
  var P = window.PX; if (!P || !P.IV) return;
  var U = P.IV.units;

  U[7] = { qs: [
    { q: 'How do you check understanding during a lesson?',
      star: { s: 'I check every pupil, not the volunteers.', t: 'I need the spread in ten seconds so I can decide the next move.', a: 'Whiteboards or fingers on a question with thinking time, then I ask one pupil from each side of the split to explain.', r: 'That decides whether I move on, reteach, or give a second example, before the lesson runs out.' },
      follow: 'What if a third of the class is wrong?' },
    { q: 'How do you give feedback that pupils use?',
      star: { s: 'Feedback that is not acted on is a record, not teaching.', t: 'I want one change per pupil, made in lesson time.', a: 'One star, one code for the single error that matters, and five minutes of redrafting in the next lesson.', r: 'Pupils act on one thing instead of ignoring a page of corrections.' },
      follow: 'How do you keep marking manageable?' },
    { q: 'How do you use a class set of test results?',
      star: { s: 'I read the pattern by objective, not the total.', t: 'The total says where they are; the pattern says why.', a: 'I sort by question, find the two weakest objectives, and reteach those with a different route before moving on.', r: 'Last cycle that moved my weakest objective from 41% to 72%.' },
      follow: 'What do you do with the pupils who already got it?' }
  ], vocab: [{ en: 'all-pupil response', ar: 'استجابة كل الطلبة' }, { en: 'reteach', ar: 'إعادة تدريس' }, { en: 'objective', ar: 'هدف تعلم' }] };

  U[8] = { qs: [
    { q: 'How do you decide what data matters?',
      star: { s: 'I only collect data I will act on.', t: 'A number nobody uses is a cost, not evidence.', a: 'Three things: question-level scores, practical skill checklists, and reading age where it blocks science.', r: 'Every data point I hold has a decision attached to it.' },
      follow: 'Show me a decision you made from data last term.' },
    { q: 'How do you track progress for a pupil who is below expectations?',
      star: { s: 'I track the barrier, not only the mark.', t: 'The mark moves when the barrier is removed.', a: 'I name the barrier in one line, choose one support, and review it after three weeks against the same task type.', r: 'That gives a clear answer at parents evening instead of a general worry.' },
      follow: 'And if the support does not work?' },
    { q: 'How do you report progress honestly without demotivating a pupil?',
      star: { s: 'Facts, then the plan.', t: 'Pupils can hear a low mark if they leave with a step.', a: 'I show the criteria, name what is already secure, and give one action with a date.', r: 'Pupils leave knowing exactly what to do next, which is what keeps them working.' },
      follow: 'How do you say that to a parent?' }
  ], vocab: [{ en: 'barrier', ar: 'عائق' }, { en: 'review point', ar: 'نقطة مراجعة' }, { en: 'criteria', ar: 'معايير' }] };

  U[9] = { qs: [
    { q: 'How do you teach a class with three very different levels?',
      star: { s: 'One objective, three ways in.', t: 'The science does not change; the route does.', a: 'A frame and a word bank for the group that needs it, the plain task for the middle, and a question that changes one variable for the top.', r: 'Everyone works on the same idea, and nobody is given less science.' },
      follow: 'How do you avoid labelling pupils?' },
    { q: 'How do you support a pupil with a reading difficulty in a science lesson?',
      star: { s: 'I remove the reading barrier, not the science.', t: 'The pupil must still explain the idea.', a: 'Pre-teach five words, give a labelled diagram, and let them record answers in a table instead of prose.', r: 'The pupil meets the objective and the reading gap stops deciding the grade.' },
      follow: 'How do you keep the demand high?' },
    { q: 'What do you do when a support plan is not working?',
      star: { s: 'I go back to the barrier.', t: 'If the plan is not moving the pupil, the diagnosis was wrong.', a: 'I observe one lesson, ask the pupil what is hard, and change one element rather than adding more.', r: 'One change at a time tells you what actually worked.' },
      follow: 'Who do you involve?' }
  ], vocab: [{ en: 'scaffold', ar: 'سقالة' }, { en: 'attainment', ar: 'تحصيل' }, { en: 'support plan', ar: 'خطة دعم' }] };

  U[10] = { qs: [
    { q: 'How do you challenge the most able pupils?',
      star: { s: 'Depth, not volume.', t: 'More of the same teaches speed, not thinking.', a: 'I change the question: predict, justify, find the flaw in a method, or design the test themselves.', r: 'The top group stays in the same lesson and still meets a harder demand.' },
      follow: 'Give me an example from chemistry.' },
    { q: 'How do you identify a pupil with additional needs?',
      star: { s: 'By the pattern, not one bad lesson.', t: 'I look for a barrier that repeats across tasks.', a: 'I check reading, writing speed, and listening separately, then try one support and record whether it helps.', r: 'That gives evidence for a referral instead of a guess.' },
      follow: 'What if the school has no specialist?' },
    { q: 'How do you make group work inclusive?',
      star: { s: 'Roles make participation visible.', t: 'Without roles, the confident pupils do the work.', a: 'Every group has a recorder, a checker, a presenter and a timekeeper, and one shared product.', r: 'Quieter pupils speak because the role requires it, not because they volunteered.' },
      follow: 'How do you assess group work fairly?' }
  ], vocab: [{ en: 'stretch', ar: 'تحدي إضافي' }, { en: 'referral', ar: 'إحالة' }, { en: 'group role', ar: 'دور في المجموعة' }] };

  U[11] = { qs: [
    { q: 'How do you run a safe practical with thirty pupils?',
      star: { s: 'Safety is a routine, not a warning.', t: 'The same five steps happen before anything is lit or poured.', a: 'Goggles before equipment, one tray per table, no flame until the word, a named clear-up person, and a risk assessment I have read that morning.', r: 'No incidents in three years, and pupils can state the rules without prompting.' },
      follow: 'What do you do when a pupil refuses goggles?' },
    { q: 'How do you teach a practical skill, not just the theory?',
      star: { s: 'Skills are taught, modelled and practised like content.', t: 'Pupils cannot titrate by hearing about it.', a: 'I model the technique once, they practise on water first, and I assess with a checklist on the process.', r: 'Their written answers improve because they have seen the thing happen.' },
      follow: 'How do you assess the skill?' },
    { q: 'What do you do when equipment is missing or broken?',
      star: { s: 'The objective stays; the equipment changes.', t: 'A demonstration can carry the same idea.', a: 'I switch to stations, a video of the result, or a data set collected earlier, and pupils still explain the pattern.', r: 'The lesson still meets the outcome, and nobody wastes a period on a broken kit.' },
      follow: 'How do you plan for that in advance?' }
  ], vocab: [{ en: 'risk assessment', ar: 'تقييم مخاطر' }, { en: 'titration', ar: 'معايرة' }, { en: 'checklist', ar: 'قائمة تحقق' }] };

  U[12] = { qs: [
    { q: 'How do you use the 5E model?',
      star: { s: 'Engage, explore, explain, elaborate, evaluate.', t: 'The order matters because explanation lands after experience.', a: 'I start with a phenomenon, let them explore, then formalise the explanation, apply it to a new case, and assess.', r: 'Pupils explain ideas they discovered rather than definitions they memorised.' },
      follow: 'Where do most teachers get it wrong?' },
    { q: 'How do you run an inquiry lesson without losing control?',
      star: { s: 'Structure the question, free the method.', t: 'Inquiry fails when the question is vague.', a: 'One testable question, a planning sheet with variables, and a time limit per stage.', r: 'Pupils design their own method and the lesson still finishes on time.' },
      follow: 'How do you assess inquiry work?' },
    { q: 'How do you connect science to pupils own lives in Saudi Arabia?',
      star: { s: 'Local examples make abstract ideas concrete.', t: 'Pupils need to see the science in something they touch.', a: 'Desalination for solutions, cooling towers for energy transfer, tyre pressure for gases, water tanks for insulation.', r: 'Pupils bring their own examples in the next lesson, which is when the idea sticks.' },
      follow: 'Give me one example you have used.' }
  ], vocab: [{ en: 'inquiry', ar: 'استقصاء' }, { en: 'phenomenon', ar: 'ظاهرة' }, { en: 'elaborate', ar: 'توسّع' }] };

  U[13] = { qs: [
    { q: 'What does STEAM look like in your classroom?',
      star: { s: 'STEAM is a task that needs more than one discipline to finish.', t: 'It is not a poster about science.', a: 'Pupils design a container that keeps water cold, then measure, cost and present it.', r: 'The science is assessed, and the design and communication are assessed separately.' },
      follow: 'How do you keep the science rigorous?' },
    { q: 'How do you work with teachers of other subjects?',
      star: { s: 'Shared planning, one outcome each.', t: 'Cross-curricular work fails when nobody owns the assessment.', a: 'I agree the science outcome, the maths outcome and who assesses what, before the project starts.', r: 'Pupils get credit in both subjects and the work is not done twice.' },
      follow: 'Give an example of a project that worked.' },
    { q: 'How do you make a project manageable in a busy term?',
      star: { s: 'Short, bounded, assessed once.', t: 'A project that runs six weeks loses momentum.', a: 'Two lessons of build, one of test, one of present, with a rubric shared at the start.', r: 'It fits the scheme of work and still gives pupils a real product.' },
      follow: 'How do you grade the group fairly?' }
  ], vocab: [{ en: 'cross-curricular', ar: 'بين المواد' }, { en: 'product', ar: 'ناتج' }, { en: 'rubric', ar: 'معايير تصحيح' }] };

  U[14] = { qs: [
    { q: 'How do you assess practical work?',
      star: { s: 'On the process, not only the write-up.', t: 'A perfect report can hide a pupil who cannot use a burette.', a: 'A short checklist while they work: apparatus, safety, measurement, recording, and one improvement.', r: 'The grade reflects what they can do, which is what the practical paper tests.' },
      follow: 'How do you keep the checklist reliable across classes?' },
    { q: 'How do you prepare pupils for a practical exam?',
      star: { s: 'They practise the paper format, not just the skills.', t: 'Time pressure and unfamiliar apparatus are the usual losses.', a: 'Two timed runs with apparatus they have not used before, then a review of where they lost marks.', r: 'Pupils stop losing marks to layout and timing rather than to science.' },
      follow: 'What do you do for pupils who are anxious in labs?' },
    { q: 'How do you give feedback on a practical skill?',
      star: { s: 'Immediately, and on one thing.', t: 'A correction a week later does not change the hand.', a: 'I watch one step, correct it in the moment, and they repeat it while I watch.', r: 'The skill changes in the same lesson.' },
      follow: 'How do you record that?' }
  ], vocab: [{ en: 'apparatus', ar: 'أدوات' }, { en: 'reliable', ar: 'ثابت/موثوق' }, { en: 'in the moment', ar: 'في اللحظة' }] };

  U[15] = { qs: [
    { q: 'How do you decide whether to use technology in a lesson?',
      star: { s: 'Only when it does something the room cannot.', t: 'A screen that replaces a demonstration usually adds nothing.', a: 'Simulations for invisible processes, sensors for data too fast to read, and the platform for practice outside class.', r: 'Technology earns its place by changing what pupils can do.' },
      follow: 'Give an example where you chose not to use it.' },
    { q: 'What is your experience with a learning platform?',
      star: { s: 'I have run a class on a platform with weekly assignments and progress data.', t: 'The platform had to reduce my admin, not add to it.', a: 'Assignments posted once a week, auto-marked quizzes, and I used the data to pick the reteach.', r: 'Submission rates rose because pupils could see the deadline and their own progress.' },
      follow: 'How did you handle pupils without internet at home?' },
    { q: 'How do you keep pupils safe online in your lessons?',
      star: { s: 'Clear rules, and I model them.', t: 'Pupils copy what the teacher does with data and devices.', a: 'No personal accounts, school devices only, and I name what is not allowed before the task starts.', r: 'Incidents drop when the boundary is stated once and applied every time.' },
      follow: 'What would you do if a pupil shared something inappropriate?' }
  ], vocab: [{ en: 'simulation', ar: 'محاكاة' }, { en: 'sensor', ar: 'حساس' }, { en: 'submission rate', ar: 'نسبة التسليم' }] };

  U[16] = { qs: [
    { q: 'How would you use Classera in your teaching?',
      star: { s: 'As the spine for assignments and resources, not as extra work.', t: 'Pupils need one place to find the task and the deadline.', a: 'Weekly assignment with the rubric attached, resources in one folder, and quiz data exported for planning.', r: 'That replaces three separate channels and gives me question-level data.' },
      follow: 'What if the platform is slow or down?' },
    { q: 'How do you blend online and classroom work?',
      star: { s: 'Online for practice and retrieval, class for explanation and practical.', t: 'The classroom time is too valuable for what a quiz can do.', a: 'A short quiz before the lesson, then the lesson starts from the errors.', r: 'Class time goes on the ideas pupils cannot get alone.' },
      follow: 'How do you check pupils actually did the online part?' },
    { q: 'How do you teach a practical skill when pupils are remote?',
      star: { s: 'Video first, hands second.', t: 'They need to see the hand movement before they try it.', a: 'A short clip from my own bench, a pause point for questions, and a home-safe task with kitchen equipment.', r: 'They arrive at the lab already knowing the sequence.' },
      follow: 'How do you check they did it safely?' }
  ], vocab: [{ en: 'blended', ar: 'مدمج' }, { en: 'retrieval', ar: 'استرجاع' }, { en: 'rubric', ar: 'معايير' }] };

  U[17] = { qs: [
    { q: 'Tell me about a difficult conversation with a parent.',
      star: { s: 'A parent came in angry because their son had dropped a grade.', t: 'They needed to leave with a plan, not an explanation.', a: 'I listened first, showed the marked work against the criteria, then agreed two actions, one for school and one for home.', r: 'They left calm, and the pupil moved up a grade by the next report.' },
      follow: 'What would you do differently?' },
    { q: 'How do you handle a parent who challenges your marking?',
      star: { s: 'I treat it as a request for evidence.', t: 'Fairness is shown, not asserted.', a: 'I show the rubric, the pupil work, and one sample at the expected standard.', r: 'Most disagreements end when the criteria are visible.' },
      follow: 'What if they still disagree?' },
    { q: 'How do you build a relationship with parents before there is a problem?',
      star: { s: 'Early, short and specific.', t: 'The first contact should not be bad news.', a: 'One positive message in the first three weeks, and a short update each month.', r: 'When a problem comes, there is already a channel and some trust.' },
      follow: 'How do you manage that with 120 pupils?' }
  ], vocab: [{ en: 'criteria', ar: 'معايير' }, { en: 'escalate', ar: 'يُصعِّد' }, { en: 'pastoral', ar: 'رعاية طلابية' }] };

  U[18] = { qs: [
    { q: 'How do you write a report comment that is useful?',
      star: { s: 'One strength, one gap, one action.', t: 'A comment that could describe any pupil is useless.', a: 'I name the specific skill, the specific gap, and what to do in the next three weeks.', r: 'Pupils and parents know the next step without a meeting.' },
      follow: 'How do you keep comments consistent across a department?' },
    { q: 'How do you report a pupil who is working hard but still below target?',
      star: { s: 'Effort and attainment are reported separately.', t: 'Telling a hard-working pupil they are failing without a plan is unfair.', a: 'I name the effort, show the gap against the criteria, and set one achievable next step.', r: 'The pupil keeps working and the parent knows what to support.' },
      follow: 'What if the target itself is unrealistic?' },
    { q: 'How do you handle a report that will upset a family?',
      star: { s: 'Say it early and in person.', t: 'A surprise in a report damages trust.', a: 'I call before the report goes out, explain the evidence, and agree what happens next.', r: 'The report confirms a conversation rather than starting one.' },
      follow: 'How do you record that call?' }
  ], vocab: [{ en: 'attainment', ar: 'تحصيل' }, { en: 'target', ar: 'هدف' }, { en: 'record', ar: 'سجل' }] };
})();
