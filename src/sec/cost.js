/* Costs & coverage: one message, a button and a call line. Content: C.cost. */
(function(){
function note(C,H,cls){var c=C.cost;return '<p class="'+(cls||'note')+'"><span>'+H.esc(c.note)+'</span> '+H.a(c.call,'call',H.i('phone')+'<span>'+H.esc(c.call.t)+'</span>')+'</p>';}
function words(s,H,start){var w=String(s).split(' ');return w.map(function(x,i){var t=H.esc(x);if(i===w.length-1)t=t.replace(/\.$/,'<span class="dot">.</span>');return '<span class="ln"><span style="--i:'+((start||0)+i)+'">'+t+'</span></span>';}).join(' ');}

S.add('cost',[

/* 1. Live, refined: a centred statement with framed eyebrow, line-by-line headline, dark button and a quiet call line */
{n:'Centred statement',tone:'stone',
css:`
.cost-v1{padding:clamp(80px,9vw,140px) 0}
.cost-v1 .bx{max-width:760px;margin:0 auto;text-align:center;display:flex;flex-direction:column;align-items:center}
.cost-v1 .eb::after{content:"";width:26px;height:1px;background:currentColor;opacity:.7}
.cost-v1 h2{text-wrap:balance;margin-top:22px}
.cost-v1 .lead{margin-top:20px;max-width:580px}
.cost-v1 .act{margin-top:36px}
.cost-v1 .note{margin-top:22px;font-size:15px;color:var(--muted)}
.cost-v1 .call{display:inline-flex;align-items:center;gap:7px;margin-left:4px;font-weight:600;color:var(--acc-ink);border-bottom:1px solid transparent;transition:border-color .3s}
.cost-v1 .call:hover{border-color:currentColor}
.cost-v1 .call .ic{width:15px;height:15px}
@media (max-width:600px){.cost-v1 .note{display:flex;flex-direction:column;gap:6px;align-items:center}.cost-v1 .call{margin-left:0}}
`,
html:function(C,H){var c=C.cost;
 return '<div class="wrap"><div class="bx">'+
  '<p class="eb" data-r="fade">'+H.esc(c.eyebrow)+'</p>'+
  '<h2 class="h2" data-r="line">'+H.h(c.h,{lines:1,i:1})+'</h2>'+
  '<p class="lead" data-r style="--i:2">'+H.esc(c.p)+'</p>'+
  '<div class="act" data-r style="--i:3">'+H.btn(c.cta,'d',1)+'</div>'+
  '<div data-r="fade" style="--i:5">'+note(C,H)+'</div>'+
 '</div></div>';
}},

/* 2. Split with photo: a warm human moment on one side (clip reveal, slow parallax), the message on the other */
{n:'Split with photo',tone:'stone',
css:`
.cost-v2{padding:clamp(80px,9vw,140px) 0}
.cost-v2 .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(40px,6vw,104px);align-items:center}
.cost-v2 figure{margin:0;position:relative;aspect-ratio:1/1;max-height:620px;border-radius:28px;overflow:hidden;background:var(--mist)}
.js .cost-v2 .fw figure{clip-path:inset(100% 0 0 0 round 28px);transition:clip-path 1.5s var(--ease) .1s}
.cost-v2 .fw.in figure{clip-path:inset(0 0 0 0 round 28px)}
@media (prefers-reduced-motion:reduce){.js .cost-v2 .fw figure{clip-path:none;transition:none}}
.cost-v2 figure img{position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover;will-change:transform}
.cost-v2 h2{text-wrap:balance;margin-top:22px}
.cost-v2 .lead{margin-top:20px;max-width:480px}
.cost-v2 .act{margin-top:34px}
.cost-v2 .foot{margin-top:36px;padding-top:22px;border-top:1px solid var(--line);max-width:480px}
.cost-v2 .note{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:15px;color:var(--muted)}
.cost-v2 .call{display:inline-flex;align-items:center;gap:8px;font-weight:600;color:var(--ink);border-bottom:1px solid rgba(20,29,45,.25);padding-bottom:2px;transition:border-color .3s,gap .4s var(--ease)}
.cost-v2 .call:hover{border-color:var(--ink);gap:11px}
.cost-v2 .call .ic{width:15px;height:15px;color:var(--acc-ink)}
@media (max-width:1023px){.cost-v2 .g{grid-template-columns:1fr;gap:40px}.cost-v2 figure{aspect-ratio:4/3}}
`,
html:function(C,H){var c=C.cost;
 return '<div class="wrap"><div class="g">'+
  '<div class="fw" data-r="fade"><figure><img src="img/site/about-story.jpg" alt="" loading="lazy" decoding="async" width="1280" height="960"></figure></div>'+
  '<div class="tx"><p class="eb" data-r="fade">'+H.esc(c.eyebrow)+'</p>'+
  '<h2 class="h2" data-r="line">'+H.h(c.h,{lines:1,i:1})+'</h2>'+
  '<p class="lead" data-r style="--i:2">'+H.esc(c.p)+'</p>'+
  '<div class="act" data-r style="--i:3">'+H.btn(c.cta,'p',1)+'</div>'+
  '<div class="foot" data-r="fade" style="--i:5">'+note(C,H)+'</div></div>'+
 '</div></div>';
},
init:function(root,A){
 if(A.RM)return;var im=root.querySelector('figure img'),r=A.track(root.querySelector('figure'));
 A.frame(function(F){if(!r.h)return;var p=A.prog(r);if(p<=0||p>=1)return;U.sty(im,'transform','translate3d(0,'+((0.5-p)*9).toFixed(2)+'%,0)');});
}},

/* 3. Card over band: a calm photo band, and the message on a card that rises over its lower edge as you scroll */
{n:'Card over band',tone:'stone',
css:`
.cost-v3{padding:clamp(72px,8vw,120px) 0 clamp(80px,9vw,140px)}
.cost-v3 .band{position:relative;height:clamp(260px,32vw,460px);overflow:hidden;margin:0 var(--pad);border-radius:28px;background:var(--ink)}
.cost-v3 .band img{position:absolute;left:0;top:-10%;width:100%;height:120%;object-fit:cover;will-change:transform}
.cost-v3 .band::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,21,34,0) 40%,rgba(14,21,34,.28))}
.cost-v3 .lift{position:relative;z-index:2;margin-top:calc(-1 * clamp(110px,12vw,190px));will-change:transform}
.cost-v3 .card{max-width:1040px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(28px,4vw,64px);align-items:end;padding:clamp(30px,4.2vw,64px);border-radius:28px;background:var(--card);box-shadow:0 1px 0 rgba(20,29,45,.04),0 50px 90px -50px rgba(20,29,45,.45)}
.cost-v3 h2{text-wrap:balance;margin-top:20px}
.cost-v3 .lead{margin-top:18px}
.cost-v3 .side{padding-left:clamp(24px,3vw,44px);border-left:1px solid var(--line);display:flex;flex-direction:column;align-items:flex-start;gap:24px}
.cost-v3 .note{display:flex;flex-direction:column;gap:6px;font-size:15px;color:var(--muted)}
.cost-v3 .call{display:inline-flex;align-items:center;gap:8px;font:600 16px/1.3 var(--fb);color:var(--ink);transition:gap .4s var(--ease),color .3s}
.cost-v3 .call:hover{gap:11px;color:var(--acc-ink)}
.cost-v3 .call .ic{width:16px;height:16px;color:var(--acc-ink)}
@media (max-width:860px){
 .cost-v3 .band{height:240px;border-radius:22px}
 .cost-v3 .lift{margin-top:-80px}
 .cost-v3 .card{grid-template-columns:1fr;align-items:start;border-radius:22px;margin:0 6px}
 .cost-v3 .side{padding-left:0;border-left:0;padding-top:24px;border-top:1px solid var(--line)}
}
`,
html:function(C,H){var c=C.cost;
 return '<div class="band" data-r="fade" aria-hidden="true"><img src="img/site/about-lobby.jpg" alt="" loading="lazy" decoding="async" width="1080" height="960"></div>'+
  '<div class="wrap"><div class="lift"><div class="card" data-r>'+
   '<div><p class="eb">'+H.esc(c.eyebrow)+'</p><h2 class="h2" data-r="line">'+H.h(c.h,{lines:1,i:2})+'</h2><p class="lead" data-r="fade" style="--i:3">'+H.esc(c.p)+'</p></div>'+
   '<div class="side" data-r="fade" style="--i:4">'+H.btn(c.cta,'p',1)+note(C,H)+'</div>'+
  '</div></div></div>';
},
init:function(root,A){
 if(A.RM)return;var im=root.querySelector('.band img'),lift=root.querySelector('.lift'),rb=A.track(root.querySelector('.band'));
 A.frame(function(F){if(!rb.h)return;var p=A.prog(rb);if(p<=0||p>=1)return;
  U.sty(im,'transform','translate3d(0,'+((0.5-p)*10).toFixed(2)+'%,0)');
  U.sty(lift,'transform','translate3d(0,'+(U.clamp(0.62-p,0,0.62)*90).toFixed(1)+'px,0)');});
}},

/* 4. Big type: the line set as an editorial headline across the page, words rising in, then a ruled row of detail */
{n:'Big type',tone:'stone',
css:`
.cost-v4{padding:clamp(84px,10vw,150px) 0;overflow:hidden}
.cost-v4 .big{margin-top:clamp(22px,2.4vw,34px);font:600 clamp(42px,7.4vw,118px)/.98 var(--fd);letter-spacing:-.05em;will-change:transform}
.cost-v4 .big .ln{display:inline-block;vertical-align:top;padding-bottom:.1em;margin-bottom:-.1em}
.cost-v4 .big .dot{color:var(--acc)}
.cost-v4 .row{margin-top:clamp(40px,5vw,72px);padding-top:clamp(24px,2.6vw,34px);position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;align-items:start}
.cost-v4 .row::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(20,29,45,.2);transform:scaleX(0);transform-origin:0 50%;transition:transform 1.6s var(--ease) .2s}
.cost-v4 .row.in::before{transform:none}
.cost-v4 .lead{grid-column:1 / span 6;font-size:clamp(17px,1.35vw,20px);color:var(--text);opacity:.82}
.cost-v4 .act{grid-column:8 / span 5;display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.cost-v4 .note{font-size:15px;color:var(--muted)}
.cost-v4 .call{display:inline-flex;align-items:center;gap:7px;margin-left:4px;font-weight:600;color:var(--ink);border-bottom:1px solid rgba(20,29,45,.25);padding-bottom:1px;transition:border-color .3s}
.cost-v4 .call:hover{border-color:var(--ink)}
.cost-v4 .call .ic{width:15px;height:15px;color:var(--acc-ink)}
@media (max-width:860px){.cost-v4 .lead,.cost-v4 .act{grid-column:1 / -1}.cost-v4 .row{gap:28px}.cost-v4 .call{margin-left:0;margin-top:6px}.cost-v4 .note{display:flex;flex-direction:column;align-items:flex-start}}
@media (prefers-reduced-motion:reduce){.cost-v4 .row::before{transform:none;transition:none}}
`,
html:function(C,H){var c=C.cost;
 return '<div class="wrap">'+
  '<p class="eb" data-r="fade">'+H.esc(c.eyebrow)+'</p>'+
  '<h2 class="big" data-r="line">'+words(c.h,H,1)+'</h2>'+
  '<div class="row" data-r="fade" style="--i:3"><p class="lead">'+H.esc(c.p)+'</p><div class="act">'+H.btn(c.cta,'p',1)+note(C,H)+'</div></div>'+
 '</div>';
},
init:function(root,A){
 if(A.RM)return;var h=root.querySelector('.big'),r=A.track(h);
 A.frame(function(F){if(!r.h||F.m)return;var p=A.prog(r);if(p<=0||p>=1)return;U.sty(h,'transform','translate3d('+((0.5-p)*3).toFixed(2)+'%,0,0)');});
}},

/* 5. Sticky reveal: the headline holds centre screen and inks in word by word as you scroll; detail settles in after (simple on mobile) */
{n:'Sticky reveal',tone:'stone',
css:`
.cost-v5 .pin{padding:clamp(80px,9vw,140px) 0}
.cost-v5 .bx{max-width:980px;margin:0 auto;text-align:center;display:flex;flex-direction:column;align-items:center}
.cost-v5 .eb::after{content:"";width:26px;height:1px;background:currentColor;opacity:.7}
.cost-v5 h2{text-wrap:balance;margin-top:26px;font:600 clamp(36px,5.6vw,86px)/1.02 var(--fd);letter-spacing:-.045em}
.cost-v5 h2 .w{display:inline-block}
.cost-v5 .dot{color:var(--acc)}
.cost-v5 .rule{width:120px;height:1px;margin-top:34px;background:rgba(20,29,45,.14);position:relative;overflow:hidden}
.cost-v5 .rule i{position:absolute;inset:0;background:var(--ink);transform-origin:0 50%;transform:scaleX(1)}
.cost-v5 .rest{display:flex;flex-direction:column;align-items:center}
.cost-v5 .lead{margin-top:30px;max-width:600px}
.cost-v5 .act{margin-top:32px}
.cost-v5 .note{margin-top:20px;font-size:15px;color:var(--muted)}
.cost-v5 .call{display:inline-flex;align-items:center;gap:7px;margin-left:4px;font-weight:600;color:var(--acc-ink);border-bottom:1px solid transparent;transition:border-color .3s}
.cost-v5 .call:hover{border-color:currentColor}
.cost-v5 .call .ic{width:15px;height:15px}
@media (min-width:1024px){
 .cost-v5.scrub .tall{height:200vh}
 .cost-v5.scrub .pin{position:sticky;top:0;height:100vh;padding:0;display:flex;align-items:center}
 .cost-v5.scrub .pin>.wrap{padding-top:calc(var(--hh) * .5)}
}
@media (max-width:600px){.cost-v5 .note{display:flex;flex-direction:column;gap:6px;align-items:center}.cost-v5 .call{margin-left:0}}
`,
html:function(C,H){var c=C.cost,w=c.h.split(' ');
 var hw=w.map(function(x,i){var t=H.esc(x);if(i===w.length-1)t=t.replace(/\.$/,'<span class="dot">.</span>');return '<span class="w">'+t+'</span>';}).join(' ');
 return '<div class="tall"><div class="pin"><div class="wrap"><div class="bx" data-r="fade">'+
  '<p class="eb">'+H.esc(c.eyebrow)+'</p>'+
  '<h2>'+hw+'</h2>'+
  '<div class="rule" aria-hidden="true"><i></i></div>'+
  '<div class="rest"><p class="lead">'+H.esc(c.p)+'</p><div class="act">'+H.btn(c.cta,'d',1)+'</div>'+note(C,H)+'</div>'+
 '</div></div></div></div>';
},
init:function(root,A){
 var ws=[].slice.call(root.querySelectorAll('h2 .w')),rest=root.querySelector('.rest'),bar=root.querySelector('.rule i'),r=A.track(root.querySelector('.tall')),mode=null;
 A.frame(function(F){
  var scrub=!F.m&&!A.RM;
  if(scrub!==mode){mode=scrub;root.classList.toggle('scrub',scrub);A.relayout();
   if(!scrub){ws.forEach(function(w){U.sty(w,'opacity','1');});U.sty(rest,'opacity','1');U.sty(rest,'transform','none');U.sty(bar,'transform','scaleX(1)');}
   return;}
  if(!scrub||!r.h)return;
  var p=A.stick(r),n=ws.length,hp=U.clamp(p/0.5,0,1);
  if(F.y+F.vh<r.top)hp=0;
  ws.forEach(function(w,i){var k=U.clamp(hp*(n+1.2)-i,0,1);U.sty(w,'opacity',(0.16+0.84*k).toFixed(3));});
  U.sty(bar,'transform','scaleX('+hp.toFixed(3)+')');
  var kr=U.eo(U.sm(p,0.5,0.78));
  U.sty(rest,'opacity',kr.toFixed(3));U.sty(rest,'transform','translate3d(0,'+((1-kr)*26).toFixed(1)+'px,0)');
 });
}},

/* 6. Call-forward card: one deep ink block set into the page; the message on the left, the phone line given its own quiet panel and display type */
{n:'Call-forward card',tone:'stone',
css:`
.cost-v6{padding:clamp(72px,8vw,120px) 0}
.cost-v6 .box{position:relative;overflow:hidden;border-radius:32px;background:var(--ink);color:var(--on);padding:clamp(32px,5.4vw,88px);box-shadow:0 50px 100px -60px rgba(14,21,34,.7)}
.cost-v6 .box::before{content:"";position:absolute;right:-18%;top:-50%;width:70%;aspect-ratio:1;border-radius:50%;background:radial-gradient(closest-side,rgba(242,240,236,.06),rgba(242,240,236,0));pointer-events:none}
.cost-v6 .eb{color:var(--acc-soft)}
.cost-v6 .lead{color:var(--on-muted)}
.cost-v6 .g{position:relative;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(32px,5vw,88px);align-items:stretch}
.cost-v6 h2{text-wrap:balance;margin-top:22px}
.cost-v6 .lead{margin-top:20px;max-width:520px}
.cost-v6 .act{margin-top:34px}
.cost-v6 .panel{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:40px;padding:clamp(28px,3vw,44px);border-radius:28px;background:linear-gradient(160deg,rgba(242,240,236,.07),rgba(242,240,236,.025));box-shadow:inset 0 0 0 1px var(--on-line)}
.cost-v6 .ring{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(244,168,119,.45);color:var(--acc-soft)}
.cost-v6 .ring .ic{width:20px;height:20px}
.cost-v6 .note{display:flex;flex-direction:column;gap:14px;font-size:15.5px;color:var(--on-muted)}
.cost-v6 .call{align-self:flex-start;display:inline-flex;align-items:center;gap:12px;font:600 clamp(24px,2.4vw,36px)/1.1 var(--fd);letter-spacing:-.025em;color:var(--on);background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;padding-bottom:6px;transition:background-size .7s var(--ease)}
.cost-v6 .call:hover{background-size:100% 1px}
.cost-v6 .call .ic{display:none}
@media (max-width:1023px){.cost-v6 .g{grid-template-columns:1fr}.cost-v6 .panel{gap:26px}}
@media (max-width:600px){.cost-v6 .box{border-radius:24px;padding:32px 22px}.cost-v6 .panel{padding:24px}.cost-v6 .call{font-size:24px}}
`,
html:function(C,H){var c=C.cost;
 return '<div class="wrap"><div class="box" data-r="up"><div class="g">'+
  '<div><p class="eb" data-r="fade">'+H.esc(c.eyebrow)+'</p><h2 class="h2" data-r="line">'+H.h(c.h,{lines:1,i:1})+'</h2>'+
  '<p class="lead" data-r style="--i:2">'+H.esc(c.p)+'</p><div class="act" data-r style="--i:3">'+H.btn(c.cta,'p',1)+'</div></div>'+
  '<div class="panel" data-r="right" style="--i:3"><span class="ring" aria-hidden="true">'+H.i('phone')+'</span>'+note(C,H)+'</div>'+
 '</div></div></div>';
}}
]);
})();
