/* ---- plan.js ---- */
/* Phoenix Academy — Term 1 plan (Phase 01: MIT 18.01 Single Variable Calculus)
   All lecture links verified against MIT OpenCourseWare's own lecture gallery. */
window.PX = window.PX || {};
PX.plan = {
  term: { en: 'Term 1 · Phase 01 — Single Variable Calculus', ar: 'الترم الأول · المرحلة ٠١ — التفاضل والتكامل' },
  course: { en: 'MIT 18.01 · Single Variable Calculus', ar: 'MIT 18.01 · التفاضل والتكامل لدالة متغير واحد' },
  start: '2026-12-28',
  studyDays: [0, 1, 2, 3, 4],
  units: [
    { id:'l01', n:1,  mins:53, yt:'https://www.youtube.com/watch?v=7K1sB05pE0A', t:{ en:'Rate of Change', ar:'معدل التغيّر والمشتقة' } },
    { id:'l02', n:2,  mins:50, yt:'https://www.youtube.com/watch?v=ryLdyDrBfvI', t:{ en:'Limits', ar:'النهايات والاتصال' } },
    { id:'l03', n:3,  mins:46, yt:'https://www.youtube.com/watch?v=kCPVBl953eY', t:{ en:'Derivatives', ar:'قواعد الاشتقاق: الضرب والقسمة والجا' } },
    { id:'l04', n:4,  mins:49, yt:'https://www.youtube.com/watch?v=4sTKcvYMNxk', t:{ en:'Chain Rule', ar:'قاعدة السلسلة والمشتقات العليا' } },
    { id:'l05', n:5,  mins:49, yt:'https://www.youtube.com/watch?v=5q_3FDOkVRQ', t:{ en:'Implicit Differentiation', ar:'الاشتقاق الضمني والدوال العكسية' } },
    { id:'l06', n:6,  mins:48, yt:'https://www.youtube.com/watch?v=9v25gg2qJYE', t:{ en:'Exponential and Log', ar:'الدالة الأسية واللوغاريتم' } },
    { id:'l07', n:7,  mins:47, yt:'https://www.youtube.com/watch?v=eHJuAByQf5A', t:{ en:'Exam 1 Review', ar:'مراجعة الامتحان الأول' } },
    { id:'l09', n:9,  mins:52, yt:'https://www.youtube.com/watch?v=BSAA0akmPEU', t:{ en:'Linear and Quadratic Approximations', ar:'التقريب الخطي والتربيعي' } },
    { id:'l10', n:10, mins:50, yt:'https://www.youtube.com/watch?v=eRCN3daFCmU', t:{ en:'Curve Sketching', ar:'رسم المنحنيات' } },
    { id:'l11', n:11, mins:50, yt:'https://www.youtube.com/watch?v=twzGBqPeW0M', t:{ en:'Max-min Problems', ar:'مسائل القيم العظمى والصغرى' } },
    { id:'l12', n:12, mins:50, yt:'https://www.youtube.com/watch?v=YN7k_bXXggY', t:{ en:'Related Rates', ar:'المعدلات المرتبطة' } },
    { id:'l13', n:13, mins:53, yt:'https://www.youtube.com/watch?v=sRIDVAcoG5A', t:{ en:"Newton's Method", ar:'طريقة نيوتن' } },
    { id:'l14', n:14, mins:50, yt:'https://www.youtube.com/watch?v=4Q37iOyBq44', t:{ en:'Mean Value Theorem', ar:'نظرية القيمة المتوسطة' } },
    { id:'l15', n:15, mins:49, yt:'https://www.youtube.com/watch?v=-MI0b4h3rS0', t:{ en:'Antiderivatives', ar:'التفاضلات والمشتقات العكسية' } },
    { id:'l16', n:16, mins:45, yt:'https://www.youtube.com/watch?v=60VGKnYBpbg', t:{ en:'Differential Equations', ar:'المعادلات التفاضلية وفصل المتغيرات' } },
    { id:'l18', n:18, mins:47, yt:'https://www.youtube.com/watch?v=hjZhPczMkL4', t:{ en:'Definite Integrals', ar:'التكامل المحدد' } },
    { id:'l19', n:19, mins:48, yt:'https://www.youtube.com/watch?v=1RLctDS2hUQ', t:{ en:'First Fundamental Theorem', ar:'النظرية الأساسية الأولى' } },
    { id:'l20', n:20, mins:50, yt:'https://www.youtube.com/watch?v=Pd2xP5zDsRw', t:{ en:'Second Fundamental Theorem', ar:'النظرية الأساسية الثانية' } },
    { id:'l21', n:21, mins:50, yt:'https://www.youtube.com/watch?v=_JXPe2J069c', t:{ en:'Applications to Logarithms', ar:'تطبيقات على اللوغاريتم والهندسة' } },
    { id:'l22', n:22, mins:50, yt:'https://www.youtube.com/watch?v=ShGBRUx2ub8', t:{ en:'Volumes', ar:'الحجوم بالأقراص والأغلفة' } },
    { id:'l23', n:23, mins:49, yt:'https://www.youtube.com/watch?v=R9a_NHXrBcg', t:{ en:'Work, Probability', ar:'الشغل والقيمة المتوسطة والاحتمال' } },
    { id:'l24', n:24, mins:50, yt:'https://www.youtube.com/watch?v=jBkXbAgMj6s', t:{ en:'Numerical Integration', ar:'التكامل العددي' } },
    { id:'l25', n:25, mins:50, yt:'https://www.youtube.com/watch?v=zUEuKrxgHws', t:{ en:'Exam 3 Review', ar:'مراجعة الامتحان الثالث' } },
    { id:'l27', n:27, mins:47, yt:'https://www.youtube.com/watch?v=Bv9kVDcj7yo', t:{ en:'Trig Integrals', ar:'تكاملات الدوال المثلثية والتعويض' } },
    { id:'l28', n:28, mins:48, yt:'https://www.youtube.com/watch?v=CXKoCMVqM9s', t:{ en:'Inverse Substitution', ar:'التعويض العكسي وإكمال المربع' } },
    { id:'l29', n:29, mins:49, yt:'https://www.youtube.com/watch?v=HgEqXhsIq_g', t:{ en:'Partial Fractions', ar:'الكسور الجزئية' } },
    { id:'l30', n:30, mins:51, yt:'https://www.youtube.com/watch?v=aeXp1zC6Hls', t:{ en:'Integration by Parts', ar:'التكامل بالأجزاء وصيغ الاختزال' } },
    { id:'l31', n:31, mins:45, yt:'https://www.youtube.com/watch?v=TpWQlKHPyJ4', t:{ en:'Parametric Equations', ar:'المعادلات الوسيطة وطول القوس' } },
    { id:'l32', n:32, mins:49, yt:'https://www.youtube.com/watch?v=XRkgBWbWvg4', t:{ en:'Polar Coordinates', ar:'الإحداثيات القطبية' } },
    { id:'l33', n:33, mins:49, yt:'https://www.youtube.com/watch?v=BGE3wb7H2PA', t:{ en:'Exam 4 Review', ar:'مراجعة الامتحان الرابع' } },
    { id:'l35', n:35, mins:48, yt:'https://www.youtube.com/watch?v=PNTnmH6jsRI', t:{ en:'Indeterminate Forms', ar:'الصيغ غير المحددة وقاعدة لوبيتال' } },
    { id:'l36', n:36, mins:49, yt:'https://www.youtube.com/watch?v=KhwQKE_tld0', t:{ en:'Improper Integrals', ar:'التكاملات المعتلة' } },
    { id:'l37', n:37, mins:50, yt:'https://www.youtube.com/watch?v=MK_0QHbUnIA', t:{ en:'Infinite Series', ar:'المتسلسلات اللانهائية واختبارات التقارب' } },
    { id:'l38', n:38, mins:47, yt:'https://www.youtube.com/watch?v=wOHrNt9ScYs', t:{ en:"Taylor's Series", ar:'متسلسلة تايلور' } },
    { id:'l39', n:39, mins:39, yt:'https://www.youtube.com/watch?v=--lPz7VFnKI', t:{ en:'Final Review', ar:'المراجعة النهائية' } }
  ]
};

/* ---- think.js ---- */
/* Open "Think" prompts — one per lecture. Saved answers live in localStorage. */
window.PX = window.PX || {};
PX.think = {
  l01: { en:'A car’s speedometer reads 60 km/h at exactly 3:00 pm. Does that mean the car travelled 60 km between 3:00 and 4:00 pm? Explain in two sentences what the reading actually tells you, using the words limit and instantaneous.',
         ar:'عدّاد السرعة بيقرا ٦٠ كم/س الساعة ٣ بالظبط. هل ده معناه إن العربية قطعت ٦٠ كم في الساعة اللي بعدها؟ اشرح في سطرين، واستخدم كلمة نهاية.' },
  l02: { en:'Can a function be continuous at a point but have no derivative there? Give an example and explain what goes wrong with the limit of the difference quotient.',
         ar:'هل يمكن دالة متصلة عند نقطة وما يكونش ليها مشتقة هناك؟ ادي مثال واشرح فين المشكلة في النهاية.' },
  l03: { en:'Why is the derivative of a product not the product of the derivatives? Invent a counterexample with two simple functions and compute both sides.',
         ar:'ليه مشتقة حاصل الضرب مش حاصل ضرب المشتقتين؟ هات مثال مضاد بدالتين بسيطتين واحسب الطرفين.' },
  l04: { en:'A chain of gears: if the first gear turns twice as fast as the second, and the second twice as fast as the third, how does the speed of the first relate to the third? Connect your answer to the chain rule.',
         ar:'سلسلة تروس: لو الأول بيلف ضعف الثاني والثاني ضعف الثالث، إيه علاقة سرعة الأول بالثالث؟ اربط ده بقاعدة السلسلة.' },
  l05: { en:'The circle x² + y² = 25 has a vertical tangent at (0, ±5). Explain why the formula y′ = −x/y fails there, and what that failure means geometrically.',
         ar:'الدائرة ليها مماس رأسي عند (0, ±5). ليه الصيغة y′ = −x/y بتفشل هناك، وإيه معنى ده هندسيًا؟' },
  l06: { en:'Radioactive decay and compound interest are both described by e^(kt). What makes the same function fit growth and decay? What does the sign of k do?',
         ar:'التحلل الإشعاعي والفوائد المركبة الاتنين بدلالة e^(kt). إيه اللي يخلّي نفس الدالة تناسب النمو والتحلل؟ وإيه دور إشارة k؟' },
  l07: { en:'Write the one-page formula sheet you would take into exam 1 if only five lines were allowed. Justify each line you keep and each you drop.',
         ar:'اكتب ورقة صيغ من خمس سطور بس للامتحان الأول، وبرر كل سطر خدته وكل سطر سيبته.' },
  l09: { en:'Your phone calculator says √9.2 = 3.03315. Your linear approximation gives 3.03333. Where does the difference come from, and how would the quadratic approximation improve it?',
         ar:'الآلة الحاسبة بتقول جذر ٩.٢ = ٣.٠٣٣١٥ والتقريب الخطي بيدي ٣.٠٣٣٣٣. منين الفرق؟ وإزاي التقريب التربيعي يحسّنه؟' },
  l10: { en:'Sketch f(x) = x/(x² + 1) from its derivatives alone, then check with a plot. Which feature did you get wrong first, and why?',
         ar:'ارسم f(x) = x/(x²+1) من المشتقات بس، وبعدين قارن برسم حقيقي. إيه أول حاجة غلطت فيها وليه؟' },
  l11: { en:'Why does the closed-interval method insist on checking endpoints? Build an example where the maximum is at an endpoint, not at any critical point.',
         ar:'ليه طريقة الفترة المغلقة بتصرّ على فحص الطرفين؟ هات مثال العظمى فيه عند طرف مش عند نقطة حرجة.' }
};

/* ---- try.js ---- */
/* "Try it yourself" — verified free, no-signup, mobile-friendly interactive resources.
   Every URL in this file was opened and checked: GeoGebra Calculator Suite, PhET Calculus Grapher,
   and Wolfram|Alpha all load without an account. Instructions tell you exactly what to type or drag. */
window.PX = window.PX || {};
PX.res = {
  geogebra: { name:'GeoGebra Calculator Suite', url:'https://www.geogebra.org/calculator' },
  phet:     { name:'PhET — Calculus Grapher',   url:'https://phet.colorado.edu/en/simulations/calculus-grapher' },
  wolfram:  { name:'Wolfram|Alpha',             url:'https://www.wolframalpha.com/' }
};

PX.try = {
  l01: {
    links:[
      { r:'geogebra', task:{ en:'Plot f(x) = x² and add the tangent at x = 1. Drag the point and watch the slope number.', ar:'ارسم f(x) = x² وضيف المماس عند x = 1. حرّك النقطة وشوف رقم الميل بيتغيّر.' } },
      { r:'phet',     task:{ en:'In the Calculus Grapher, draw a curve and watch the derivative curve underneath it.', ar:'في Calculus Grapher ارسم منحنى وشوف منحنى المشتقة تحته.' } },
      { r:'wolfram',  task:{ en:'Type: derivative of x^2 at x=1', ar:'اكتب: derivative of x^2 at x=1' } }
    ],
    today:{ en:'Take one real measurement today (a distance and a time), compute an average rate, and write it in your Think answer.',
            ar:'خد قياس حقيقي النهاردة (مسافة وزمن)، احسب متوسط المعدل، واكتبه في إجابة سؤال التفكير.' }
  },
  l02: {
    links:[
      { r:'geogebra', task:{ en:'Plot (sin x)/x and zoom towards x = 0. Note the value it approaches.', ar:'ارسم (sin x)/x وقرّب على x = 0 وشوف القيمة اللي بيقرب منها.' } },
      { r:'wolfram',  task:{ en:'Type: limit (1-cos x)/x^2 as x->0', ar:'اكتب: limit (1-cos x)/x^2 as x->0' } }
    ],
    today:{ en:'Find one function with a removable discontinuity, fix it, and note the value you had to add.',
            ar:'لاقي دالة فيها عدم اتصال قابل للإزالة، وصلّحها، واكتب القيمة اللي ضفتها.' }
  },
  l03: {
    links:[
      { r:'geogebra', task:{ en:'Plot f(x) = x² sin x together with its derivative. Does the derivative look right where f has a peak?', ar:'ارسم f(x) = x² sin x مع مشتقتها، وشوف هل المشتقة بتصفّر عند القمم.' } },
      { r:'wolfram',  task:{ en:'Type: derivative of x^2 sin x', ar:'اكتب: derivative of x^2 sin x' } }
    ],
    today:{ en:'Differentiate five expressions from the lecture by hand, then check all five on Wolfram|Alpha.',
            ar:'اشتق ٥ تعبيرات من المحاضرة بإيدك، وبعدين راجعهم على Wolfram|Alpha.' }
  },
  l04: {
    links:[
      { r:'geogebra', task:{ en:'Plot sin(3x) and its derivative on the same axes. Why is the derivative three times taller?', ar:'ارسم sin(3x) ومشتقتها على نفس المحاور. ليه المشتقة أطول ٣ مرات؟' } },
      { r:'phet',     task:{ en:'Draw a curve with a sharp bump and compare the derivative curve at that point.', ar:'ارسم منحنى فيه نتوء حاد وقارن منحنى المشتقة عنده.' } },
      { r:'wolfram',  task:{ en:'Type: second derivative of sin(3x)', ar:'اكتب: second derivative of sin(3x)' } }
    ],
    today:{ en:'Differentiate (x² + 1)^5 twice by hand; check both answers on Wolfram|Alpha.',
            ar:'اشتق (x² + 1)^5 مرتين بإيدك وراجع الإجابتين.' }
  },
  l05: {
    links:[
      { r:'geogebra', task:{ en:'Plot x² + y² = 25 and a tangent line at (3, 4). Check the slope against −x/y.', ar:'ارسم x² + y² = 25 والمماس عند (3, 4) وقارن الميل بـ −x/y.' } },
      { r:'wolfram',  task:{ en:'Type: implicit derivative of x^2+y^2=25', ar:'اكتب: implicit derivative of x^2+y^2=25' } }
    ],
    today:{ en:'Pick any curve given as an equation, find y′ implicitly, and check one point numerically.',
            ar:'اختار أي منحنى بمعادلة، اشتقه ضمنيًا، وتأكد من نقطة واحدة رقميًا.' }
  },
  l06: {
    links:[
      { r:'geogebra', task:{ en:'Plot e^x and ln x on the same axes. Confirm they are mirror images in the line y = x.', ar:'ارسم e^x و ln x على نفس المحاور، ولاحظ إنهم انعكاس حول y = x.' } },
      { r:'wolfram',  task:{ en:'Type: derivative of x^x', ar:'اكتب: derivative of x^x' } }
    ],
    today:{ en:'Compute the half-life of a quantity with k = 0.07 per day and say what it means in one sentence.',
            ar:'احسب نصف العمر لكمية فيها k = 0.07 يوميًا، واشرح معناه في جملة.' }
  },
  l07: {
    links:[
      { r:'wolfram',  task:{ en:'Pick three problems from lectures 1–6 you found hard and check your answers here.', ar:'اختار ٣ مسائل صعبة من المحاضرات ١–٦ وراجع إجاباتك هنا.' } },
      { r:'geogebra', task:{ en:'Recreate one exam-style graph and read the slope off the screen.', ar:'أعد رسم منحنى من نوع أسئلة الامتحان واقرا الميل من الشاشة.' } }
    ],
    today:{ en:'Write your five-line formula sheet for exam 1 and time yourself doing five mixed derivatives in ten minutes.',
            ar:'اكتب ورقة الصيغ بخمس سطور، وحل ٥ مشتقات متنوعة في ١٠ دقائق بساعة.' }
  },
  l09: {
    links:[
      { r:'geogebra', task:{ en:'Plot √x and its tangent at x = 9. Zoom out and watch the gap grow.', ar:'ارسم جذر x والمماس عند 9، وبعّد الشاشة وشوف الفرق بيكبر.' } },
      { r:'phet',     task:{ en:'Use the Calculus Grapher to see how the derivative of a curve behaves near a straight-looking region.', ar:'استخدم Calculus Grapher وشوف سلوك المشتقة في منطقة شكلها خط مستقيم.' } },
      { r:'wolfram',  task:{ en:'Type: taylor series of sqrt(1+x) at x=0', ar:'اكتب: taylor series of sqrt(1+x) at x=0' } }
    ],
    today:{ en:'Estimate √10 by hand with the linear approximation, then compare with the quadratic one and the calculator.',
            ar:'قدّر جذر ١٠ بالتقريب الخطي، وبعدين بالتربيعي، وقارن بالآلة الحاسبة.' }
  },
  l10: {
    links:[
      { r:'geogebra', task:{ en:'Plot x/(x² + 1) and its first and second derivatives. Find the inflection point on screen.', ar:'ارسم x/(x²+1) والمشتقة الأولى والتانية، ولاقي نقطة الانقلاب على الشاشة.' } },
      { r:'phet',     task:{ en:'Draw a curve and watch where the derivative crosses zero: those are your peaks and valleys.', ar:'ارسم منحنى وشوف فين المشتقة بتقطع الصفر: دي القمم والقيعان.' } }
    ],
    today:{ en:'Sketch one rational function fully by hand from its derivatives, then check the shape in GeoGebra.',
            ar:'ارسم دالة كسرية كاملة بإيدك من المشتقات، وبعدين راجع الشكل في GeoGebra.' }
  },
  l11: {
    links:[
      { r:'geogebra', task:{ en:'Plot A(w) = w(100 − 2w) and find the maximum with the built-in extremum tool.', ar:'ارسم A(w) = w(100 − 2w) ولاقي العظمى بأداة القيم العظمى في GeoGebra.' } },
      { r:'wolfram',  task:{ en:'Type: maximize x(100-2x)', ar:'اكتب: maximize x(100-2x)' } }
    ],
    today:{ en:'Solve one optimisation problem from your own work: the cheapest or largest arrangement of something real.',
            ar:'حل مسألة تحسين من شغلك: أرخص أو أكبر ترتيب لحاجة حقيقية.' }
  }
};

/* ---- sets.js ---- */
/* Weekly Problem Sets — auto-graded short answers, model answers revealed after submission. */
window.PX = window.PX || {};
PX.sets = [
  {
    id:'ps1', week:1, title:{ en:'Problem Set 1 — Derivatives from first principles', ar:'مجموعة مسائل ١ — المشتقة من التعريف' },
    covers:['l01','l02','l03','l04','l05'],
    intro:{ en:'Six questions, 1 mark each. Write the answer in the box exactly as asked (numbers, or expressions in terms of x). The model answer appears after you submit.',
            ar:'ست أسئلة، درجة لكل سؤال. اكتب الإجابة في الصندوق زي ما هو مطلوب. نموذج الإجابة بيظهر بعد التسليم.' },
    qs:[
      { q:'Differentiate f(x) = x³ using the limit definition, and write f′(x).', accept:['3x^2','3x2','3x²'], model:'[f(x+h) − f(x)]/h = (3x²h + 3xh² + h³)/h = 3x² + 3xh + h², which tends to 3x² as h → 0.' },
      { q:'Evaluate lim(x→2) (x² − 4)/(x − 2).', accept:['4'], model:'Factor: (x − 2)(x + 2)/(x − 2) = x + 2 → 4.' },
      { q:'Differentiate y = x² sin x. Write the derivative.', accept:['2xsinx+x^2cosx','2x sin x + x^2 cos x','2xsin(x)+x^2cos(x)','x(2sinx+xcosx)'], model:'Product rule: 2x·sin x + x²·cos x.' },
      { q:'Differentiate y = sin(4x). Write the derivative.', accept:['4cos(4x)','4cos4x'], model:'Chain rule: cos(4x)·4 = 4cos(4x).' },
      { q:'For x² + y² = 25, write y′ in terms of x and y.', accept:['-x/y','−x/y','-x/y '], model:'2x + 2y y′ = 0, so y′ = −x/y.' },
      { q:'Find the second derivative of f(x) = x⁴ at x = 1.', accept:['12'], model:'f′ = 4x³, f″ = 12x², so f″(1) = 12.' }
    ]
  },
  {
    id:'ps2', week:2, title:{ en:'Problem Set 2 — Exponentials, approximation and optimisation', ar:'مجموعة مسائل ٢ — الأسيات والتقريب والتحسين' },
    covers:['l06','l07','l09','l10','l11'],
    intro:{ en:'Six questions, 1 mark each. Simplify your answers where you can.',
            ar:'ست أسئلة، درجة لكل سؤال. بسّط إجابتك لو تقدر.' },
    qs:[
      { q:'Differentiate y = e^(5x). Write the derivative.', accept:['5e^(5x)','5e5x','5e^{5x}'], model:'Chain rule: e^(5x)·5 = 5e^(5x).' },
      { q:'Differentiate y = x^x. Write the derivative.', accept:['x^x(lnx+1)','x^x(1+lnx)','x^x(ln(x)+1)'], model:'ln y = x ln x, so y′/y = ln x + 1 and y′ = x^x(ln x + 1).' },
      { q:'Use the linear approximation of √x at 9 to estimate √9.3. Give three decimals.', accept:['3.05','3.050'], model:'√9.3 ≈ 3 + (1/6)(0.3) = 3.05.' },
      { q:'f(x) = x³ − 3x. Give the x-coordinate of its local minimum.', accept:['1','x=1'], model:'f′ = 3x² − 3 = 0 at x = ±1; f″ = 6x > 0 at x = 1, so the minimum is at x = 1.' },
      { q:'A rectangle has perimeter 40 m. Give its maximum area in m².', accept:['100','100m^2','100 m2'], model:'A = x(20 − x), A′ = 20 − 2x = 0 gives x = 10, so the area is 100 m².' },
      { q:'Where is f(x) = x³ concave up? Answer as an inequality in x.', accept:['x>0','x > 0'], model:'f″ = 6x, positive for x > 0.' }
    ]
  }
];

/* ---- project.js ---- */
/* Phase project with a university-style rubric. */
window.PX = window.PX || {};
PX.project = {
  id:'proj1',
  phase:{ en:'Phase 01', ar:'المرحلة ٠١' },
  title:{ en:'Project — Model a real change with a derivative', ar:'المشروع — نمذجة تغيّر حقيقي بالمشتقة' },
  brief:{
    en:[
      'Pick one real process you can measure or find data for: a robot motor spinning up, a phone battery draining, water cooling in a cup, or the growth of a student’s score over a term.',
      'Record or collect at least ten data points with their units. Plot them.',
      'Fit a simple function to the data and differentiate it. Report what the derivative means in the units of your data, and where the model breaks down.',
      'Deliver a 4–6 page report (or an 8-slide deck, or a short Python notebook with the plots) with a graph of the data, the fitted function, and its derivative on the same axes.'
    ],
    ar:[
      'اختار عملية حقيقية تقدر تقيسها أو تلاقي بياناتها: موتور روبوت بيسرّع، بطارية موبايل بتفضى، مية بتبرد، أو تطور درجة طالب خلال ترم.',
      'سجّل ١٠ نقاط بيانات على الأقل بوحداتها، وارسمها.',
      'لاقي دالة بسيطة تناسب البيانات واشتقها. اشرح معنى المشتقة بوحدات بياناتك، وفين النموذج بيفشل.',
      'سلّم تقرير ٤–٦ صفحات (أو عرض ٨ شرائح، أو notebook بايثون فيه الرسومات) وفيه رسم للبيانات والدالة والمشتقة على نفس المحاور.'
    ]
  },
  deliverable:{ en:'Report (PDF), slide deck, or notebook with plots + a 200-word reflection.', ar:'تقرير PDF أو عرض أو notebook فيه الرسومات + تأمل ٢٠٠ كلمة.' },
  rubric:[
    { id:'r1', w:4, c:{ en:'Problem statement and choice of model, with units stated', ar:'صياغة المسألة واختيار النموذج مع الوحدات' } },
    { id:'r2', w:4, c:{ en:'Correct differentiation and computation (work shown)', ar:'صحة الاشتقاق والحساب مع إظهار الخطوات' } },
    { id:'r3', w:4, c:{ en:'Interpretation of the derivative in context, including sign and magnitude', ar:'تفسير المشتقة في السياق، بما فيه الإشارة والمقدار' } },
    { id:'r4', w:4, c:{ en:'Visuals: data, fitted curve and derivative plotted clearly and labelled', ar:'الرسومات: البيانات والمنحنى والمشتقة واضحة ومسمّاة' } },
    { id:'r5', w:4, c:{ en:'Presentation, reflection on where the model fails, and next question', ar:'العرض والتأمل في مواضع فشل النموذج والسؤال التالي' } }
  ],
  total:20
};

/* ---- exams.js ---- */
/* Exam banks. Each question is tagged with the lecture it comes from; exams draw only from
   lectures the learner has marked complete. */
window.PX = window.PX || {};
PX.bank = [
  /* ---- midterm pool: lectures 1–7 ---- */
  { id:'m01', lec:'l01', q:'What is d/dx (x^5)?', o:['5x^4','x^4','5x^6','4x^5'], a:0, x:'Power rule: n·x^(n−1) = 5x⁴.' },
  { id:'m02', lec:'l01', q:'If s(t) = t² + 3t, what is the velocity at t = 2?', o:['4','7','8','10'], a:1, x:"s′(t) = 2t + 3, so s′(2) = 7." },
  { id:'m03', lec:'l02', q:'What is lim(x→3) (x² − 9)/(x − 3)?', o:['0','3','6','Does not exist'], a:2, x:'Factor: (x − 3)(x + 3)/(x − 3) = x + 3 → 6.' },
  { id:'m04', lec:'l02', q:'Which of these functions is continuous at x = 0?', o:['1/x','sin x / x','|x|','1/x²'], a:2, x:'|x| is continuous at 0 (though not differentiable there). The others are undefined at 0.' },
  { id:'m05', lec:'l03', q:'What is d/dx [x² cos x]?', o:['2x cos x − x² sin x','2x cos x + x² sin x','−2x sin x','x² sin x'], a:0, x:'Product rule: 2x·cos x + x²·(−sin x).' },
  { id:'m06', lec:'l03', q:'What is d/dx [sin x / x]?', o:['(x cos x − sin x)/x²','cos x','(sin x − x cos x)/x²','(x cos x + sin x)/x²'], a:0, x:'Quotient rule: (cos x · x − sin x · 1)/x².' },
  { id:'m07', lec:'l03', q:'What is d/dx [tan x]?', o:['sec x','sec²x','−csc²x','cos²x'], a:1, x:'tan = sin/cos and the quotient rule gives 1/cos²x = sec²x.' },
  { id:'m08', lec:'l04', q:'What is d/dx [cos(4x)]?', o:['−4 sin(4x)','−sin(4x)','4 sin(4x)','−4 cos(4x)'], a:0, x:'Chain rule: −sin(4x)·4.' },
  { id:'m09', lec:'l04', q:'What is d/dx [(2x + 3)^5]?', o:['5(2x + 3)^4','10(2x + 3)^4','2(2x + 3)^5','10x(2x + 3)^4'], a:1, x:'5(2x + 3)^4 · 2 = 10(2x + 3)^4.' },
  { id:'m10', lec:'l04', q:'f(x) = x³. What is f″(2)?', o:['6','12','24','3'], a:1, x:'f′ = 3x², f″ = 6x, so f″(2) = 12.' },
  { id:'m11', lec:'l05', q:'For x² + y² = 16, what is y′?', o:['−x/y','x/y','−y/x','−2x'], a:0, x:'2x + 2y y′ = 0 gives y′ = −x/y.' },
  { id:'m12', lec:'l05', q:'If f(3) = 7 and f′(3) = 2, what is (f⁻¹)′(7)?', o:['2','1/2','7','−1/2'], a:1, x:'Inverse slopes are reciprocals: 1/2.' },
  { id:'m13', lec:'l06', q:'What is d/dx [e^(2x)]?', o:['e^(2x)','2e^(2x)','2x e^(2x)','e^(2x)/2'], a:1, x:'Chain rule with u = 2x gives 2e^(2x).' },
  { id:'m14', lec:'l06', q:'What is d/dx [ln(x² + 1)]?', o:['1/(x² + 1)','2x/(x² + 1)','2x ln(x² + 1)','x/(x² + 1)'], a:1, x:'Chain rule: (1/(x² + 1))·2x.' },
  { id:'m15', lec:'l06', q:'What is d/dx [3^x]?', o:['3^x ln 3','x·3^(x−1)','3^x / ln 3','ln 3'], a:0, x:'a^x = e^(x ln a), so the derivative is 3^x ln 3.' },
  { id:'m16', lec:'l07', q:'What is d/dx [e^x sin x]?', o:['e^x cos x','e^x(sin x + cos x)','e^x(sin x − cos x)','e^x sin x'], a:1, x:'Product rule: e^x sin x + e^x cos x.' },
  { id:'m17', lec:'l07', q:'What is d/dx [√(x³ + 1)]?', o:['3x²/(2√(x³ + 1))','1/(2√(x³ + 1))','3x²√(x³ + 1)','x²/√(x³ + 1)'], a:0, x:'(1/2)(x³ + 1)^(−1/2) · 3x².' },
  { id:'m18', lec:'l07', q:'The derivative of a constant is:', o:['The constant itself','1','0','Undefined'], a:2, x:'A constant does not change, so its rate of change is zero.' },

  /* ---- final pool: lectures 9–11 plus mixed review ---- */
  { id:'f01', lec:'l09', q:'What is the linear approximation of √x at x = 16?', o:['4 + (x − 16)/8','4 + (x − 16)/4','4 + 8(x − 16)','16 + (x − 4)/8'], a:0, x:'f(16) = 4, f′(16) = 1/(2·4) = 1/8, so L(x) = 4 + (x − 16)/8.' },
  { id:'f02', lec:'l09', q:'What is the quadratic approximation of e^x at 0?', o:['1 + x','1 + x + x²/2','1 + x²/2','x + x²/2'], a:1, x:'e^0 = 1, first and second derivatives are both 1, so 1 + x + x²/2.' },
  { id:'f03', lec:'l09', q:'Using sin x ≈ x − x³/6, estimate sin(0.2).', o:['0.1987','0.2','0.2033','0.19'], a:0, x:'0.2 − 0.008/6 = 0.2 − 0.00133 = 0.19867.' },
  { id:'f04', lec:'l10', q:'For f(x) = x³ − 6x², where is the inflection point?', o:['x = 0','x = 2','x = 4','x = 6'], a:1, x:'f″ = 6x − 12 = 0 at x = 2.' },
  { id:'f05', lec:'l10', q:'f′ changes from negative to positive at x = 3. What is at x = 3?', o:['A local maximum','A local minimum','An inflection point','A vertical asymptote'], a:1, x:'Falling then rising means a valley: a local minimum.' },
  { id:'f06', lec:'l10', q:'Which function is odd?', o:['x²','cos x','x³','|x|'], a:2, x:'f(−x) = −f(x) for x³, so it is symmetric about the origin.' },
  { id:'f07', lec:'l11', q:'f(x) = x² − 6x + 5. What is the minimum value?', o:['−4','5','−3','0'], a:0, x:'f′ = 2x − 6 = 0 at x = 3, and f(3) = 9 − 18 + 5 = −4.' },
  { id:'f08', lec:'l11', q:'A box with a square base and no top must hold 32 m³. Which side length minimises the material?', o:['4 m','2 m','8 m','3 m'], a:0, x:'Surface S = x² + 128/x; S′ = 2x − 128/x² = 0 gives x³ = 64, so x = 4.' },
  { id:'f09', lec:'l11', q:'On [−1, 2], where can f(x) = x³ − x reach its maximum?', o:['Only at critical points','Only at endpoints','At critical points or endpoints','At the inflection point'], a:2, x:'The closed interval method compares interior critical points with both endpoints.' },
  { id:'f10', lec:'l01', q:'What does f′(a) = 0 with f″(a) > 0 tell you?', o:['Local maximum','Local minimum','Inflection point','Vertical tangent'], a:1, x:'Zero slope and concave up means the bottom of a cup: a local minimum.' },
  { id:'f11', lec:'l03', q:'What is d/dx [x³ ln x]?', o:['3x² ln x + x²','3x² ln x','x²','3x²/x'], a:0, x:'Product rule: 3x² ln x + x³·(1/x) = 3x² ln x + x².' },
  { id:'f12', lec:'l04', q:'What is d/dx [sin(x²)]?', o:['cos(x²)','2x cos(x²)','−2x cos(x²)','2x sin(x²)'], a:1, x:'Chain rule: cos(x²)·2x.' },
  { id:'f13', lec:'l06', q:'What is d/dx [ln(x)/x]?', o:['(1 − ln x)/x²','1/x²','(ln x − 1)/x²','1/x'], a:0, x:'Quotient rule: ((1/x)·x − ln x·1)/x² = (1 − ln x)/x².' },
  { id:'f14', lec:'l05', q:'For x³ + y³ = 6xy, what is y′ at (3, 3)?', o:['−1','1','0','3'], a:0, x:'3x² + 3y²y′ = 6y + 6x y′, so at (3,3): 27 + 27y′ = 18 + 18y′ and y′ = −1.' },
  { id:'f15', lec:'l10', q:'A horizontal asymptote of f(x) = (3x² + 1)/(x² − 4) is:', o:['y = 0','y = 3','y = 4','There is none'], a:1, x:'Equal degrees, so the limit at infinity is the ratio of leading coefficients: 3.' },
  { id:'f16', lec:'l09', q:'The error of the linear approximation near a grows roughly like:', o:['(x − a)','(x − a)²','1/(x − a)','It does not grow'], a:1, x:'The first neglected term is quadratic, so the error grows like the square of the distance.' },
  { id:'f17', lec:'l11', q:'You have 60 m of fence for a rectangular pen with one side against a wall. What width maximises the area?', o:['10 m','15 m','20 m','30 m'], a:1, x:'A = w(60 − 2w), A′ = 60 − 4w = 0 gives w = 15, with length 30 and area 450 m².' },
  { id:'f18', lec:'l07', q:'Which rule applies first to differentiate x²·e^(3x)?', o:['Chain rule','Product rule','Quotient rule','Implicit differentiation'], a:1, x:'It is a product, so start with the product rule; the chain rule handles e^(3x) inside it.' }
];

/* ---- l01.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l01'] = {
  id:'l01', n:1, mins:53,
  t:{ en:'Rate of Change: the Derivative', ar:'معدل التغيّر: المشتقة' },
  yt:'https://www.youtube.com/watch?v=7K1sB05pE0A',
  s:{
    en:[
      { h:'The big idea', p:'Calculus starts with one question: how fast is something changing right now? Average rate of change over an interval is just slope, (change in y) / (change in x). The derivative is what that slope becomes when the interval shrinks to zero.' },
      { h:'The definition', p:"The derivative of f at x = a is the limit of the difference quotient: f'(a) = lim(h→0) [f(a+h) − f(a)] / h. Geometrically it is the slope of the tangent line at the point (a, f(a)). Physically, if s(t) is position, then s'(t) is velocity and s''(t) is acceleration." },
      { h:'Why the limit matters', p:'Divide by zero is undefined, so we never actually plug in h = 0. We simplify the fraction algebraically first, then let h shrink. For f(x) = x², the quotient simplifies to 2a + h, which clearly tends to 2a.' },
      { h:'Reading the answer', p:"A positive derivative means the function is rising, negative means falling, zero means a horizontal tangent. The tangent line at a is y = f(a) + f'(a)(x − a), and that line is the best straight-line approximation to the curve near a." }
    ],
    ar:[
      { h:'الفكرة الأساسية', p:'التفاضل كله بيبدأ من سؤال واحد: الحاجة بتتغيّر بسرعة قد إيه دلوقتي؟ متوسط التغيّر على فترة = الميل = (التغيّر في ص) ÷ (التغيّر في س). المشتقة هي الميل ده لما الفترة تقصر لحد ما تبقى صفر.' },
      { h:'التعريف', p:"مشتقة الدالة عند نقطة = نهاية خارج القسمة (f(a+h) − f(a)) ÷ h لما h تقرب من الصفر. هندسيًا: ميل المماس عند النقطة. وفيزيائيًا: لو s(t) هي المسافة، فالمشتقة هي السرعة، ومشتقة السرعة هي العجلة." },
      { h:'ليه النهاية مهمة', p:'إحنا مش بنعوّض بـ h = صفر (ده قسمة على صفر وممنوع). بنبسّط الكسر جبريًا الأول، وبعدين نخلّي h تقرب من الصفر. في x² الكسر بيتبسّط لـ 2a + h، واللي باين إنه بيروح لـ 2a.' },
      { h:'إزاي تقرا النتيجة', p:'مشتقة موجبة = الدالة بتطلع، سالبة = بتنزل، صفر = مماس أفقي. ومعادلة المماس: y = f(a) + f′(a)(x − a)، والمماس ده أحسن تقريب خطي للمنحنى قريب من النقطة.' }
    ]
  },
  defs:[
    { t:'Average rate of change', en:'Δy / Δx over an interval: the slope of the secant line.', ar:'ميل القاطع: التغيّر في ص ÷ التغيّر في س على فترة.' },
    { t:'Derivative', en:"f'(a) = lim(h→0) [f(a+h) − f(a)] / h.", ar:'نهاية خارج القسمة لما h تقرب من الصفر.' },
    { t:'Tangent line', en:'The line through (a, f(a)) with slope f\'(a): y = f(a) + f\'(a)(x − a).', ar:'الخط المار بالنقطة بميل المشتقة.' },
    { t:'Differentiable', en:'The limit exists. Differentiable at a point implies continuous there; the converse fails (|x| at 0).', ar:'النهاية موجودة. القابلية للاشتقاق تعني الاتصال، والعكس غير صحيح.' },
    { t:'Notation', en:"f'(x), dy/dx, df/dx, ẏ — all the same object.", ar:'كل الرموز دي بتعبّر عن نفس الحاجة.' }
  ],
  eqs:[
    { f:"f'(a) = lim(h→0) [f(a+h) − f(a)] / h", note:{ en:'The definition, memorise it cold.', ar:'التعريف، لازم يكون محفوظ.' } },
    { f:"d/dx (x^n) = n·x^(n−1)", note:{ en:'Power rule, valid for every constant n.', ar:'قاعدة القوة لأي أس ثابت.' } },
    { f:"d/dx (1/x) = −1/x²", note:{ en:'From the power rule with n = −1.', ar:'من قاعدة القوة بـ n = −1.' } },
    { f:"d/dx (√x) = 1/(2√x)", note:{ en:'Power rule with n = 1/2.', ar:'قاعدة القوة بـ n = ½.' } },
    { f:"v(t) = s'(t),  a(t) = s''(t)", note:{ en:'Velocity and acceleration from position.', ar:'السرعة والعجلة من المسافة.' } }
  ],
  pr:[
    { q:"Using the definition, what is the derivative of f(x) = x² at x = 3?", o:['3','6','9','2x'], a:1, x:'The quotient is (9 + 6h + h² − 9)/h = 6 + h, which tends to 6. The slope of the tangent at x = 3 is 6.' },
    { q:"What is d/dx (x^7)?", o:['7x^6','x^6','7x^8','6x^7'], a:0, x:'Power rule: bring the exponent down and reduce it by one, so 7x^6.' },
    { q:"What is d/dx (1/x) at x = 2?", o:['−1/4','1/4','−1/2','−2'], a:0, x:"d/dx(x^-1) = −x^-2 = −1/x². At x = 2 that is −1/4." },
    { q:"A ball falls so that s(t) = 5t² metres after t seconds. What is its speed at t = 3 s?", o:['15 m/s','30 m/s','45 m/s','10 m/s'], a:1, x:"s'(t) = 10t, so s'(3) = 30 m/s." },
    { q:"The tangent line to y = f(x) at x = 2 passes through (2, 5) with slope −3. What is its equation?", o:['y = 5 − 3(x − 2)','y = 2 − 3(x − 5)','y = −3x + 5','y = 5 + 3(x − 2)'], a:0, x:'Point-slope form: y = f(a) + f\'(a)(x − a) = 5 − 3(x − 2).' },
    { q:"Which statement is true?", o:['A function that is continuous at a point must be differentiable there','A function that is differentiable at a point must be continuous there','Neither implies the other','Differentiability and continuity are the same thing'], a:1, x:'Differentiability is the stronger condition. |x| is continuous at 0 but has no derivative there.' }
  ]
};

/* ---- l02.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l02'] = {
  id:'l02', n:2, mins:50,
  t:{ en:'Limits and Continuity', ar:'النهايات والاتصال' },
  yt:'https://www.youtube.com/watch?v=ryLdyDrBfvI',
  s:{
    en:[
      { h:'What a limit says', p:'lim(x→a) f(x) = L means f(x) can be made as close to L as we like by taking x close enough to a, without x ever being a. The value f(a) itself is irrelevant: the limit describes the behaviour near the point, not at it.' },
      { h:'Two-sided and one-sided', p:'A limit exists only when the left-hand and right-hand limits agree. For f(x) = |x|/x the left limit is −1 and the right limit is +1, so the limit at 0 does not exist even though both sides are perfectly well behaved.' },
      { h:'Continuity', p:'f is continuous at a when three things hold: f(a) is defined, the limit exists, and the limit equals f(a). Polynomials, sine and cosine are continuous everywhere. Rational functions fail wherever the denominator vanishes.' },
      { h:'The two limits worth memorising', p:'lim(x→0) sin x / x = 1 and lim(x→0) (1 − cos x)/x = 0. Both are proved with the geometry of a sector of the unit circle, and both are used to differentiate sine and cosine. A limit of the form 0/0 is not a value — it is a signal to simplify, factor, rationalise or use one of these two.' }
    ],
    ar:[
      { h:'النهاية بتقول إيه', p:'معناها إن قيمة الدالة تقرب من رقم معيّن لما س تقرب من نقطة، من غير ما س توصل للنقطة نفسها. قيمة الدالة عند النقطة مش مهمة هنا؛ اللي يهم هو السلوك حوالين النقطة.' },
      { h:'نهاية من اليمين ومن الشمال', p:'النهاية موجودة بس لما الاتجاهين يتفقوا. في |x|/x الاتجاه الشمال بيدي −1 واليمين +1، فالنهاية عند الصفر غير موجودة.' },
      { h:'الاتصال', p:'الدالة متصلة عند نقطة لو: القيمة موجودة، والنهاية موجودة، والاتنين متساويين. كثيرات الحدود والجا والجتا متصلة في كل مكان، والكسور بتفشل عند أصفار المقام.' },
      { h:'نهايتين لازم تحفظهم', p:'نهاية sin x / x عند الصفر = 1، ونهاية (1 − cos x)/x عند الصفر = 0. والاتنين بيتستخدموا في اشتقاق الجا والجتا. أي نهاية شكلها 0/0 مش قيمة، دي إشارة إنك تبسّط أو تحلّل أو تضرب في المرافق.' }
    ]
  },
  defs:[
    { t:'Limit', en:'lim(x→a) f(x) = L: values of f get arbitrarily close to L as x approaches a.', ar:'قيم الدالة تقرب من L لما س تقرب من a.' },
    { t:'One-sided limit', en:'The limit taken from one side only; both must agree for the two-sided limit to exist.', ar:'من اتجاه واحد؛ لازم الاتنين يتفقوا.' },
    { t:'Continuous at a', en:'f(a) defined, limit exists, and the two are equal.', ar:'القيمة والنهاية موجودتين ومتساويتين.' },
    { t:'Removable discontinuity', en:'A hole: the limit exists but f(a) is missing or different.', ar:'فتحة: النهاية موجودة والقيمة ناقصة أو مختلفة.' },
    { t:'Asymptote', en:'A vertical asymptote where the denominator vanishes; a horizontal one from the limit at infinity.', ar:'خط تقاربي رأسي عند صفر المقام، وأفقي من نهاية اللانهاية.' }
  ],
  eqs:[
    { f:'lim(x→0) sin x / x = 1', note:{ en:'The fundamental trigonometric limit.', ar:'النهاية المثلثية الأساسية.' } },
    { f:'lim(x→0) (1 − cos x) / x = 0', note:{ en:'Used for the derivative of cosine.', ar:'تُستخدم في اشتقاق الجتا.' } },
    { f:'lim(x→0) (sin(ax)/x) = a', note:{ en:'Scale the angle first.', ar:'بعد ضبط الزاوية.' } },
    { f:'lim(x→∞) 1/x = 0', note:{ en:'The basic limit at infinity.', ar:'النهاية الأساسية عند اللانهاية.' } }
  ],
  pr:[
    { q:'What is lim(x→2) (x² − 4)/(x − 2)?', o:['0','2','4','Does not exist'], a:2, x:'Factor the top: (x − 2)(x + 2)/(x − 2) = x + 2, which tends to 4.' },
    { q:'What is lim(x→0) sin(3x)/x?', o:['0','1','3','1/3'], a:2, x:'Write sin(3x)/x = 3·sin(3x)/(3x). Since sin(u)/u → 1, the answer is 3.' },
    { q:'f(x) = (x² − 9)/(x − 3) for x ≠ 3, and f(3) = 5. Is f continuous at 3?', o:['Yes','No, the limit is 6 so f(3) should be 6','No, the limit does not exist','Cannot tell'], a:1, x:'The limit is 6 but the assigned value is 5. A removable discontinuity: redefine f(3) = 6 and it becomes continuous.' },
    { q:'Which function is NOT continuous at x = 0?', o:['cos x','x² + 1','1/x','sin x'], a:2, x:'1/x is undefined at 0 and blows up; the others are continuous everywhere.' },
    { q:'What is lim(x→0) (1 − cos x)/x²?', o:['0','1/2','1','Does not exist'], a:1, x:'Multiply by (1 + cos x): (1 − cos²x)/(x²(1 + cos x)) = sin²x/(x²(1 + cos x)) → 1/2.' }
  ]
};

/* ---- l03.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l03'] = {
  id:'l03', n:3, mins:46,
  t:{ en:'Derivatives: Products, Quotients, Sine and Cosine', ar:'قواعد الاشتقاق: الضرب والقسمة والجا والجتا' },
  yt:'https://www.youtube.com/watch?v=kCPVBl953eY',
  s:{
    en:[
      { h:'Building a toolkit', p:'From the definition we can differentiate x^n, but doing that every time is slow. The product, quotient and trigonometric rules turn differentiation into arithmetic you can do quickly and reliably.' },
      { h:'Product rule', p:'(uv)′ = u′v + uv′. The derivative of a product is not the product of the derivatives; each factor takes a turn being differentiated. Example: (x² + 1)(x³) has derivative 2x·x³ + (x² + 1)·3x².' },
      { h:'Quotient rule', p:'(u/v)′ = (u′v − uv′)/v². The minus sign and the order matter. The quotient rule is what produces tan′ = sec²x from tan = sin/cos, and sec′ = sec·tan.' },
      { h:'Sine and cosine', p:'d/dx sin x = cos x and d/dx cos x = −sin x, with x in radians. The minus sign on cosine is the single most common slip. Radians are required: the proof uses lim sin h/h = 1, which is only true in radians.' }
    ],
    ar:[
      { h:'بناء عدة الشغل', p:'من التعريف نقدر نشتق x^n، لكن تكرار ده كل مرة بطيء. قواعد الضرب والقسمة والمثلثات تحوّل الاشتقاق لحساب سريع ومضبوط.' },
      { h:'قاعدة الضرب', p:'(uv)′ = u′v + uv′. مش مشتقة الأول × مشتقة الثاني. كل عامل بياخد دوره في الاشتقاق.' },
      { h:'قاعدة القسمة', p:'(u/v)′ = (u′v − uv′)/v². الإشارة السالبة والترتيب مهمين. منها بنطلع مشتقة الظل = sec²، ومشتقة القاطع = sec·tan.' },
      { h:'الجا والجتا', p:'مشتقة sin = cos، ومشتقة cos = −sin، بشرط الزاوية بالتقدير الدائري (راديان). إشارة السالب في الجتا هي أكتر غلطة متكررة.' }
    ]
  },
  defs:[
    { t:'Product rule', en:'(uv)′ = u′v + uv′.', ar:'مشتقة حاصل الضرب.' },
    { t:'Quotient rule', en:'(u/v)′ = (u′v − uv′)/v².', ar:'مشتقة القسمة.' },
    { t:'Derivative of sine', en:'d/dx sin x = cos x (x in radians).', ar:'مشتقة الجا = الجتا.' },
    { t:'Derivative of cosine', en:'d/dx cos x = −sin x.', ar:'مشتقة الجتا = سالب الجا.' },
    { t:'Derived standard derivatives', en:'tan′ = sec²x, sec′ = sec x tan x, cot′ = −csc²x.', ar:'مشتقات الظل والقاطع والظل التمامي.' }
  ],
  eqs:[
    { f:'(uv)′ = u′v + uv′', note:{ en:'Say it out loud: first prime times second, plus first times second prime.', ar:'مشتقة الأول × الثاني + الأول × مشتقة الثاني.' } },
    { f:'(u/v)′ = (u′v − uv′)/v²', note:{ en:'Bottom times derivative of top, minus top times derivative of bottom, over bottom squared.', ar:'المقام × مشتقة البسط ناقص البسط × مشتقة المقام، على المقام تربيع.' } },
    { f:'d/dx tan x = sec²x = 1/cos²x', note:{ en:'From tan = sin/cos by the quotient rule.', ar:'من قسمة الجا على الجتا.' } },
    { f:'d/dx (x^n) = n x^(n−1)', note:{ en:'Still the fastest tool for powers.', ar:'لسه أسرع أداة للقوى.' } }
  ],
  pr:[
    { q:'What is d/dx [x² · sin x]?', o:['2x cos x','2x sin x + x² cos x','x² cos x','2x sin x − x² cos x'], a:1, x:'Product rule: (x²)′sin x + x²(sin x)′ = 2x sin x + x² cos x.' },
    { q:'What is d/dx [sin x / x]?', o:['(x cos x − sin x)/x²','(cos x)/1','(sin x − x cos x)/x²','(x cos x + sin x)/x²'], a:0, x:'Quotient rule: (cos x · x − sin x · 1)/x².' },
    { q:'What is d/dx [cos x]?', o:['sin x','−sin x','−cos x','tan x'], a:1, x:'d/dx cos x = −sin x. The minus sign is part of the rule.' },
    { q:'What is d/dx [x³ · (x + 1)]?', o:['3x²','4x³ + 3x²','3x²(x + 1) + x³','3x² + 1'], a:1, x:'Product rule gives 3x²(x + 1) + x³ = 3x³ + 3x² + x³ = 4x³ + 3x².' },
    { q:'What is d/dx [tan x]?', o:['sec x','sec²x','csc²x','1 + tan x'], a:1, x:'tan = sin/cos, and the quotient rule gives (cos²x + sin²x)/cos²x = 1/cos²x = sec²x.' }
  ]
};

/* ---- l04.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l04'] = {
  id:'l04', n:4, mins:49,
  t:{ en:'Chain Rule and Higher Derivatives', ar:'قاعدة السلسلة والمشتقات العليا' },
  yt:'https://www.youtube.com/watch?v=4sTKcvYMNxk',
  s:{
    en:[
      { h:'Functions inside functions', p:'Most functions you meet are compositions: sin(3x), (x² + 1)^10, √(1 + x²). The chain rule handles them: differentiate the outside, leave the inside alone, then multiply by the derivative of the inside.' },
      { h:'The rule', p:'d/dx f(g(x)) = f′(g(x)) · g′(x). Think of it as a gear train: a change in x turns the inner gear, which turns the outer gear. The rates multiply.' },
      { h:'Worked example', p:'For y = (x² + 1)^10: the outside is u^10 with u = x² + 1, so y′ = 10(x² + 1)^9 · 2x = 20x(x² + 1)^9. For y = sin(3x): y′ = cos(3x) · 3 = 3cos(3x).' },
      { h:'Higher derivatives', p:"Differentiate again and you get f″, written d²y/dx². For position s(t): s′ is velocity and s″ is acceleration. Each extra derivative is one more rate of change, and the notation tells you how many times you differentiated." }
    ],
    ar:[
      { h:'دالة جوه دالة', p:'أغلب الدوال اللي هتقابلها عبارة عن تركيب: sin(3x)، (x² + 1)^10، جذر(1 + x²). قاعدة السلسلة بتتعامل مع النوع ده: اشتق البراني وسيب الجواني زي ما هو، واضرب في مشتقة الجواني.' },
      { h:'القاعدة', p:'مشتقة f(g(x)) = f′(g(x)) × g′(x). تخيّلها تروس متشابكة: الحركة في س بتلف الترس الداخلي اللي بيلف الخارجي، فالمعدلات بتتضاعف.' },
      { h:'مثال محلول', p:'في (x² + 1)^10: البراني أس 10 والجواني x² + 1، فالمشتقة = 10(x² + 1)^9 × 2x = 20x(x² + 1)^9. وفي sin(3x): المشتقة = 3cos(3x).' },
      { h:'المشتقات العليا', p:'لو اشتققت تاني تجيب المشتقة الثانية، وتتكتب d²y/dx². في المسافة: الأولى سرعة والتانية عجلة. كل مشتقة زيادة = معدل تغيّر إضافي.' }
    ]
  },
  defs:[
    { t:'Composition', en:'f(g(x)): apply g first, then f.', ar:'تركيب دالتين: الداخلية الأول ثم الخارجية.' },
    { t:'Chain rule', en:'d/dx f(g(x)) = f′(g(x))·g′(x).', ar:'مشتقة البراني × مشتقة الجواني.' },
    { t:'Second derivative', en:"f″(x) = d²y/dx²: the derivative of the derivative.", ar:'مشتقة المشتقة.' },
    { t:'Acceleration', en:'s″(t): the rate at which velocity changes.', ar:'معدل تغيّر السرعة.' },
    { t:'Common slip', en:'Forgetting the inner derivative — sin(3x) is 3cos(3x), not cos(3x).', ar:'نسيان مشتقة الداخل.' }
  ],
  eqs:[
    { f:'d/dx [f(g(x))] = f′(g(x))·g′(x)', note:{ en:'The single most used rule in the course.', ar:'أكثر قاعدة استخدامًا في الكورس.' } },
    { f:'d/dx (u^n) = n·u^(n−1)·u′', note:{ en:'The power rule with a chain.', ar:'قاعدة القوة مع سلسلة.' } },
    { f:'d/dx sin(u) = cos(u)·u′', note:{ en:'Same pattern for every standard derivative.', ar:'نفس النمط لكل مشتقة قياسية.' } },
    { f:'d/dx √(u) = u′ / (2√u)', note:{ en:'Very common in related-rates problems.', ar:'شائعة في المعدلات المرتبطة.' } }
  ],
  pr:[
    { q:'What is d/dx [sin(5x)]?', o:['cos(5x)','5cos(5x)','−5cos(5x)','5sin(5x)'], a:1, x:'Outside: sin → cos. Inside: 5x → 5. Multiply: 5cos(5x).' },
    { q:'What is d/dx [(3x + 1)^4]?', o:['4(3x + 1)³','12(3x + 1)³','3(3x + 1)⁴','12x(3x + 1)³'], a:1, x:'4(3x + 1)³ · 3 = 12(3x + 1)³.' },
    { q:'If s(t) = t³ − 3t, what is the acceleration at t = 2?', o:['6','9','12','3'], a:2, x:'s′(t) = 3t² − 3 and s″(t) = 6t, so at t = 2 the acceleration is 12.' },
    { q:'What is d/dx [√(x² + 1)]?', o:['1/(2√(x² + 1))','x/√(x² + 1)','2x/√(x² + 1)','x/(2√(x² + 1))'], a:1, x:'(1/2)(x² + 1)^(−1/2) · 2x = x/√(x² + 1).' },
    { q:'What is the second derivative of f(x) = x^4?', o:['4x³','12x²','24x','24'], a:1, x:'f′ = 4x³, then f″ = 12x². One more derivative would give 24x.' }
  ]
};

/* ---- l05.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l05'] = {
  id:'l05', n:5, mins:49,
  t:{ en:'Implicit Differentiation and Inverses', ar:'الاشتقاق الضمني والدوال العكسية' },
  yt:'https://www.youtube.com/watch?v=5q_3FDOkVRQ',
  s:{
    en:[
      { h:'Curves that are not graphs', p:'A circle x² + y² = 25 is not a function of x, but it still has a tangent line at most points. Implicit differentiation finds the slope without solving for y first.' },
      { h:'How it works', p:'Differentiate both sides with respect to x, treating y as a function of x so every y-term picks up a factor y′ by the chain rule. Then solve algebraically for y′. For x² + y² = 25: 2x + 2y·y′ = 0, so y′ = −x/y.' },
      { h:'Inverse functions', p:'If y = f(x) has an inverse x = f⁻¹(y), then the slopes are reciprocals: (f⁻¹)′(y) = 1 / f′(x). A steep curve has a shallow inverse. This is how the derivative of ln x is obtained from the derivative of e^x.' },
      { h:'Why it earns its place', p:'Implicit differentiation is the tool behind related rates, behind derivatives of inverse trig functions, and behind the derivative of any curve given as an equation. It also shows you where a tangent is vertical: where the denominator of y′ vanishes.' }
    ],
    ar:[
      { h:'منحنيات مش دوال', p:'الدائرة x² + y² = 25 مش دالة في س، لكن ليها مماس في أغلب النقاط. الاشتقاق الضمني بيجيب الميل من غير ما نفصل y الأول.' },
      { h:'بيشتغل إزاي', p:'اشتق الطرفين بالنسبة لـ س، واعتبر y دالة في س، فكل حد فيه y بياخد معامل y′ بقاعدة السلسلة. بعدين افصل y′ جبريًا. في الدائرة: 2x + 2y·y′ = 0 يعني y′ = −x/y.' },
      { h:'الدوال العكسية', p:'لو y = f(x) وليها عكس، فالميل = مقلوب الميل الأصلي: (f⁻¹)′(y) = 1 / f′(x). المنحنى الحاد عكسه مسطح. وده اللي بيطلع منه مشتقة ln x من مشتقة e^x.' },
      { h:'قيمتها العملية', p:'الاشتقاق الضمني هو أساس المعدلات المرتبطة ومشتقات الدوال المثلثية العكسية وأي منحنى معطى بمعادلة. وكمان بيوريك فين المماس رأسي: عند أصفار مقام y′.' }
    ]
  },
  defs:[
    { t:'Implicit differentiation', en:'Differentiate both sides with respect to x, with y treated as a function of x, then solve for y′.', ar:'اشتقاق الطرفين مع اعتبار y دالة في س ثم فصل y′.' },
    { t:'Inverse function rule', en:'(f⁻¹)′(y) = 1 / f′(x) where y = f(x).', ar:'ميل العكس = مقلوب الميل.' },
    { t:'Derivative of ln x', en:'d/dx ln x = 1/x for x > 0, obtained from the inverse of e^x.', ar:'مشتقة اللوغاريتم الطبيعي = 1/x.' },
    { t:'Vertical tangent', en:'Occurs where the denominator of y′ is zero and the numerator is not.', ar:'مماس رأسي عند صفر المقام.' },
    { t:'Inverse trig', en:'d/dx arctan x = 1/(1 + x²), d/dx arcsin x = 1/√(1 − x²).', ar:'مشتقات الدوال المثلثية العكسية.' }
  ],
  eqs:[
    { f:'x² + y² = r²  ⟹  y′ = −x/y', note:{ en:'The model example: a circle.', ar:'المثال النموذجي: الدائرة.' } },
    { f:'(f⁻¹)′(y) = 1 / f′(x)', note:{ en:'Slopes of a function and its inverse are reciprocals.', ar:'ميل الدالة وعكسها متبادلان.' } },
    { f:'d/dx ln x = 1/x', note:{ en:'Derived from the inverse of e^x.', ar:'مشتقة من عكس e^x.' } },
    { f:'d/dx arctan x = 1/(1 + x²)', note:{ en:'Appears constantly in integration later.', ar:'تظهر كثيرًا في التكامل لاحقًا.' } }
  ],
  pr:[
    { q:'For x² + y² = 25, what is the slope of the tangent at the point (3, 4)?', o:['−3/4','3/4','−4/3','4/3'], a:0, x:'y′ = −x/y = −3/4. The tangent is perpendicular to the radius, as it must be for a circle.' },
    { q:'What is y′ for x² + xy = 6?', o:['−2x/y','−(2x + y)/x','−2x − y','(6 − 2x)/y'], a:1, x:'Differentiate: 2x + y + x·y′ = 0, so y′ = −(2x + y)/x.' },
    { q:'If f(2) = 5 and f′(2) = 4, what is (f⁻¹)′(5)?', o:['4','1/4','−4','2'], a:1, x:'The inverse slope is the reciprocal: 1/f′(2) = 1/4.' },
    { q:'What is d/dx [ln x]?', o:['ln x','1/x','x','e^x'], a:1, x:'The natural log is the inverse of e^x, and its derivative is 1/x.' },
    { q:'Where does the curve y² = x³ have a vertical tangent?', o:['At x = 0','Nowhere','At y = 0 only','At x = 1'], a:0, x:'y′ = 3x²/(2y), which blows up as y → 0, i.e. at the cusp at the origin.' }
  ]
};

/* ---- l06.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l06'] = {
  id:'l06', n:6, mins:48,
  t:{ en:'Exponential, Logarithm and Hyperbolic Functions', ar:'الدالة الأسية واللوغاريتم والدوال الزائدية' },
  yt:'https://www.youtube.com/watch?v=9v25gg2qJYE',
  s:{
    en:[
      { h:'The function that is its own derivative', p:'e^x is the one nonzero function whose derivative equals itself. That single property is why e appears everywhere in growth, decay, compound interest and differential equations.' },
      { h:'The logarithm', p:'ln x is the inverse of e^x, so its derivative is 1/x. From there, log differentiation handles products, quotients and powers in one line: take ln of both sides, differentiate implicitly, then multiply back. It is the standard trick for x^x.' },
      { h:'General bases', p:'a^x = e^(x ln a), so d/dx a^x = a^x ln a. Similarly d/dx log_a x = 1/(x ln a). Base e is special only because ln e = 1.' },
      { h:'Hyperbolic functions', p:'sinh x = (e^x − e^−x)/2 and cosh x = (e^x + e^−x)/2. Their derivatives are clean: sinh′ = cosh and cosh′ = sinh, with no minus sign to remember. They describe hanging cables and appear in special relativity.' }
    ],
    ar:[
      { h:'الدالة اللي مشتقتها نفسها', p:'e^x هي الدالة الوحيدة (غير الصفرية) اللي مشتقتها تساويها. الخاصية دي هي سبب وجود e في النمو والتحلل والفوائد المركبة والمعادلات التفاضلية.' },
      { h:'اللوغاريتم', p:'ln x هو عكس e^x، فمشتقتها 1/x. ومن هنا الاشتقاق اللوغاريتمي بيعالج الضرب والقسمة والأس في سطر واحد: خد ln للطرفين، اشتق ضمنيًا، واضرب تاني. دي الحيلة القياسية لـ x^x.' },
      { h:'الأساسات العامة', p:'a^x = e^(x ln a)، فمشتقتها = a^x ln a. والأساس e مميز بس لأن ln e = 1.' },
      { h:'الدوال الزائدية', p:'sinh و cosh متعرّفين بدلالة e^x و e^−x، ومشتقتهم نظيفة بدون إشارة سالب. بيوصفوا الحبال المعلقة وبيظهروا في النسبية.' }
    ]
  },
  defs:[
    { t:'e', en:'The base for which d/dx e^x = e^x; e ≈ 2.71828.', ar:'الأساس اللي مشتقته نفسها.' },
    { t:'Natural log', en:'ln x: the inverse of e^x, with derivative 1/x.', ar:'عكس e^x ومشتقتها 1/x.' },
    { t:'Logarithmic differentiation', en:'Take ln of both sides, differentiate implicitly, then solve for y′.', ar:'خد ln للطرفين ثم اشتق ضمنيًا.' },
    { t:'Hyperbolic functions', en:'sinh x = (e^x − e^−x)/2, cosh x = (e^x + e^−x)/2.', ar:'الدوال الزائدية بدلالة الأس.' },
    { t:'Half-life', en:'The time for an exponentially decaying quantity to halve; from k = ln 2 / t½.', ar:'زمن تناقص الكمية للنصف.' }
  ],
  eqs:[
    { f:'d/dx e^x = e^x', note:{ en:'The defining property.', ar:'الخاصية التعريفية.' } },
    { f:'d/dx ln x = 1/x', note:{ en:'For x > 0.', ar:'لـ x > 0.' } },
    { f:'d/dx a^x = a^x ln a', note:{ en:'Rewrite as e^(x ln a) and use the chain rule.', ar:'أعد كتابتها بدلالة e.' } },
    { f:'d/dx sinh x = cosh x,  d/dx cosh x = sinh x', note:{ en:'No minus signs.', ar:'بدون إشارات سالبة.' } },
    { f:'y = x^x  ⟹  y′ = x^x (ln x + 1)', note:{ en:'The classic log-differentiation result.', ar:'النتيجة الكلاسيكية للاشتقاق اللوغاريتمي.' } }
  ],
  pr:[
    { q:'What is d/dx [e^(3x)]?', o:['e^(3x)','3e^(3x)','3x·e^(3x)','e^(3x)/3'], a:1, x:'Chain rule: the derivative of e^u is e^u·u′, and u′ = 3.' },
    { q:'What is d/dx [ln(5x)]?', o:['1/(5x)','5/x','1/x','ln 5 / x'], a:2, x:'ln(5x) = ln 5 + ln x, and ln 5 is constant, so the derivative is 1/x. The chain rule gives the same answer: (1/(5x))·5.' },
    { q:'What is d/dx [x^x]?', o:['x·x^(x−1)','x^x ln x','x^x(ln x + 1)','e^x'], a:2, x:'Take ln: ln y = x ln x, so y′/y = ln x + 1 and y′ = x^x(ln x + 1).' },
    { q:'What is d/dx [2^x]?', o:['x·2^(x−1)','2^x ln 2','2^x / ln 2','ln 2'], a:1, x:'2^x = e^(x ln 2), so the derivative is e^(x ln 2)·ln 2 = 2^x ln 2.' },
    { q:'A sample decays with k = 0.05 per year. What is its half-life?', o:['About 13.9 years','About 20 years','About 5 years','About 0.05 years'], a:0, x:'t½ = ln 2 / k = 0.693/0.05 ≈ 13.9 years.' }
  ]
};

/* ---- l07.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l07'] = {
  id:'l07', n:7, mins:47,
  t:{ en:'Exam 1 Review: the Differentiation Toolkit', ar:'مراجعة الامتحان الأول: عدة الاشتقاق' },
  yt:'https://www.youtube.com/watch?v=eHJuAByQf5A',
  s:{
    en:[
      { h:'What exam 1 covers', p:'Lectures 1 to 6: the definition of the derivative, limits and continuity, the product and quotient rules, sine and cosine, the chain rule, higher derivatives, implicit differentiation, and exponential and log functions.' },
      { h:'How to choose a method', p:'Ask what the expression is made of. A product: product rule. A fraction: quotient rule. Something inside something: chain rule, and often two rules at once. A curve given as an equation: implicit. A variable in the exponent: log differentiation.' },
      { h:'The slips that cost marks', p:'Missing the inner derivative in the chain rule. Losing the minus sign on cos or on the quotient rule. Treating dy/dx as a fraction to cancel. Forgetting that the derivative of a constant is zero. Writing an answer without simplifying when simplification is easy.' },
      { h:'How to practise', p:'Work the odd problems from each lecture, then redo only the ones you missed a day later. Speed comes from recognition, not from memorising more formulas: you want to look at an expression and see which rule applies within two seconds.' }
    ],
    ar:[
      { h:'الامتحان بيغطي إيه', p:'المحاضرات من ١ لـ٦: تعريف المشتقة، النهايات والاتصال، قواعد الضرب والقسمة، الجا والجتا، قاعدة السلسلة، المشتقات العليا، الاشتقاق الضمني، والدوال الأسية واللوغاريتمية.' },
      { h:'إزاي تختار الطريقة', p:'اسأل نفسك: التعبير متكوّن من إيه؟ ضرب → قاعدة الضرب. كسر → قاعدة القسمة. حاجة جوه حاجة → قاعدة السلسلة (وغالبًا قاعدتين مع بعض). منحنى بمعادلة → ضمني. متغير في الأس → اشتقاق لوغاريتمي.' },
      { h:'الأخطاء اللي بتضيّع درجات', p:'نسيان مشتقة الداخل. فقدان إشارة السالب في الجتا أو في قاعدة القسمة. التعامل مع dy/dx كأنه كسر يتشطب. نسيان إن مشتقة الثابت صفر. وسيبان الإجابة من غير تبسيط.' },
      { h:'إزاي تتمرن', p:'حل الأسئلة الفردية من كل محاضرة، وبعد يوم ارجع حل اللي غلطت فيه بس. السرعة بتيجي من التعرّف مش من حفظ صيغ أكتر: عايز تبص للتعبير وتعرف القاعدة في ثانيتين.' }
    ]
  },
  defs:[
    { t:'Definition', en:"f'(a) = lim(h→0) [f(a+h) − f(a)]/h.", ar:'تعريف المشتقة.' },
    { t:'Product rule', en:'(uv)′ = u′v + uv′.', ar:'قاعدة الضرب.' },
    { t:'Quotient rule', en:'(u/v)′ = (u′v − uv′)/v².', ar:'قاعدة القسمة.' },
    { t:'Chain rule', en:'d/dx f(g(x)) = f′(g(x))·g′(x).', ar:'قاعدة السلسلة.' },
    { t:'Implicit', en:'Differentiate both sides and solve for y′.', ar:'اشتق الطرفين وافصل y′.' }
  ],
  eqs:[
    { f:'d/dx (x^n) = n x^(n−1)', note:{ en:'Power rule.', ar:'قاعدة القوة.' } },
    { f:'d/dx sin x = cos x,  d/dx cos x = −sin x', note:{ en:'Watch the sign.', ar:'خد بالك من الإشارة.' } },
    { f:'d/dx e^x = e^x,  d/dx ln x = 1/x', note:{ en:'The exponential pair.', ar:'الزوج الأسي.' } },
    { f:'d/dx tan x = sec²x', note:{ en:'From sin/cos.', ar:'من الجا على الجتا.' } }
  ],
  pr:[
    { q:'What is d/dx [x² e^x]?', o:['2x e^x','x² e^x','2x e^x + x² e^x','2x e^x − x² e^x'], a:2, x:'Product rule: 2x·e^x + x²·e^x = e^x(2x + x²).' },
    { q:'What is d/dx [cos(x²)]?', o:['−sin(x²)','−2x sin(x²)','2x cos(x²)','−2x cos(x²)'], a:1, x:'Chain rule: −sin(x²)·2x.' },
    { q:'What is d/dx [x / (x + 1)]?', o:['1/(x + 1)²','1','x/(x + 1)²','−1/(x + 1)²'], a:0, x:'Quotient rule: (1·(x + 1) − x·1)/(x + 1)² = 1/(x + 1)².' },
    { q:'For x³ + y³ = 9, what is y′?', o:['−x²/y²','−3x²/y²','x²/y²','−x/y'], a:0, x:'3x² + 3y²y′ = 0 gives y′ = −x²/y².' },
    { q:'What is d/dx [ln(sin x)]?', o:['cos x','cot x','tan x','1/sin x'], a:1, x:'Chain rule: (1/sin x)·cos x = cot x.' }
  ]
};

/* ---- l09.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l09'] = {
  id:'l09', n:9, mins:52,
  t:{ en:'Linear and Quadratic Approximations', ar:'التقريب الخطي والتربيعي' },
  yt:'https://www.youtube.com/watch?v=BSAA0akmPEU',
  s:{
    en:[
      { h:'Replace a curve with a line', p:'Near x = a, the tangent line is the best straight-line stand-in for a curve: f(x) ≈ f(a) + f′(a)(x − a). This is called the linearisation of f at a. It is accurate when x is close to a and when the curve does not bend much.' },
      { h:'Add the bend', p:'A quadratic approximation also matches the curvature: f(x) ≈ f(a) + f′(a)(x − a) + f″(a)(x − a)²/2. The 1/2 is not decoration; it comes from the second derivative of (x − a)². Adding it usually squares the number of correct digits for the same distance from a.' },
      { h:'The approximations to know', p:'√(1 + x) ≈ 1 + x/2 − x²/8, sin x ≈ x − x³/6, cos x ≈ 1 − x²/2, e^x ≈ 1 + x + x²/2, ln(1 + x) ≈ x − x²/2. Each is the start of a Taylor series you will meet later in the course.' },
      { h:'Why engineers care', p:'Almost every linear model in physics and engineering is a linearisation: the small-angle approximation sin θ ≈ θ, the pendulum, the diode equation, error propagation. Knowing when the approximation is safe, and how big the error is, is the real skill.' }
    ],
    ar:[
      { h:'استبدل المنحنى بخط', p:'قريب من نقطة، المماس هو أحسن بديل خطي للمنحنى: f(x) ≈ f(a) + f′(a)(x − a). ده اسمه التقريب الخطي، ودقيق لما x قريبة من a ولما المنحنى مش متقوّس كتير.' },
      { h:'ضيف الانحناء', p:'التقريب التربيعي بيطابق الانحناء كمان: f(a) + f′(a)(x − a) + f″(a)(x − a)²/2. النصف ده مش زينة، جاي من مشتقة (x − a)² التانية. وإضافته بتضاعف عدد الأرقام الصحيحة عادةً.' },
      { h:'تقريبات لازم تعرفها', p:'جذر(1 + x) ≈ 1 + x/2 − x²/8، و sin x ≈ x − x³/6، و cos x ≈ 1 − x²/2، و e^x ≈ 1 + x + x²/2. كل واحد منهم بداية متسلسلة تايلور هتقابلها بعدين.' },
      { h:'ليه المهندسين مهتمين', p:'أغلب النماذج الخطية في الفيزياء والهندسة هي تقريب خطي: زاوية صغيرة، البندول، معادلة الدايود، انتشار الخطأ. المهارة الحقيقية إنك تعرف إمتى التقريب آمن وقد إيه الخطأ.' }
    ]
  },
  defs:[
    { t:'Linearisation', en:'L(x) = f(a) + f′(a)(x − a), the tangent line used as an approximation.', ar:'المماس المستخدم كتقريب.' },
    { t:'Quadratic approximation', en:'f(a) + f′(a)(x − a) + f″(a)(x − a)²/2.', ar:'تقريب من الدرجة الثانية يطابق الانحناء.' },
    { t:'Small-angle approximation', en:'sin θ ≈ θ and cos θ ≈ 1 for small θ in radians.', ar:'تقريب الزاوية الصغيرة بالراديان.' },
    { t:'Error', en:'The gap between f(x) and its approximation; small near a and large far from it.', ar:'الفرق بين الدالة وتقريبها.' },
    { t:'Taylor series', en:'The infinite version of these approximations, studied later in the course.', ar:'النسخة اللانهائية من التقريب، تُدرس لاحقًا.' }
  ],
  eqs:[
    { f:'f(x) ≈ f(a) + f′(a)(x − a)', note:{ en:'Linear approximation at a.', ar:'التقريب الخطي عند a.' } },
    { f:'f(x) ≈ f(a) + f′(a)(x − a) + f″(a)(x − a)²/2', note:{ en:'Quadratic approximation.', ar:'التقريب التربيعي.' } },
    { f:'√(1 + x) ≈ 1 + x/2', note:{ en:'For small x; the error is about x²/8.', ar:'لـ x صغيرة، والخطأ حوالي x²/8.' } },
    { f:'sin x ≈ x,  cos x ≈ 1 − x²/2', note:{ en:'Radians only.', ar:'بالراديان فقط.' } }
  ],
  pr:[
    { q:'Use the linear approximation of √x at x = 9 to estimate √9.2.', o:['3.033','3.2','3.1','3.02'], a:0, x:'f(9) = 3 and f′(9) = 1/(2·3) = 1/6, so √9.2 ≈ 3 + (1/6)(0.2) = 3.0333.' },
    { q:'What is the linearisation of e^x at x = 0?', o:['1 + x','x','1 + x + x²/2','e + x'], a:0, x:'f(0) = 1 and f′(0) = 1, so L(x) = 1 + x.' },
    { q:'What is the quadratic approximation of cos x at 0?', o:['1','1 − x²/2','1 + x²/2','x − x³/6'], a:1, x:'cos 0 = 1, cos′0 = 0, cos″0 = −1, so 1 − x²/2.' },
    { q:'Why is the linear approximation poor far from a?', o:['Because the tangent line is wrong','Because curvature accumulates as you move away from a','Because the derivative does not exist','Because f(a) is not exact'], a:1, x:'The line matches only the value and slope at a. Curvature pulls the curve away, and the error grows roughly like (x − a)².' },
    { q:'Estimate sin(0.1) using the quadratic approximation.', o:['0.1','0.09983','0.099','0.105'], a:0, x:'With sin x ≈ x − x³/6, sin 0.1 ≈ 0.1 − 0.000167 ≈ 0.09983. The linear answer 0.1 is already within 0.2%.' }
  ]
};

/* ---- l10.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l10'] = {
  id:'l10', n:10, mins:50,
  t:{ en:'Curve Sketching', ar:'رسم المنحنيات' },
  yt:'https://www.youtube.com/watch?v=eRCN3daFCmU',
  s:{
    en:[
      { h:'Read the function before you draw', p:'Sketching is a checklist, not an artistic act. Domain, intercepts, symmetry (even/odd), asymptotes, then the derivative for where it rises and falls, then the second derivative for how it bends.' },
      { h:'First derivative: direction', p:'Where f′ > 0 the function increases, where f′ < 0 it decreases. Points where f′ = 0 or f′ is undefined are critical points, and a sign change there is a local maximum or minimum.' },
      { h:'Second derivative: shape', p:'Where f″ > 0 the curve is concave up (a cup), where f″ < 0 concave down (a cap). A point where concavity changes is an inflection point. At a critical point, f″ > 0 means local minimum and f″ < 0 means local maximum.' },
      { h:'The extremes', p:'Limits give behaviour at the edges of the domain and the asymptotes. Combining all of this, a handful of points is enough to draw a curve that is qualitatively right, which is what examiners and engineers actually need.' }
    ],
    ar:[
      { h:'اقرا الدالة قبل ما ترسم', p:'الرسم مش موهبة، ده شيك ليست: المجال، التقاطعات مع المحاور، التماثل (زوجية أو فردية)، الخطوط التقاربية، بعدين المشتقة الأولى للصعود والهبوط، وبعدين التانية للانحناء.' },
      { h:'المشتقة الأولى: الاتجاه', p:'لما f′ موجبة الدالة بتزيد، ولما سالبة بتنقص. النقاط اللي f′ عندها صفر أو غير موجودة هي نقاط حرجة، وتغيّر الإشارة عندها يعني قيمة عظمى أو صغرى محلية.' },
      { h:'المشتقة الثانية: الشكل', p:'f″ موجبة = تقعّر لأعلى (زي الكوباية)، سالبة = تقعّر لأسفل. تغيّر التقعّر = نقطة انقلاب. وعند النقطة الحرجة: f″ موجبة = صغرى محلية، سالبة = عظمى محلية.' },
      { h:'الأطراف', p:'النهايات بتديك السلوك عند أطراف المجال والخطوط التقاربية. بجمع كل ده، شوية نقاط كفاية لرسم منحنى صحيح نوعيًا، وده اللي بيحتاجه المصحح والمهندس فعلاً.' }
    ]
  },
  defs:[
    { t:'Critical point', en:'Where f′ = 0 or f′ is undefined.', ar:'حيث المشتقة صفر أو غير موجودة.' },
    { t:'Local maximum', en:'f′ changes from + to −.', ar:'المشتقة تتغير من موجب لسالب.' },
    { t:'Concavity', en:'Up where f″ > 0, down where f″ < 0.', ar:'لأعلى عند f″ موجبة، ولأسفل عند السالبة.' },
    { t:'Inflection point', en:'Where concavity changes sign.', ar:'حيث تتغير إشارة التقعّر.' },
    { t:'Asymptote', en:'Vertical where the function blows up; horizontal from the limit at infinity.', ar:'رأسي عند الانفجار، وأفقي من نهاية اللانهاية.' }
  ],
  eqs:[
    { f:"f′ > 0 ⟹ increasing,  f′ < 0 ⟹ decreasing", note:{ en:'Direction from the first derivative.', ar:'الاتجاه من المشتقة الأولى.' } },
    { f:"f″ > 0 ⟹ concave up,  f″ < 0 ⟹ concave down", note:{ en:'Shape from the second derivative.', ar:'الشكل من المشتقة الثانية.' } },
    { f:"f′(a) = 0 and f″(a) > 0 ⟹ local minimum at a", note:{ en:'Second derivative test.', ar:'اختبار المشتقة الثانية.' } },
    { f:"f′(a) = 0 and f″(a) < 0 ⟹ local maximum at a", note:{ en:'Same test, other sign.', ar:'نفس الاختبار بالإشارة الأخرى.' } }
  ],
  pr:[
    { q:'For f(x) = x³ − 3x, where are the critical points?', o:['x = 0 only','x = ±1','x = ±3','x = 1 only'], a:1, x:'f′ = 3x² − 3 = 0 gives x = ±1. At x = −1 there is a local maximum, at x = 1 a local minimum.' },
    { q:'Where is f(x) = x³ concave up?', o:['x > 0','x < 0','Everywhere','Nowhere'], a:0, x:'f″ = 6x, which is positive for x > 0. The origin is an inflection point.' },
    { q:'f′(2) = 0 and f″(2) = −4. What is at x = 2?', o:['A local minimum','A local maximum','An inflection point','Nothing can be said'], a:1, x:'Zero slope with negative second derivative means concave down, so the point is a local maximum.' },
    { q:'Which function is even?', o:['x³','sin x','x² + 1','e^x'], a:2, x:'f(−x) = f(x) for x² + 1, so it is symmetric about the y-axis. x³ and sin x are odd.' },
    { q:'What is the horizontal asymptote of f(x) = (2x + 1)/(x − 3)?', o:['y = 0','y = 2','y = 3','There is none'], a:1, x:'As x → ±∞ the ratio of leading coefficients dominates: y = 2.' }
  ]
};

/* ---- l11.js ---- */
window.PX = window.PX || {}; PX.lectures = PX.lectures || {};
PX.lectures['l11'] = {
  id:'l11', n:11, mins:50,
  t:{ en:'Max-min Problems', ar:'مسائل القيم العظمى والصغرى' },
  yt:'https://www.youtube.com/watch?v=twzGBqPeW0M',
  s:{
    en:[
      { h:'The shape of an optimisation problem', p:'Every max-min word problem has the same skeleton: a quantity to optimise, a constraint that links the variables, and a domain. Write the quantity as a function of one variable using the constraint, then find its extremes.' },
      { h:'Closed interval method', p:'On a closed interval [a, b] a continuous function attains its maximum and minimum. Check the critical points inside and the two endpoints, then compare values. Do not skip the endpoints: the answer is often there.' },
      { h:'Open domains', p:'With no closed interval, use the sign of f′ to find local extremes, and limits at the edges of the domain to see whether the function runs off to infinity. A single critical point on an interval where the function is concave down is automatically the maximum.' },
      { h:'Worked example', p:'A farmer has 100 m of fence and wants the largest rectangular pen against a wall. With one side free, the width w gives length 100 − 2w, so area A(w) = w(100 − 2w). A′ = 100 − 4w = 0 gives w = 25, length 50, area 1250 m².' }
    ],
    ar:[
      { h:'شكل مسألة التحسين', p:'كل مسألة عظمى وصغرى نفس الهيكل: كمية عايز تحسّنها، قيد بيربط المتغيرات، ومجال. اكتب الكمية كدالة في متغير واحد باستخدام القيد، وبعدين دوّر على الأطراف.' },
      { h:'طريقة الفترة المغلقة', p:'على فترة مغلقة، الدالة المتصلة بتوصل لعظمى وصغرى. افحص النقاط الحرجة جوّه والطرفين، وقارن القيم. متسيبش الطرفين أبدًا، الإجابة كتير بتكون فيهم.' },
      { h:'المجالات المفتوحة', p:'من غير فترة مغلقة، استخدم إشارة المشتقة للقيم المحلية، ونهايات الأطراف لمعرفة إذا الدالة بتذهب للانهاية. نقطة حرجة واحدة على فترة الدالة فيها مقعّرة لأسفل = عظمى تلقائيًا.' },
      { h:'مثال محلول', p:'مزارع عنده ١٠٠ متر سلك وعايز أكبر حوش مستطيل ملاصق لحائط. العرض w والطول 100 − 2w، فالمساحة A(w) = w(100 − 2w). المشتقة = 100 − 4w = 0 يعني w = 25 والطول 50 والمساحة ١٢٥٠ م².' }
    ]
  },
  defs:[
    { t:'Objective function', en:'The quantity being maximised or minimised.', ar:'الكمية اللي بنحسّنها.' },
    { t:'Constraint', en:'The equation linking the variables, used to eliminate one.', ar:'القيد اللي بيربط المتغيرات.' },
    { t:'Closed interval method', en:'Compare f at critical points and at both endpoints.', ar:'قارن عند النقاط الحرجة والطرفين.' },
    { t:'Second derivative test', en:'f′ = 0 with f″ > 0 gives a minimum; f″ < 0 gives a maximum.', ar:'اختبار المشتقة الثانية.' },
    { t:'Domain', en:'The allowed values of the variable; often the real constraint on the answer.', ar:'القيم المسموحة للمتغير.' }
  ],
  eqs:[
    { f:'A′(w) = 0  ⟹  100 − 4w = 0  ⟹  w = 25', note:{ en:'From the pen example.', ar:'من مثال الحوش.' } },
    { f:'V = x(12 − 2x)²', note:{ en:'The classic open box from a square sheet.', ar:'صندوق مفتوح من ورقة مربعة.' } },
    { f:"f″ > 0 at a critical point ⟹ minimum", note:{ en:'Curve bends up, so the bottom of the cup.', ar:'المنحنى مقعّر لأعلى، فقاع الكوباية.' } }
  ],
  pr:[
    { q:'A rectangle has perimeter 40 m. What is its maximum area?', o:['100 m²','80 m²','400 m²','50 m²'], a:0, x:'With sides x and 20 − x, A = x(20 − x). A′ = 20 − 2x = 0 gives x = 10, a 10×10 square with area 100 m².' },
    { q:'f(x) = x² − 4x + 1 on [0, 5]. What is the minimum value?', o:['−3','1','−4','0'], a:0, x:'f′ = 2x − 4 = 0 at x = 2, where f = −3. Endpoints give f(0) = 1 and f(5) = 6, so the minimum is −3.' },
    { q:'On a closed interval, where must you always check for extremes?', o:['Only at critical points','Only at endpoints','At critical points and endpoints','At inflection points'], a:2, x:'A continuous function on [a, b] can reach its extreme at either an interior critical point or an endpoint.' },
    { q:'You cut squares of side x from a 12 cm × 12 cm sheet to fold an open box. What is the volume function?', o:['x(12 − 2x)²','x²(12 − 2x)','12x²','x(12 − x)²'], a:0, x:'The base is (12 − 2x) by (12 − 2x) and the height is x, so V = x(12 − 2x)².' },
    { q:'If a critical point has f″ = 0, what can you conclude?', o:['It is a maximum','It is a minimum','The test is inconclusive','It is an inflection point'], a:2, x:'The second derivative test says nothing when f″ = 0. Use the sign change of f′ instead.' }
  ]
};
