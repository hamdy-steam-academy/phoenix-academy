/* Phoenix Academy LMS \u2014 core: state, router, subjects, content map */
(function(){
  'use strict';
  var P = window.PX, KEY = 'phoenix_v2';
  var DEFAULT = { v:2, start:P.plan.start, done:{}, think:{}, today:{}, ps:{}, exams:{}, proj:{}, prac:{}, watched:{}, streak:{ last:'', n:0 } };
  var S = load();
  /* stored state can carry test rows from an old session: drop them on load */
  function sanitize(s){
    var changed=false;
    try{
      if(s.think) Object.keys(s.think).forEach(function(k){ var v=String(s.think[k]||''); if(/^\s*TEST_/i.test(v)||/TEST_THINK/i.test(v)){ delete s.think[k]; changed=true; } });
      if(s.thinkRub) Object.keys(s.thinkRub).forEach(function(k){ if(!s.think[k]){ delete s.thinkRub[k]; changed=true; } });
      if(s.proj) Object.keys(s.proj).forEach(function(k){ var r=s.proj[k]||{}; if(/example\.com/i.test(String(r.link||''))){ r.link=''; changed=true; } });
      if(s.ps) Object.keys(s.ps).forEach(function(k){ var r=s.ps[k]||{}; if(/^\s*TEST_/i.test(String(r.note||''))) delete s.ps[k]; });
    }catch(e){}
    try{ if(changed) localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){}
    return s;
  }
  function load(){
    try{ var raw=localStorage.getItem(KEY); if(!raw) return sanitize(JSON.parse(JSON.stringify(DEFAULT)));
      var s=JSON.parse(raw); Object.keys(DEFAULT).forEach(function(k){ if(s[k]===undefined) s[k]=JSON.parse(JSON.stringify(DEFAULT[k])); }); return sanitize(s);
    }catch(e){ return sanitize(JSON.parse(JSON.stringify(DEFAULT))); }
  }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
  P.S=S; P.save=save;

  var ICONS={
    play:'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    dl:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v10"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>',
    print:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 9V3h10v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 17h10v4H7z"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>',
    book:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M8 7h8"/></svg>',
  };
  P.ico=function(n){ return ICONS[n]||''; };

  P.logoSVG=function(size){
    size=size||30;
    return '<svg viewBox="0 0 64 64" width="'+size+'" height="'+size+'" aria-hidden="true">'+
      '<defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">'+
      '<stop offset="0" stop-color="#f3d27a"/><stop offset="1" stop-color="#c9a233"/></linearGradient></defs>'+
      '<path d="M32 4c3 8 1 12 5 16 3 3 5 4 8 6-4 0-7-1-9-3 1 5 4 7 4 12 0 3-2 5-4 7 3-6 1-9-1-12-2 4-1 6-3 9-2-3-1-5-3-9-2 3-4 6-1 12-2-2-4-4-4-7 0-5 3-7 4-12-2 2-5 3-9 3 3-2 5-3 8-6 4-4 2-8 5-16z" fill="url(#pg)"/>'+
      '<path d="M32 44c5 0 9 4 9 8 0 5-4 8-9 8s-9-3-9-8c0-4 4-8 9-8z" fill="none" stroke="url(#pg)" stroke-width="2.5"/>'+
      '<path d="M26 52h12" stroke="url(#pg)" stroke-width="2.5" stroke-linecap="round"/></svg>';
  };


  function el(id){ return document.getElementById(id); }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function pad(n){ return (n<10?'0':'')+n; }
  function todayISO(){ var d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
  function daysBetween(a,b){ return Math.round((new Date(a+'T00:00:00')-new Date(b+'T00:00:00'))/86400000); }
  function fmtDate(iso){ if(!iso) return ''; var d=new Date(iso.length>10?iso:iso+'T00:00:00');
    try{ return d.toLocaleDateString('ar-SA-u-ca-gregory',{day:'numeric',month:'long',year:'numeric'}); }catch(e){ return iso; } }
  function units(){ return P.plan.units; }
  /* single source of truth for "how many units exist" — every counter reads this */
  P.unitTotal = function(){ return (P.plan && P.plan.units) ? P.plan.units.length : 0; };
  function byId(id){ return units().filter(function(u){return u.id===id;})[0]||null; }
  function lec(id){ return P.lectures[id]||null; }
  function isRead(u){ var L=u&&lec(u.id); return !!(L&&L.kind==='read'); }
  function openLabel(u,started){ return isRead(u) ? (started?'\u0643\u0645\u0651\u0644 \u0627\u0644\u062f\u0631\u0633':'\u0627\u0641\u062a\u062d \u0627\u0644\u062f\u0631\u0633') : (started?'\u0643\u0645\u0651\u0644 \u0645\u0646 \u062d\u064a\u062b \u0648\u0642\u0641\u062a':'\u0627\u062d\u0636\u0631 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629'); }
  function title(u){ var L=lec(u.id); return L? L.t : u.t; }
  function subj(id){ return P.subjects.filter(function(s){return s.id===id;})[0]||P.subjects[0]; }
  function subUnits(id){ return units().filter(function(u){ return u.sub===id; }); }
  function doneIn(id){ return subUnits(id).filter(function(u){ return S.done[u.id]; }).length; }
  function mState(id){ if(P.effMastered) return P.effMastered(id); var m=S.unit&&S.unit[id]; return (m&&m.st)||'new'; }
  function masteredIn(id){ return subUnits(id).filter(function(u){ return mState(u.id)==='mastered'; }).length; }
  function isMastered(u){ return mState(u.id)==='mastered'; }
  function pctOf(id){ var n=subUnits(id).length; return n? Math.round(100*masteredIn(id)/n):0; }
  function doneCount(){ return units().filter(function(u){ return S.done[u.id]; }).length; }
  function pct(){ var ms=units().filter(isMastered).length; return Math.round(100*ms/units().length); }
  function nextIn(id){ return subUnits(id).filter(function(u){ return !isMastered(u); })[0]||null; }
  function isLocked(u){ return !!(u.pre && !S.done[u.pre]); }
  function toast(m){ var t=el('toast'); t.textContent=m; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(function(){t.classList.remove('show');},2200); }
  function touchStreak(){ var t=todayISO();
    if(S.streak.last===t) return;
    S.streak.n = (S.streak.last && daysBetween(t,S.streak.last)===1)? (S.streak.n||0)+1 : 1;
    S.streak.last=t; save(); }

  P.units=units; P.byId=byId; P.lec=lec; P.doneCount=doneCount; P.pct=pct; P.subj=subj;
  P.fmtDate=fmtDate; P.todayISO=todayISO; P.esc=esc; P.toast=toast; P.touchStreak=touchStreak;
  P.pctOf=pctOf; P.doneIn=doneIn; P.masteredIn=masteredIn; P.isMastered=isMastered; P.subUnits=subUnits; P.nextIn=nextIn; P.isLocked=isLocked;

  function planDates(){
    var out=[], d=new Date((S.start||P.plan.start)+'T00:00:00'), days=P.plan.studyDays, i=0, guard=0;
    while(i<units().length && guard<1200){ guard++;
      if(days.indexOf(d.getDay())>-1){ out.push({id:units()[i].id, date:iso(d)}); i++; }
      d.setDate(d.getDate()+1); }
    return out;
  }
  function iso(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
  function todayUnit(){ var t=todayISO(), hit=null; planDates().forEach(function(x){ if(x.date===t) hit=x; }); return hit; }
  P.todayUnit=todayUnit; P.planDates=planDates;

  function psAvg(){ var k=Object.keys(S.ps||{}); if(!k.length) return null; var tot=0,got=0;
    k.forEach(function(id){ tot+=S.ps[id].total||0; got+=S.ps[id].score||0; }); return tot? Math.round(100*got/tot):null; }
  P.psAvg=psAvg;

  P.badges=function(){
    var d=doneCount(), n=S.streak.n||0, ex=S.exams||{};
    return [
      {id:'b1',ico:'\u2726',name:'\u0623\u0648\u0644 \u0645\u062d\u0627\u0636\u0631\u0629',on:d>=1},
      {id:'b5',ico:'\u2727',name:'\u0665 \u0645\u062d\u0627\u0636\u0631\u0627\u062a',on:d>=5},
      {id:'b10',ico:'\u2756',name:'\u0661\u0660 \u0645\u062d\u0627\u0636\u0631\u0627\u062a',on:d>=10},
      {id:'b25',ico:'\u2b25',name:'\u0662\u0665 \u0645\u062d\u0627\u0636\u0631\u0629',on:d>=25},
      {id:'bio1',ico:'\u1f9ec',name:'\u0623\u0648\u0644 \u0645\u062d\u0627\u0636\u0631\u0629 \u0623\u062d\u064a\u0627\u0621',on:doneIn('bio')>=1},
      {id:'s3',ico:'\u1f525',name:'\u0663 \u0623\u064a\u0627\u0645 \u0645\u062a\u062a\u0627\u0628\u0639\u0629',on:n>=3},
      {id:'s7',ico:'\u26a1',name:'\u0623\u0633\u0628\u0648\u0639 \u0643\u0627\u0645\u0644',on:n>=7},
      {id:'p1',ico:'\u270e',name:'\u0623\u0648\u0644 Problem Set',on:Object.keys(S.ps||{}).length>=1},
      {id:'e1',ico:'\u25ce',name:'\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u0641\u062a\u0631\u0629',on:!!(ex.midterm&&ex.midterm.score!=null)},
      {id:'e2',ico:'\u25ce',name:'\u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u0646\u0647\u0627\u0626\u064a',on:!!(ex.final&&ex.final.score!=null)},
      {id:'pr',ico:'\u2605',name:'\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0645\u0631\u062d\u0644\u0629',on:!!(S.proj.proj1&&S.proj.proj1.done)},
      {id:'math',ico:'\u2211',name:'\u0623\u0643\u0645\u0644\u062a \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a',on:subUnits('math').length>0 && doneIn('math')===subUnits('math').length}
    ];
  };


  function setTitle(parts){
    var names={session:'\u062c\u0644\u0633\u0629 \u0627\u0644\u064a\u0648\u0645',subjects:'\u0627\u0644\u0645\u0648\u0627\u062f',goals:'\u0648\u062c\u0647\u062a\u064a',home:'\u0627\u0644\u0645\u0648\u0627\u062f',map:'\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0645\u062d\u062a\u0648\u0649',sets:'\u0645\u062c\u0645\u0648\u0639\u0627\u062a \u0627\u0644\u0645\u0633\u0627\u0626\u0644',exams:'\u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a',portfolio:'\u0645\u0644\u0641 \u0627\u0644\u0625\u0646\u062c\u0627\u0632',certificate:'\u0627\u0644\u0634\u0647\u0627\u062f\u0629',project:'\u0627\u0644\u0645\u0634\u0631\u0648\u0639',vault:'\u062e\u0632\u0627\u0646\u0629 \u0627\u0644\u0645\u0639\u0631\u0641\u0629',podcasts:'\u0628\u0648\u062f\u0643\u0627\u0633\u062a',pod:'\u0628\u0648\u062f\u0643\u0627\u0633\u062a',analytics:'\u0627\u0644\u062a\u062d\u0644\u064a\u0644\u0627\u062a',search:'\u0628\u062d\u062b',settings:'\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a'};
    var k=parts[0]||'home', t=names[k];
    if(k==='lecture'){ var L=lec(parts[1]); if(L) t=L.t.en; else if(byId(parts[1])) t=title(byId(parts[1])).en; }
    if(k==='bank'){ var bu=byId(parts[1]); t=bu? ('\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u00b7 '+title(bu).en) : 'Question bank'; }
    if(k==='subject'){ var sj=subj(parts[1]); if(sj) t=sj.name.en; }
    if(k==='set'||k==='exam') t='Assessment';
    if(k==='result'){ var rr=(S.exams||{})[parts[1]]||null, en=(P.examNames||{})[parts[1]]||'';
      t=rr? (parts[1]==='final'?'Final exam':'Midterm exam')+' \u2014 '+rr.score+'/'+rr.total : 'Assessment'; }
    document.title=(t? t+' \u00b7 ':'')+'Phoenix Academy';
    var d=document.querySelector('meta[property="og:title"]');
    if(d) d.setAttribute('content', (t||'Phoenix Academy')+' \u00b7 Phoenix Academy LMS');
  }
  function rememberLast(id){ try{ S.last={ id:id, at:new Date().toISOString() }; P.save&&P.save(); }catch(e){} }

  function chrome(){
    var lm=el('logomark'); if(lm && !lm.innerHTML) lm.innerHTML=P.logoSVG(30);
    el('streakN').textContent=S.streak.n||0;
    var pv=pct(), dc=doneCount(), un=units().length; el('pctN').textContent=(pv===0&&dc>0&&un)?Math.round(100*dc/un):pv;
    var r=(location.hash||'#/').replace('#/','').split('/')[0]||'home';
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar a'),function(a){
      var t=a.getAttribute('data-tab');
      var on = t===r || (t==='home'&&(r==='subject'||r==='lecture') || (t==='courses'&&(r==='syllabus'||r==='gradebook'||r==='week'||r==='ps'||r==='report'||r==='seminar'||r==='viva'||r==='ical'))) || (t==='sets'&&(r==='sets'||r==='set')) || (t==='portfolio'&&(r==='portfolio'||r==='certificate'||r==='project'));
      a.classList.toggle('on',!!on);
      if(on) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    });
    el('footYear').textContent=new Date().getFullYear();
  }

  /* ---------- home: subjects ---------- */
  function viewHome(){ return (P.sessionHome? P.sessionHome() : viewSubjects()); }
  function viewSubjects(){
    var h='';
    h+='<div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0645\u0648\u0627\u062f</h2><div class="en">Subjects \u2014 \u0627\u0628\u062f\u0623 \u0645\u0646 \u0623\u064a \u0645\u0627\u062f\u0629</div></div></div>';
    P.subjects.forEach(function(s){
      var n=subUnits(s.id).length, nx=nextIn(s.id), pc=pctOf(s.id), dn=doneIn(s.id);
      if(!n) return; /* 4C: empty placeholder subjects (e.g. Robotics) are not shown */
      var started=dn>0;
      h+='<section class="card subcard accent-'+esc(s.id)+(s.soon?' soon':'')+'">';
      var si=(P.subjectImgs&&P.subjectImgs[s.id])||null, sc=si&&P.imgcredits?P.imgcredits[si]:null;
      if(si&&sc){ h+='<figure class="subphoto"><img src="img/'+esc(si)+'.webp" width="'+sc.w+'" height="'+sc.h+'" loading="lazy" alt="" title="'+esc(sc.title+' \u00b7 '+sc.author+' \u00b7 '+sc.license)+'"><span class="pcred" title="'+esc(sc.author+' \u00b7 '+sc.license)+'">\u24d8</span></figure>'; }
      h+='<div class="row"><div class="glyph">'+s.glyph+'</div><div class="grow"><div class="ltr sname">'+esc(s.name.en)+'</div><div class="small muted">'+esc(s.name.ar)+' \u00b7 '+n+' \u0645\u062d\u0627\u0636\u0631\u0629</div></div>';
      h+='<div class="pill">'+pc+'%</div></div>';
      h+='<p class="small muted clamp2">'+esc(s.desc.ar)+'</p>';
      h+='<div class="progbar"><i style="width:'+pc+'%"></i></div>';
      if(nx){ h+='<div class="subnext ltr">'+esc(title(nx).ar)+' \u00b7 <span class="muted">'+esc(title(nx).en)+'</span></div>'; }
      else { h+='<div class="subnext muted">'+(n? '\u062e\u0644\u0635\u062a \u0627\u0644\u0645\u0627\u062f\u0629 \u2713' : '\u0627\u0644\u0645\u062d\u062a\u0648\u0649 \u0642\u064a\u062f \u0627\u0644\u0625\u0639\u062f\u0627\u062f')+'</div>'; }
      h+='<div class="btnrow">';
      if(nx){ var lk=nx.yt||(''), lab=P.ico(isRead(nx)?'book':'play')+' '+openLabel(nx,started);
        h+= lk ? '<a class="btn primary" target="_blank" rel="noopener" href="'+esc(lk)+'">'+lab+'</a>'
               : '<a class="btn primary" href="#/lecture/'+esc(nx.id)+'">'+lab+'</a>'; }
      else h+='<span class="btn primary disabled">'+(n?'\u062e\u0644\u0635\u062a':'\u0642\u0631\u064a\u0628\u064b\u0627')+'</span>';
      h+='<a class="btn ghost" href="#/subject/'+s.id+'">'+(n?'\u0643\u0644 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0627\u062a':'\u0627\u0644\u062e\u0631\u064a\u0637\u0629')+'</a>';
      h+='</div>';
      h+='</section>';
    });
    h+='<section class="card"><div class="row"><div class="grow"><div class="kicker">\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0645\u062d\u062a\u0648\u0649</div><b>\u0634\u0648\u0641 \u0627\u0644\u0645\u0646\u0635\u0629 \u0643\u0644\u0647\u0627 \u0641\u064a \u0635\u0641\u062d\u0629 \u0648\u0627\u062d\u062f\u0629</b><div class="small muted">\u0643\u0644 \u0645\u0627\u062f\u0629\u060c \u0641\u0631\u0648\u0639\u0647\u0627\u060c \u0648\u0645\u0633\u0627\u0631\u0647\u0627 \u0645\u0646 \u0623\u0648\u0644\u0647\u0627 \u0644\u0622\u062e\u0631\u0647\u0627</div></div><a class="btn small" href="#/map">\u0627\u0641\u062a\u062d</a></div></section>';
    return h;
  }

  /* ---------- subject page ---------- */
  function viewSubject(id){
    var s=subj(id), us=subUnits(id), nx=nextIn(id), pc=pctOf(id);
    var h='<a class="backlink" href="#/">'+P.ico('arrow')+' \u0627\u0644\u0645\u0648\u0627\u062f</a>';
    var hsi=(P.subjectImgs&&P.subjectImgs[s.id])||null;
    h+='<section class="card hero accent-'+esc(s.id)+(hsi?' hasphoto':'')+'">';
    if(hsi){ h+='<div class="heroimg" style="background-image:url(\'img/'+esc(hsi)+'.webp\')"></div>'; }
    h+='<div class="kicker">'+esc(s.name.en)+'</div><h1 class="title">'+esc(s.name.ar)+'<span class="ar">'+us.length+' \u0645\u062d\u0627\u0636\u0631\u0629 \u00b7 '+pc+'% \u0645\u0643\u062a\u0645\u0644</span></h1>';
    h+='<div class="progbar"><i style="width:'+pc+'%"></i></div>';
    if(nx && !nx.yt) h+='<a class="btn primary" style="margin-top:12px" href="#/lecture/'+esc(nx.id)+'">'+P.ico(isRead(nx)?'book':'play')+' \u0627\u0641\u062a\u062d \u0627\u0644\u062f\u0631\u0633 \u0627\u0644\u062a\u0627\u0644\u064a</a>';
    else if(nx) h+='<a class="btn primary" style="margin-top:12px" target="_blank" rel="noopener" href="'+esc(nx.yt)+'">'+P.ico(isRead(nx)?'book':'play')+' '+(isRead(nx)?'\u0627\u0641\u062a\u062d \u0627\u0644\u062f\u0631\u0633 \u0627\u0644\u062a\u0627\u0644\u064a':'\u0627\u062d\u0636\u0631 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629')+'</a>';
    h+='</section>';
    if(!us.length){ h+='<div class="card"><p class="muted">\u0627\u0644\u0645\u062d\u062a\u0648\u0649 \u0628\u064a\u062a\u0636\u0627\u0641 \u0642\u0631\u064a\u0628\u064b\u0627.</p></div>'; return h; }
    if(s.srcNote){ h+='<section class="card tight"><div class="small muted" style="line-height:1.75">'+esc(s.srcNote.ar)+'</div></section>'; }
    var TR={
      'CrashCourse Chemistry':{id:'cc',ar:'CrashCourse Chemistry',en:'from zero',desc:'\u0627\u0644\u0623\u0633\u0627\u0633 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631: \u0664\u0666 \u062d\u0644\u0642\u0629 \u0642\u0635\u064a\u0631\u0629'},
      'MIT OpenCourseWare \u00b7 5.111':{id:'mit5111',ar:'MIT 5.111 \u0628\u0627\u0644\u0639\u0631\u0628\u064a',en:'advanced',desc:'\u0645\u0633\u0627\u0631 \u0645\u062a\u0642\u062f\u0645 \u2014 \u0663\u0666 \u0645\u062d\u0627\u0636\u0631\u0629'},
      'MIT \u00b7 Chemistry Behind the Magic':{id:'magic',ar:'Chemistry Behind the Magic \u2014 \u0634\u0627\u062e\u0627\u0634\u064a\u0631\u064a',en:'experiments',desc:'\u062a\u062c\u0627\u0631\u0628 \u0645\u0639\u0645\u0644\u064a\u0629 \u0645\u0634\u0631\u0648\u062d\u0629 \u2014 \u0645\u0634\u0627\u0647\u062f\u0629 \u0641\u0642\u0637',badge:'\u062a\u062c\u0627\u0631\u0628',warn:true},
      'Feynman \u00b7 Messenger Lectures at Cornell':{id:'feyn',ar:'\u0641\u0627\u064a\u0646\u0645\u0627\u0646 \u2014 \u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0643\u0648\u0631\u0646\u064a\u0644',en:'classics',desc:'\u0667 \u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0643\u0644\u0627\u0633\u064a\u0643\u064a\u0629'},
      'MIT 22.01':{id:'mit2201',ar:'MIT 22.01 \u2014 \u0627\u0644\u0625\u0634\u0639\u0627\u0639 \u0648\u0627\u0644\u0646\u0648\u0648\u064a',en:'advanced',desc:'\u0645\u0633\u0627\u0631 \u0645\u062a\u0642\u062f\u0645 \u2014 \u0663\u0664 \u0645\u062d\u0627\u0636\u0631\u0629'},
      'CrashCourse Scientific Thinking':{id:'sci',ar:'Scientific Thinking',en:'start here',desc:'\u0668 \u062d\u0644\u0642\u0627\u062a \u0639\u0646 \u0627\u0644\u062a\u0641\u0643\u064a\u0631 \u0627\u0644\u0639\u0644\u0645\u064a'},
      'Rotman Institute \u00b7 University of Toronto':{id:'rotman',ar:'\u0645\u0639\u0647\u062f \u0631\u0648\u062a\u0645\u0627\u0646',en:'lectures',desc:'\u0661\u0662 \u0645\u062d\u0627\u0636\u0631\u0629 \u0645\u062a\u062e\u0635\u0635\u0629'},
      'CrashCourse History of Science':{id:'hs',ar:'History of Science',en:'from the presocratics',desc:'\u0664\u0667 \u062d\u0644\u0642\u0629 \u0641\u064a \u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0639\u0644\u0645'},
      'Professor Dave Explains':{id:'pd',ar:'Professor Dave',en:'core',desc:'\u0627\u0644\u0623\u0633\u0627\u0633 \u0633\u0647\u0644 \u2192 \u0635\u0639\u0628'},
      'Stanford \u00b7 Mathematical Thinking':{id:'stan',ar:'Stanford \u2014 Mathematical Thinking',en:'in parallel',desc:'\u0628\u0627\u0644\u062a\u0648\u0627\u0632\u064a \u0645\u0639 \u0627\u0644\u0623\u0633\u0627\u0633'},
      'Oxford Public Lectures':{id:'ox',ar:'\u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0623\u0648\u0643\u0633\u0641\u0648\u0631\u062f',en:'monthly',desc:'\u0645\u062d\u0627\u0636\u0631\u0629 \u0634\u0647\u0631\u064a\u0629 \u0644\u0644\u0639\u0627\u0645\u0629'},
      '\u0627\u0644\u0623\u0633\u0627\u0633\u064a\u0627\u062a':{id:'ai-basics',ar:'\u0627\u0644\u0623\u0633\u0627\u0633\u064a\u0627\u062a',en:'start here',desc:'\u0643\u0644\u0648\u062f \u0625\u064a\u0647\u060c \u0625\u0632\u0627\u064a \u0628\u064a\u0634\u062a\u063a\u0644\u060c \u0648\u062d\u062f\u0648\u062f\u0647'},
      '\u0627\u0644\u0640Prompting':{id:'ai-prompt',ar:'\u0627\u0644\u0640Prompting',en:'core skill',desc:'\u0627\u0644\u0637\u0644\u0628 \u0648\u0627\u0644\u0633\u064a\u0627\u0642 \u0648\u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u062a\u062d\u0642\u0642'},
      '\u0627\u0644\u0645\u0634\u0627\u0631\u064a\u0639 \u0648\u0627\u0644\u0645\u0644\u0641\u0627\u062a':{id:'ai-files',ar:'\u0627\u0644\u0645\u0634\u0627\u0631\u064a\u0639 \u0648\u0627\u0644\u0645\u0644\u0641\u0627\u062a',en:'workspace',desc:'Projects \u0648\u0627\u0644\u0631\u0641\u0639 \u0648\u0627\u0644\u0640Artifacts'},
      'Skills':{id:'ai-skills',ar:'Skills',en:'the core',desc:'\u0628\u0646\u0627\u0621 \u0645\u0647\u0627\u0631\u0627\u062a \u0645\u0646 \u0627\u0644\u0635\u0641\u0631'},
      '\u0627\u0633\u062a\u062e\u062f\u0627\u0645\u0627\u062a \u0627\u0644\u0645\u0639\u0644\u0645':{id:'ai-uses',ar:'\u0627\u0633\u062a\u062e\u062f\u0627\u0645\u0627\u062a \u0627\u0644\u0645\u0639\u0644\u0645',en:'in class',desc:'\u062a\u062e\u0637\u064a\u0637 \u0648\u062a\u0642\u064a\u064a\u0645 \u0648\u062a\u0648\u0627\u0635\u0644'},
      '\u0627\u0644\u0623\u0645\u0627\u0646 \u0648\u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629':{id:'ai-safety',ar:'\u0627\u0644\u0623\u0645\u0627\u0646 \u0648\u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629',en:'non-negotiable',desc:'\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0637\u0644\u0628\u0629 \u0648\u0627\u0644\u0625\u0641\u0635\u0627\u062d \u0648\u0627\u0644\u062d\u062f\u0648\u062f'},
      'IELTS Writing Task 1':{id:'ielts-w1',ar:'Writing Task 1 \u2014 \u0627\u0644\u0631\u0633\u0627\u0626\u0644',en:'GT letters',desc:'\u0661\u0665\u0660 \u0643\u0644\u0645\u0629 \u00b7 \u0662\u0660 \u062f\u0642\u064a\u0642\u0629'},
      'IELTS Writing Task 2':{id:'ielts-w2',ar:'Writing Task 2 \u2014 \u0627\u0644\u0645\u0642\u0627\u0644',en:'essay',desc:'\u0662\u0665\u0660 \u0643\u0644\u0645\u0629 \u00b7 \u0664\u0660 \u062f\u0642\u064a\u0642\u0629'},
      'IELTS Reading':{id:'ielts-rd',ar:'\u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u2014 General Training',en:'reading',desc:'\u0664\u0660 \u0633\u0624\u0627\u0644 \u00b7 \u0666\u0660 \u062f\u0642\u064a\u0642\u0629'},
      'IELTS Listening':{id:'ielts-ls',ar:'\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0639',en:'listening',desc:'\u0664 \u0623\u0642\u0633\u0627\u0645 \u00b7 \u0664\u0660 \u0633\u0624\u0627\u0644'},
      'IELTS Speaking':{id:'ielts-sp',ar:'\u0627\u0644\u0645\u062d\u0627\u062f\u062b\u0629',en:'speaking',desc:'\u0663 \u0623\u062c\u0632\u0627\u0621 \u00b7 \u0661\u0661\u2013\u0661\u0664 \u062f\u0642\u064a\u0642\u0629'},
      'IELTS Grammar':{id:'ielts-gr',ar:'\u0627\u0644\u0642\u0648\u0627\u0639\u062f \u0627\u0644\u0623\u0633\u0627\u0633\u064a\u0629',en:'grammar essentials',desc:'\u0627\u0644\u0644\u064a \u0628\u064a\u062e\u0633\u0651\u0631\u0643 \u062f\u0631\u062c\u0627\u062a \u0641\u0639\u0644\u064a\u064b\u0627'},
      'IELTS Strategy':{id:'ielts-ex',ar:'\u0627\u0633\u062a\u0631\u0627\u062a\u064a\u062c\u064a\u0629 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646',en:'exam strategy',desc:'band descriptors \u0648\u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0648\u0642\u062a'},
      'Claude 101':{id:'gc-c1',ar:'\u0643\u0644\u0648\u062f \u0645\u0646 \u0627\u0644\u0635\u0641\u0631',en:'Claude 101',desc:'\u0625\u064a\u0647 \u0647\u0648 \u0648\u0625\u0632\u0627\u064a \u062a\u0634\u062a\u063a\u0644 \u0645\u0639\u0627\u0647'},
      'AI Fluency':{id:'gc-fl',ar:'\u0627\u0644\u0637\u0644\u0627\u0642\u0629 \u0641\u064a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a',en:'AI Fluency',desc:'\u0625\u0637\u0627\u0631 \u0664D: \u062a\u0641\u0648\u064a\u0636 \u0648\u0648\u0635\u0641 \u0648\u062a\u0645\u064a\u064a\u0632 \u0648\u0627\u062c\u062a\u0647\u0627\u062f'},
      'Capabilities':{id:'gc-cap',ar:'\u0627\u0644\u0642\u062f\u0631\u0627\u062a \u0648\u0627\u0644\u062d\u062f\u0648\u062f',en:'capabilities & limits',desc:'\u0628\u064a\u0642\u062f\u0631 \u0625\u064a\u0647 \u0648\u0645\u0634 \u0628\u064a\u0642\u062f\u0631'},
      'Context':{id:'gc-ctx',ar:'\u0627\u0644\u0633\u064a\u0627\u0642 \u0627\u0644\u0635\u062d',en:'context',desc:'\u0625\u0632\u0627\u064a \u062a\u062f\u064a \u0643\u0644\u0648\u062f \u0627\u0644\u0645\u0627\u062f\u0629 \u0627\u0644\u0644\u064a \u0645\u062d\u062a\u0627\u062c\u0647\u0627'},
      'Agent skills':{id:'gc-sk',ar:'\u0645\u0647\u0627\u0631\u0627\u062a \u0643\u0644\u0648\u062f',en:'agent skills',desc:'\u062a\u0639\u0644\u0651\u0645\u0647 \u0637\u0631\u064a\u0642\u062a\u0643 \u0645\u0631\u0629 \u0648\u0627\u062d\u062f\u0629'},
      'Claude Cowork':{id:'gc-cw',ar:'\u0643\u0644\u0648\u062f \u0643\u0648\u0648\u0631\u0643',en:'Cowork',desc:'\u0634\u063a\u0644 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0645\u062d\u0627\u062f\u062b\u0629'},
      'Human-agent teams':{id:'gc-tm',ar:'\u0634\u063a\u0644 \u0641\u0631\u064a\u0642 \u0645\u0639 \u0627\u0644\u0648\u0643\u0644\u0627\u0621',en:'teams',desc:'\u0641\u0631\u064a\u0642 \u0641\u064a\u0647 \u0625\u0646\u0633\u0627\u0646 \u0648\u0648\u0643\u064a\u0644'},
      'Students':{id:'gc-st',ar:'\u0644\u0644\u0637\u0644\u0628\u0629',en:'students',desc:'\u0645\u0630\u0627\u0643\u0631\u0629 \u0648\u062a\u0639\u0644\u064a\u0645 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a'},
      'CLIL for science':{id:'tc-clil',ar:'\u062a\u062f\u0631\u064a\u0633 \u0627\u0644\u0633\u0627\u064a\u0646\u0633 \u0628\u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a (CLIL)',en:'backbone',desc:'\u0627\u0644\u0645\u0633\u0627\u0631 \u0627\u0644\u0623\u0633\u0627\u0633\u064a: \u0644\u063a\u0629 \u0627\u0644\u0645\u0627\u062f\u0629 \u0648\u0644\u063a\u0629 \u0627\u0644\u062a\u0641\u0643\u064a\u0631\u060c \u0627\u0644\u0633\u0642\u0627\u0644\u0627\u062a\u060c \u0627\u0644\u0645\u0641\u0631\u062f\u0627\u062a\u060c \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0648\u0627\u0644\u0643\u062a\u0627\u0628\u0629 \u0627\u0644\u0639\u0644\u0645\u064a\u0629\u060c \u0627\u0644\u062a\u0642\u064a\u064a\u0645'},
      'Teaching methods':{id:'tc-meth',ar:'\u0637\u0631\u0642 \u0627\u0644\u062a\u062f\u0631\u064a\u0633 \u0627\u0644\u0639\u0627\u0645\u0629',en:'general methods',desc:'\u0627\u062d\u062a\u064a\u0627\u062c\u0627\u062a \u0627\u0644\u0645\u062a\u0639\u0644\u0645\u060c \u0627\u0644\u0634\u0631\u062d\u060c \u0627\u0644\u062a\u062f\u0631\u064a\u0628\u060c \u0627\u0644\u062a\u0642\u064a\u064a\u0645 \u2014 \u0661\u0660 \u0648\u062d\u062f\u0627\u062a \u0645\u0643\u062a\u0645\u0644\u0629'},
    };
    var groups=[], order=[];
    us.forEach(function(u){
      var key=(u.src&&u.src.series)||'\u0623\u062e\u0631\u0649';
      if(!groups[key]){ groups[key]=[]; order.push(key); }
      groups[key].push(u);
    });
    if(order.length>1){
      h+='<section class="card tight"><div class="small muted" style="margin-bottom:6px">\u0645\u0633\u0627\u0631\u0627\u062a \u0627\u0644\u0645\u0627\u062f\u0629</div><div class="chips">';
      order.forEach(function(k){
        var t=TR[k]||{id:'x',ar:k};
        h+='<a class="chip" href="#track-'+esc(t.id)+'">'+esc(t.ar)+' <b>'+groups[k].length+'</b>'+(t.badge?' <i class="badge">'+esc(t.badge)+'</i>':'')+'</a>';
      });
      h+='</div></section>';
    }
    order.forEach(function(k){
      var t=TR[k]||{id:'x',ar:k,desc:''};
      h+='<section class="card track" id="track-'+esc(t.id)+'">';
      h+='<div class="trackhead"><div class="grow"><div class="kicker">'+esc(t.en||'')+'</div><h2 class="trackname">'+esc(t.ar)+'</h2><div class="small muted">'+esc(t.desc||'')+' \u00b7 '+groups[k].length+' \u0648\u062d\u062f\u0629</div></div>'+(t.badge?'<span class="badge big">'+esc(t.badge)+'</span>':'')+'</div>';
      if(t.warn){ h+='<div class="trackwarn">\u26a0 \u062a\u062d\u0630\u064a\u0631: \u062a\u062c\u0627\u0631\u0628 \u0645\u0639\u0645\u0644\u064a\u0629 \u0628\u0645\u0648\u0627\u062f \u062e\u0637\u0631\u0629 \u2014 \u0645\u0634\u0627\u0647\u062f\u0629 \u0641\u0642\u0637\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062a\u0646\u0641\u064a\u0630 \u0641\u064a \u0627\u0644\u0628\u064a\u062a \u0623\u0648 \u0627\u0644\u0645\u062f\u0631\u0633\u0629 \u0645\u0646 \u063a\u064a\u0631 \u0625\u0634\u0631\u0627\u0641 \u0648\u0645\u0639\u062f\u0627\u062a \u0633\u0644\u0627\u0645\u0629.</div>'; }
      h+='<ul class="list">';
      groups[k].forEach(function(u){
        var dn=!!S.done[u.id], L=lec(u.id);
        h+='<li class="'+(dn?'done':'')+'"><span class="num">'+(dn?'\u2713':esc(u.n))+'</span><div class="grow">';
        h+='<div class="ltitle">'+esc(title(u).ar)+'</div>';
        h+='<div class="lsub ltr">'+esc(title(u).en)+'</div>';
        if(u.src){ h+='<div class="tiny muted">'+esc(u.src.series||'')+(u.src.ep?' \u00b7 #'+esc(u.src.ep):'')+'</div>'; }
        if(u.pre){ var p=byId(u.pre); if(p) h+='<div class="tiny muted">\u0642\u0628\u0644\u0647\u0627: '+esc(title(p).ar)+(S.done[u.pre]?' \u2713':'')+'</div>'; }
        h+='</div><a class="btn small ghost" href="#/lecture/'+u.id+'">'+(L?'\u0641\u062a\u062d':'\u0645\u0639\u0627\u064a\u0646\u0629')+'</a></li>';
      });
      h+='</ul></section>';
    });
    return h;
  }

  /* ---------- content map ---------- */
  function viewMap(){
    var h='<div class="kicker">Content map</div><h1 class="title">\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0645\u062d\u062a\u0648\u0649<span class="ar">\u0643\u0644 \u0645\u0627\u062f\u0629 \u0648\u0645\u0633\u0627\u0631\u0647\u0627 \u0645\u0646 \u0623\u0648\u0644\u0647\u0627 \u0644\u0622\u062e\u0631\u0647\u0627</span></h1>';
    P.subjects.forEach(function(s){
      var us=subUnits(s.id), pc=pctOf(s.id);
      if(!us.length) return; /* a subject with no lectures yet is not shown until it has content */
      h+='<section class="card"><div class="row"><div class="glyph">'+s.glyph+'</div><div class="grow"><b class="ltr">'+esc(s.name.en)+'</b><div class="small muted">'+esc(s.name.ar)+' \u00b7 '+us.length+' \u0645\u062d\u0627\u0636\u0631\u0629 \u00b7 '+pc+'%</div></div><a class="btn small ghost" href="#/subject/'+s.id+'">\u0641\u062a\u062d</a></div>';
      if(!us.length){ h+='<p class="small muted" style="margin-top:8px">\u0627\u0644\u0645\u062d\u062a\u0648\u0649 \u0628\u064a\u062a\u0636\u0627\u0641 \u0642\u0631\u064a\u0628\u064b\u0627.</p>'; }
      else{
        h+='<div class="chain">';
        us.forEach(function(u,i){
          var dn=!!S.done[u.id];
          h+='<a class="node'+(dn?' on':'')+'" href="#/lecture/'+u.id+'"><b>'+esc(u.n)+'</b><span class="ltr">'+esc(title(u).en)+'</span></a>';
          if(i<us.length-1) h+='<i class="link"></i>';
        });
        h+='</div>';
      }
      h+='</section>';
    });
    return h;
  }


  function goalPct(g){
    var subs=g.subs.map(function(id){ return {id:id, pct:pctOf(id), n:subUnits(id).length}; }).filter(function(x){ return x.n>0; });
    if(!subs.length) return {pct:0, subs:[]};
    var sum=0; subs.forEach(function(x){ sum+=x.pct; });
    return { pct:Math.round(sum/subs.length), subs:subs };
  }
  function viewGoals(){
    var h='<div class="kicker">North Star</div><h1 class="title">\u0648\u062c\u0647\u062a\u064a<span class="ar">\u0643\u0644 \u0645\u0627\u062f\u0629 \u0647\u0646\u0627 \u0628\u062a\u062e\u062f\u0645 \u0647\u062f\u0641 \u0645\u0646 \u0627\u0644\u062a\u0644\u0627\u062a\u0629\u060c \u0648\u0643\u0644 \u0647\u062f\u0641 \u0644\u0647 \u062f\u0644\u064a\u0644 \u0645\u0644\u0645\u0648\u0633</span></h1>';
    (P.goals||[]).forEach(function(g,i){
      var gp=goalPct(g);
      h+='<section class="card goalcard accent-'+esc(g.accent||'math')+'">';
      h+='<div class="gnum">\u0647\u062f\u0641 '+(i+1)+' \u0645\u0646 3</div>';
      h+='<h2 class="title" style="font-size:19px;margin:4px 0 2px">'+esc(g.t.ar)+'</h2>';
      h+='<div class="small muted ltr">'+esc(g.t.en)+'</div>';
      h+='<p class="gwhy">'+esc(g.why.ar)+'</p>';
      h+='<div class="gbar"><i style="width:'+gp.pct+'%"></i></div>';
      h+='<div class="gmeta">'+gp.pct+'% \u0645\u0646 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0627\u0644\u0645\u0631\u062a\u0628\u0637\u0629 \u0628\u0627\u0644\u0647\u062f\u0641 \u062f\u0647</div>';
      h+='<div class="tagrow">';
      gp.subs.forEach(function(sx){ h+='<a class="tag" href="#/subject/'+sx.id+'">'+esc(subj(sx.id).name.ar)+' \u00b7 '+sx.pct+'%</a>'; });
      h+='</div>';
      h+='<div class="small" style="margin-top:10px;color:var(--gold2)">\u0627\u0644\u062f\u0644\u064a\u0644</div>';
      h+='<ul class="list tight">'+g.evidence.ar.map(function(e){ return '<li><div class="grow"><div class="small">'+esc(e)+'</div></div></li>'; }).join('')+'</ul>';
      h+='</section>';
    });
    return h;
  }

  function route(){
    var parts=(location.hash||'#/').replace(/^#/,'').split('?')[0].split('/').filter(Boolean);
    var h='';
    try{
      switch(parts[0]||'home'){
        case 'home': h=viewHome(); break;
        case 'subjects': h=viewSubjects(); break;
        case 'session': h=P.viewSession? P.viewSession() : viewSubjects(); break;
        case 'goals': h=viewGoals(); break;
        case 'subject': h=viewSubject(parts[1]); break;
        case 'map': h=viewMap(); break;
        case 'course': h=viewSubject('math'); break;
        case 'plan': h=P.viewCourses? P.viewCourses() : ''; break;
        case 'syllabus': h=P.viewSyllabus? P.viewSyllabus(parts[1]||'ielts') : ''; break;
        case 'courses': h=P.viewCourses? P.viewCourses() : ''; break;
        case 'gradebook': h=P.viewGradebook? P.viewGradebook() : ''; break;
        case 'week': h=P.viewWeek? P.viewWeek() : ''; break;
        case 'ps': h=P.viewPS? P.viewPS(parts[1]||'ielts', parts[2]||'1') : ''; break;
        case 'report': h=P.viewReport? P.viewReport() : ''; break;
        case 'seminar': h=P.viewSeminar? P.viewSeminar(parts[1]||'ielts') : ''; break;
        case 'viva': h=P.viewViva? P.viewViva(parts[1]||'ielts') : ''; break;
        case 'ical': h=P.viewICal? P.viewICal() : ''; break;
        case 'interview': h=P.viewInterview? P.viewInterview() : ''; break;
        case 'iv': h=P.viewIVDay? P.viewIVDay(parts[1]||'1') : ''; break;
        case 'ivbank': h=P.viewIVBank? P.viewIVBank() : ''; break;
        case 'ivfull': h=P.viewIVFull? P.viewIVFull() : ''; break;
        case 'hour': h=P.viewMission? P.viewMission() : viewHome(); break;
        case 'mission': h=P.viewMission? P.viewMission() : viewHome(); break;
        case 'lecture': h=P.viewLecture(parts[1]); break;
        case 'bank': h=P.viewBank? P.viewBank(parts[1]) : ''; break;
        case 'search': h=P.viewSearch? P.viewSearch() : ''; break;
        case 'settings': h=P.viewSettings? P.viewSettings() : ''; break;
        case 'sets': h=P.viewSets(); break;
        case 'set': h=P.viewSet(parts[1]); break;
        case 'exams': h=P.viewExams(); break;
        case 'exam': h=P.viewExam(parts[1]); break;
        case 'result': h=P.viewResult(parts[1]); break;
        case 'portfolio': h=P.viewPortfolio(); break;
        case 'project': h=P.viewProject(); break;
        case 'certificate': h=P.viewCertificate(parts[1]||'math'); break;
        case 'podcasts': h=P.viewPodcasts?P.viewPodcasts():viewHome(); break;
        case 'pod': h=P.viewPod?P.viewPod(''+parts[1]):viewHome(); break;
        case 'vault': h=P.viewVault?P.viewVault():viewHome(); break;
        case 'analytics': h=P.viewAnalytics?P.viewAnalytics():viewHome(); break;
        case 'diagnostic': h=P.viewDiagnostic?P.viewDiagnostic():viewHome(); break;
        default: h='<section class="card hero"><div class="kicker">404</div><h1 class="title">\u0627\u0644\u0635\u0641\u062d\u0629 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f\u0629<span class="ar">\u0627\u0644\u0631\u0627\u0628\u0637 \u062f\u0647 \u0645\u0634 \u062c\u0632\u0621 \u0645\u0646 \u0627\u0644\u0645\u0646\u0635\u0629</span></h1><p class="muted">\u064a\u0645\u0643\u0646 \u0627\u0644\u0644\u064a\u0646\u0643 \u0642\u062f\u064a\u0645 \u0623\u0648 \u0641\u064a\u0647 \u063a\u0644\u0637\u0629 \u0643\u062a\u0627\u0628\u0629.</p><a class="btn primary" href="#/">\u0627\u0631\u062c\u0639 \u0644\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629</a></section>';
      }
    }catch(e){ h='<div class="card">\u062d\u0635\u0644 \u062e\u0637\u0623 \u0641\u064a \u0627\u0644\u0639\u0631\u0636: '+esc(e.message)+'</div>'; }
    var ap=el('app'); ap.className='p-'+((parts[0])||'home'); ap.innerHTML=h; chrome(); setTitle(parts);
    if(parts[0]==='diagnostic' && P.bindDiagnostic) P.bindDiagnostic();
    if(P.afterRender) P.afterRender(parts);
    window.scrollTo(0,0);
  }
  /* Make the PDF button a direct download whenever a PDF is mapped for the lecture. */
  function wrapLecture(){
    if(!P.viewLecture || P.viewLecture.__wrapped) return;
    var orig=P.viewLecture;
    P.viewLecture=function(id){
      var html=orig(id);
      if(P.pdfmap && P.pdfmap[id]){
        html=html.replace(/<button class="btn" onclick="window.print\(\)">[\s\S]*?\u0645\u0644\u062e\u0635 PDF<\/button>/,
          '<a class="btn" href="pdf/'+P.pdfmap[id]+'" download>'+P.ico('dl')+' \u062a\u062d\u0645\u064a\u0644 \u0645\u0644\u062e\u0635 PDF</a>');
      }
      return html;
    };
    P.viewLecture.__wrapped=true;
  }
  window.addEventListener('hashchange',route);
  document.addEventListener('DOMContentLoaded',function(){ wrapLecture(); route(); });
  if(document.readyState!=='loading'){ wrapLecture(); route(); }
  P.route=route;
})();
