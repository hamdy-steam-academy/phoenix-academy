/* Phoenix Academy \u2014 Podcasts (Thinking in English). Episode data comes from podcast.json,
   generated from the show's RSS; vocabulary here is written by Phoenix, not copied from the show. */
(function(){
  'use strict';
  var P=window.PX, S=P.S, esc=P.esc;
  var SHOW={ title:'Thinking in English', site:'https://thinkinginenglish.blog/podcasts/thinking-in-english-podcast/',
    player:'https://playlist.megaphone.fm?p=ARML8307714981&light=true',
    art:'https://megaphone-images.spotifycdn.com/podcasts/e8c425f4-b659-11ef-8e34-7f282fa6f516/image/fa1f88c31437a42bdef4694379039536.jpg?max-w=600&max-h=600&fit=crop&auto=format,compress',
    level:'\u0645\u062a\u0648\u0633\u0637 \u2192 \u0645\u062a\u0642\u062f\u0645', len:'~\u0663\u0660 \u062f\u0642\u064a\u0642\u0629' };

  /* Our own vocabulary work, written from the topic of each episode. */
  var VOCAB={
    420:[
      { w:'calendar', def:'a system that fixes the length and order of years, months and days', ar:'\u062a\u0642\u0648\u064a\u0645', ex:'The Roman calendar began in March, not January.' },
      { w:'to name after', def:'to give something the name of a person or thing', ar:'\u064a\u064f\u0633\u0645\u0651\u0649 \u0639\u0644\u0649 \u0627\u0633\u0645', ex:'January is named after Janus, the god of doorways.' },
      { w:'to align', def:'to bring something into the correct position relative to something else', ar:'\u064a\u064f\u062d\u0627\u0630\u064a / \u064a\u0636\u0628\u0637', ex:'Calendars must align with the seasons.' },
      { w:'drift', def:'a slow movement away from the correct position', ar:'\u0627\u0646\u062d\u0631\u0627\u0641 \u062a\u062f\u0631\u064a\u062c\u064a', ex:'Without leap years the calendar would drift.' },
      { w:'to reform', def:'to change a system in order to improve it', ar:'\u064a\u064f\u0635\u0644\u062d / \u064a\u0639\u064a\u062f \u0627\u0644\u062a\u0646\u0638\u064a\u0645', ex:'Julius Caesar reformed the calendar in 45 BC.' },
      { w:'arbitrary', def:'decided by choice or custom rather than by necessity', ar:'\u0627\u0639\u062a\u0628\u0627\u0637\u064a', ex:'The start of the year is arbitrary.' }
    ],
    419:[
      { w:'to ban', def:'to officially forbid something', ar:'\u064a\u062d\u0638\u0631', ex:'Parliament banned Christmas celebrations for a time.' },
      { w:'to outlaw', def:'to make something illegal', ar:'\u064a\u064f\u062d\u0631\u0651\u0645 \u0642\u0627\u0646\u0648\u0646\u064b\u0627', ex:'The law outlawed public festivities.' },
      { w:'festivity', def:'an activity of celebration', ar:'\u0627\u062d\u062a\u0641\u0627\u0644', ex:'Festivities were kept indoors that winter.' },
      { w:'to crack down on', def:'to start dealing with an activity strictly', ar:'\u064a\u0634\u062f\u0651\u062f \u0639\u0644\u0649', ex:'Authorities cracked down on street parties.' },
      { w:'to repeal', def:'to end a law officially', ar:'\u064a\u0644\u063a\u064a \u0642\u0627\u0646\u0648\u0646\u064b\u0627', ex:'The ban was repealed after a few years.' },
      { w:'custom', def:'a usual way of behaving in a society', ar:'\u0639\u064f\u0631\u0641', ex:'Singing carols is an old custom.' }
    ],
    418:[
      { w:'villain', def:'the main bad character in a story', ar:'\u0634\u0631\u064a\u0631', ex:'The villain often reflects the fears of the time.' },
      { w:'to reflect', def:'to show or express something', ar:'\u064a\u0639\u0643\u0633', ex:'The villains reflect Cold War politics.' },
      { w:'rival', def:'a person or country competing with another', ar:'\u0645\u0646\u0627\u0641\u0633', ex:'Bond fought a series of rival agents.' },
      { w:'to exploit', def:'to use something for your own advantage', ar:'\u064a\u0633\u062a\u063a\u0644', ex:'The plot exploits public anxiety about technology.' },
      { w:'trope', def:'a common repeated idea in stories', ar:'\u0641\u0643\u0631\u0629 \u0645\u062a\u0643\u0631\u0631\u0629 (\u062a\u0631\u0648\u0628)', ex:'The evil genius is a familiar trope.' },
      { w:'to date', def:'to show how old or how of its time something is', ar:'\u064a\u0643\u0634\u0641 \u0632\u0645\u0646\u0647', ex:'The film feels dated now.' }
    ]
  };

  /* Second show: read from its Spotify page (name, publisher, description, cover art).
     Spotify ships an official embed for a show, so the player lives inside the page. */
  var SPOTIFY={
    title:'Speak Better English with Harry',
    pub:'Harry',
    desc:'Clear, practical English for intermediate and advanced learners. Speak Better English with Harry helps you use natural English with confidence in real situations, at work and in everyday conversations.',
    art:'https://image-cdn-fa.spotifycdn.com/image/ab67656300005f1ff9d07d9dc221500693c3bee3',
    url:'https://open.spotify.com/show/4NHIIVB3DkjH70yhE3pbcd',
    embed:'https://open.spotify.com/embed/show/4NHIIVB3DkjH70yhE3pbcd?utm_source=generator&theme=0',
    meta:'How-to · Language · ٤٫٨ من ٦٫١ ألف تقييم',
    level:'متوسط → متقدم'
  };

  function fmtDur(s){ if(!s) return ''; var m=Math.round(s/60); return m+' \u062f\u0642\u064a\u0642\u0629'; }
  function fmtDate(d){ return d? d.split('-').reverse().join('/') : ''; }

  function loadEps(cb){
    var cached=null; try{ cached=JSON.parse(localStorage.getItem('px.pod')||'null'); }catch(e){}
    if(cached && cached.at && (Date.now()-cached.at)<6*3600*1000){ cb(cached.eps); return; }
    fetch('podcast.json?x='+Date.now()).then(function(r){ return r.json(); }).then(function(j){
      var eps=j.episodes||[];
      try{ localStorage.setItem('px.pod', JSON.stringify({at:Date.now(), eps:eps})); }catch(e){}
      cb(eps);
    }).catch(function(){ cb(cached? cached.eps : []); });
  }

  P.viewPodcasts=function(){
    var h='<div class="kicker">Podcasts</div><h1 class="title">\u0628\u0648\u062f\u0643\u0627\u0633\u062a<span class="ar">\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u062d\u0642\u064a\u0642\u064a \u0628\u0623\u0630\u0646\u0643\u060c \u0648\u0645\u0641\u0631\u062f\u0627\u062a \u0628\u0625\u064a\u062f\u0643</span></h1>';
    h+='<section class="card podcard"><div class="row"><img class="podart" src="'+esc(SHOW.art)+'" width="96" height="96" alt="\u063a\u0644\u0627\u0641 \u0627\u0644\u0628\u0648\u062f\u0643\u0627\u0633\u062a">'+
       '<div class="grow"><b class="ltr">'+esc(SHOW.title)+'</b><div class="small muted">\u0628\u0648\u062f\u0643\u0627\u0633\u062a \u0644\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u0645\u062a\u0648\u0633\u0637 \u0648\u0627\u0644\u0645\u062a\u0642\u062f\u0645 \u00b7 '+esc(SHOW.len)+' \u0644\u0644\u062d\u0644\u0642\u0629</div>'+
       '<div class="tagrow"><span class="tag">'+esc(SHOW.level)+'</span><span class="tag">\u0645\u0641\u0631\u062f\u0627\u062a</span><span class="tag">\u0627\u0633\u062a\u0645\u0627\u0639</span></div></div></div>'+
       '<p class="small muted" style="margin:10px 0 0">\u0643\u0644 \u062d\u0644\u0642\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064a \u0648\u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a: \u062a\u0633\u0645\u0639 \u0627\u0644\u062d\u0644\u0642\u0629 \u0645\u0646 \u0627\u0644\u0645\u0634\u063a\u0651\u0644 \u0627\u0644\u0631\u0633\u0645\u064a\u060c \u0627\u0644\u0646\u0635 \u0627\u0644\u0623\u0635\u0644\u064a \u0628\u064a\u0641\u062a\u062d \u0639\u0646\u062f\u0647\u0645\u060c \u0648\u0627\u0644\u0645\u0641\u0631\u062f\u0627\u062a \u0648\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062a \u0648\u0627\u0644\u0627\u062e\u062a\u0628\u0627\u0631 \u0645\u0646 \u0639\u0646\u062f\u0646\u0627.</p>'+
       '<div class="btnrow"><a class="btn primary" target="_blank" rel="noopener" href="'+esc(SHOW.site)+'">\u0635\u0641\u062d\u0629 \u0627\u0644\u0628\u0648\u062f\u0643\u0627\u0633\u062a</a>'+
       '<a class="btn ghost" target="_blank" rel="noopener" href="'+esc(SHOW.player)+'">\u0627\u0644\u0645\u0634\u063a\u0651\u0644 \u0627\u0644\u0631\u0633\u0645\u064a</a></div></section>';
    /* the Spotify show: embedded player when Spotify allows the embed, with a link out */
    h+='<section class="card podcard" id="spotifyShow"><div class="row"><img class="podart" src="'+esc(SPOTIFY.art)+'" width="96" height="96" alt="\u063a\u0644\u0627\u0641 \u0627\u0644\u0628\u0648\u062f\u0643\u0627\u0633\u062a">'+
       '<div class="grow"><b class="ltr">'+esc(SPOTIFY.title)+'</b><div class="small muted">'+esc(SPOTIFY.pub)+' \u00b7 Spotify</div>'+
       '<div class="tagrow"><span class="tag">'+esc(SPOTIFY.level)+'</span><span class="tag">'+esc(SPOTIFY.meta)+'</span></div></div></div>'+
       '<p class="small muted" style="margin:10px 0 0">'+esc(SPOTIFY.desc)+'</p>'+
       '<div class="podembed"><iframe src="'+esc(SPOTIFY.embed)+'" width="100%" height="352" frameborder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="'+esc(SPOTIFY.title)+'"></iframe></div>'+
       '<div class="btnrow"><a class="btn primary" target="_blank" rel="noopener" href="'+esc(SPOTIFY.url)+'">\u0627\u0641\u062a\u062d \u0639\u0644\u0649 Spotify</a></div></section>';
    h+='<section class="card"><div class="sechead"><span class="bar"></span><div><h2>\u0622\u062e\u0631 \u0627\u0644\u062d\u0644\u0642\u0627\u062a</h2><div class="en">from the RSS feed</div></div></div><div id="podlist"><p class="muted small">\u0628\u064a\u062a\u0645 \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026</p></div></section>';
    return h;
  };

  P.afterRenderPodcasts=function(){
    var box=document.getElementById('podlist'); if(!box) return;
    loadEps(function(eps){
      if(!eps.length){ box.innerHTML='<p class="muted">\u0645\u0634 \u0642\u0627\u062f\u0631 \u0623\u062d\u0645\u0651\u0644 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0644\u0642\u0627\u062a \u062f\u0644\u0648\u0642\u062a\u064a. <a target="_blank" rel="noopener" href="'+esc(SHOW.site)+'">\u0627\u0641\u062a\u062d \u0635\u0641\u062d\u0629 \u0627\u0644\u0628\u0648\u062f\u0643\u0627\u0633\u062a</a></p>'; return; }
      var h='<ul class="list podlist">';
      eps.forEach(function(e){
        var v=(VOCAB[e.n]||[]).length;
        h+='<li><span class="num">'+(e.n||'\u00b7')+'</span><div class="grow"><a class="ltitle ltr" href="#/pod/'+e.n+'">'+esc(e.title)+'</a>'+
           '<div class="lsub">'+fmtDate(e.date)+' \u00b7 '+fmtDur(e.dur)+(v?' \u00b7 '+v+' \u0643\u0644\u0645\u0629':'')+'</div></div>'+
           '<a class="btn small ghost" href="#/pod/'+e.n+'">\u0627\u0641\u062a\u062d</a></li>';
      });
      h+='</ul>';
      box.innerHTML=h;
    });
  };

  P.viewPod=function(n){
    var id=parseInt(n,10);
    var h='<a class="backlink" href="#/podcasts">\u2192 \u0643\u0644 \u0627\u0644\u062d\u0644\u0642\u0627\u062a</a>';
    h+='<section class="card" id="podpage"><p class="muted small">\u0628\u064a\u062a\u0645 \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026</p></section>';
    h+='<section class="card" id="vocab"></section>';
    return h;
  };

  P.afterRenderPod=function(parts){
    var id=parseInt(parts[1],10);
    loadEps(function(eps){
      var e=eps.filter(function(x){ return x.n===id; })[0];
      var page=document.getElementById('podpage');
      if(!e){ page.innerHTML='<h1 class="title">\u0627\u0644\u062d\u0644\u0642\u0629 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f\u0629</h1><p class="muted">\u064a\u0645\u0643\u0646 \u0627\u0644\u0631\u0642\u0645 \u063a\u0644\u0637. <a href="#/podcasts">\u0627\u0631\u062c\u0639 \u0644\u0644\u0642\u0627\u0626\u0645\u0629</a></p>'; return; }
      var html='<div class="kicker">Episode '+(e.n||'')+' \u00b7 '+fmtDate(e.date)+'</div>'+
        '<h1 class="title ltr">'+esc(e.title)+'</h1>'+
        '<div class="meta"><span class="tag">'+fmtDur(e.dur)+'</span><span class="tag">'+esc(SHOW.level)+'</span></div>';
      if(e.audio){
        html+='<audio class="podaudio" controls preload="none" src="'+esc(e.audio)+'"></audio>';
      }
      html+='<div class="btnrow"><a class="btn primary" target="_blank" rel="noopener" href="'+esc(SHOW.site)+'">\u0627\u0644\u0646\u0635 \u0627\u0644\u0623\u0635\u0644\u064a \u0639\u0644\u0649 \u0645\u0648\u0642\u0639\u0647\u0645</a>'+
            '<a class="btn ghost" target="_blank" rel="noopener" href="'+esc(SHOW.player)+'">\u0627\u0644\u0645\u0634\u063a\u0651\u0644 \u0627\u0644\u0631\u0633\u0645\u064a</a></div>'+
            '<p class="small muted" style="margin-top:10px">\u0627\u0644\u0646\u0635 \u0627\u0644\u0643\u0627\u0645\u0644 \u0645\u0644\u0643 \u0627\u0644\u0628\u0648\u062f\u0643\u0627\u0633\u062a \u0648\u0628\u064a\u062a\u0641\u062a\u062d \u0639\u0646\u062f\u0647\u0645\u061b \u0625\u062d\u0646\u0627 \u0645\u0634 \u0628\u0646\u0646\u0633\u062e\u0647. \u0627\u0644\u0645\u0641\u0631\u062f\u0627\u062a \u062a\u062d\u062a \u0645\u0643\u062a\u0648\u0628\u0629 \u0639\u0646\u062f\u0646\u0627 \u0645\u0646 \u0645\u0648\u0636\u0648\u0639 \u0627\u0644\u062d\u0644\u0642\u0629.</p>';
      page.innerHTML=html;
      var vs=VOCAB[e.n]||[];
      var box=document.getElementById('vocab');
      if(!vs.length){ box.innerHTML='<h2>\u0627\u0644\u0645\u0641\u0631\u062f\u0627\u062a</h2><p class="muted small">\u0645\u0641\u0631\u062f\u0627\u062a \u0627\u0644\u062d\u0644\u0642\u0629 \u062f\u064a \u0644\u0633\u0647 \u0628\u062a\u062a\u0643\u062a\u0628. \u062c\u0631\u0651\u0628 \u062d\u0644\u0642\u0629 \u0645\u0646 \u0627\u0644\u0644\u064a \u0639\u0644\u064a\u0647\u0627 \u0643\u0644\u0645\u0629.</p>'; return; }
      var vh='<div class="sechead"><span class="bar"></span><div><h2>\u0627\u0644\u0645\u0641\u0631\u062f\u0627\u062a</h2><div class="en">flip a card to see the meaning</div></div></div><div class="flipgrid">';
      vs.forEach(function(v,i){
        vh+='<div class="flip" data-i="'+i+'" tabindex="0" role="button" aria-label="\u0627\u0642\u0644\u0628 \u0627\u0644\u0628\u0637\u0627\u0642\u0629"><div class="flipin"><div class="flipfront"><b class="ltr">'+esc(v.w)+'</b><span>'+esc(v.ar)+'</span></div>'+
            '<div class="flipback"><span class="ltr">'+esc(v.def)+'</span><i class="ltr">'+esc(v.ex)+'</i></div></div></div>';
      });
      vh+='</div>';
      vh+='<div class="quiz" id="vocabquiz"><h3>\u0627\u062e\u062a\u0628\u0627\u0631 \u0633\u0631\u064a\u0639</h3><p class="small muted">\u0627\u062e\u062a\u0631 \u0627\u0644\u0645\u0639\u0646\u0649 \u0627\u0644\u0635\u062d \u0644\u0643\u0644 \u0643\u0644\u0645\u0629.</p>';
      vs.forEach(function(v,i){
        var others=vs.filter(function(x,j){ return j!==i; }).slice(0,3).map(function(x){ return x.ar; });
        var opts=[v.ar].concat(others).sort(function(){ return Math.random()-0.5; });
        vh+='<div class="qitem" data-i="'+i+'"><div class="qt">'+esc(v.w)+'</div><div class="opts">'+
            opts.map(function(o){ return '<button class="opt" data-ok="'+(o===v.ar?1:0)+'">'+esc(o)+'</button>'; }).join('')+'</div><div class="fb"></div></div>';
      });
      vh+='</div>';
      box.innerHTML=vh;
      box.querySelectorAll('.flip').forEach(function(f){
        var flip=function(){ f.classList.toggle('on'); };
        f.addEventListener('click',flip);
        f.addEventListener('keydown',function(ev){ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); flip(); } });
      });
      box.querySelectorAll('.opt').forEach(function(b){
        b.addEventListener('click',function(){
          var wrap=b.closest('.qitem'), fb=wrap.querySelector('.fb'), ok=b.getAttribute('data-ok')==='1';
          wrap.querySelectorAll('.opt').forEach(function(x){ x.disabled=true; });
          b.classList.add(ok?'ok':'no');
          fb.className='fb show '+(ok?'ok':'no');
          fb.textContent=ok?'\u0635\u062d \u2713':'\u0645\u0634 \u0635\u062d \u2014 \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0635\u062d: '+wrap.querySelector('.opt[data-ok="1"]').textContent;
          try{ S.vocab=S.vocab||{}; S.vocab[id]=S.vocab[id]||{right:0,total:0}; S.vocab[id].total++; if(ok) S.vocab[id].right++; P.save(); }catch(e){}
        });
      });
    });
  };

  var prevAfter=P.afterRender;
  P.afterRender=function(parts){
    var k=(parts&&parts[0])||'home';
    if(k==='podcasts' && P.afterRenderPodcasts) P.afterRenderPodcasts();
    else if(k==='pod' && P.afterRenderPod) P.afterRenderPod(parts);
    if(prevAfter) prevAfter(parts);
  };
})();