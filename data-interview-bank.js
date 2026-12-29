/* Phoenix Academy — interview bank, second batch (brings the bank past 100 questions).
   Every question and tip written for this platform. */
(function () {
  'use strict';
  var P = window.PX; if (!P || !P.IV) return;
  function q(cat, text, tip) { return { cat: cat, q: text, tip: tip }; }
  var MORE = [
    q('phil', 'What is the difference between teaching and learning?', 'Teaching is what I do; learning is what they can do afterwards. Give evidence.'),
    q('phil', 'How do you want pupils to feel in your classroom?', 'Safe enough to be wrong, and clear about the standard.'),
    q('phil', 'What would you do if a pupil said science is boring?', 'Ask what they find boring, then start from something they already wonder about.'),
    q('phil', 'Should every pupil study science to sixteen?', 'Yes: the method is the point, not the career. Give one example.'),
    q('phil', 'How do you teach scientific honesty?', 'Report the result you got, including the one that did not fit.'),
    q('mgmt', 'How do you handle a class after a bad lesson?', 'Name it, reset the routine, do not carry it to the next class.'),
    q('mgmt', 'What do you do when two pupils argue in your lesson?', 'Separate, continue the lesson, resolve privately after.'),
    q('mgmt', 'How do you manage a practical with thirty pupils and one teacher?', 'Routines, roles, stations, and a clear stop signal.'),
    q('mgmt', 'How do you handle a pupil who is always late?', 'Greet, record, ask privately what is happening.'),
    q('mgmt', 'What is your seating policy and why?', 'Changeable, purposeful, and never a punishment.'),
    q('plan', 'How do you plan the first week of a term?', 'Routines, diagnostic, and one success per pupil.'),
    q('plan', 'How do you build retrieval into a scheme of work?', 'Five questions at the start, every lesson, from last week and last month.'),
    q('plan', 'How do you decide the order of topics?', 'Dependencies first: what the next idea needs.'),
    q('plan', 'How do you plan for a lesson when the projector fails?', 'The plan should not depend on the projector.'),
    q('plan', 'How do you use a textbook well?', 'As a source of questions, not a script.'),
    q('assess', 'How do you assess without a test?', 'Questioning, whiteboards, practical checklists, and one written paragraph.'),
    q('assess', 'How do you make a rubric pupils can use?', 'Three lines in their words, used on two samples first.'),
    q('assess', 'What do you do with a pupil who fails everything?', 'Find the one thing they can do, build from there, and check the reading level.'),
    q('assess', 'How do you keep assessment fair across classes?', 'Shared criteria, moderated samples, agreed boundaries.'),
    q('assess', 'How do you report practical skills in a written report system?', 'Separate strand with its own criteria, evidenced by a checklist.'),
    q('diff', 'How do you support a pupil who has just arrived with little English?', 'Survival language first, visuals, a buddy, and one achievable task per lesson.'),
    q('diff', 'How do you stretch a pupil who finishes everything early?', 'Deeper question, not more questions.'),
    q('diff', 'How do you handle a pupil who refuses support?', 'Offer it privately, frame it as a tool, and let them drop it once they can.'),
    q('diff', 'How do you plan for a pupil with a physical disability in a lab?', 'Adapt the bench, the role, and the route before the lesson, not during it.'),
    q('diff', 'What does inclusion mean in a science lesson?', 'Every pupil meets the objective, with the route that fits them.'),
    q('tech', 'How do you use a visualiser?', 'Show the hand movement and the mistake, not the finished answer.'),
    q('tech', 'How do you use data from an online homework platform?', 'Question-level data, then one reteach, not a full repeat.'),
    q('tech', 'What technology do you avoid, and why?', 'Anything that adds admin without changing what pupils can do.'),
    q('tech', 'How do you teach pupils to evaluate a source online?', 'Who wrote it, what evidence, and what is missing.'),
    q('parents', 'How do you handle a parent who wants extra homework?', 'Explain the retrieval plan, offer one short routine instead.'),
    q('parents', 'How do you handle a parent who does the homework for the pupil?', 'Talk to the pupil first, then agree what home support looks like.'),
    q('parents', 'How do you communicate a practical safety rule to parents?', 'Short, specific, and in the same message as the task.'),
    q('colleagues', 'How do you hand over a class mid-year?', 'Written plan, data, routines, and one page on each pupil who needs it.'),
    q('colleagues', 'How do you deal with a colleague who borrows without asking?', 'Assume good intent, then agree a shared folder.'),
    q('cpd', 'What is the last thing you changed in your teaching?', 'One change, why, and what happened.'),
    q('cpd', 'How do you evaluate whether a change worked?', 'Same task, same criteria, before and after.'),
    q('science', 'How do you teach the mole without losing the class?', 'One physical anchor, one calculation pattern, then practice.'),
    q('science', 'How do you teach a topic with no equipment?', 'Data sets, simulations, and a demonstration with pupil predictions.'),
    q('science', 'How do you handle a pupil who is afraid of chemicals?', 'Pair them, start with water, and never force contact.'),
    q('science', 'How do you link chemistry to physics in the same year group?', 'Same ideas, different scale: energy, particles, and measurement.'),
    q('intl', 'What would you do in your first week in a new international school?', 'Learn the routines, the scheme, the lab, and three colleagues names.'),
    q('intl', 'How do you handle a class that has had three teachers this year?', 'One routine, kept for six weeks, and no promises you cannot keep.'),
    q('contract', 'What questions do you ask about professional development?', 'Budget, time, and who decides the focus.'),
    q('closing', 'What would make you say no to this job?', 'Answer honestly but briefly, and keep it professional.')
  ];
  MORE.forEach(function (x) { P.IV.bank.push(x); });
})();
