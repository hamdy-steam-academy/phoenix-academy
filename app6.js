/* Phoenix Academy \u2014 global search + settings (theme, font size, sound) */
(function(){
  'use strict';
  var P=window.PX, S=P.S, esc=P.esc;

  /* ---------- preferences ---------- */
  P.prefs=function(){
    if(!S.prefs) S.prefs={ theme:'dark', fs:16, sound:true };
    return S.prefs;
  };
  P.applyPrefs=function(){
    var p=P.prefs(), r=document.documentElement;
    r.setAttribute('data-theme', p.theme||'dark');
    r.style.fontSize=(p.fs||16)+'px';
    document.body.style.fontSize=(p.fs||16)+'px';
  };

  /* ---------- search index ---------- */
  var idx=null;
  function build(){
    if(idx) return idx;
    idx=[];
    (P.plan.units||[]).forEach(function(u){
      var sj=(P.subjects||[]).filter(function(s){ return s.id===u.sub; })[0]||{name:{}};
      var L=(P.lectures||{})[u.id];
      if(!L) idx.push({ k:'unit', id:u.id, sub:u.sub, t:u.t.en+' '+(u.t.ar||''), label:u.t.ar||u.t.en, sub2:u.t.en, meta:(sj.name&&sj.name.ar)||'' });
      if(L){
        var body=[];
        (L.s&&L.s.en||[]).forEach(function(b){ body.push(b.h+' '+b.p); });
        (L.s&&L.s.ar||[]).forEach(function(b){ body.push(b.h+' '+b.p); });
        (L.defs||[]).forEach(function(d){ body.push(d.t+' '+d.en+' '+(d.ar||'')); });
        idx.push({ k:'lecture', id:u.id, sub:u.sub, t:(body.join(' ')+' '+(L.t.en||'')+' '+(L.t.ar||'')), label:(L.t.ar||L.t.en), sub2:L.t.en, meta:'\u0645\u0644\u062e\u0635 \u0648\u062a\u062f\u0631\u064a\u0628' });
      }
      var B=(P.bank2&&P.bank2[u.id])||[];
      B.forEach(function(q){
        idx.push({ k:'bank', id:u.id, sub:u.sub, t:(q.q+' '+q.c+' '+(q.ms||[]).join(' ')), label:q.c, sub2:q.q.slice(0,90), meta:'\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629' });
      });
      var th=(P.think&&P.think[u.id])||null;
      if(th) idx.push({ k:'think', id:u.id, sub:u.sub, t:(th.en+' '+th.ar), label:(u.t.ar||u.t.en), sub2:th.en.slice(0,90), meta:'\u0633\u0624\u0627\u0644 \u062a\u0641\u0643\u064a\u0631' });
    });
    return idx;
  }
  function search(term){
    var q=String(term||'').trim().toLowerCase();
    if(q.length<2) return [];
    var words=q.split(/\s+/).filter(Boolean);
    var out=[];
    build().forEach(function(it){
      var t=it.t.toLowerCase(), score=0, hitAll=true;
      words.forEach(function(w){ if(t.indexOf(w)<0) hitAll=false; else score+= (it.label.toLowerCase().indexOf(w)>=0?3:1); });
      if(hitAll) out.push({ it:it, score:score });
    });
    out.sort(function(a,b){ return b.score-a.score; });
    var seen={}, seenId={}, uniq=[];
    out.forEach(function(x){
      var it=x.it;
      if(it.k==='lecture'||it.k==='think'||it.k==='unit'){ if(seenId[it.id]) return; seenId[it.id]=1; }
      var key=it.k+'|'+it.id+'|'+it.label; if(seen[key]) return; seen[key]=1; uniq.push(it);
    });
    return uniq.slice(0,40);
  }

  P.viewSearch=function(){
    var h='<a class="backlink" href="#/">\u2192 \u0627\u0644\u0645\u0648\u0627\u062f</a>';
    h+='<section class="card"><div class="kicker">Search</div><h1 class="title">\u0628\u062d\u062b<span class="ar">\u0641\u064a \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0648\u0627\u0644\u0645\u0644\u062e\u0635\u0627\u062a \u0648\u0627\u0644\u0645\u0635\u0637\u0644\u062d\u0627\u062a \u0648\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629</span></h1>';
    h+='<input id="q" class="searchbox" type="search" placeholder="\u0627\u0643\u062a\u0628 \u0643\u0644\u0645\u0629... \u0645\u062b\u0644\u064b\u0627: \u0627\u0644\u0645\u0636\u0627\u0639\u0641 \u0627\u0644\u0645\u0634\u062a\u0631\u0643 \u0623\u0648 stoichiometry" autocomplete="off">';
    h+='<div class="small muted" style="margin-top:8px">\u0628\u062a\u062f\u0648\u0631 \u0641\u064a '+build().length+' \u0645\u062f\u062e\u0644.</div></section>';
    h+='<section id="results"></section>';
    return h;
  };

  P.viewSettings=function(){
    var p=P.prefs();
    var h='<a class="backlink" href="#/">\u2192 \u0627\u0644\u0645\u0648\u0627\u062f</a>';
    h+='<section class="card"><div class="kicker">Settings</div><h1 class="title">\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a<span class="ar">\u0628\u062a\u062a\u062d\u0641\u0638 \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643</span></h1>';
    h+='<div class="setrow"><b>\u0627\u0644\u062b\u064a\u0645</b><div class="segs" data-set="theme"><button class="seg'+(p.theme!=='light'?' on':'')+'" data-v="dark">\u062f\u0627\u0643\u0646</button><button class="seg'+(p.theme==='light'?' on':'')+'" data-v="light">\u0641\u0627\u062a\u062d</button></div></div>';
    h+='<div class="setrow"><b>\u062d\u062c\u0645 \u0627\u0644\u062e\u0637</b><div class="segs" data-set="fs"><button class="seg'+(p.fs<=15?' on':'')+'" data-v="15">\u0635\u063a\u064a\u0631</button><button class="seg'+((p.fs>15&&p.fs<18)?' on':'')+'" data-v="16">\u0639\u0627\u062f\u064a</button><button class="seg'+(p.fs>=18?' on':'')+'" data-v="18">\u0643\u0628\u064a\u0631</button></div></div>';
    h+='<div class="setrow"><b>\u0627\u0644\u0635\u0648\u062a</b><div class="segs" data-set="sound"><button class="seg'+(p.sound?' on':'')+'" data-v="on">\u0645\u0641\u062a\u0648\u062d</button><button class="seg'+(p.sound?'':' on')+'" data-v="off">\u0645\u0642\u0641\u0648\u0644</button></div></div>';
    h+='<p class="small muted" style="margin-top:14px">\u0627\u0644\u0635\u0648\u062a \u062f\u0644\u0648\u0642\u062a\u064a \u0645\u0641\u064a\u0634 \u0623\u0635\u0648\u0627\u062a \u062a\u0634\u063a\u064a\u0644\u0647\u0627 \u0641\u064a \u0627\u0644\u0645\u0646\u0635\u0629\u060c \u0648\u0627\u0644\u0625\u0639\u062f\u0627\u062f \u0645\u062d\u0641\u0648\u0637 \u0644\u0645\u0627 \u062a\u062a\u0636\u0627\u0641.</p>';
    h+='<div class="setrow" style="display:block"><b>روابط سريعة</b><div class="btnrow" style="margin-top:8px"><a class="btn ghost small" href="#/goals">وجهتي</a><a class="btn ghost small" href="#/map">الخريطة</a><a class="btn ghost small" href="#/podcasts">بودكاست</a><a class="btn ghost small" href="#/analytics">التحليلات</a></div></div>';
    h+='</section>';
    return h;
  };

  var orig=P.afterRender;
  P.afterRender=function(parts){
    if(orig) orig(parts);
    if(parts[0]==='search'){
      var box=document.getElementById('q'), res=document.getElementById('results');
      function run(){
        var list=search(box.value), out='';
        if(!box.value.trim()){ res.innerHTML=''; return; }
        if(!list.length){ res.innerHTML='<div class="card"><p class="muted">\u0645\u0641\u064a\u0634 \u0646\u062a\u0627\u0626\u062c.</p></div>'; return; }
        out='<div class="card"><div class="sechead"><span class="bar"></span><div><h2>'+list.length+' \u0646\u062a\u064a\u062c\u0629</h2><div class="en">Results</div></div></div>';
        list.forEach(function(it){
          var href = it.k==='bank' ? '#/bank/'+it.id : (it.k==='unit' ? '#/subject/'+it.sub : '#/lecture/'+it.id);
          out+='<a class="linkbox" href="'+href+'"><b>'+esc(it.label)+'</b><span class="ltr">'+esc(it.sub2||'')+'</span><span class="small muted">'+esc(it.meta)+'</span></a>';
        });
        out+='</div>';
        res.innerHTML=out;
      }
      if(box){ box.addEventListener('input', run); box.focus(); }
    }
    if(parts[0]==='settings'){
      Array.prototype.forEach.call(document.querySelectorAll('.segs'), function(g){
        g.addEventListener('click', function(ev){
          var b=ev.target.closest('.seg'); if(!b) return;
          var key=g.getAttribute('data-set'), v=b.getAttribute('data-v'), p=P.prefs();
          if(key==='theme') p.theme=v;
          if(key==='fs') p.fs=+v;
          if(key==='sound') p.sound=(v==='on');
          P.save(); P.applyPrefs(); P.route();
        });
      });
    }
  };
  P.applyPrefs();
})();
