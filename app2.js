/* Phoenix Academy LMS \u2014 lecture page + problem sets */
(function(){
  'use strict';
  var P=window.PX, S=P.S, esc=P.esc;

  function md(){ return ''; }

  function planHref(u) {
    var sub = u && u.sub ? u.sub : '';
    if (sub && P.courseOf && P.courseOf(sub)) return '#/syllabus/' + sub;
    return '#/courses';
  }
  P.viewLecture=function(id){
    var u=P.plan.units.filter(function(x){return x.id===id;})[0];
    var L=P.lectures[id];
    if(!u) return '<div class="card">\u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629 \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f\u0629. <a href="#/course">\u0627\u0631\u062c\u0639 \u0644\u0644\u062e\u0637\u0629</a></div>';
    if(!L){
      return '<a class="backlink" href="'+planHref(u)+'">\u2192 \u0627\u0644\u062e\u0637\u0629</a>'+
        '<section class="card"><div class="kicker">Lecture '+u.n+'</div><h1 class="title ltr">'+esc(u.t.en)+'<span class="ar">'+esc(u.t.ar)+'</span></h1>'+
        '<p class="muted">\u0627\u0644\u0645\u0644\u062e\u0635 \u0648\u0627\u0644\u062a\u062f\u0631\u064a\u0628\u0627\u062a \u0644\u0633\u0647 \u0628\u062a\u062a\u0636\u0627\u0641. \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629 \u0645\u062a\u0627\u062d\u0629 \u0627\u0644\u0622\u0646 \u0639\u0644\u0649 \u064a\u0648\u062a\u064a\u0648\u0628:</p>'+
        '<a class="btn primary" target="_blank" rel="noopener" href="'+esc(u.yt)+'">\u25b6 \u0627\u062d\u0636\u0631 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629</a>'+
        '<div class="small muted" style="margin-top:10px">\u0627\u0644\u0645\u0644\u062e\u0635 \u0648\u0627\u0644\u062a\u062f\u0631\u064a\u0628 \u0648\u0627\u0644\u0640PDF \u0644\u0633\u0647 \u0645\u0634 \u0645\u062a\u0627\u062d\u064a\u0646 \u0644\u0644\u0645\u062d\u0627\u0636\u0631\u0629 \u062f\u064a.</div></section>'+
        (function(){ var th=(P.think&&P.think[id])||null, tr=(P.try&&P.try[id])||null, x='';
          if(th){ x+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Think</h2><div class="en">\u0633\u0624\u0627\u0644 \u0645\u0641\u062a\u0648\u062d \u0644\u0644\u062a\u0641\u0643\u064a\u0631</div></div></div><p class="ltr">'+esc(th.en)+'</p><p class="small muted">'+esc(th.ar)+'</p></section>'; }
          if(tr){ x+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Try it yourself</h2><div class="en">\u062c\u0631\u0651\u0628 \u0628\u0625\u064a\u062f\u0643</div></div></div>';
            tr.links.forEach(function(l){ var r=P.res[l.r]; x+='<a class="linkbox" target="_blank" rel="noopener" href="'+esc(r.url)+'"><b>'+esc(r.name)+' \u2197</b><span>'+esc(l.task.ar)+'</span></a>'; });
            x+='<div class="checkline"><input type="checkbox" id="todayTask" '+(S.today[id]?'checked':'')+'><label for="todayTask"><b>\u062a\u0645\u0631\u064a\u0646 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629</b> \u2014 '+esc(tr.today.ar)+'</label></div></section>'; }
          return x; })();
    }
    var done=!!S.done[id], th=(P.think&&P.think[id])||null, tr=(P.try&&P.try[id])||null;
    var h='<a class="backlink" href="'+planHref(u)+'">\u2192 \u0627\u0644\u062e\u0637\u0629</a>';
    h+='<section class="card hero">';
    h+='<div class="kicker">Lecture '+L.n+' \u00b7 '+esc((P.subjects.filter(function(x){return x.id===u.sub;})[0]||{name:{en:""}}).name.en)+'</div>';
    h+='<h1 class="title ltr">'+esc(L.t.en)+'<span class="ar">'+esc(L.t.ar)+'</span></h1>';
    h+='<div class="meta"><span class="tag">'+L.mins+' \u062f\u0642\u064a\u0642\u0629</span><span class="tag">'+(done?'\u062e\u0644\u0635\u062a\u0647\u0627 \u2713':'\u0644\u0633\u0647')+'</span></div>';
    var pdfp=(P.pdfmap&&P.pdfmap[id])||null;
    h+='<div class="btnrow">';
    var yid=(function(u){ var m=String(u||'').match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/); return m?m[1]:''; })(L.yt);
    if(yid){
      h+='<div class="vidwrap" style="margin:10px 0"><iframe src="https://www.youtube-nocookie.com/embed/'+yid+'?rel=0" title="" allowfullscreen loading="lazy" style="width:100%;aspect-ratio:16/9;border:0;border-radius:12px"></iframe></div>';
    }
    h+='<a class="btn primary" target="_blank" rel="noopener" href="'+esc(L.yt)+'">'+P.ico(L.kind==='read'?'book':'play')+' '+(L.kind==='read'?'\u0627\u0641\u062a\u062d \u0627\u0644\u062f\u0631\u0633':'\u0627\u062d\u0636\u0631 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629')+'</a>';
    h+=(pdfp? '<a class="btn" href="pdf/'+esc(pdfp)+'" download>'+P.ico('dl')+' \u062d\u0645\u0651\u0644 PDF \u0627\u0644\u0645\u0644\u062e\u0635</a>' : '<button class="btn" onclick="window.print()">'+P.ico('dl')+' \u062d\u0641\u0638 \u0645\u0644\u062e\u0635 PDF</button>');
    if(P.bank2&&P.bank2[id]) h+='<a class="btn ghost" href="#/bank/'+id+'">\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629</a>';
    h+='<button class="btn ghost" onclick="window.print()">'+P.ico('print')+' \u0646\u0633\u062e\u0629 \u0637\u0628\u0627\u0639\u0629</button></div>';
    h+='</section>';

    if(L.warn){
      h+='<section class="card warn"><div class="warnhead">\u26a0 \u062a\u062d\u0630\u064a\u0631 \u0633\u0644\u0627\u0645\u0629</div>'+
         '<div class="small ltr">'+esc(L.warn.en)+'</div>'+
         '<div class="small">'+esc(L.warn.ar)+'</div></section>';
    }

    /* real photographs */
    var IMG=(P.imgs&&P.imgs[id])||null;
    if(IMG){
      h+='<section class="card photos">';
      h+='<figure class="hero-photo"><img src="'+esc(IMG.hero)+'" width="1200" height="900" alt=""><figcaption>'+esc(P.imgcredits.hall.title)+' \u00b7 '+esc(P.imgcredits.hall.author)+' \u00b7 '+esc(P.imgcredits.hall.license)+'</figcaption></figure>';
      h+='<div class="sechead"><span class="bar"></span><div><h2>\u0635\u0648\u0631 \u062d\u0642\u064a\u0642\u064a\u0629</h2><div class="en">one real photograph per idea</div></div></div>';
      h+='<div class="photostrip">';
      IMG.photos.forEach(function(ph){ h+='<figure class="ph"><img src="'+esc(ph.src)+'" width="'+ph.w+'" height="'+ph.h+'" loading="lazy" alt=""><figcaption>'+esc(ph.cap.ar)+'</figcaption></figure>'; });
      h+='</div>';
      h+='<div class="imgcredits"><b>\u0645\u0635\u0627\u062f\u0631 \u0627\u0644\u0635\u0648\u0631</b>';
      IMG.photos.forEach(function(ph){ var c=P.imgcredits[ph.k]; h+='<div class="cr-row"><span class="ltr">'+esc(c.title)+'</span> \u2014 '+esc(c.author)+' \u00b7 '+esc(c.license)+' \u00b7 <a class="ltr" target="_blank" rel="noopener" href="'+esc(c.source)+'">'+esc(c.source.replace('https://',''))+'</a></div>'; });
      h+='</div></section>';
    }

    /* prerequisites chain */
    var uu=u, pre=uu.pre?P.byId(uu.pre):null, us=P.subUnits(uu.sub), idx=us.map(function(x){return x.id;}).indexOf(uu.id), nxt=null;
    (function(){ /* next = same track first, then the next track in the subject (matrix order is not track order) */
      var track=uu.track||'', same=[], tracks=[], i;
      for(i=0;i<us.length;i++){ var tk=us[i].track||''; if(tracks.indexOf(tk)<0) tracks.push(tk); }
      var ti=tracks.indexOf(track);
      for(i=idx+1;i<us.length;i++){ if((us[i].track||'')===track){ nxt=us[i]; break; } }
      if(!nxt && ti>=0){
        for(var t=ti+1;t<tracks.length && !nxt;t++){
          for(i=0;i<us.length;i++){ if((us[i].track||'')===tracks[t]){ nxt=us[i]; break; } }
        }
      }
      if(!nxt){ for(i=idx+1;i<us.length;i++){ nxt=us[i]; break; } }
    })();
    if(pre||nxt){
      h+='<section class="card tight"><div class="small muted" style="margin-bottom:6px">\u0633\u0644\u0633\u0644\u0629 \u0627\u0644\u0645\u062a\u0637\u0644\u0628\u0627\u062a</div>';
      if(pre) h+='<a class="linkbox" href="#/lecture/'+pre.id+'"><b>\u0642\u0628\u0644\u0647\u0627 \u00b7 '+esc(pre.t.en)+'</b><span>'+esc(pre.t.ar)+(S.done[pre.id]?' \u00b7 \u062e\u0644\u0635\u062a\u0647\u0627 \u2713':' \u00b7 \u0644\u0633\u0647')+'</span></a>';
      if(nxt) h+='<a class="linkbox" href="#/lecture/'+nxt.id+'"><b>\u0628\u0639\u062f\u0647\u0627 \u00b7 '+esc(nxt.t.en)+'</b><span>'+esc(nxt.t.ar)+'</span></a>';
      h+='</div></section>';
    }

    /* summary EN */
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Summary</h2><div class="en">English first</div></div></div>';
    h+='<div class="enblock">';
    L.s.en.forEach(function(b){ h+='<div class="sumh">'+esc(b.h)+'</div><p>'+esc(b.p)+'</p>'; });
    h+='</div>';
    h+='</section>';

    /* summary AR */
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0645\u0644\u062e\u0635 \u0628\u0627\u0644\u0639\u0631\u0628\u064a</h2><div class="en">\u0634\u0631\u062d \u0645\u0628\u0633\u0651\u0637\u060c \u0645\u0634 \u062a\u0631\u062c\u0645\u0629</div></div></div>';
    L.s.ar.forEach(function(b){ h+='<div class="sumh">'+esc(b.h)+'</div><p>'+esc(b.p)+'</p>'; });
    h+='</section>';

    /* definitions */
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Key definitions</h2><div class="en">\u0623\u0647\u0645 \u0627\u0644\u062a\u0639\u0631\u064a\u0641\u0627\u062a</div></div></div><table class="deftab">';
    L.defs.forEach(function(d){ h+='<tr><td>'+esc(d.t)+'<span class="ar">'+esc(d.ar)+'</span></td><td class="ltr">'+esc(d.en)+'</td></tr>'; });
    h+='</table></section>';

    /* equations */
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Equations to know</h2><div class="en">\u0627\u0644\u0645\u0639\u0627\u062f\u0644\u0627\u062a</div></div></div>';
    L.eqs.forEach(function(e){ h+='<div class="eq">'+esc(e.f)+'<span class="note">'+esc(e.note.ar)+'</span></div>'; });
    h+='</section>';

    /* practice */
    h+='<section class="card" id="practice"><div class="sechead"><span class="bar"></span><div><h2>Practice</h2><div class="en">\u062a\u062f\u0631\u064a\u0628\u0627\u062a \u0628\u062a\u0635\u062d\u064a\u062d \u0641\u0648\u0631\u064a</div></div></div>';
    L.pr.forEach(function(q,i){
      h+='<div class="q" data-q="'+i+'"><div class="qt" dir="auto">'+(i+1)+'. '+esc(q.q)+'</div>';
      q.o.forEach(function(o,j){ h+='<button class="opt" dir="auto" data-i="'+i+'" data-j="'+j+'">'+String.fromCharCode(65+j)+'. '+esc(o)+'</button>'; });
      h+='<div class="qact">'+(q.h?'<button class="btn tiny" data-hint="'+i+'">\u062a\u0644\u0645\u064a\u062d</button>':'')+'<button class="btn tiny" data-sol="'+i+'">\u0627\u0639\u0631\u0636 \u0627\u0644\u062d\u0644</button></div>';
      h+='<div class="hint" id="hint'+i+'"></div><div class="fb" id="fb'+i+'"></div></div>';
    });
    h+='<div class="pracscore" id="pracScore"></div>';
    h+='</section>';

    /* think */
    if(th){
      h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Think</h2><div class="en">\u0633\u0624\u0627\u0644 \u0645\u0641\u062a\u0648\u062d \u0644\u0644\u062a\u0641\u0643\u064a\u0631</div></div></div>';
      h+='<p class="ltr">'+esc(th.en)+'</p><p class="small muted">'+esc(th.ar)+'</p>';
      h+='<textarea id="think" rows="5" placeholder="\u0627\u0643\u062a\u0628 \u0625\u062c\u0627\u0628\u062a\u0643 \u0647\u0646\u0627... (\u0628\u062a\u062a\u062d\u0641\u0638 \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643)">'+esc(S.think[id]||'')+'</textarea>';
      h+='<button class="btn small" id="saveThink" style="margin-top:8px">\u062d\u0641\u0638 \u0627\u0644\u0625\u062c\u0627\u0628\u0629</button>';
      h+='</section>';
    }

    /* try it yourself */
    if(tr){
      h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Try it yourself</h2><div class="en">'+((tr&&tr.needAccount)?'\u062c\u0631\u0651\u0628 \u0628\u0625\u064a\u062f\u0643 \u2014 \u0645\u062c\u0627\u0646\u064a\u060c \u0648\u064a\u062d\u062a\u0627\u062c \u062d\u0633\u0627\u0628 \u0645\u062c\u0627\u0646\u064a \u0639\u0644\u0649 Claude':'\u062c\u0631\u0651\u0628 \u0628\u0625\u064a\u062f\u0643 \u2014 \u0645\u062c\u0627\u0646\u064a \u0648\u0628\u062f\u0648\u0646 \u062a\u0633\u062c\u064a\u0644')+'</div></div></div>';
      tr.links.forEach(function(l){
        var r=P.res[l.r];
        h+='<a class="linkbox" target="_blank" rel="noopener" href="'+esc(r.url)+'"><b>'+esc(r.name)+' \u2197</b><span>'+esc(l.task.ar)+'</span></a>';
      });
      h+='<div class="checkline"><input type="checkbox" id="todayTask" '+(S.today[id]?'checked':'')+'><label for="todayTask"><b>\u062a\u0645\u0631\u064a\u0646 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629</b> \u2014 '+esc(tr.today.ar)+'</label></div>';
      h+='</section>';
    }


    /* reference text for the subject: every lecture has a real place to read the topic */
    var RD=(P.reading&&P.reading[u.sub])||null;
    if(RD && RD.length){
      h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>القراءة</h2><div class="en">reference text for this course</div></div></div>';
      h+='<p class="small muted">اقرأ الموضوع في المصدر المرجعي للمادة. الفصول مرتّبة في الفهرس، وابحث عن عنوان المحاضرة.</p>';
      RD.forEach(function(r){
        h+='<a class="linkbox" target="_blank" rel="noopener" href="'+esc(r.u)+'"><b>'+esc(r.n)+' \u2197</b><span>'+(r.w==='free'?'مجاني ومفتوح':'')+'</span></a>';
      });
      h+='</section>';
    }

    /* sources + availability */
    if(L.sources && L.sources.length){
      var AV={'free':'\u0645\u062c\u0627\u0646\u064a \u0644\u0644\u062c\u0645\u064a\u0639','paid':'\u062e\u0637\u0637 \u0645\u062f\u0641\u0648\u0639\u0629','us':'\u0623\u0645\u0631\u064a\u0643\u0627 \u0641\u0642\u0637'};
      h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0645\u0635\u062f\u0631</h2><div class="en">source &middot; \u0645\u062a\u0627\u062d \u0644\u0645\u064a\u0646</div></div></div>';
      L.sources.forEach(function(s){
        h+='<a class="linkbox" target="_blank" rel="noopener" href="'+esc(s.u)+'"><b>'+esc(s.t)+' \u2197</b><span>\u0645\u062a\u0627\u062d \u0644\u0645\u064a\u0646: '+esc(AV[s.avail]||s.avail)+' \u2014 Anthropic</span></a>';
      });
      h+='</section>';
    }

    /* complete */
    h+='<section class="card"><div class="row"><div class="grow"><b>'+(done?'\u0645\u062d\u0627\u0636\u0631\u0629 \u0645\u0643\u062a\u0645\u0644\u0629':'\u062e\u0644\u0635\u062a \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629\u061f')+'</b><div class="small muted">'+(done?'\u0645\u0633\u062c\u0651\u0644\u0629 \u0628\u062a\u0627\u0631\u064a\u062e '+esc(P.fmtDate(S.done[id])):'\u0633\u062c\u0651\u0644\u0647\u0627 \u0639\u0634\u0627\u0646 \u062a\u062a\u062d\u0633\u0628 \u0641\u064a \u0627\u0644\u062a\u0642\u062f\u0645 \u0648\u0627\u0644\u0640streak')+'</div></div>'+
       '<button class="btn '+(done?'ghost':'primary')+' small" id="markDone" data-id="'+id+'">'+(done?'\u0625\u0644\u063a\u0627\u0621':'\u2713 \u062e\u0644\u0651\u0635\u062a')+'</button></div></section>';
    return h;
  };

  P.afterRender=function(parts){
    var id = parts[0]==='lecture'? parts[1] : null;
    if(id){
      var L=P.lectures[id];
      if(L){
        var prac=S.prac[id]||(S.prac[id]={c:0,t:L.pr.length,ans:{},at:null});
        prac.t=L.pr.length;
        function pracRender(){
          var el=document.getElementById('pracScore'); if(!el) return;
          var n=Object.keys(prac.ans).length;
          el.className='pracscore show';
          el.innerHTML='<b>\u062f\u0631\u062c\u062a\u0643 \u0641\u064a \u0627\u0644\u062a\u062f\u0631\u064a\u0628: <span class="ratio">'+prac.c+' / '+prac.t+'</span></b>'+(n<prac.t?' <span class="muted">('+n+' \u0645\u0646 '+prac.t+')</span>':' <span class="ok">\u2014 \u062e\u0644\u0635\u062a \u2713</span>');
        }
        function lockQ(i, chosen){
          var box=document.querySelector('.q[data-q="'+i+'"]'); if(!box) return;
          var q=L.pr[i], fb=box.querySelector('.fb');
          Array.prototype.forEach.call(box.querySelectorAll('.opt'), function(x,j){ x.disabled=true; if(j===q.a) x.classList.add('correct'); if(j===chosen && chosen!==q.a) x.classList.add('wrong'); });
          fb.className='fb show '+((chosen===q.a)?'ok':'no');
          fb.innerHTML='<b>'+((chosen===q.a)?'\u0635\u062d \u2713':'\u0645\u0634 \u0635\u062d')+'</b> \u2014 '+esc(q.x);
        }
        Object.keys(prac.ans).forEach(function(k){ lockQ(+k, prac.ans[k]); });
        Array.prototype.forEach.call(document.querySelectorAll('.opt'), function(b){
          var i0=+b.getAttribute('data-i');
          if(prac.ans[i0]!=null){ b.disabled=true; return; }
          b.addEventListener('click', function(){
            var i=+b.getAttribute('data-i'), j=+b.getAttribute('data-j'), q=L.pr[i];
            if(prac.ans[i]!=null) return;
            prac.ans[i]=j;
            if(j===q.a){ prac.c++; P.touchStreak(); }
            prac.at=new Date().toISOString();
            S.prac[id]=prac; P.save();
            lockQ(i,j); pracRender();
          });
        });
        Array.prototype.forEach.call(document.querySelectorAll('[data-hint]'), function(b){
          b.addEventListener('click', function(){
            var i=+b.getAttribute('data-hint'), q=L.pr[i], el=document.getElementById('hint'+i);
            el.className='hint show';
            el.textContent=q.h ? ('\u062a\u0644\u0645\u064a\u062d: \u0634\u0648\u0641 \u0642\u0633\u0645 \u00ab'+q.h+'\u00bb \u0641\u064a \u0627\u0644\u0645\u0644\u062e\u0635 \u0641\u0648\u0642\u060c \u0648\u0642\u0627\u0631\u0646\u0647 \u0628\u0627\u0644\u0633\u0624\u0627\u0644.')
              : ('\u062a\u0644\u0645\u064a\u062d: \u0627\u0642\u0631\u0623 \u0627\u0644\u0634\u0631\u0637 \u0641\u064a \u0627\u0644\u0633\u0624\u0627\u0644 \u062a\u0627\u0646\u064a\u060c \u0648\u0627\u0633\u062a\u0628\u0639\u062f \u0643\u0644 \u062e\u064a\u0627\u0631 \u0628\u064a\u062e\u0627\u0644\u0641\u0647 \u0642\u0628\u0644 \u0645\u0627 \u062a\u062e\u062a\u0627\u0631. \u0627\u0644\u062d\u0644 \u0627\u0644\u0643\u0627\u0645\u0644 \u062a\u062d\u062a \u0632\u0631\u0627\u0631 \u00ab\u0627\u0639\u0631\u0636 \u0627\u0644\u062d\u0644\u00bb.');
          });
        });
        Array.prototype.forEach.call(document.querySelectorAll('[data-sol]'), function(b){
          b.addEventListener('click', function(){
            var i=+b.getAttribute('data-sol'), q=L.pr[i], el=document.getElementById('hint'+i);
            el.className='hint show sol';
            el.innerHTML='<b>\u0627\u0644\u062d\u0644: '+String.fromCharCode(65+q.a)+') '+esc(q.o[q.a])+'</b><br>'+esc(q.x);
          });
        });
        pracRender();
      }
      var md=document.getElementById('markDone');
      if(md) md.addEventListener('click', function(){
        var k=md.getAttribute('data-id');
        S.watched = S.watched || {};
        if(S.done[k]){ delete S.done[k]; delete S.watched[k]; P.toast('\u0627\u062a\u0634\u0627\u0644\u062a \u0645\u0646 \u0627\u0644\u0645\u0643\u062a\u0645\u0644'); }
        else { S.done[k]=new Date().toISOString(); S.watched[k]=new Date().toISOString(); P.touchStreak(); P.toast('\u062a\u0645\u0627\u0645! \u0627\u062a\u0633\u062c\u0644\u062a \u2713'); }
        P.save(); P.route();
      });
      var st=document.getElementById('saveThink');
      if(st) st.addEventListener('click', function(){ var tv=document.getElementById('think').value; if(/^\s*TEST_/i.test(tv)) tv=''; S.think[id]=tv; P.save(); P.toast('\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u062a\u062d\u0641\u0638\u062a'); });
      var tt=document.getElementById('todayTask');
      if(tt) tt.addEventListener('change', function(){ S.today[id]=tt.checked; P.save(); if(tt.checked){P.touchStreak(); P.toast('\u062a\u0645\u0631\u064a\u0646 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629 \u2713');} });
    }
    if(parts[0]==='set') bindSet(parts[1]);
    if(parts[0]==='exam') P.bindExam&&P.bindExam(parts[1]);
  };

  function pad2(n){ return (n<10?'0':'')+n; }

  /* ---------- problem sets ---------- */
  var ARD='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669', FAD='\u06f0\u06f1\u06f2\u06f3\u06f4\u06f5\u06f6\u06f7\u06f8\u06f9';
  function ar2en(t){ return String(t||'').replace(/[\u0660-\u0669]/g,function(d){return ARD.indexOf(d);}).replace(/[\u06f0-\u06f9]/g,function(d){return FAD.indexOf(d);}); }
  function gcd(a,b){ while(b){ var t=b; b=a%b; a=t; } return a||1; }
  function norm(s){ return ar2en(s).toLowerCase().replace(/[\u00d7\u2217]/g,'*').replace(/\u00b2/g,'^2').replace(/\u00b3/g,'^3').replace(/[\u2212\u2013\u2014]/g,'-').replace(/\u066b/g,'.').replace(/\u066c/g,'').replace(/\s+/g,''); }
  /* Value form: makes 17/6, 3 5/6 and 3 \u06485/6 compare equal, and normalises remainders. */
  function val(s){
    var t=ar2en(s).trim().replace(/[\u2212\u2013\u2014]/g,'-').replace(/\u066b/g,'.').replace(/\u066c/g,'').replace(/\s+/g,' ');
    var m=t.match(/^(-?\d+)\s*(?:r|\u0628\u0627\u0642\u064a|remainder)\s*(-?\d+)$/i);
    if(m) return 'q'+m[1]+'/'+m[2];
    m=t.match(/^(-?\d+)\s*(?:\u0648|and)?\s*(\d+)\s*\/\s*(\d+)$/);
    if(m){ var w=+m[1], n=+m[2], d=+m[3]; if(d){ var g=gcd(Math.abs(w*d+n),Math.abs(d)); return 'f'+((w*d+n)/g)+'/'+(d/g); } }
    m=t.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
    if(m){ var a=+m[1], b=+m[2]; if(b){ var sg=b<0?-1:1, g2=gcd(Math.abs(a),Math.abs(b)); return 'f'+((sg*a)/g2)+'/'+(sg*b/g2); } }
    m=t.match(/^-?\d+(\.\d+)?$/);
    if(m) return 'n'+parseFloat(t);
    return 's'+norm(t);
  }

  P.viewSets=function(){
    var h='<div class="kicker">Problem Sets</div><h1 class="title">\u0645\u062c\u0645\u0648\u0639\u0627\u062a \u0627\u0644\u0645\u0633\u0627\u0626\u0644<span class="ar">\u0633\u0624\u0627\u0644 \u062a\u0633\u0644\u064a\u0645 + \u0646\u0645\u0648\u0630\u062c \u0625\u062c\u0627\u0628\u0629 + \u062f\u0631\u062c\u0629</span></h1>';
    P.sets.forEach(function(s){
      var r=S.ps[s.id];
      h+='<section class="card"><div class="row"><div class="grow"><div class="kicker">Week '+s.week+'</div><b>'+esc(s.title.ar)+'</b><div class="small muted">'+esc(s.title.en)+'</div>'+
        '<div class="small" style="margin-top:6px">'+(r? '\u062f\u0631\u062c\u062a\u0643: <b>'+r.score+'/'+r.total+'</b> ('+Math.round(100*r.score/r.total)+'%)' : s.qs.length+' \u0623\u0633\u0626\u0644\u0629 \u00b7 \u062f\u0631\u062c\u0629 \u0645\u0646 '+s.qs.length)+'</div></div>'+
        '<a class="btn small" href="#/set/'+s.id+'">'+(r?'\u0631\u0627\u062c\u0639':'\u0627\u0628\u062f\u0623')+'</a></div></section>';
    });
    return h;
  };

  P.viewSet=function(id){
    var s=P.sets.filter(function(x){return x.id===id;})[0];
    if(!s) return '<div class="card">\u0645\u062c\u0645\u0648\u0639\u0629 \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f\u0629</div>';
    var r=S.ps[id];
    var h='<a class="backlink" href="#/sets">\u2192 \u0643\u0644 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0627\u062a</a>';
    h+='<section class="card"><div class="kicker">Problem Set \u00b7 Week '+s.week+'</div><h1 class="title">'+esc(s.title.ar)+'<span class="ar ltr">'+esc(s.title.en)+'</span></h1><p class="small muted">'+esc(s.intro.ar)+'</p>';
    if(r) h+='<div class="meta"><span class="tag">\u0627\u0644\u062f\u0631\u062c\u0629 '+r.score+'/'+r.total+'</span><span class="tag">'+Math.round(100*r.score/r.total)+'%</span><span class="tag">'+esc(P.fmtDate(r.at))+'</span></div>';
    h+='</section>';
    s.qs.forEach(function(q,i){
      var res=r? r.detail[i] : null;
      h+='<section class="card q"><div class="qt" dir="auto">'+(i+1)+'. '+esc(q.q)+'</div>';
      if(!r){
        h+='<input type="text" id="a'+i+'" placeholder="\u0625\u062c\u0627\u0628\u062a\u0643...">';
      } else {
        h+='<div class="small ltr">\u0625\u062c\u0627\u0628\u062a\u0643: <code>'+esc(r.answers[i]||'\u2014')+'</code> '+(res?'<span class="pill">\u2713</span>':'<span class="pill gray">\u2717</span>')+'</div>';
        h+='<div class="fb show '+(res?'ok':'no')+'"><b>\u0646\u0645\u0648\u0630\u062c \u0627\u0644\u0625\u062c\u0627\u0628\u0629:</b> '+esc(q.model)+'</div>';
      }
      h+='</section>';
    });
    if(!r) h+='<button class="btn primary" id="submitSet" data-id="'+id+'">\u0633\u0644\u0651\u0645 \u0648\u0627\u062d\u0633\u0628 \u0627\u0644\u062f\u0631\u062c\u0629</button>';
    else h+='<button class="btn ghost" id="redoSet" data-id="'+id+'">\u062d\u0644 \u062a\u0627\u0646\u064a</button>';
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
      P.touchStreak(); P.save(); P.toast('\u062a\u0645 \u0627\u0644\u062a\u0635\u062d\u064a\u062d: '+score+'/'+s.qs.length); P.route();
    });
    var re=document.getElementById('redoSet');
    if(re) re.addEventListener('click', function(){ delete S.ps[id]; P.save(); P.route(); });
  }
})();
