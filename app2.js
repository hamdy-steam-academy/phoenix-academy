/* Phoenix Academy LMS — lecture page + problem sets */
(function(){
  'use strict';
  var P=window.PX, S=P.S, esc=P.esc;

  function md(){ return ''; }

  P.viewLecture=function(id){
    var u=P.plan.units.filter(function(x){return x.id===id;})[0];
    var L=P.lectures[id];
    if(!u) return '<div class="card">المحاضرة غير موجودة. <a href="#/course">ارجع للخطة</a></div>';
    if(!L){
      return '<a class="backlink" href="#/course">→ الخطة</a>'+
        '<section class="card"><div class="kicker">Lecture '+u.n+'</div><h1 class="title ltr">'+esc(u.t.en)+'<span class="ar">'+esc(u.t.ar)+'</span></h1>'+
        '<p class="muted">الملخص والتدريبات لسه بتتضاف. المحاضرة متاحة الآن على يوتيوب:</p>'+
        '<a class="btn primary" target="_blank" rel="noopener" href="'+esc(u.yt)+'">▶ احضر المحاضرة</a></section>';
    }
    var done=!!S.done[id], th=(P.think&&P.think[id])||null, tr=(P.try&&P.try[id])||null;
    var h='<a class="backlink" href="#/course">→ الخطة</a>';
    h+='<section class="card hero">';
    h+='<div class="kicker">Lecture '+L.n+' · Mathematics</div>';
    h+='<h1 class="title ltr">'+esc(L.t.en)+'<span class="ar">'+esc(L.t.ar)+'</span></h1>';
    h+='<div class="meta"><span class="tag">'+L.mins+' دقيقة</span><span class="tag">'+(done?'خلصتها ✓':'لسه')+'</span></div>';
    h+='<a class="btn primary" target="_blank" rel="noopener" href="'+esc(L.yt)+'">'+P.ico('play')+' احضر المحاضرة على يوتيوب</a>';
    var pdfp=(P.pdfmap&&P.pdfmap[id])||null;
    h+='<div class="btnrow">'+(pdfp? '<a class="btn" href="'+esc(pdfp)+'" download>'+P.ico('dl')+' تحميل ملخص PDF</a>' : '<button class="btn" onclick="window.print()">'+P.ico('dl')+' حفظ ملخص PDF</button>')+'<button class="btn ghost" onclick="window.print()">'+P.ico('print')+' نسخة طباعة</button></div>';
    h+='</section>';

    /* real photographs */
    var IMG=(P.imgs&&P.imgs[id])||null;
    if(IMG){
      h+='<section class="card photos">';
      h+='<figure class="hero-photo"><img src="'+esc(IMG.hero)+'" width="1200" height="900" alt=""><figcaption>'+esc(P.imgcredits.hall.title)+' · '+esc(P.imgcredits.hall.author)+' · '+esc(P.imgcredits.hall.license)+'</figcaption></figure>';
      h+='<div class="sechead"><span class="bar"></span><div><h2>صور حقيقية</h2><div class="en">one real photograph per idea</div></div></div>';
      h+='<div class="photostrip">';
      IMG.photos.forEach(function(ph){ h+='<figure class="ph"><img src="'+esc(ph.src)+'" width="'+ph.w+'" height="'+ph.h+'" loading="lazy" alt=""><figcaption>'+esc(ph.cap.ar)+'</figcaption></figure>'; });
      h+='</div>';
      h+='<div class="imgcredits"><b>مصادر الصور</b>';
      IMG.photos.forEach(function(ph){ var c=P.imgcredits[ph.k]; h+='<div class="cr-row"><span class="ltr">'+esc(c.title)+'</span> — '+esc(c.author)+' · '+esc(c.license)+' · <a class="ltr" target="_blank" rel="noopener" href="'+esc(c.source)+'">'+esc(c.source.replace('https://',''))+'</a></div>'; });
      h+='</div></section>';
    }

    /* prerequisites chain */
    var uu=u, pre=uu.pre?P.byId(uu.pre):null, us=P.subUnits(uu.sub), idx=us.map(function(x){return x.id;}).indexOf(uu.id), nxt=us[idx+1]||null;
    if(pre||nxt){
      h+='<section class="card tight"><div class="small muted" style="margin-bottom:6px">سلسلة المتطلبات</div>';
      if(pre) h+='<a class="linkbox" href="#/lecture/'+pre.id+'"><b>قبلها · '+esc(pre.t.en)+'</b><span>'+esc(pre.t.ar)+(S.done[pre.id]?' · خلصتها ✓':' · لسه')+'</span></a>';
      if(nxt) h+='<a class="linkbox" href="#/lecture/'+nxt.id+'"><b>بعدها · '+esc(nxt.t.en)+'</b><span>'+esc(nxt.t.ar)+'</span></a>';
      h+='</div></section>';
    }

    /* summary EN */
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Summary</h2><div class="en">English first</div></div></div>';
    h+='<div class="enblock">';
    L.s.en.forEach(function(b){ h+='<div class="sumh">'+esc(b.h)+'</div><p>'+esc(b.p)+'</p>'; });
    h+='</div>';
    h+='</section>';

    /* summary AR */
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>الملخص بالعربي</h2><div class="en">شرح مبسّط، مش ترجمة</div></div></div>';
    L.s.ar.forEach(function(b){ h+='<div class="sumh">'+esc(b.h)+'</div><p>'+esc(b.p)+'</p>'; });
    h+='</section>';

    /* definitions */
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Key definitions</h2><div class="en">أهم التعريفات</div></div></div><table class="deftab">';
    L.defs.forEach(function(d){ h+='<tr><td>'+esc(d.t)+'<span class="ar">'+esc(d.ar)+'</span></td><td class="ltr">'+esc(d.en)+'</td></tr>'; });
    h+='</table></section>';

    /* equations */
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Equations to know</h2><div class="en">المعادلات</div></div></div>';
    L.eqs.forEach(function(e){ h+='<div class="eq">'+esc(e.f)+'<span class="note">'+esc(e.note.ar)+'</span></div>'; });
    h+='</section>';

    /* practice */
    h+='<section class="card" id="practice"><div class="sechead"><span class="bar"></span><div><h2>Practice</h2><div class="en">تدريبات بتصحيح فوري</div></div></div>';
    L.pr.forEach(function(q,i){
      h+='<div class="q" data-q="'+i+'"><div class="qt">'+(i+1)+'. '+esc(q.q)+'</div>';
      q.o.forEach(function(o,j){ h+='<button class="opt" data-i="'+i+'" data-j="'+j+'">'+String.fromCharCode(65+j)+'. '+esc(o)+'</button>'; });
      h+='<div class="fb" id="fb'+i+'"></div></div>';
    });
    h+='</section>';

    /* think */
    if(th){
      h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Think</h2><div class="en">سؤال مفتوح للتفكير</div></div></div>';
      h+='<p class="ltr">'+esc(th.en)+'</p><p class="small muted">'+esc(th.ar)+'</p>';
      h+='<textarea id="think" rows="5" placeholder="اكتب إجابتك هنا... (بتتحفظ على جهازك)">'+esc(S.think[id]||'')+'</textarea>';
      h+='<button class="btn small" id="saveThink" style="margin-top:8px">حفظ الإجابة</button>';
      h+='</section>';
    }

    /* try it yourself */
    if(tr){
      h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Try it yourself</h2><div class="en">جرّب بإيدك — مجاني وبدون تسجيل</div></div></div>';
      tr.links.forEach(function(l){
        var r=P.res[l.r];
        h+='<a class="linkbox" target="_blank" rel="noopener" href="'+esc(r.url)+'"><b>'+esc(r.name)+' ↗</b><span>'+esc(l.task.ar)+'</span></a>';
      });
      h+='<div class="checkline"><input type="checkbox" id="todayTask" '+(S.today[id]?'checked':'')+'><label for="todayTask"><b>تمرين النهاردة</b> — '+esc(tr.today.ar)+'</label></div>';
      h+='</section>';
    }

    /* complete */
    h+='<section class="card"><div class="row"><div class="grow"><b>'+(done?'محاضرة مكتملة':'خلصت المحاضرة؟')+'</b><div class="small muted">'+(done?'مسجّلة بتاريخ '+esc(P.fmtDate(S.done[id])):'سجّلها عشان تتحسب في التقدم والـstreak')+'</div></div>'+
       '<button class="btn '+(done?'ghost':'primary')+' small" id="markDone" data-id="'+id+'">'+(done?'إلغاء':'✓ خلّصت')+'</button></div></section>';
    return h;
  };

  P.afterRender=function(parts){
    var id = parts[0]==='lecture'? parts[1] : null;
    if(id){
      var L=P.lectures[id];
      if(L){
        Array.prototype.forEach.call(document.querySelectorAll('.opt'), function(b){
          b.addEventListener('click', function(){
            var i=+b.getAttribute('data-i'), j=+b.getAttribute('data-j'), q=L.pr[i];
            var box=b.parentNode, fb=box.querySelector('.fb');
            Array.prototype.forEach.call(box.querySelectorAll('.opt'), function(x){ x.classList.remove('correct','wrong'); x.disabled=true; });
            var ok = j===q.a;
            b.classList.add(ok?'correct':'wrong');
            if(!ok) box.querySelectorAll('.opt')[q.a].classList.add('correct');
            fb.className='fb show '+(ok?'ok':'no');
            fb.innerHTML='<b>'+(ok?'صح ✓':'مش صح')+'</b> — '+esc(q.x);
            if(ok) P.touchStreak();
          });
        });
      }
      var md=document.getElementById('markDone');
      if(md) md.addEventListener('click', function(){
        var k=md.getAttribute('data-id');
        if(S.done[k]){ delete S.done[k]; P.toast('اتشالت من المكتمل'); }
        else { S.done[k]=new Date().toISOString(); P.touchStreak(); P.toast('تمام! اتسجلت ✓'); }
        P.save(); P.route();
      });
      var st=document.getElementById('saveThink');
      if(st) st.addEventListener('click', function(){ S.think[id]=document.getElementById('think').value; P.save(); P.toast('الإجابة اتحفظت'); });
      var tt=document.getElementById('todayTask');
      if(tt) tt.addEventListener('change', function(){ S.today[id]=tt.checked; P.save(); if(tt.checked){P.touchStreak(); P.toast('تمرين النهاردة ✓');} });
    }
    if(parts[0]==='set') bindSet(parts[1]);
    if(parts[0]==='exam') P.bindExam&&P.bindExam(parts[1]);
  };

  function pad2(n){ return (n<10?'0':'')+n; }

  /* ---------- problem sets ---------- */
  var ARD='٠١٢٣٤٥٦٧٨٩', FAD='۰۱۲۳۴۵۶۷۸۹';
  function ar2en(t){ return String(t||'').replace(/[٠-٩]/g,function(d){return ARD.indexOf(d);}).replace(/[۰-۹]/g,function(d){return FAD.indexOf(d);}); }
  function gcd(a,b){ while(b){ var t=b; b=a%b; a=t; } return a||1; }
  function norm(s){ return ar2en(s).toLowerCase().replace(/[×∗]/g,'*').replace(/²/g,'^2').replace(/³/g,'^3').replace(/[−–—]/g,'-').replace(/٫/g,'.').replace(/٬/g,'').replace(/\s+/g,''); }
  /* Value form: makes 17/6, 3 5/6 and 3 و5/6 compare equal, and normalises remainders. */
  function val(s){
    var t=ar2en(s).trim().replace(/[−–—]/g,'-').replace(/٫/g,'.').replace(/٬/g,'').replace(/\s+/g,' ');
    var m=t.match(/^(-?\d+)\s*(?:r|باقي|remainder)\s*(-?\d+)$/i);
    if(m) return 'q'+m[1]+'/'+m[2];
    m=t.match(/^(-?\d+)\s*(?:و|and)?\s*(\d+)\s*\/\s*(\d+)$/);
    if(m){ var w=+m[1], n=+m[2], d=+m[3]; if(d){ var g=gcd(Math.abs(w*d+n),Math.abs(d)); return 'f'+((w*d+n)/g)+'/'+(d/g); } }
    m=t.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
    if(m){ var a=+m[1], b=+m[2]; if(b){ var sg=b<0?-1:1, g2=gcd(Math.abs(a),Math.abs(b)); return 'f'+((sg*a)/g2)+'/'+(sg*b/g2); } }
    m=t.match(/^-?\d+(\.\d+)?$/);
    if(m) return 'n'+parseFloat(t);
    return 's'+norm(t);
  }

  P.viewSets=function(){
    var h='<div class="kicker">Problem Sets</div><h1 class="title">مجموعات المسائل<span class="ar">سؤال تسليم + نموذج إجابة + درجة</span></h1>';
    P.sets.forEach(function(s){
      var r=S.ps[s.id];
      h+='<section class="card"><div class="row"><div class="grow"><div class="kicker">Week '+s.week+'</div><b>'+esc(s.title.ar)+'</b><div class="small muted">'+esc(s.title.en)+'</div>'+
        '<div class="small" style="margin-top:6px">'+(r? 'درجتك: <b>'+r.score+'/'+r.total+'</b> ('+Math.round(100*r.score/r.total)+'%)' : s.qs.length+' أسئلة · درجة من '+s.qs.length)+'</div></div>'+
        '<a class="btn small" href="#/set/'+s.id+'">'+(r?'راجع':'ابدأ')+'</a></div></section>';
    });
    return h;
  };

  P.viewSet=function(id){
    var s=P.sets.filter(function(x){return x.id===id;})[0];
    if(!s) return '<div class="card">مجموعة غير موجودة</div>';
    var r=S.ps[id];
    var h='<a class="backlink" href="#/sets">→ كل المجموعات</a>';
    h+='<section class="card"><div class="kicker">Problem Set · Week '+s.week+'</div><h1 class="title">'+esc(s.title.ar)+'<span class="ar ltr">'+esc(s.title.en)+'</span></h1><p class="small muted">'+esc(s.intro.ar)+'</p>';
    if(r) h+='<div class="meta"><span class="tag">الدرجة '+r.score+'/'+r.total+'</span><span class="tag">'+Math.round(100*r.score/r.total)+'%</span><span class="tag">'+esc(P.fmtDate(r.at))+'</span></div>';
    h+='</section>';
    s.qs.forEach(function(q,i){
      var res=r? r.detail[i] : null;
      h+='<section class="card q"><div class="qt">'+(i+1)+'. '+esc(q.q)+'</div>';
      if(!r){
        h+='<input type="text" id="a'+i+'" placeholder="إجابتك...">';
      } else {
        h+='<div class="small ltr">إجابتك: <code>'+esc(r.answers[i]||'—')+'</code> '+(res?'<span class="pill">✓</span>':'<span class="pill gray">✗</span>')+'</div>';
        h+='<div class="fb show '+(res?'ok':'no')+'"><b>نموذج الإجابة:</b> '+esc(q.model)+'</div>';
      }
      h+='</section>';
    });
    if(!r) h+='<button class="btn primary" id="submitSet" data-id="'+id+'">سلّم واحسب الدرجة</button>';
    else h+='<button class="btn ghost" id="redoSet" data-id="'+id+'">حل تاني</button>';
    return h;
  };

  function bindSet(id){
    var s=P.sets.filter(function(x){return x.id===id;})[0]; if(!s) return;
    var sub=document.getElementById('submitSet');
    if(sub) sub.addEventListener('click', function(){
      var answers=[], detail=[], score=0;
      s.qs.forEach(function(q,i){
        var v=(document.getElementById('a'+i)||{}).value||'';
        answers.push(v);
        var ok=q.accept.some(function(a){ return val(a)===val(v) || norm(a)===norm(v); });
        if(ok) score++;
        detail.push(ok);
      });
      S.ps[id]={ score:score, total:s.qs.length, at:new Date().toISOString(), answers:answers, detail:detail };
      P.touchStreak(); P.save(); P.toast('تم التصحيح: '+score+'/'+s.qs.length); P.route();
    });
    var re=document.getElementById('redoSet');
    if(re) re.addEventListener('click', function(){ delete S.ps[id]; P.save(); P.route(); });
  }
})();
