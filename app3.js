/* Phoenix Academy LMS \u2014 exams, project, portfolio */
(function(){
  'use strict';
  var P=window.PX, S=P.S, esc=P.esc;
  var live=null, timerH=null;

  function bankPool(){
    var out=[], b2=P.bank2||{};
    Object.keys(b2).forEach(function(lec){
      (b2[lec]||[]).forEach(function(q,i){
        if(q.t!=='mcq' || !q.o || !q.o.length) return;
        out.push({ id:lec+'-'+i, lec:lec, q:q.q, o:q.o, a:q.a, x:q.x, lv:q.lv, m:q.m });
      });
    });
    return out;
  }
  var OWN_SUBS=['ielts','chem','phys','lab','ai','gclaude','teaching'];
  var SUBMAP=null;
  function subOf(lec){
    if(!SUBMAP){ SUBMAP={}; ((P.plan&&P.plan.units)||[]).forEach(function(u){ SUBMAP[u.id]=u.sub; }); }
    return SUBMAP[lec]||null;
  }
  function isOwnLec(lec){ return OWN_SUBS.indexOf(subOf(lec))>=0; }
  /* midterm scope: the first 14 lectures of each subject (his plan: l01-l14),
     plus the literal l01-l14 ids where they exist (math). */
  function first14Lectures(){
    var m={}, out={};
    ((P.plan&&P.plan.units)||[]).forEach(function(u){ (m[u.sub]=m[u.sub]||[]).push(u.id); });
    Object.keys(m).forEach(function(sub){
      m[sub].slice(0, 14).forEach(function(id){ out[id]=1; });
    });
    for(var i=1;i<=14;i++){ var id='l'+('0'+i).slice(-2); if(P.lectures&&P.lectures[id]) out[id]=1; }
    return out;
  }
  function pool(scope){
    var base=bankPool().filter(function(q){ return !!q.o && q.o.length>1 && isOwnLec(q.lec); });
    if(scope==='midterm'){ var half=first14Lectures(); return base.filter(function(q){ return !!half[q.lec]; }); }
    return base;
  }
  function examPool(id){
    var p=pool(id), done=completed();
    var avail=p.filter(function(q){ return done.indexOf(q.lec)>-1; });
    return avail.length>=5 ? avail : p;
  }
  function examSize(id){ return Math.min(EXAMS[id].n, examPool(id).length); }
  function gradeOf(pc){
    if(pc>=90) return {k:'A', ar:'A · ممتاز', tone:'ok'};
    if(pc>=80) return {k:'B', ar:'B · جيد جدًا', tone:'ok'};
    if(pc>=70) return {k:'C', ar:'C · جيد', tone:'ok'};
    return {k:'D', ar:'أقل من C · محتاج مراجعة', tone:'bad'};
  }
  function completed(){ return Object.keys(S.done||{}); }
  function shuf(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  var retryMode=null;

  var EXAMS={
    midterm:{ id:'midterm', n:20, mins:20, title:{ar:'امتحان الفترة (نص الترم)',en:'Midterm exam'},
      desc:{ar:'أسئلة من أول ١٤ محاضرة في كل مادة (l01–l14). الأعداد تحت هي اللي بتتسحب فعلًا.',en:'Questions from the first 14 lectures of every subject (l01-l14). The counts below are what the exam actually draws.'} },
    final:{ id:'final', n:30, mins:40, title:{ar:'الامتحان النهائي (تجميعي)',en:'Final exam'},
      desc:{ar:'أسئلة من كل المحاضرات — تجميعي: نص الأسئلة من أول ١٤ محاضرة ونص من المادة اللي بعدها. الأعداد تحت هي اللي بتتسحب فعلًا.',en:'Questions from every lecture, cumulative, including the first half. The counts below are what the exam actually draws.'} }
  };

  P.viewExams=function(){
    var h='<div class="kicker">Exams</div><h1 class="title">الامتحانات<span class="ar">أسئلة من المحاضرات اللي خلصتها، ولو لسه قليلة بتتسحب من نطاق الامتحان كله</span></h1>';
    var c=completed().length;
    h+='<div class="card tight"><div class="row"><div class="grow small muted">\u0645\u062d\u0627\u0636\u0631\u0627\u062a \u062e\u0644\u0651\u0635\u062a\u0647\u0627: <b>'+c+'</b> \u2014 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0628\u062a\u062a\u0633\u062d\u0628 \u0645\u0646\u0647\u0627.</div></div></div>';

    h+='<div class="btnrow" style="margin:8px 0 0"><a class="btn ghost small" href="#/diagnostic">اختبار تشخيصي — ابدأ من مكانك</a></div>';    Object.keys(EXAMS).forEach(function(k){
      var e=EXAMS[k], r=S.exams[k];
      h+='<section class="card"><div class="kicker">'+esc(e.title.en)+'</div><h2 style="font-size:17px">'+esc(e.title.ar)+'</h2>';
      var useN=examPool(k).length, takeN=Math.min(e.n, useN);
      h+='<p class="small muted">'+esc(e.desc.ar)+'</p>';
      h+='<div class="meta"><span class="tag">أسئلة جاهزة في النطاق: '+useN+'</span><span class="tag">الامتحان: '+takeN+' سؤال</span><span class="tag">'+e.mins+' دقيقة</span></div>';
      (function(){ var bp=blueprint(k, null); var parts=[]; bp.order.forEach(function(s2){ if(bp.alloc[s2]) parts.push(esc(subLabel(s2))+' '+bp.alloc[s2]); });
        h+='<div class="small muted" style="margin-top:6px">بلوبرنت الامتحان (توزيع الأسئلة على المواد): '+parts.join(' · ')+'</div>'; })();
      if(r){ var gr=gradeOf(Math.round(100*r.score/r.total)); var stale=(r.total!==takeN); h+='<div class="meta"><span class="tag">أفضل درجة '+r.score+'/'+r.total+'</span><span class="tag">'+gr.ar+'</span><span class="tag">'+esc(P.fmtDate(r.at))+'</span>'+(stale?'<span class="tag">محاولة سابقة بعدد أسئلة مختلف ('+r.total+')</span>':'')+'</div>'; }
      h+='<a class="btn '+(r?'ghost':'primary')+'" href="#/exam/'+k+'">'+(r?'\u0623\u0639\u062f \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646':'\u0627\u0628\u062f\u0623 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646')+'</a></section>';
    });
    return h;
  };

  /* exam blueprint: the draw is stratified by subject, so no subject can vanish from an exam.
     Every subject present in the pool gets at least one question; the rest is proportional. */
  function subLabel(s2){
    var hit=(P.subjects||[]).filter(function(x){ return x.id===s2; })[0];
    return hit? hit.name.ar : s2;
  }
  function blueprint(id, source){
    var e=EXAMS[id], use=source||examPool(id), n=Math.min(e.n, use.length);
    var bySub={}, order=[];
    use.forEach(function(q){ var k2=subOf(q.lec)||'?'; if(!bySub[k2]){bySub[k2]=[]; order.push(k2);} bySub[k2].push(q); });
    var alloc={}, total=0;
    order.forEach(function(k2){ alloc[k2]=1; total+=1; });
    if(total>n){
      order.sort(function(a,b){ return bySub[b].length-bySub[a].length; });
      alloc={}; order.slice(0,n).forEach(function(k2){ alloc[k2]=1; }); total=n;
    }
    var left=n-total;
    if(left>0){
      var denom=use.length||1;
      var frac=order.map(function(k2){ return { s:k2, f:bySub[k2].length/denom*left }; });
      frac.forEach(function(o){ var add=Math.floor(o.f); alloc[o.s]+=add; left-=add; });
      frac.sort(function(a,b){ return (b.f-Math.floor(b.f))-(a.f-Math.floor(a.f)); });
      var i=0; while(left>0 && frac.length){ alloc[frac[i%frac.length].s]+=1; left--; i++; }
    }
    order.forEach(function(k2){ if(alloc[k2]>bySub[k2].length) alloc[k2]=bySub[k2].length; });
    return { n:n, bySub:bySub, alloc:alloc, order:order };
  }

  /* stratified draw: every subject in the pool gets at least one question, the rest proportional */
  function stratPick(pool, n){
    if(!n || !pool.length) return [];
    var bySub={}, order=[];
    pool.forEach(function(q){ var k2=subOf(q.lec)||'?'; if(!bySub[k2]){bySub[k2]=[];order.push(k2);} bySub[k2].push(q); });
    var alloc={}, total=0;
    order.forEach(function(k2){ alloc[k2]=1; total+=1; });
    if(total>n){
      order.sort(function(a,b){ return bySub[b].length-bySub[a].length; });
      alloc={}; order.slice(0,n).forEach(function(k2){ alloc[k2]=1; }); total=n;
    }
    var left=n-total;
    if(left>0){
      var denom=pool.length||1;
      var frac=order.map(function(k2){ return { s:k2, f:bySub[k2].length/denom*left }; });
      frac.forEach(function(o){ var add=Math.floor(o.f); alloc[o.s]+=add; left-=add; });
      frac.sort(function(a,b){ return (b.f-Math.floor(b.f))-(a.f-Math.floor(a.f)); });
      var i2=0; while(left>0 && frac.length){ alloc[frac[i2%frac.length].s]+=1; left--; i2++; }
    }
    order.forEach(function(k2){ if(alloc[k2]>bySub[k2].length) alloc[k2]=bySub[k2].length; });
    var out=[];
    order.forEach(function(k2){ out=out.concat(shuf(bySub[k2]).slice(0, alloc[k2]||0)); });
    return shuf(out).slice(0,n);
  }

  function pick(id, source){
    var e=EXAMS[id];
    var use = source || examPool(id);
    var bp = blueprint(id, source);
    if(!source && bp.n>0){
      var chosen;
      if(id==='final'){
        /* cumulative means half from the midterm range and half from the material after it */
        var h14=first14Lectures();
        var oldP=use.filter(function(q){ return !!h14[q.lec]; });
        var newP=use.filter(function(q){ return !h14[q.lec]; });
        var wantOld=Math.min(Math.ceil(bp.n/2), oldP.length);
        var wantNew=Math.min(bp.n-wantOld, newP.length);
        chosen=stratPick(oldP, wantOld).concat(stratPick(newP, wantNew));
        if(chosen.length<bp.n){
          var rest=use.filter(function(q){ return chosen.indexOf(q)<0; });
          chosen=chosen.concat(stratPick(rest, bp.n-chosen.length));
        }
      } else {
        chosen=stratPick(use, bp.n);
      }
      return shuf(chosen).slice(0,bp.n).map(function(q){
        var perm=shuf(q.o.map(function(_,i){ return i; }));
        return { id:q.id, lec:q.lec, q:q.q, o:perm.map(function(k){ return q.o[k]; }), a:perm.indexOf(q.a), x:q.x };
      });
    }
    return shuf(use).slice(0, Math.min(e.n, use.length)).map(function(q){
      var perm=shuf(q.o.map(function(_,i){ return i; }));
      return { id:q.id, lec:q.lec, q:q.q, o:perm.map(function(k){ return q.o[k]; }), a:perm.indexOf(q.a), x:q.x };
    });
  }

  P.__exam={ pick:pick, blueprint:blueprint, pool:examPool, first14:first14Lectures };

  P.viewExam=function(id){
    var e=EXAMS[id]; if(!e) return '<div class="card">\u0627\u0645\u062a\u062d\u0627\u0646 \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f</div>';
    if(live && live.id===id) return renderExam();
    var src=null;
    if(retryMode===id){ src=((S.exams[id]||{}).lastWrong)||[]; }
    var qs=pick(id, (src && src.length)? src : null);
    var h='<a class="backlink" href="#/exams">\u2192 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a</a>';
    h+='<section class="card"><div class="kicker">'+esc(e.title.en)+'</div><h1 class="title">'+esc(e.title.ar)+'</h1><p class="small muted">'+esc(e.desc.ar)+'</p>';
    h+='<div class="meta"><span class="tag">'+qs.length+' \u0633\u0624\u0627\u0644</span><span class="tag">'+e.mins+' \u062f\u0642\u064a\u0642\u0629</span></div>';
    h+='<button class="btn primary" id="startExam" data-id="'+id+'" data-n="'+qs.length+'">\u0627\u0628\u062f\u0623 \u0627\u0644\u0622\u0646</button>';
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
    h+='<button class="btn primary" id="submitExam">\u0633\u0644\u0651\u0645 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646</button>';
    return h;
  }

  P.bindExam=function(id){
    var st=document.getElementById('startExam');
    if(st) st.addEventListener('click', function(){
      var rw=(retryMode===id)? (((S.exams[id]||{}).lastWrong)||[]) : null;
      live={ id:id, qs:pick(id, (rw&&rw.length)?rw:null), ans:{}, ends:Date.now()+EXAMS[id].mins*60000 };
      retryMode=null;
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
    var wrongQs = qs.filter(function(q,i){ return live.ans[i]!==q.a; }).map(function(q){ return { id:q.id, lec:q.lec, q:q.q, o:q.o, a:q.a, x:q.x }; });
    if(!prev || score>prev.score) S.exams[id]={ score:score, total:total, at:at, review:review };
    else S.exams[id]=prev;
    S.exams[id].lastWrong=wrongQs;
    S.exams[id].lastScore=score; S.exams[id].lastAt=at;
    P.touchStreak(); P.save();
    live=null;
    location.hash='#/result/'+id;
  }

  P.viewResult=function(id){
    var r=S.exams[id]; if(!r) return '<div class="card">\u0645\u0641\u064a\u0634 \u0646\u062a\u064a\u062c\u0629 \u0645\u062d\u0641\u0648\u0638\u0629. <a href="#/exams">\u0627\u0631\u062c\u0639 \u0644\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a</a></div>';
    var score=r.score, total=r.total, pc=Math.round(100*score/total), gr=gradeOf(pc);
    var h='<a class="backlink" href="#/exams">\u2192 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a</a>';
    h+='<section class="card hero"><div class="kicker">'+(EXAMS[id]?esc(EXAMS[id].title.ar):'\u0646\u062a\u064a\u062c\u0629')+'</div>';
    h+='<h1 class="title">'+score+'/'+total+'<span class="ar">'+pc+'% — '+gr.ar+'</span></h1>';
    h+='<div class="meta"><span class="tag">'+esc(P.fmtDate(r.at))+'</span></div>';
    h+='<div class="btnrow">';
    var wrongN=((r.review||[]).filter(function(x){return !x.ok;})).length;
    if(wrongN && (((S.exams[id]||{}).lastWrong)||[]).length) h+='<button class="btn primary" id="retryWrong" data-id="'+id+'">\u0623\u0639\u062f \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u063a\u0644\u0637 \u0628\u0633 ('+(((S.exams[id]||{}).lastWrong)||[]).length+')</button>';
    h+='<a class="btn ghost" href="#/exams">\u0631\u062c\u0648\u0639 \u0644\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a</a></div></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u0623\u062e\u0637\u0627\u0621</h2><div class="en">Review</div></div></div>';
    var wrong=(r.review||[]).filter(function(x){return !x.ok;});
    if(!wrong.length) h+='<p class="small muted">\u0645\u0641\u064a\u0634 \u0623\u062e\u0637\u0627\u0621 \u0641\u064a \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u062f\u064a \u2014 \u0643\u0644 \u0627\u0644\u0625\u062c\u0627\u0628\u0627\u062a \u0635\u062d.</p>';
    wrong.forEach(function(x){
      h+='<div class="q"><div class="qt">'+esc(x.q)+'</div><div class="small">\u0625\u062c\u0627\u0628\u062a\u0643: <span style="color:var(--bad)">'+esc(x.chosen||'\u2014')+'</span> \u00b7 \u0627\u0644\u0635\u062d: <span style="color:var(--ok)">'+esc(x.correct)+'</span></div><div class="fb show no">'+esc(x.x)+'</div></div>';
    });
    h+='</section>';
    return h;
  };

  /* ---------- project ---------- */
  P.viewProject=function(){
    var pr=P.project, st=S.proj[pr.id]||{};
    var h='<a class="backlink" href="#/">\u2192 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629</a>';
    h+='<section class="card hero"><div class="kicker">'+esc(pr.phase.ar)+' \u00b7 Project</div><h1 class="title">'+esc(pr.title.ar)+'<span class="ar ltr">'+esc(pr.title.en)+'</span></h1>';
    h+='<div class="meta"><span class="tag">'+pr.total+' \u062f\u0631\u062c\u0629</span><span class="tag">'+(st.done?'\u062a\u0645 \u2713':'\u0642\u064a\u062f \u0627\u0644\u062a\u0646\u0641\u064a\u0630')+'</span></div></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0645\u0637\u0644\u0648\u0628</h2><div class="en">Brief</div></div></div><ol>';
    pr.brief.ar.forEach(function(b){ h+='<li style="margin-bottom:8px">'+esc(b)+'</li>'; });
    h+='</ol><p class="small muted">\u0627\u0644\u062a\u0633\u0644\u064a\u0645: '+esc(pr.deliverable.ar)+'</p></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Rubric</h2><div class="en">' + pr.total + ' marks</div></div></div><table class="deftab">';
    pr.rubric.forEach(function(r){ h+='<tr><td style="width:56px">'+r.w+' \u062f\u0631\u062c\u0627\u062a</td><td>'+esc(r.c.ar)+'</td></tr>'; });
    h+='</table></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u062a\u0633\u0644\u064a\u0645\u0643</h2><div class="en">Your submission</div></div></div>';
    h+='<input type="text" id="projLink" placeholder="\u0644\u064a\u0646\u0643 \u0627\u0644\u0645\u0644\u0641 \u0623\u0648 \u0627\u0644\u0640notebook (Google Drive / GitHub)" value="'+esc(st.link||'')+'">';
    h+='<div class="checkline"><input type="checkbox" id="projDone" '+(st.done?'checked':'')+'><label for="projDone">\u0633\u0644\u0651\u0645\u062a \u0627\u0644\u0645\u0634\u0631\u0648\u0639</label></div>';
    h+='<button class="btn primary" id="saveProj" style="margin-top:10px">\u062d\u0641\u0638</button></section>';
    return h;
  };

  /* ---------- portfolio ---------- */
  P.viewPortfolio=function(){
    var dc=Object.keys(S.done).length, tot=P.unitTotal(), pc=Math.round(100*dc/tot), avg=P.psAvg();
    var mins=0; P.plan.units.forEach(function(u){ if(S.done[u.id]) mins+=(P.lectures[u.id]?P.lectures[u.id].mins:u.mins)||50; });
    var hours=Math.round(mins/60*10)/10;
    var b=P.badges(), on=b.filter(function(x){return x.on;}).length;
    var h='<section class="card hero"><div class="kicker">Portfolio \u00b7 \u0645\u0644\u0641 \u0627\u0644\u0625\u0646\u062c\u0627\u0632</div>';
    h+='<h1 class="title">\u0645\u062d\u0645\u062f \u062d\u0645\u062f\u064a<span class="ar">Phoenix Academy \u2014 \u0627\u0644\u062a\u0631\u0645 \u0627\u0644\u0623\u0648\u0644 \u00b7 \u0627\u0644\u0645\u0631\u062d\u0644\u0629 \u0660\u0661</span></h1>';
    h+='<p class="small muted">Professor Dave \u00b7 Stanford Mathematical Thinking \u00b7 Oxford \u00b7 \u0628\u062f\u0627\u064a\u0629 '+esc(P.fmtDate(S.start))+'</p>';
    h+='<button class="btn ghost" onclick="window.print()">'+P.ico('print')+' \u0627\u0637\u0628\u0639 \u0645\u0644\u0641 \u0627\u0644\u0625\u0646\u062c\u0627\u0632</button></section>';
    h+='<div class="grid3">';
    h+='<div class="stat"><b>'+pc+'%</b><span>\u0625\u0646\u062c\u0627\u0632 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0627\u062a</span></div>';
    h+='<div class="stat"><b>'+(avg==null?'\u2014':avg+'%')+'</b><span>\u0645\u062a\u0648\u0633\u0637 \u0627\u0644\u0645\u0633\u0627\u0626\u0644</span></div>';
    h+='<div class="stat"><b>'+hours+'</b><span>\u0633\u0627\u0639\u0627\u062a \u062f\u0631\u0627\u0633\u0629</span></div>';
    h+='</div>';
    h+='<div class="grid2" style="margin-top:8px">';
    h+='<div class="stat"><b>'+(S.exams.midterm?S.exams.midterm.score+'/'+S.exams.midterm.total:'\u2014')+'</b><span>\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u0641\u062a\u0631\u0629</span></div>';
    h+='<div class="stat"><b>'+(S.exams.final?S.exams.final.score+'/'+S.exams.final.total:'\u2014')+'</b><span>\u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u0646\u0647\u0627\u0626\u064a</span></div>';
    h+='</div>';

    var ths=P.plan.units.filter(function(u){ return S.think && S.think[u.id]; });
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>أسئلة فكّر</h2><div class="en">'+ths.length+' answers</div></div></div>';
    if(!ths.length) h+='<p class="small muted">لسه مفيش إجابات محفوظة لأسئلة فكّر. اكتب إجابة في جلسة اليوم وهتلاقيها هنا.</p>';
    else ths.forEach(function(u){
      var r=(S.thinkRub&&S.thinkRub[u.id])||{}, t=(P.lectures[u.id]&&P.lectures[u.id].t)||u.t||{ar:u.id,en:u.id};
      h+='<div class="q"><div class="qt">'+esc(t.ar)+' <span class="small muted ltr">'+esc(t.en)+'</span></div>';
      h+='<div class="small ltr" style="white-space:pre-wrap;text-align:left">'+esc(S.think[u.id])+'</div>';
      h+='<div class="small muted" style="margin-top:6px">فهمت الفكرة '+(r.idea?'✓':'—')+' · مثال من عندي '+(r.ex?'✓':'—')+' · مفيش تناقض '+(r.clean?'✓':'—')+'</div></div>';
    });
    h+='</section>';

    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0634\u0627\u0631\u0627\u062a</h2><div class="en">'+on+'/'+b.length+'</div></div></div><div class="grid2">';
    b.forEach(function(x){ h+='<div class="badge '+(x.on?'on':'')+'"><span class="ico">'+x.ico+'</span>'+esc(x.name)+'</div>'; });
    h+='</div></section>';

    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0627\u0644\u0645\u0643\u062a\u0645\u0644\u0629</h2><div class="en">'+dc+' lectures</div></div></div>';
    if(!dc) h+='<p class="small muted">\u0644\u0633\u0647 \u0645\u0641\u064a\u0634 \u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0645\u0643\u062a\u0645\u0644\u0629. \u0627\u0628\u062f\u0623 \u0645\u0646 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629.</p>';
    else{
      h+='<table class="deftab">';
      P.plan.units.forEach(function(u){ if(!S.done[u.id]) return; var L=P.lectures[u.id];
        h+='<tr><td>Lecture '+u.n+'</td><td class="ltr">'+esc((L&&L.t.en)||u.t.en)+'<span class="ar">'+esc(P.fmtDate(S.done[u.id]))+'</span></td></tr>'; });
      h+='</table>';
    }
    h+='</section>';

    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u062f\u0631\u062c\u0627\u062a \u0627\u0644\u0645\u0633\u0627\u0626\u0644</h2><div class="en">Problem sets</div></div></div>';
    var any=false;
    P.sets.forEach(function(s){ var r=S.ps[s.id]; if(!r) return; any=true;
      h+='<div class="row" style="padding:6px 0"><div class="grow small">'+esc(s.title.ar)+'</div><div class="pill">'+r.score+'/'+r.total+' ('+Math.round(100*r.score/r.total)+'%)</div></div>'; });
    if(!any) h+='<p class="small muted">\u0644\u0633\u0647 \u0645\u0641\u064a\u0634 \u062a\u0633\u0644\u064a\u0645.</p>';
    h+='</section>';

    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0645\u0634\u0631\u0648\u0639</h2><div class="en">'+P.project.total+' marks</div></div></div>';
    var st=S.proj[P.project.id]||{};
    h+='<p class="small">'+esc(P.project.title.ar)+' \u2014 '+(st.done?'<b style="color:var(--ok)">\u062a\u0645 \u0627\u0644\u062a\u0633\u0644\u064a\u0645 \u2713</b>':'\u0642\u064a\u062f \u0627\u0644\u062a\u0646\u0641\u064a\u0630')+'</p>';
    if(st.link) h+='<p class="small ltr"><a href="'+esc(st.link)+'" target="_blank" rel="noopener">'+esc(st.link)+'</a></p>';
    h+='</section>';
    h+='<div class="printfoot">Phoenix Academy \u00b7 MATH 101 \u00b7 \u0625\u0639\u062f\u0627\u062f \u062f. \u0645\u062d\u0645\u062f \u062d\u0645\u062f\u064a</div>';
    return h;
  };

  /* project bindings */
  var origAfter=P.afterRender;
  P.afterRender=function(parts){
    if(origAfter) origAfter(parts);
    if(parts[0]==='result'){
      var rw=document.getElementById('retryWrong');
      if(rw) rw.addEventListener('click', function(){
        var id=rw.getAttribute('data-id');
        retryMode=id; live=null;
        if(location.hash==='#/exam/'+id){ P.route(); } else { location.hash='#/exam/'+id; }
      });
    }
    if(parts[0]==='project'){
      var sv=document.getElementById('saveProj');
      if(sv) sv.addEventListener('click', function(){
        S.proj[P.project.id]={ done: document.getElementById('projDone').checked, link: document.getElementById('projLink').value, at:new Date().toISOString() };
        if(S.proj[P.project.id].done) P.touchStreak();
        P.save(); P.toast('\u0627\u062a\u062d\u0641\u0638 \u2713');
      });
    }
  };

  /* ---------- certificate ---------- */
  P.viewCertificate=function(subId){
    var s=P.subj(subId), us=P.subUnits(subId), done=P.doneIn(subId), n=us.length, pc=n?Math.round(100*done/n):0;
    var complete = n>0 && done===n;
    var h='<a class="backlink" href="#/portfolio">\u2192 \u0645\u0644\u0641 \u0627\u0644\u0625\u0646\u062c\u0627\u0632</a>';
    h+='<div class="card tight"><div class="row"><div class="grow small muted">\u0634\u0647\u0627\u062f\u0629 \u0625\u062a\u0645\u0627\u0645 '+esc(s.name.ar)+'</div><div class="pill">'+done+'/'+n+'</div></div></div>';
    if(!complete){
      var left=n-done;
      h+='<section class="card"><div class="kicker">Certificate</div><h2 style="font-size:17px">\u0627\u0644\u0634\u0647\u0627\u062f\u0629 \u0644\u0633\u0647 \u0645\u0642\u0641\u0648\u0644\u0629</h2>';
      h+='<p class="small muted">\u0627\u0644\u0634\u0647\u0627\u062f\u0629 \u0628\u062a\u062a\u0648\u0644\u0651\u062f \u0628\u0639\u062f \u0625\u0643\u0645\u0627\u0644 \u0643\u0644 \u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0627\u0644\u0645\u0627\u062f\u0629. \u0641\u0627\u0636\u0644 '+left+' \u0645\u062d\u0627\u0636\u0631\u0629 \u0648\u0627\u0646\u062a \u0639\u0644\u0649 '+pc+'%.</p>';
      h+='<div class="progbar"><i style="width:'+pc+'%"></i></div>';
      h+='<a class="btn primary" style="margin-top:12px" href="#/subject/'+subId+'">\u0643\u0645\u0651\u0644 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0627\u062a</a></section>';
      return h;
    }
    h+='<section class="certificate">';
    h+='<div class="cert-inner">';
    h+='<div class="cert-logo">'+P.logoSVG(64)+'</div>';
    h+='<div class="cert-kicker">PHOENIX ACADEMY</div>';
    h+='<h1>Certificate of Completion</h1>';
    h+='<div class="cert-sub">\u0634\u0647\u0627\u062f\u0629 \u0625\u062a\u0645\u0627\u0645</div>';
    h+='<p class="cert-line">This certifies that</p>';
    h+='<div class="cert-name">Mohamed Hamdy Elgalady</div>';
    h+='<p class="cert-line">has completed the course</p>';
    h+='<div class="cert-course">'+esc(s.name.en)+'</div>';
    h+='<div class="cert-meta">'+n+' lectures \u00b7 '+esc(P.fmtDate(P.todayISO()))+'</div>';
    h+='<div class="cert-foot"><span>\u0625\u0639\u062f\u0627\u062f \u062f. \u0645\u062d\u0645\u062f \u062d\u0645\u062f\u064a</span><span>Phoenix Academy</span></div>';
    h+='</div></section>';
    h+='<button class="btn ghost" onclick="window.print()">'+P.ico('print')+' \u0627\u0637\u0628\u0639 / \u062d\u0641\u0638 PDF</button>';
    return h;
  };

  /* ---------- analytics ---------- */
  P.viewAnalytics=function(){
    var evs=((S.events)||[]).filter(function(e){return e.t==='answer';});
    var last20=evs.slice(-20);
    var acc20=last20.length?Math.round(100*last20.filter(function(e){return e.ok;}).length/last20.length):null;
    function accIn(fromD,toD){
      var now=Date.now(), n=0, ok=0;
      evs.forEach(function(e){ var d=(now-new Date(e.at).getTime())/86400000; if(d>=fromD&&d<toD){ n++; if(e.ok) ok++; } });
      return n?Math.round(100*ok/n):null;
    }
    var thisW=accIn(0,7), lastW=accIn(7,14);
    var agg={};
    Object.keys(S.q||{}).forEach(function(k){
      var parts=k.split(':'), unit=parts[0], rest=String(parts[1]||'');
      var idx=parseInt(rest.slice(1),10), q=((P.bank2&&P.bank2[unit])||[])[idx];
      if(!q) return;
      var sec=((P.lectures[unit]||{}).s||{}).en||[];
      var c=q.c||(sec[0]&&sec[0].h)||unit;
      var st=S.q[k]||{}, ok=st.ok||0, bad=st.bad||0;
      if(ok+bad<2) return;
      var a=agg[c]||(agg[c]={c:c,unit:unit,ok:0,bad:0});
      a.ok+=ok; a.bad+=bad;
    });
    var weak=Object.keys(agg).map(function(k){var a=agg[k];a.pc=Math.round(100*a.ok/(a.ok+a.bad));return a;})
      .sort(function(x,y){return x.pc-y.pc||(y.bad-x.bad);}).slice(0,3);
    function ymd(x){ return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2); }
    var days={}, base=new Date(P.todayISO()+'T00:00:00'), i, d;
    for(i=13;i>=0;i--){ d=new Date(base); d.setDate(d.getDate()-i); days[ymd(d)]=0; }
    Object.keys(S.done||{}).forEach(function(id){ var dd=S.done[id]; if(days[dd]!=null) days[dd]++; });
    var dk=Object.keys(days), maxd=1;
    dk.forEach(function(k){ if(days[k]>maxd) maxd=days[k]; });
    var done=Object.keys(S.done||{}).length, tot=P.unitTotal();
    var mas=P.effMastered?P.plan.units.filter(function(u){return P.effMastered(u.id)==='mastered';}).length:0;
    var stale=P.effMastered?P.plan.units.filter(function(u){return P.effMastered(u.id)==='stale';}).length:0;
    var h='<section class="card hero"><div class="kicker">Analytics · التحليلات</div>';
    h+='<h1 class="title">وضعك الحقيقي<span class="ar">مش أرقام تفرح، أرقام تقولك تعمل إيه</span></h1>';
    h+='<button class="btn ghost" onclick="window.print()">'+P.ico('print')+' احفظ كرت التحليلات PDF</button></section>';
    h+='<div class="grid3">';
    h+='<div class="stat"><b>'+(acc20==null?'—':acc20+'%')+'</b><span>دقة آخر ٢٠ سؤال</span></div>';
    h+='<div class="stat"><b>'+mas+'</b><span>متقن دلوقتي (من '+tot+')</span></div>';
    h+='<div class="stat"><b>'+stale+'</b><span>إتقان محتاج مراجعة</span></div>';
    h+='</div>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>أضعف ٣ أفكار</h2><div class="en">Weakest ideas</div></div></div>';
    if(!weak.length) h+='<p class="small muted">محتاج تحل أسئلة أكتر (نفس السؤال مرتين على الأقل) عشان أعرف أضعف أفكارك.</p>';
    weak.forEach(function(w){
      h+='<div class="row" style="align-items:center;margin-bottom:8px"><div class="grow"><b>'+esc(w.c)+'</b><div class="small muted">'+esc((P.lectures[w.unit]&&P.lectures[w.unit].t&&P.lectures[w.unit].t.ar)||w.unit)+' · صح <span class="ratio">'+w.ok+' / '+w.bad+'</span> غلط</div></div>';
      h+='<span class="tag">'+w.pc+'%</span><a class="btn tiny" href="#/lecture/'+encodeURIComponent(w.unit)+'">راجعها</a></div>';
    });
    h+='</section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>منحنى التقدم</h2><div class="en">آخر ١٤ يوم · وحدات خلصتها في اليوم</div></div></div>';
    dk.forEach(function(k){
      var n=days[k], w=Math.round(100*n/maxd);
      h+='<div class="row" style="align-items:center;margin-bottom:4px"><div class="small muted" style="width:64px">'+k.slice(5)+'</div><div style="flex:1;background:rgba(255,255,255,.06);height:10px;border-radius:6px"><i style="display:block;height:10px;border-radius:6px;background:var(--gold);width:'+w+'%"></i></div><div class="small" style="width:24px;text-align:left">'+n+'</div></div>';
    });
    h+='</section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>مقارنة بالأسبوع اللي فات</h2><div class="en">This week vs last week</div></div></div>';
    var diff=(thisW!=null&&lastW!=null)?(thisW-lastW):null;
    h+='<div class="meta"><span class="tag">الأسبوع ده: '+(thisW==null?'—':thisW+'%')+'</span><span class="tag">اللي فات: '+(lastW==null?'—':lastW+'%')+'</span>'+(diff==null?'':'<span class="tag">'+(diff>=0?'+':'')+diff+' نقطة</span>')+'</div>';
    h+='<p class="small muted" style="margin-top:8px">محاضرات مكتملة: '+done+' من '+tot+' · آخر ٢٠ سؤال: '+(acc20==null?'—':acc20+'%')+'</p></section>';
    return h;
  };

  /* ---------- diagnostic test ---------- */
  var DIAG_SUBS=['ielts','chem','phys','lab','ai','gclaude','teaching'];
  var DIAG_N=3;
  function diagSubOf(){
    var m={}; ((P.plan&&P.plan.units)||[]).forEach(function(u){ m[u.id]=u.sub; }); return m;
  }
  function diagPool(){
    var subOf=diagSubOf(), out={};
    DIAG_SUBS.forEach(function(s){ out[s]=[]; });
    Object.keys(P.bank2||{}).forEach(function(lec){
      var s=subOf[lec]; if(DIAG_SUBS.indexOf(s)<0) return;
      (P.bank2[lec]||[]).forEach(function(q,i){
        if(q.t!=='mcq'||!q.o||q.o.length<2) return;
        out[s].push({key:lec+':'+i, lec:lec, q:q.q, o:q.o, a:q.a, x:q.x});
      });
    });
    return out;
  }
  /* three questions per subject, spread across the subject's lectures */
  function diagItems(){
    if(S.diagRun && S.diagRun.at && S.diagRun.items) return S.diagRun.items;
    var pool=diagPool(), items=[];
    DIAG_SUBS.forEach(function(sub){
      var a=pool[sub]||[], seen={}, step=Math.max(1,Math.floor(a.length/DIAG_N)), got=0;
      for(var k=0;k<a.length && got<DIAG_N;k+=step){
        var q=a[k]; if(seen[q.lec]) continue; seen[q.lec]=1; got++;
        items.push({sub:sub, key:q.key, lec:q.lec, q:q.q, o:q.o, a:q.a, x:q.x});
      }
      for(var j=0;j<a.length && got<DIAG_N;j++){ if(seen[a[j].lec]) continue; seen[a[j].lec]=1; got++; items.push({sub:sub,key:a[j].key,lec:a[j].lec,q:a[j].q,o:a[j].o,a:a[j].a,x:a[j].x}); }
    });
    S.diagRun={at:new Date().toISOString(), items:items, ans:{}}; P.save();
    return items;
  }
  P.viewDiagnostic=function(){
    var items=diagItems(), res=S.diag, h='';
    h+='<section class="card hero"><div class="kicker">Diagnostic · اختبار تشخيصي</div>';
    h+='<h1 class="title">ابدأ من مكانك الصح<span class="ar">'+(items.length)+' سؤال من كل المواد — بيقولك تبدأ من أنهي محاضرة</span></h1>';
    h+='<p class="small muted">مش امتحان ودرجته مش بتتحسب في تقدمك. الهدف إنه يحدد أول محاضرة محتاجة شغل في كل مادة.</p>';
    h+='<div class="btnrow"><button class="btn primary" id="diagStart">'+(res?'عيد الاختبار':'يلا نبدأ')+'</button><a class="btn ghost" href="#/exams">الامتحانات</a></div></section>';
    if(res && res.perSub){
      h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>نتيجتك</h2><div class="en">'+esc(P.fmtDate(res.at))+'</div></div></div>';
      DIAG_SUBS.forEach(function(sub){
        var r=res.perSub[sub]; if(!r) return;
        var nm=((P.subjects||[]).filter(function(z){return z.id===sub;})[0]||{name:{ar:sub}}).name.ar;
        h+='<div class="row" dir="rtl" style="align-items:center;justify-content:flex-start;gap:8px;margin-bottom:10px">';
        if(r.startUnit) h+='<a class="btn tiny" style="flex:none" href="#/lecture/'+encodeURIComponent(r.startUnit)+'">ابدأ</a>';
        h+='<div style="flex:1;min-width:0;text-align:right"><b>'+esc(nm)+'</b><div class="small muted">'+r.ok+' من '+r.n+' صح'+(r.startUnit?(' · ابدأ من: '+esc(((P.lectures[r.startUnit]||{}).t||{}).ar||r.startUnit)):' · كل حاجة تمام')+'</div></div>';
        h+='</div>';
      });
      h+='</section>';
    }
    h+='<section class="card" id="diagForm"><div class="sechead"><span class="bar"></span><div><h2>الأسئلة</h2><div class="en">'+items.length+' questions</div></div></div>';
    items.forEach(function(it,i){
      var nm=((P.subjects||[]).filter(function(z){return z.id===it.sub;})[0]||{name:{ar:it.sub}}).name.ar;
      h+='<div class="q" data-diag="'+i+'"><div class="small muted">'+esc(nm)+'</div><div class="qt" dir="auto">'+(i+1)+'. '+esc(it.q)+'</div>';
      it.o.forEach(function(o,j){
        h+='<label class="opt" style="display:block;cursor:pointer"><input type="radio" name="d'+i+'" value="'+j+'"> '+String.fromCharCode(65+j)+'. '+esc(o)+'</label>';
      });
      h+='</div>';
    });
    h+='<button class="btn primary" id="diagSubmit">صحّح الاختبار</button></section>';
    return h;
  };
  P.bindDiagnostic=function(){
    var st=document.getElementById('diagStart');
    if(st) st.addEventListener('click', function(){ S.diagRun=null; P.save(); P.route(); });
    var sb=document.getElementById('diagSubmit');
    if(sb) sb.addEventListener('click', function(){
      var items=diagItems(), perSub={};
      items.forEach(function(it,i){
        var sel=document.querySelector('input[name="d'+i+'"]:checked');
        var j=sel?+sel.value:-1;
        var r=perSub[it.sub]||(perSub[it.sub]={ok:0,n:0,firstMiss:null});
        r.n++;
        if(j===it.a) r.ok++;
        else if(!r.firstMiss) r.firstMiss=it.lec;
      });
      Object.keys(perSub).forEach(function(sub){ perSub[sub].startUnit=perSub[sub].firstMiss||null; delete perSub[sub].firstMiss; });
      S.diag={at:new Date().toISOString(), perSub:perSub}; S.diagRun=null; P.save();
      if(P.toast) P.toast('خلص الاختبار التشخيصي');
      P.route();
    });
  };
})();
