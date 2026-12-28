/* Phoenix Academy LMS — core: state, router, home, course list */
(function(){
  'use strict';
  var P = window.PX, KEY = 'phoenix_v1';
  var DEFAULT = { v:1, start:P.plan.start, done:{}, think:{}, today:{}, ps:{}, exams:{}, proj:{}, streak:{ last:'', n:0 } };
  var S = load();

  function load(){
    try{ var raw = localStorage.getItem(KEY); if(!raw) return JSON.parse(JSON.stringify(DEFAULT));
      var s = JSON.parse(raw); Object.keys(DEFAULT).forEach(function(k){ if(s[k]===undefined) s[k]=JSON.parse(JSON.stringify(DEFAULT[k])); }); return s;
    }catch(e){ return JSON.parse(JSON.stringify(DEFAULT)); }
  }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
  P.S = S; P.save = save;

  var ICONS={
    play:'<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    doc:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5"/></svg>',
    dl:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v10"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>',
    print:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 9V3h10v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 17h10v4H7z"/></svg>',
    fire:'<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M13 2c1 4-2 5 1 8 2 2 3 3 3 6a6 6 0 1 1-12 0c0-4 4-5 5-9 1 2 2 3 3 3-1-3-1-6 0-8z"/></svg>',
    check:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>'
  };
  P.ico=function(n){ return ICONS[n]||''; };

  /* ---------- helpers ---------- */
  function el(id){ return document.getElementById(id); }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function todayISO(){ var d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
  function pad(n){ return (n<10?'0':'')+n; }
  function daysBetween(a,b){ var A=new Date(a+'T00:00:00'), B=new Date(b+'T00:00:00'); return Math.round((B-A)/86400000); }
  function fmtDate(iso){ if(!iso) return ''; var d=new Date(iso.length>10?iso:iso+'T00:00:00');
    try{ return d.toLocaleDateString('ar-SA-u-ca-gregory',{ day:'numeric', month:'long', year:'numeric' }); }catch(e){ return iso; } }
  function lec(id){ return P.lectures[id] || null; }
  function units(){ return P.plan.units; }
  function totalUnits(){ return units().length; }
  function doneCount(){ return units().filter(function(u){ return S.done[u.id]; }).length; }
  function pct(){ return Math.round(100*doneCount()/totalUnits()); }
  function toast(msg){ var t=el('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('show'); },2200); }

  /* ---------- schedule ---------- */
  function planDates(){ /* map unit index -> date, counting study days only */
    var out=[], d=new Date((S.start||P.plan.start)+'T00:00:00'), days=P.plan.studyDays, i=0, guard=0;
    while(i<units().length && guard<800){
      guard++;
      if(days.indexOf(d.getDay())>-1){ out.push({ id:units()[i].id, date:iso(d) }); i++; }
      d.setDate(d.getDate()+1);
    }
    return out;
  }
  function iso(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
  function todayUnit(){
    var t=todayISO(), map=planDates(), hit=null;
    map.forEach(function(x){ if(x.date===t) hit=x; });
    if(hit) return hit;
    // before the start date: day 1
    if(daysBetween(S.start||P.plan.start, t) < 0) return map[0] || null;
    return null; // rest day or past the plan end
  }
  function nextUnit(){
    var u=units().filter(function(x){ return !S.done[x.id]; });
    return u.length? u[0] : null;
  }
  P.todayUnit = todayUnit; P.nextUnit = nextUnit; P.fmtDate=fmtDate; P.todayISO=todayISO; P.esc=esc; P.toast=toast;

  /* ---------- streak ---------- */
  function touchStreak(){
    var t=todayISO();
    if(S.streak.last===t) return;
    if(S.streak.last && daysBetween(S.streak.last,t)===1) S.streak.n=(S.streak.n||0)+1;
    else S.streak.n=1;
    S.streak.last=t; save();
  }
  P.touchStreak=touchStreak;

  /* ---------- badges ---------- */
  P.badges = function(){
    var d=doneCount(), ps=psAvg(), ex=S.exams||{}, n=S.streak.n||0;
    return [
      { id:'b1', ico:'✦', name:'أول محاضرة', on:d>=1 },
      { id:'b5', ico:'✧', name:'٥ محاضرات', on:d>=5 },
      { id:'b10',ico:'❖', name:'١٠ محاضرات', on:d>=10 },
      { id:'b25',ico:'⬥', name:'٢٥ محاضرة', on:d>=25 },
      { id:'b35',ico:'👑', name:'الترم كامل', on:d>=totalUnits() },
      { id:'s3', ico:'🔥', name:'٣ أيام متتابعة', on:n>=3 },
      { id:'s7', ico:'🔥', name:'أسبوع كامل', on:n>=7 },
      { id:'s14',ico:'⚡', name:'أسبوعان', on:n>=14 },
      { id:'p1', ico:'✎', name:'أول Problem Set', on:Object.keys(S.ps||{}).length>=1 },
      { id:'e1', ico:'◎', name:'امتحان الفترة', on:!!(ex.midterm&&ex.midterm.score!=null) },
      { id:'e2', ico:'◎', name:'الامتحان النهائي', on:!!(ex.final&&ex.final.score!=null) },
      { id:'pr', ico:'★', name:'مشروع المرحلة', on:!!(S.proj.proj1&&S.proj.proj1.done) }
    ];
  };
  function psAvg(){
    var k=Object.keys(S.ps||{}); if(!k.length) return null;
    var tot=0, got=0; k.forEach(function(id){ tot+=S.ps[id].total||0; got+=S.ps[id].score||0; });
    return tot? Math.round(100*got/tot) : null;
  }
  P.psAvg = psAvg;

  /* ---------- chrome ---------- */
  function chrome(){
    el('streakN').textContent = S.streak.n||0;
    el('pctN').textContent = pct();
    var route=(location.hash||'#/').replace('#/','').split('/')[0] || 'home';
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar a'), function(a){
      var t=a.getAttribute('data-tab');
      var on = (t===route) || (t==='course' && (route==='lecture'||route==='course')) || (t==='sets' && (route==='sets'||route==='set'));
      a.classList.toggle('on', !!on);
    });
    el('footYear').textContent = new Date().getFullYear();
  }

  /* ---------- views ---------- */
  function viewHome(){
    var tu=todayUnit(), nu=nextUnit(), dc=doneCount(), pc=pct(), avg=psAvg();
    var tuLec = tu ? lec(tu.id) : null;
    var behind = units().filter(function(u){ var m=planDates().filter(function(x){return x.id===u.id;})[0];
      return !S.done[u.id] && m && daysBetween(m.date, todayISO())>0; });
    var h='';
    h+='<section class="card hero">';
    h+='<div class="kicker">'+esc(fmtDate(todayISO()))+'</div>';
    h+='<div class="row">';
    h+='<div class="grow">';
    if(tuLec){
      h+='<div class="small muted">محاضرة اليوم · Lecture '+tuLec.n+'</div>';
      h+='<h1 class="title">'+esc(tuLec.t.en)+'<span class="ar">'+esc(tuLec.t.ar)+'</span></h1>';
    } else if(nu){
      var nl=lec(nu.id);
      h+='<div class="small muted">يوم راحة · خُد نفس وكمّل براحتك</div>';
      h+='<h1 class="title">التالي: '+esc(nl?nl.t.en:nu.t.en)+'<span class="ar">'+esc(nl?nl.t.ar:nu.t.ar)+'</span></h1>';
    } else {
      h+='<h1 class="title">خلصت الترم كله 🎉<span class="ar">كل المحاضرات المتاحة اتعملت</span></h1>';
    }
    h+='</div><div class="ring" style="--p:'+pc+'"><span>'+pc+'%</span></div></div>';
    var target = tu && !S.done[tu.id] ? tu.id : (nu? nu.id : null);
    if(target){
      var L=lec(target)||{};
      h+='<div class="meta"><span class="tag">'+(L.mins||50)+' دقيقة</span><span class="tag">MIT 18.01</span>'+(S.done[target]?'<span class="tag">خلصتها ✓</span>':'')+'</div>';
      h+='<a class="btn primary" target="_blank" rel="noopener" href="'+esc((L.yt)||(units().filter(function(u){return u.id===target;})[0]||{}).yt||'#')+'">▶ احضر المحاضرة</a>';
      h+='<a class="btn" href="#/lecture/'+target+'">📄 الملخص والتدريبات</a>';
    }
    h+='</section>';

    if(behind.length){
      h+='<div class="card tight"><div class="row"><div class="grow"><b>عندك '+behind.length+' محاضرة فايتة</b><div class="small muted">أولها: '+esc((lec(behind[0].id)||behind[0]).t.en)+'</div></div><a class="btn small" href="#/lecture/'+behind[0].id+'">ابدأ</a></div></div>';
    }

    h+='<div class="grid3">';
    h+='<div class="stat"><b>'+dc+'/'+totalUnits()+'</b><span>محاضرات</span></div>';
    h+='<div class="stat"><b>'+(avg==null?'—':avg+'%')+'</b><span>متوسط المسائل</span></div>';
    h+='<div class="stat"><b>'+(S.streak.n||0)+'</b><span>أيام متتابعة</span></div>';
    h+='</div>';

    h+='<section class="card"><div class="row"><div class="grow"><div class="kicker">هذا الأسبوع</div><b>'+esc(P.project.title.ar)+'</b><div class="small muted">'+(S.proj.proj1&&S.proj.proj1.done?'تم التسليم ✓':'المشروع الحالي — rubric من ٢٠ درجة')+'</div></div><a class="btn small" href="#/project">افتح</a></div></section>';

    var week=(function(){ var m=planDates(), t=todayISO(), w=null; m.forEach(function(x){ if(x.date===t) w=x; });
      if(!w) return null; var idx=units().map(function(u){return u.id;}).indexOf(w.id); return idx<0?null:Math.floor(idx/5)+1; })();
    if(week){
      var set=P.sets.filter(function(s){ return s.week===week; })[0];
      if(set){
        var r=S.ps[set.id];
        h+='<section class="card"><div class="row"><div class="grow"><div class="kicker">Problem Set · الأسبوع '+week+'</div><b>'+esc(set.title.ar)+'</b><div class="small muted">'+(r? ('درجتك '+r.score+'/'+r.total+' ('+Math.round(100*r.score/r.total)+'%)') : '٦ أسئلة — نموذج الإجابة بعد التسليم')+'</div></div><a class="btn small" href="#/set/'+set.id+'">'+(r?'راجع':'ابدأ')+'</a></div></section>';
      }
    }

    h+='<section class="card"><div class="kicker">التالي في الخطة</div><ul class="list">';
    var shown=0;
    units().forEach(function(u){ if(shown>=4) return; if(S.done[u.id]) return; shown++;
      var L=lec(u.id)||{};
      h+='<li><span class="num">'+u.n+'</span><div class="grow"><div class="ltitle ltr">'+esc((L.t&&L.t.en)||u.t.en)+'</div><div class="lsub">'+esc((L.t&&L.t.ar)||u.t.ar)+(L.s?'':' · الملخص قريبًا')+'</div></div><a class="btn small ghost" href="#/lecture/'+u.id+'">فتح</a></li>';
    });
    if(!shown) h+='<li class="muted small">كل المحاضرات المتاحة خلصت.</li>';
    h+='</ul></section>';
    return h;
  }

  function viewCourse(){
    var map={}; planDates().forEach(function(x){ map[x.id]=x.date; });
    var h='<div class="kicker">Term 1 · Phase 01</div><h1 class="title">خطة الترم<span class="ar">'+totalUnits()+' محاضرة · '+esc(P.plan.course.ar)+'</span></h1>';
    h+='<div class="card tight"><div class="row"><div class="grow small muted">البداية '+esc(fmtDate(S.start))+'</div><div class="pill">'+doneCount()+'/'+totalUnits()+'</div></div><div class="progbar" style="margin-top:8px"><i style="width:'+pct()+'%"></i></div></div>';
    h+='<section class="card"><ul class="list">';
    units().forEach(function(u){
      var L=lec(u.id)||{}, dn=!!S.done[u.id];
      h+='<li class="'+(dn?'done':'')+'"><span class="num">'+(dn?'✓':u.n)+'</span><div class="grow"><div class="ltitle ltr">'+esc((L.t&&L.t.en)||u.t.en)+'</div><div class="lsub">'+esc((L.t&&L.t.ar)||u.t.ar)+' · '+(map[u.id]?esc(fmtDate(map[u.id])):'')+(L.s?'':' · قريبًا')+'</div></div><a class="btn small ghost" href="#/lecture/'+u.id+'">'+(L.s?'فتح':'معاينة')+'</a></li>';
    });
    h+='</ul></section>';
    return h;
  }

  /* ---------- router ---------- */
  function route(){
    var raw=(location.hash||'#/').replace(/^#/,'');
    var parts=raw.split('/').filter(Boolean);
    var app=el('app'), h='';
    try{
      switch(parts[0]||'home'){
        case 'home': h=viewHome(); break;
        case 'course': h=viewCourse(); break;
        case 'lecture': h=P.viewLecture(parts[1]); break;
        case 'sets': h=P.viewSets(); break;
        case 'set': h=P.viewSet(parts[1]); break;
        case 'exams': h=P.viewExams(); break;
        case 'exam': h=P.viewExam(parts[1]); break;
        case 'portfolio': h=P.viewPortfolio(); break;
        case 'result': h=P.viewResult(parts[1]); break;
        case 'project': h=P.viewProject(); break;
        default: h=viewHome();
      }
    }catch(e){ h='<div class="card">حصل خطأ في العرض: '+esc(e.message)+'</div>'; }
    app.innerHTML=h;
    chrome();
    if(P.afterRender) P.afterRender(parts);
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', route);
  if(document.readyState!=='loading') route();
  P.route=route;
})();
