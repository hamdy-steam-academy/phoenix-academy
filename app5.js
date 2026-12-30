/* Phoenix Academy \u2014 exam-board style question bank (types, levels, marks, mark schemes) */
(function(){
  'use strict';
  var P=window.PX, S=P.S, esc=P.esc;
  var LV={recall:'\u062a\u0630\u0643\u0651\u0631', application:'\u062a\u0637\u0628\u064a\u0642', analysis:'\u062a\u062d\u0644\u064a\u0644', evaluation:'\u062a\u0642\u064a\u064a\u0645'};
  var TY={mcq:'\u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0646 \u0645\u062a\u0639\u062f\u062f', short:'\u0625\u062c\u0627\u0628\u0629 \u0642\u0635\u064a\u0631\u0629', calc:'\u062d\u0633\u0627\u0628 \u0645\u062a\u0639\u062f\u062f \u0627\u0644\u062e\u0637\u0648\u0627\u062a', data:'\u062a\u062d\u0644\u064a\u0644 \u0628\u064a\u0627\u0646\u0627\u062a', design:'\u062a\u0635\u0645\u064a\u0645 \u062a\u062c\u0631\u0628\u0629', eval:'\u062a\u0642\u064a\u064a\u0645 \u0648\u062a\u0648\u0633\u0651\u0639'};

  function qlist(id){ return (P.bank2&&P.bank2[id])||[]; }
  function store(id){ if(!S.qb) S.qb={}; if(!S.qb[id]) S.qb[id]={}; return S.qb[id]; }

  function marks(id){
    var list=qlist(id), st=store(id), lv={}, total=0, got=0;
    list.forEach(function(q,i){
      var g=(st[i]&&st[i].g)||0;
      if(!lv[q.lv]) lv[q.lv]={got:0,max:0};
      lv[q.lv].max+=q.m; lv[q.lv].got+=g; total+=q.m; got+=g;
    });
    return {lv:lv, total:total, got:got};
  }
  function mastery(id){
    var m=marks(id), pc=m.total? Math.round(100*m.got/m.total):0;
    var hard=['application','analysis','evaluation'], hardGot=0, hardMax=0;
    hard.forEach(function(k){ if(m.lv[k]){ hardGot+=m.lv[k].got; hardMax+=m.lv[k].max; } });
    var hardPc=hardMax? Math.round(100*hardGot/hardMax):0;
    var label = (pc>=85 && hardPc>=70) ? '\u062e\u0628\u064a\u0631' : (pc>=60 ? '\u0645\u062a\u0648\u0633\u0637' : '\u0645\u0628\u062a\u062f\u0626');
    return {pc:pc, hardPc:hardPc, label:label, m:m};
  }

  P.viewBank=function(id){
    var list=qlist(id), u=(P.plan.units||[]).filter(function(x){return x.id===id;})[0]||{};
    var h='<a class="backlink" href="#/lecture/'+id+'">\u2192 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629</a>';
    if(!list.length) return h+'<div class="card"><p class="muted">\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0644\u0644\u0648\u062d\u062f\u0629 \u062f\u064a \u0644\u0633\u0647 \u0628\u064a\u062a\u0636\u0627\u0641.</p></div>';
    var total=list.reduce(function(a,q){ return a+q.m; },0);
    h+='<section class="card"><div class="kicker">Question bank</div><h1 class="title">\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629<span class="ar">'+esc(u.t?u.t.ar:'')+'</span></h1>';
    h+='<p class="small muted">\u0623\u0633\u0626\u0644\u0629 \u0639\u0644\u0649 \u0646\u0645\u0637 \u0645\u062c\u0627\u0644\u0633 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a (AQA / Edexcel / AP): \u0635\u064a\u0627\u063a\u0629\u060c \u062f\u0631\u062c\u0627\u062a\u060c \u0648mark scheme \u0646\u0642\u0637\u064a. \u0645\u0634 \u0648\u0631\u0642\u0629 \u0631\u0633\u0645\u064a\u0629 \u0645\u0646 \u0623\u064a \u0645\u062c\u0644\u0633.</p>';
    h+='<div class="meta"><span class="tag">'+list.length+' \u0633\u0624\u0627\u0644</span><span class="tag">'+total+' \u062f\u0631\u062c\u0629</span></div></section>';
    h+='<section class="card" id="masteryBox"></section>';
    list.forEach(function(q,i){
      h+='<section class="card qb" data-q="'+i+'"><div class="meta"><span class="tag">'+esc(TY[q.t]||q.t)+'</span><span class="tag">'+esc(LV[q.lv]||q.lv)+'</span><span class="tag">'+q.m+' \u062f\u0631\u062c\u0629</span>'+(q.cw?'<span class="tag">'+esc(q.cw)+'</span>':'')+'</div>';
      h+='<div class="qt" dir="auto">'+(i+1)+'. '+esc(q.q)+'</div>';
      if(q.t==='mcq'){
        q.o.forEach(function(o,j){ h+='<button class="opt" dir="auto" data-i="'+i+'" data-j="'+j+'">'+String.fromCharCode(65+j)+'. '+esc(o)+'</button>'; });
      } else {
        h+='<div class="msbox"><div class="small muted">\u0642\u064a\u0651\u0645 \u0646\u0641\u0633\u0643 \u0645\u0642\u0627\u0628\u0644 \u0627\u0644\u0640mark scheme \u2014 \u0639\u0644\u0651\u0645 \u0643\u0644 \u0646\u0642\u0637\u0629 \u062d\u0642\u0642\u062a\u0647\u0627:</div>';
        q.ms.forEach(function(m,k){ h+='<label class="msline"><input type="checkbox" data-ms="'+i+'" data-k="'+k+'"> '+esc(m)+'</label>'; });
        h+='<div class="small" id="mscore'+i+'"></div></div>';
      }
      h+='<div class="qact"><button class="btn tiny" data-sol="'+i+'">\u0627\u0639\u0631\u0636 \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062c\u064a\u0629</button></div>';
      h+='<div class="hint" id="hint'+i+'"></div><div class="fb" id="fb'+i+'"></div></section>';
    });
    return h;
  };

  function renderMastery(id){
    var box=document.getElementById('masteryBox'); if(!box) return;
    var M=mastery(id), m=M.m;
    var h='<div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0625\u062a\u0642\u0627\u0646</h2><div class="en">Mastery \u2014 by level</div></div></div>';
    h+='<div class="row"><div class="grow"><b>'+M.label+'</b> <span class="muted">\u2014 '+M.pc+'% \u0625\u062c\u0645\u0627\u0644\u064a\u060c \u0648'+M.hardPc+'% \u0641\u064a \u0627\u0644\u062a\u0637\u0628\u064a\u0642/\u0627\u0644\u062a\u062d\u0644\u064a\u0644/\u0627\u0644\u062a\u0642\u064a\u064a\u0645</span></div><div class="pill"><span class="ratio">'+m.got+' / '+m.total+'</span></div></div>';
    h+='<div class="progbar"><i style="width:'+M.pc+'%"></i></div><div class="small muted" style="margin-top:8px">\u0644\u0644\u0648\u0635\u0648\u0644 \u0644\u0645\u0633\u062a\u0648\u0649 \u00ab\u062e\u0628\u064a\u0631\u00bb \u0644\u0627\u0632\u0645 85% \u0625\u062c\u0645\u0627\u0644\u064a \u064870% \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0641\u064a \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0648\u0627\u0644\u062a\u062d\u0644\u064a\u0644 \u0648\u0627\u0644\u062a\u0642\u064a\u064a\u0645.</div>';
    Object.keys(m.lv).forEach(function(k){
      var v=m.lv[k], p=v.max? Math.round(100*v.got/v.max):0;
      h+='<div class="lvrow"><span class="tag">'+esc(LV[k]||k)+'</span><span class="small muted"><span class="ratio">'+v.got+' / '+v.max+'</span></span><div class="progbar"><i style="width:'+p+'%"></i></div></div>';
    });
    box.innerHTML=h;
  }

  var orig=P.afterRender;
  P.afterRender=function(parts){
    if(orig) orig(parts);
    if(parts[0]!=='bank') return;
    var id=parts[1], list=qlist(id); if(!list.length) return;
    var st=store(id);
    function save(){ S.qb[id]=st; P.save(); renderMastery(id); }
    function lockMcq(i){
      var box=document.querySelector('.qb[data-q="'+i+'"]'); if(!box) return;
      var q=list[i], rec=st[i]||{};
      Array.prototype.forEach.call(box.querySelectorAll('.opt'), function(x,j){
        x.disabled=true;
        if(j===q.a) x.classList.add('correct');
        if(j===rec.j && j!==q.a) x.classList.add('wrong');
      });
      var fb=document.getElementById('fb'+i);
      if(fb){ fb.className='fb show '+(rec.g? 'ok':'no'); fb.innerHTML='<b>'+(rec.g? '\u0635\u062d \u2713':'\u0645\u0634 \u0635\u062d')+'</b> \u2014 '+esc(q.x); }
    }
    Object.keys(st).forEach(function(k){
      var i=+k;
      if(list[i] && list[i].t==='mcq') lockMcq(i);
      else if(list[i]){
        (st[i].c||[]).forEach(function(kk){ var el=document.querySelector('[data-ms="'+i+'"][data-k="'+kk+'"]'); if(el) el.checked=true; });
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll('.opt'), function(b){
      b.addEventListener('click', function(){
        var i=+b.getAttribute('data-i'), j=+b.getAttribute('data-j'), q=list[i];
        if(st[i] && st[i].g!=null) return;
        var ok=(j===q.a);
        st[i]={ j:j, g: ok? q.m:0, at:new Date().toISOString() };
        save(); lockMcq(i);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ms]'), function(cb){
      cb.addEventListener('change', function(){
        var i=+cb.getAttribute('data-ms'), k=+cb.getAttribute('data-k'), q=list[i];
        var rec=st[i]||{ c:[], g:0 };
        var arr=rec.c||[]; var pos=arr.indexOf(k);
        if(cb.checked && pos<0) arr.push(k); else if(!cb.checked && pos>-1) arr.splice(pos,1);
        rec.c=arr; rec.g=Math.min(q.m, arr.length); rec.at=new Date().toISOString();
        st[i]=rec; save();
        var sc=document.getElementById('mscore'+i);
        if(sc) sc.innerHTML='<b class="ratio">'+rec.g+' / '+q.m+'</b>';
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-sol]'), function(b){
      b.addEventListener('click', function(){
        var i=+b.getAttribute('data-sol'), q=list[i], el=document.getElementById('hint'+i);
        el.className='hint show sol';
        el.innerHTML='<b>\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062c\u064a\u0629:</b><br>'+esc(q.model||'')+(q.ms? '<br><span class="small muted">'+q.ms.map(function(m){return '\u2022 '+esc(m);}).join('<br>')+'</span>':'');
      });
    });
    renderMastery(id);
  };
})();
