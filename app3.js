/* Phoenix Academy LMS — exams, project, portfolio */
(function(){
  'use strict';
  var P=window.PX, S=P.S, esc=P.esc;
  var live=null, timerH=null;

  function pool(scope){
    return P.bank.filter(function(q){
      if(scope==='midterm') return q.id[0]==='m';
      return true;
    });
  }
  function completed(){ return Object.keys(S.done||{}); }

  var EXAMS={
    midterm:{ id:'midterm', n:20, mins:20, title:{ar:'امتحان الفترة (نص الترم)',en:'Midterm exam'},
      desc:{ar:'٢٠ سؤال اختيار من متعدد من المحاضرات اللي خلصتها. المؤقت ٢٠ دقيقة. التصحيح فوري ومراجعة الأخطاء بعد التسليم.',en:'20 MCQs from the lectures you completed. 20-minute timer.'} },
    final:{ id:'final', n:30, mins:40, title:{ar:'الامتحان النهائي',en:'Final exam'},
      desc:{ar:'٣٠ سؤال من كل المحاضرات اللي خلصتها. المؤقت ٤٠ دقيقة. التصحيح فوري ومراجعة الأخطاء.',en:'30 MCQs from every completed lecture. 40-minute timer.'} }
  };

  P.viewExams=function(){
    var h='<div class="kicker">Exams</div><h1 class="title">الامتحانات<span class="ar">أسئلة من المحاضرات اللي خلصتها بس</span></h1>';
    var c=completed().length;
    h+='<div class="card tight"><div class="row"><div class="grow small muted">المحاضرات المكتملة: <b>'+c+'</b> — الأسئلة بتتسحب منها.</div></div></div>';
    Object.keys(EXAMS).forEach(function(k){
      var e=EXAMS[k], r=S.exams[k];
      h+='<section class="card"><div class="kicker">'+esc(e.title.en)+'</div><h2 style="font-size:17px">'+esc(e.title.ar)+'</h2>';
      h+='<p class="small muted">'+esc(e.desc.ar)+'</p>';
      if(r) h+='<div class="meta"><span class="tag">أفضل درجة '+r.score+'/'+r.total+'</span><span class="tag">'+Math.round(100*r.score/r.total)+'%</span><span class="tag">'+esc(P.fmtDate(r.at))+'</span></div>';
      h+='<a class="btn '+(r?'ghost':'primary')+'" href="#/exam/'+k+'">'+(r?'أعد الامتحان':'ابدأ الامتحان')+'</a></section>';
    });
    return h;
  };

  function pick(id){
    var e=EXAMS[id], done=completed();
    var avail=pool(id).filter(function(q){ return done.indexOf(q.lec)>-1; });
    var use = avail.length>=5 ? avail : pool(id);
    var shuffled=use.slice().sort(function(){ return Math.random()-0.5; });
    return shuffled.slice(0, Math.min(e.n, shuffled.length));
  }

  P.viewExam=function(id){
    var e=EXAMS[id]; if(!e) return '<div class="card">امتحان غير موجود</div>';
    if(live && live.id===id) return renderExam();
    var qs=pick(id);
    var h='<a class="backlink" href="#/exams">→ الامتحانات</a>';
    h+='<section class="card"><div class="kicker">'+esc(e.title.en)+'</div><h1 class="title">'+esc(e.title.ar)+'</h1><p class="small muted">'+esc(e.desc.ar)+'</p>';
    h+='<div class="meta"><span class="tag">'+qs.length+' سؤال</span><span class="tag">'+e.mins+' دقيقة</span></div>';
    h+='<button class="btn primary" id="startExam" data-id="'+id+'" data-n="'+qs.length+'">ابدأ الآن</button>';
    h+='</section>';
    return h;
  };

  function renderExam(){
    var h='<div class="card tight" style="position:sticky;top:56px;z-index:5"><div class="row"><div class="grow"><b>'+esc(EXAMS[live.id].title.ar)+'</b></div><div class="timer" id="clock">--:--</div></div></div>';
    live.qs.forEach(function(q,i){
      h+='<section class="card q" data-q="'+i+'"><div class="qt">'+(i+1)+'. '+esc(q.q)+'</div>';
      q.o.forEach(function(o,j){ h+='<button class="opt" data-i="'+i+'" data-j="'+j+'">'+String.fromCharCode(65+j)+'. '+esc(o)+'</button>'; });
      h+='</section>';
    });
    h+='<button class="btn primary" id="submitExam">سلّم الامتحان</button>';
    return h;
  }

  P.bindExam=function(id){
    var st=document.getElementById('startExam');
    if(st) st.addEventListener('click', function(){
      live={ id:id, qs:pick(id), ans:{}, ends:Date.now()+EXAMS[id].mins*60000 };
      P.route(); startClock();
    });
    if(live && live.id===id){
      startClock();
      Array.prototype.forEach.call(document.querySelectorAll('.opt'), function(b){
        b.addEventListener('click', function(){
          var i=+b.getAttribute('data-i'), j=+b.getAttribute('data-j');
          live.ans[i]=j;
          Array.prototype.forEach.call(b.parentNode.querySelectorAll('.opt'), function(x){ x.style.borderColor='rgba(255,255,255,.10)'; });
          b.style.borderColor='var(--gold)';
        });
      });
      var sb=document.getElementById('submitExam');
      if(sb) sb.addEventListener('click', function(){ finishExam(false); });
    }
  };

  function startClock(){
    clearInterval(timerH);
    timerH=setInterval(function(){
      if(!live){ clearInterval(timerH); return; }
      var left=Math.max(0, Math.floor((live.ends-Date.now())/1000));
      var c=document.getElementById('clock');
      if(c) c.textContent=('0'+Math.floor(left/60)).slice(-2)+':'+('0'+(left%60)).slice(-2);
      if(left<=0){ clearInterval(timerH); finishExam(true); }
    }, 500);
  }

  function finishExam(timeout){
    clearInterval(timerH);
    if(!live) return;
    var qs=live.qs, score=0, review=[];
    qs.forEach(function(q,i){
      var ok = live.ans[i]===q.a;
      if(ok) score++;
      review.push({ q:q.q, chosen: (live.ans[i]==null? null : q.o[live.ans[i]]), correct:q.o[q.a], ok:ok, x:q.x });
    });
    var id=live.id, total=qs.length, at=new Date().toISOString();
    var prev=S.exams[id];
    if(!prev || score>prev.score) S.exams[id]={ score:score, total:total, at:at, review:review };
    else S.exams[id]=prev;
    S.exams[id].lastScore=score; S.exams[id].lastAt=at;
    P.touchStreak(); P.save();
    live=null;
    location.hash='#/result/'+id;
  }

  P.viewResult=function(id){
    var r=S.exams[id]; if(!r) return '<div class="card">مفيش نتيجة محفوظة. <a href="#/exams">ارجع للامتحانات</a></div>';
    var score=r.score, total=r.total, pc=Math.round(100*score/total), passed=pc>=70;
    var h='<a class="backlink" href="#/exams">→ الامتحانات</a>';
    h+='<section class="card hero"><div class="kicker">'+(EXAMS[id]?esc(EXAMS[id].title.ar):'نتيجة')+'</div>';
    h+='<h1 class="title">'+score+'/'+total+'<span class="ar">'+pc+'% '+(passed?'— ناجح ✓':'— محتاج مراجعة')+'</span></h1>';
    h+='<div class="meta"><span class="tag">'+esc(P.fmtDate(r.at))+'</span></div>';
    h+='<a class="btn ghost" href="#/exams">رجوع للامتحانات</a></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>مراجعة الأخطاء</h2><div class="en">Review</div></div></div>';
    var wrong=(r.review||[]).filter(function(x){return !x.ok;});
    if(!wrong.length) h+='<p class="small muted">مفيش أخطاء في المحاولة دي — كل الإجابات صح.</p>';
    wrong.forEach(function(x){
      h+='<div class="q"><div class="qt">'+esc(x.q)+'</div><div class="small">إجابتك: <span style="color:var(--bad)">'+esc(x.chosen||'—')+'</span> · الصح: <span style="color:var(--ok)">'+esc(x.correct)+'</span></div><div class="fb show no">'+esc(x.x)+'</div></div>';
    });
    h+='</section>';
    return h;
  };

  /* ---------- project ---------- */
  P.viewProject=function(){
    var pr=P.project, st=S.proj[pr.id]||{};
    var h='<a class="backlink" href="#/">→ الرئيسية</a>';
    h+='<section class="card hero"><div class="kicker">'+esc(pr.phase.ar)+' · Project</div><h1 class="title">'+esc(pr.title.ar)+'<span class="ar ltr">'+esc(pr.title.en)+'</span></h1>';
    h+='<div class="meta"><span class="tag">'+pr.total+' درجة</span><span class="tag">'+(st.done?'تم ✓':'قيد التنفيذ')+'</span></div></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>المطلوب</h2><div class="en">Brief</div></div></div><ol>';
    pr.brief.ar.forEach(function(b){ h+='<li style="margin-bottom:8px">'+esc(b)+'</li>'; });
    h+='</ol><p class="small muted">التسليم: '+esc(pr.deliverable.ar)+'</p></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Rubric</h2><div class="en">' + pr.total + ' marks</div></div></div><table class="deftab">';
    pr.rubric.forEach(function(r){ h+='<tr><td style="width:56px">'+r.w+' درجات</td><td>'+esc(r.c.ar)+'</td></tr>'; });
    h+='</table></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>تسليمك</h2><div class="en">Your submission</div></div></div>';
    h+='<input type="text" id="projLink" placeholder="لينك الملف أو الـnotebook (Google Drive / GitHub)" value="'+esc(st.link||'')+'">';
    h+='<div class="checkline"><input type="checkbox" id="projDone" '+(st.done?'checked':'')+'><label for="projDone">سلّمت المشروع</label></div>';
    h+='<button class="btn primary" id="saveProj" style="margin-top:10px">حفظ</button></section>';
    return h;
  };

  /* ---------- portfolio ---------- */
  P.viewPortfolio=function(){
    var dc=Object.keys(S.done).length, tot=P.plan.units.length, pc=Math.round(100*dc/tot), avg=P.psAvg();
    var mins=0; P.plan.units.forEach(function(u){ if(S.done[u.id]) mins+=(P.lectures[u.id]?P.lectures[u.id].mins:u.mins)||50; });
    var hours=Math.round(mins/60*10)/10;
    var b=P.badges(), on=b.filter(function(x){return x.on;}).length;
    var h='<section class="card hero"><div class="kicker">Portfolio · ملف الإنجاز</div>';
    h+='<h1 class="title">محمد حمدي<span class="ar">Phoenix Academy — الترم الأول · المرحلة ٠١</span></h1>';
    h+='<p class="small muted">MIT 18.01 Single Variable Calculus · بداية '+esc(P.fmtDate(S.start))+'</p>';
    h+='<button class="btn ghost" onclick="window.print()">'+P.ico('print')+' اطبع ملف الإنجاز</button></section>';
    h+='<div class="grid3">';
    h+='<div class="stat"><b>'+pc+'%</b><span>إنجاز المحاضرات</span></div>';
    h+='<div class="stat"><b>'+(avg==null?'—':avg+'%')+'</b><span>متوسط المسائل</span></div>';
    h+='<div class="stat"><b>'+hours+'</b><span>ساعات دراسة</span></div>';
    h+='</div>';
    h+='<div class="grid2" style="margin-top:8px">';
    h+='<div class="stat"><b>'+(S.exams.midterm?S.exams.midterm.score+'/'+S.exams.midterm.total:'—')+'</b><span>امتحان الفترة</span></div>';
    h+='<div class="stat"><b>'+(S.exams.final?S.exams.final.score+'/'+S.exams.final.total:'—')+'</b><span>الامتحان النهائي</span></div>';
    h+='</div>';

    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>الشارات</h2><div class="en">'+on+'/'+b.length+'</div></div></div><div class="grid2">';
    b.forEach(function(x){ h+='<div class="badge '+(x.on?'on':'')+'"><span class="ico">'+x.ico+'</span>'+esc(x.name)+'</div>'; });
    h+='</div></section>';

    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>المحاضرات المكتملة</h2><div class="en">'+dc+' lectures</div></div></div>';
    if(!dc) h+='<p class="small muted">لسه مفيش محاضرات مكتملة. ابدأ من الرئيسية.</p>';
    else{
      h+='<table class="deftab">';
      P.plan.units.forEach(function(u){ if(!S.done[u.id]) return; var L=P.lectures[u.id];
        h+='<tr><td>Lecture '+u.n+'</td><td class="ltr">'+esc((L&&L.t.en)||u.t.en)+'<span class="ar">'+esc(P.fmtDate(S.done[u.id]))+'</span></td></tr>'; });
      h+='</table>';
    }
    h+='</section>';

    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>درجات المسائل</h2><div class="en">Problem sets</div></div></div>';
    var any=false;
    P.sets.forEach(function(s){ var r=S.ps[s.id]; if(!r) return; any=true;
      h+='<div class="row" style="padding:6px 0"><div class="grow small">'+esc(s.title.ar)+'</div><div class="pill">'+r.score+'/'+r.total+' ('+Math.round(100*r.score/r.total)+'%)</div></div>'; });
    if(!any) h+='<p class="small muted">لسه مفيش تسليم.</p>';
    h+='</section>';

    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>المشروع</h2><div class="en">'+P.project.total+' marks</div></div></div>';
    var st=S.proj[P.project.id]||{};
    h+='<p class="small">'+esc(P.project.title.ar)+' — '+(st.done?'<b style="color:var(--ok)">تم التسليم ✓</b>':'قيد التنفيذ')+'</p>';
    if(st.link) h+='<p class="small ltr"><a href="'+esc(st.link)+'" target="_blank" rel="noopener">'+esc(st.link)+'</a></p>';
    h+='</section>';
    h+='<div class="printfoot">Phoenix Academy · MIT 18.01 · إعداد د. محمد حمدي</div>';
    return h;
  };

  /* project bindings */
  var origAfter=P.afterRender;
  P.afterRender=function(parts){
    if(origAfter) origAfter(parts);
    if(parts[0]==='project'){
      var sv=document.getElementById('saveProj');
      if(sv) sv.addEventListener('click', function(){
        S.proj[P.project.id]={ done: document.getElementById('projDone').checked, link: document.getElementById('projLink').value, at:new Date().toISOString() };
        if(S.proj[P.project.id].done) P.touchStreak();
        P.save(); P.toast('اتحفظ ✓');
      });
    }
  };

  /* ---------- certificate ---------- */
  P.viewCertificate=function(subId){
    var s=P.subj(subId), us=P.subUnits(subId), done=P.doneIn(subId), n=us.length, pc=n?Math.round(100*done/n):0;
    var complete = n>0 && done===n;
    var h='<a class="backlink" href="#/portfolio">→ ملف الإنجاز</a>';
    h+='<div class="card tight"><div class="row"><div class="grow small muted">شهادة إتمام '+esc(s.name.ar)+'</div><div class="pill">'+done+'/'+n+'</div></div></div>';
    h+='<section class="certificate'+(complete?'':' draft')+'">';
    h+='<div class="cert-inner">';
    h+='<div class="cert-logo">'+P.logoSVG(64)+'</div>';
    h+='<div class="cert-kicker">PHOENIX ACADEMY</div>';
    h+='<h1>Certificate of Completion</h1>';
    h+='<div class="cert-sub">شهادة إتمام</div>';
    h+='<p class="cert-line">This certifies that</p>';
    h+='<div class="cert-name">Mohamed Hamdy Elgalady</div>';
    h+='<p class="cert-line">has completed the course</p>';
    h+='<div class="cert-course">'+esc(s.name.en)+'</div>';
    h+='<div class="cert-meta">'+n+' lectures · '+esc(P.fmtDate(P.todayISO()))+'</div>';
    h+='<div class="cert-foot"><span>إعداد د. محمد حمدي</span><span>Phoenix Academy</span></div>';
    if(!complete) h+='<div class="cert-draft">معاينة — الشهادة بتتولد بعد إكمال كل محاضرات المادة</div>';
    h+='</div></section>';
    h+='<button class="btn ghost" onclick="window.print()">'+P.ico('print')+' اطبع / حفظ PDF</button>';
    return h;
  };
})();
