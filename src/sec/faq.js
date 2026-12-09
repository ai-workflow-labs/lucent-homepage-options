/* ============ FAQs: six options ============
   Every option: eyebrow, h2, intro paragraph, phone link, all six Q&As as an accordion
   (first open, smooth height, <button aria-expanded aria-controls>). */
(function(){
var NUM=['01','02','03','04','05','06','07','08'];

/* shared accordion styles: height animates with the grid-rows technique, closed panels are hidden from AT */
function acss(s,dur){dur=dur||'.62s';
  return s+' .fq-b{appearance:none;-webkit-appearance:none;background:none;border:0;margin:0;width:100%;text-align:left;cursor:pointer;color:inherit;font:inherit}'+
  s+' .fq-b:focus-visible{outline:2px solid var(--acc);outline-offset:2px}'+
  s+' .fq-h{margin:0;font:inherit}'+
  s+' .fq-p{display:grid;grid-template-rows:0fr;transition:grid-template-rows '+dur+' var(--ease)}'+
  s+' .fq.open .fq-p{grid-template-rows:1fr}'+
  s+' .fq-in{min-height:0;overflow:hidden;visibility:hidden;transition:visibility 0s linear '+dur+'}'+
  s+' .fq.open .fq-in{visibility:visible;transition-delay:0s}'+
  s+' .fq-tx{opacity:0;transform:translate3d(0,-8px,0);transition:opacity .3s ease,transform .5s var(--ease)}'+
  s+' .fq.open .fq-tx{opacity:1;transform:none;transition:opacity .7s ease .12s,transform .9s var(--ease) .06s}'+
  s+' .pm{display:block;position:relative;width:14px;height:14px;flex:none}'+
  s+' .pm::before,'+s+' .pm::after{content:"";position:absolute;left:0;top:50%;width:100%;height:1.5px;margin-top:-.75px;background:currentColor;border-radius:2px;transition:transform .6s var(--ease)}'+
  s+' .pm::after{transform:rotate(90deg)}'+
  s+' .fq.open .pm::after{transform:rotate(0deg)}'+
  '@media (prefers-reduced-motion:reduce){'+s+' .fq-p,'+s+' .fq-in,'+s+' .fq-tx,'+s+' .pm::after{transition:none!important}}';}

/* one Q&A. o: {num, icon:'chev'|'pm'|'arrow', r:reveal or '', i0:stagger offset, inner:fn(it,i) for the panel body, hr:extra attrs on h3} */
function item(H,it,i,o){o=o||{};var b='faq-b'+(i+1),p='faq-p'+(i+1),on=i===0;
  var ic=o.icon==='pm'?'<span class="fq-ic" aria-hidden="true"><span class="pm"></span></span>':o.icon?'<span class="fq-ic" aria-hidden="true">'+H.i(o.icon)+'</span>':'';
  var rv=o.r===''?'':' data-r="'+(o.r||'up')+'" style="--i:'+(i+(o.i0||0))+'"';
  return '<div class="fq'+(on?' open':'')+'"'+(o.rOnH?'':rv)+'>'+
    '<h3 class="fq-h"'+(o.rOnH?rv.replace('style="','style="--r:'+(i+1)+';'):'')+'><button type="button" class="fq-b" id="'+b+'" aria-expanded="'+on+'" aria-controls="'+p+'">'+
      (o.num?'<span class="fq-n" aria-hidden="true">'+NUM[i]+'</span>':'')+'<span class="fq-q">'+H.esc(it.q)+'</span>'+ic+
    '</button></h3>'+
    '<div class="fq-p" id="'+p+'" role="region" aria-labelledby="'+b+'"><div class="fq-in">'+(o.inner?o.inner(it,i):'<p class="fq-tx">'+H.esc(it.a)+'</p>')+'</div></div></div>';}
function list(C,H,o){return C.faq.items.map(function(it,i){return item(H,it,i,o);}).join('');}

/* accordion behaviour. o: {single (default true), keep:fn -> true when the open item may not be closed, cb:fn(openIndex or -1)} */
function bind(root,A,o){o=o||{};var its=[].slice.call(root.querySelectorAll('.fq')),bs=its.map(function(x){return x.querySelector('.fq-b');});
  function set(it,on){it.classList.toggle('open',on);it.querySelector('.fq-b').setAttribute('aria-expanded',on?'true':'false');}
  function go(i){var it=its[i],on=it.classList.contains('open');if(on&&o.keep&&o.keep())return;
    if(o.single!==false)its.forEach(function(x,j){if(j!==i)set(x,false);});set(it,!on);if(o.cb)o.cb(on?-1:i);}
  bs.forEach(function(b,i){
    A.on(b,'click',function(){go(i);});
    A.on(b,'keydown',function(e){var k=e.key,j=-1,n=bs.length;if(k==='ArrowDown')j=(i+1)%n;else if(k==='ArrowUp')j=(i-1+n)%n;else if(k==='Home')j=0;else if(k==='End')j=n-1;
      if(j>-1){e.preventDefault();bs[j].focus();}});});
  if(o.cb)o.cb(0);return {go:go,its:its};}

function phone(C,H,cls){return H.a({h:C.tel},'lnk '+(cls||'ph'),H.i('phone')+'<span>'+H.esc(C.phone)+'</span>');}
var PAD='padding:clamp(72px,9vw,140px) 0;';

var V=[

/* ---------------- 1. Live, refined: intro column + card accordion ---------------- */
{n:'Refined accordion',tone:'stone',
css:acss('.faq-v1')+`
.faq-v1{${PAD}}
.faq-v1 .g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(40px,6vw,104px);align-items:start}
.faq-v1 .intro{position:sticky;top:calc(var(--hh) + 48px)}
.faq-v1 .h2{margin-top:22px}
.faq-v1 .lead{margin-top:22px;max-width:36ch}
.faq-v1 .ph{margin-top:30px}
.faq-v1 .ph .ic{width:16px;height:16px}
.faq-v1 .list{background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;box-shadow:0 1px 0 rgba(20,29,45,.03),0 30px 70px -40px rgba(20,29,45,.28)}
.faq-v1 .fq{position:relative;border-top:1px solid var(--line);transition:background-color .5s var(--ease)}
.faq-v1 .fq:first-child{border-top:0}
.faq-v1 .fq::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--acc);transform:scaleY(0);transform-origin:50% 0;transition:transform .7s var(--ease)}
.faq-v1 .fq.open{background:rgba(230,226,219,.32)}
.faq-v1 .fq.open::before{transform:none}
.faq-v1 .fq-b{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:24px clamp(20px,2.4vw,32px);transition:background-color .3s}
.faq-v1 .fq-b:hover{background:rgba(230,226,219,.28)}
.faq-v1 .fq-b:focus-visible{outline-offset:-3px}
.faq-v1 .fq-q{font:600 clamp(16px,1.3vw,18.5px)/1.4 var(--fd);letter-spacing:-.012em}
.faq-v1 .fq-ic{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:50%;border:1px solid var(--line);color:var(--muted);transition:transform .6s var(--ease),color .3s,border-color .3s,background-color .3s}
.faq-v1 .fq-ic .ic{width:16px;height:16px}
.faq-v1 .fq-b:hover .fq-ic{border-color:rgba(20,29,45,.28);color:var(--text)}
.faq-v1 .fq.open .fq-ic{transform:rotate(180deg);color:var(--acc-ink);border-color:rgba(185,85,31,.35)}
.faq-v1 .fq-tx{padding:0 clamp(20px,2.4vw,32px) 28px;max-width:64ch;color:var(--muted);font-size:15.5px;line-height:1.72}
@media (max-width:1023px){.faq-v1 .g{grid-template-columns:1fr}.faq-v1 .intro{position:static}}
`,
html:function(C,H){var f=C.faq;return '<div class="wrap g">'+
  '<div class="intro"><p class="eb" data-r="fade">'+H.esc(f.eyebrow)+'</p>'+
  '<h2 class="h2" data-r="line">'+H.h(f.h,{lines:1,i:1})+'</h2>'+
  '<p class="lead" data-r style="--i:2">'+H.esc(f.p)+'</p><div data-r style="--i:3">'+phone(C,H)+'</div></div>'+
  '<div class="list" data-r="up" style="--i:2">'+list(C,H,{icon:'chev',r:'fade',i0:3})+'</div></div>';},
init:function(root,A){bind(root,A);}},

/* ---------------- 2. Question index: questions left, the answer card changes on the right ---------------- */
{n:'Question index',tone:'stone',
css:acss('.faq-v2')+`
.faq-v2{${PAD}}
.faq-v2 .hd{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(28px,5vw,80px);align-items:end;margin-bottom:clamp(44px,5.5vw,80px)}
.faq-v2 .h2{margin-top:22px}
.faq-v2 .side .lead{max-width:40ch}
.faq-v2 .side .ph{margin-top:22px}
.faq-v2 .ix{border-top:1px solid rgba(20,29,45,.22)}
.faq-v2 .fq-b{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr) 20px;align-items:center;gap:14px;padding:22px 0;border-bottom:1px solid var(--line);color:var(--muted);transition:color .4s}
.faq-v2 .fq-b::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--text);transform:scaleX(0);transform-origin:0 50%;transition:transform .8s var(--ease)}
.faq-v2 .fq-b:hover{color:var(--text)}
.faq-v2 .fq.open .fq-b{color:var(--text)}
.faq-v2 .fq.open .fq-b::after{transform:none}
.faq-v2 .fq-n{font:500 13px/1 var(--fb);letter-spacing:.06em;font-variant-numeric:tabular-nums;color:var(--muted);transition:color .4s}
.faq-v2 .fq.open .fq-n{color:var(--acc-ink)}
.faq-v2 .fq-q{font:600 clamp(16.5px,1.35vw,19.5px)/1.35 var(--fd);letter-spacing:-.014em;transition:transform .6s var(--ease)}
.faq-v2 .fq-b:hover .fq-q{transform:translateX(4px)}
.faq-v2 .fq-ic .ic{width:18px;height:18px;transition:transform .6s var(--ease),opacity .4s}
.faq-v2 .fq-ic{display:grid;place-items:center;color:var(--acc-ink)}
.faq-v2 .card{position:relative}
.faq-v2 .big{display:none}
.faq-v2 .fq-tx{font-size:15.5px;line-height:1.72;color:var(--muted);padding:2px 0 26px 58px}
@media (max-width:1023px){
 .faq-v2 .hd{grid-template-columns:1fr;align-items:start}
 .faq-v2 .fq .fq-ic .ic{transform:rotate(90deg);opacity:.55}
 .faq-v2 .fq.open .fq-ic .ic{transform:rotate(-90deg);opacity:1}
 .faq-v2 .fq-tx{padding-left:0}
 .faq-v2 .fq.open .fq-b{border-bottom-color:transparent}
 .faq-v2 .fq.open .fq-b::after{transform:scaleX(0)}
 .faq-v2 .fq.open .fq-p{border-bottom:1px solid var(--text)}
}
@media (min-width:1024px){
 .faq-v2 .ix{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);grid-template-rows:repeat(6,auto);column-gap:clamp(40px,6vw,104px);border-top:0}
 .faq-v2 .fq{display:contents}
 .faq-v2 .fq-h{grid-column:1;grid-row:var(--r)}
 .faq-v2 .fq-h:first-child .fq-b,.faq-v2 .fq:first-child .fq-b{border-top:1px solid rgba(20,29,45,.22)}
 .faq-v2 .fq-ic .ic{opacity:0;transform:translateX(-8px)}
 .faq-v2 .fq.open .fq-ic .ic{opacity:1;transform:none}
 .faq-v2 .ix .fq-p{grid-column:2;grid-row:1 / span 6;display:block;opacity:0;visibility:hidden;transform:translate3d(0,14px,0);transition:opacity .4s ease,transform .7s var(--ease),visibility 0s linear .4s}
 .faq-v2 .ix .fq.open .fq-p{opacity:1;visibility:visible;transform:none;transition:opacity .8s ease .12s,transform 1s var(--ease) .12s,visibility 0s}
 .faq-v2 .ix .fq-in{height:100%;overflow:visible;visibility:inherit;transition:none}
 .faq-v2 .card{height:100%;min-height:340px;display:flex;flex-direction:column;justify-content:flex-start;padding:clamp(32px,3.6vw,56px);background:var(--card);border-radius:var(--r);overflow:hidden;box-shadow:0 30px 70px -44px rgba(20,29,45,.35)}
 .faq-v2 .big{display:block;position:absolute;right:clamp(24px,3vw,44px);bottom:clamp(6px,1vw,16px);font:italic 600 clamp(110px,11vw,170px)/1 var(--fs);letter-spacing:-.04em;color:rgba(20,29,45,.07);pointer-events:none}
 .faq-v2 .ix .fq-tx{position:relative;padding:0;max-width:30ch;font:500 clamp(19px,1.65vw,24px)/1.5 var(--fd);letter-spacing:-.012em;color:var(--text);opacity:0;transform:translate3d(0,10px,0);transition:opacity .4s ease,transform .7s var(--ease)}
 .faq-v2 .ix .fq.open .fq-tx{opacity:1;transform:none;transition:opacity .9s ease .2s,transform 1.1s var(--ease) .18s}
 .faq-v2 .bar{display:block;width:40px;height:2px;margin-bottom:clamp(26px,3vw,40px);background:var(--acc);transform:scaleX(0);transform-origin:0 50%;transition:transform .8s var(--ease) .2s}
 .faq-v2 .ix .fq.open .bar{transform:none}
}
.faq-v2 .bar{display:none}
@media (min-width:1024px){.faq-v2 .bar{display:block}}
`,
html:function(C,H){var f=C.faq;return '<div class="wrap">'+
  '<div class="hd"><div><p class="eb" data-r="fade">'+H.esc(f.eyebrow)+'</p><h2 class="h2" data-r="line">'+H.h(f.h,{lines:1,i:1})+'</h2></div>'+
  '<div class="side" data-r style="--i:2"><p class="lead">'+H.esc(f.p)+'</p>'+phone(C,H)+'</div></div>'+
  '<div class="ix">'+list(C,H,{num:1,icon:'arrow',rOnH:1,i0:2,inner:function(it,i){return '<div class="card"><span class="bar" aria-hidden="true"></span><p class="fq-tx">'+H.esc(it.a)+'</p><span class="big" aria-hidden="true">'+NUM[i]+'</span></div>';}})+'</div></div>';},
init:function(root,A){bind(root,A,{keep:function(){return !A.m();}});
  /* answers share one card on desktop: when leaving desktop with nothing open, nothing to fix; when entering desktop with nothing open, reopen the first */
  A.on(window,'resize',function(){if(!A.m()&&!root.querySelector('.fq.open')){var b=root.querySelector('.fq-b');if(b)b.click();}});}},

/* ---------------- 3. Editorial: large-type questions, answers set in the right half ---------------- */
{n:'Large-type questions',tone:'paper',
css:acss('.faq-v3','.7s')+`
.faq-v3{${PAD}}
.faq-v3 .hd{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(28px,5vw,80px);align-items:end;margin-bottom:clamp(48px,6vw,96px)}
.faq-v3 .h2{margin-top:22px}
.faq-v3 .lead{max-width:40ch}
.faq-v3 .ph{margin-top:22px}
.faq-v3 .ls{border-top:1px solid rgba(20,29,45,.85)}
.faq-v3 .fq{border-bottom:1px solid var(--line)}
.faq-v3 .fq-b{display:grid;grid-template-columns:clamp(44px,6vw,96px) minmax(0,1fr) 44px;align-items:baseline;gap:0 12px;padding:clamp(24px,2.6vw,38px) 0}
.faq-v3 .fq-n{font:italic 600 clamp(16px,1.3vw,20px)/1 var(--fs);color:var(--acc-ink);transform:translateY(-.1em)}
.faq-v3 .fq-q{font:500 clamp(22px,2.7vw,42px)/1.1 var(--fd);letter-spacing:-.03em;color:var(--text);transition:transform .7s var(--ease),color .4s}
.faq-v3 .fq-b:hover .fq-q{transform:translateX(10px)}
.faq-v3 .fq:not(.open) .fq-q{color:#2B3446}
.faq-v3 .fq-ic{justify-self:end;align-self:center;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);transition:background-color .4s,border-color .4s,color .4s}
.faq-v3 .fq-b:hover .fq-ic{border-color:rgba(20,29,45,.35)}
.faq-v3 .fq.open .fq-ic{background:var(--ink);border-color:var(--ink);color:var(--on)}
.faq-v3 .fq-ic .pm{width:13px;height:13px}
.faq-v3 .fq-tx{margin-left:50%;max-width:56ch;padding:0 56px clamp(30px,3vw,44px) 0;font-size:clamp(16px,1.2vw,18px);line-height:1.7;color:var(--muted)}
@media (max-width:1023px){.faq-v3 .hd{grid-template-columns:1fr;align-items:start}.faq-v3 .fq-tx{margin-left:clamp(56px,6vw,108px);padding-right:0}}
@media (max-width:639px){.faq-v3 .fq-b{grid-template-columns:36px minmax(0,1fr) 40px}.faq-v3 .fq-ic{width:38px;height:38px}.faq-v3 .fq-tx{margin-left:48px}.faq-v3 .fq-b:hover .fq-q{transform:none}}
`,
html:function(C,H){var f=C.faq;return '<div class="wrap">'+
  '<div class="hd"><div><p class="eb" data-r="fade">'+H.esc(f.eyebrow)+'</p><h2 class="h2" data-r="line">'+H.h(f.h,{lines:1,i:1})+'</h2></div>'+
  '<div data-r style="--i:2"><p class="lead">'+H.esc(f.p)+'</p>'+phone(C,H)+'</div></div>'+
  '<div class="ls">'+list(C,H,{num:1,icon:'pm',i0:2})+'</div></div>';},
init:function(root,A){bind(root,A);}},

/* ---------------- 4. Card grid: six cards, each expands in place ---------------- */
{n:'Card grid',tone:'stone',
css:acss('.faq-v4')+`
.faq-v4{${PAD}}
.faq-v4 .hd{text-align:center;max-width:720px;margin:0 auto clamp(44px,5.5vw,76px)}
.faq-v4 .eb::after{content:"";width:26px;height:1px;background:currentColor;opacity:.7}
.faq-v4 .h2{margin-top:22px}
.faq-v4 .lead{margin:20px auto 0;max-width:46ch}
.faq-v4 .ph{margin-top:24px}
.faq-v4 .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,1.4vw,20px);align-items:start}
.faq-v4 .fq{position:relative;background:var(--card);border:1px solid rgba(20,29,45,.08);border-radius:20px;overflow:hidden;transition:box-shadow .7s var(--ease),transform .7s var(--ease),border-color .5s}
.faq-v4 .fq::before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:var(--acc);transform:scaleX(0);transform-origin:0 50%;transition:transform .8s var(--ease)}
.faq-v4 .fq:hover{transform:translateY(-3px);box-shadow:0 24px 50px -34px rgba(20,29,45,.35)}
.faq-v4 .fq.open{box-shadow:0 34px 70px -40px rgba(20,29,45,.42);border-color:rgba(20,29,45,.04)}
.faq-v4 .fq.open::before{transform:none}
.faq-v4 .fq-b{display:flex;flex-direction:column;align-items:stretch;gap:clamp(26px,2.6vw,40px);min-height:clamp(170px,14vw,210px);padding:clamp(24px,2.2vw,32px)}
.faq-v4 .top{display:flex;justify-content:space-between;align-items:center}
.faq-v4 .fq-n{font:italic 600 18px/1 var(--fs);color:var(--acc-ink)}
.faq-v4 .fq-ic{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--stone);color:var(--text);transition:background-color .4s,color .4s,transform .6s var(--ease)}
.faq-v4 .fq.open .fq-ic{background:var(--ink);color:var(--on)}
.faq-v4 .fq-q{display:block;font:600 clamp(17px,1.35vw,20px)/1.32 var(--fd);letter-spacing:-.015em;max-width:22ch}
.faq-v4 .fq-b:focus-visible{outline-offset:-4px;border-radius:20px}
.faq-v4 .fq-tx{padding:0 clamp(24px,2.2vw,32px) clamp(26px,2.4vw,34px);font-size:15px;line-height:1.7;color:var(--muted)}
@media (max-width:1023px){.faq-v4 .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:639px){.faq-v4 .grid{grid-template-columns:1fr}.faq-v4 .fq-b{min-height:0;gap:22px}.faq-v4 .fq:hover{transform:none}}
`,
html:function(C,H){var f=C.faq;
  var cards=f.items.map(function(it,i){var b='faq-b'+(i+1),p='faq-p'+(i+1),on=i===0;
    return '<div class="fq'+(on?' open':'')+'" data-r="up" style="--i:'+(i%3+2)+'"><h3 class="fq-h"><button type="button" class="fq-b" id="'+b+'" aria-expanded="'+on+'" aria-controls="'+p+'">'+
      '<span class="top"><span class="fq-n" aria-hidden="true">'+NUM[i]+'</span><span class="fq-ic" aria-hidden="true"><span class="pm"></span></span></span>'+
      '<span class="fq-q">'+H.esc(it.q)+'</span></button></h3>'+
      '<div class="fq-p" id="'+p+'" role="region" aria-labelledby="'+b+'"><div class="fq-in"><p class="fq-tx">'+H.esc(it.a)+'</p></div></div></div>';}).join('');
  return '<div class="wrap"><div class="hd"><p class="eb" data-r="fade">'+H.esc(f.eyebrow)+'</p><h2 class="h2" data-r="line">'+H.h(f.h,{lines:1,i:1})+'</h2>'+
  '<p class="lead" data-r style="--i:2">'+H.esc(f.p)+'</p><div data-r style="--i:3">'+phone(C,H)+'</div></div><div class="grid">'+cards+'</div></div>';},
init:function(root,A){bind(root,A);}},

/* ---------------- 5. Pinned intro with a photo; the list scrolls past it ---------------- */
{n:'Pinned intro & photo',tone:'stone',
css:acss('.faq-v5')+`
.faq-v5{${PAD}}
.faq-v5 .g{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(40px,6vw,104px);align-items:start}
.faq-v5 .pin{position:sticky;top:calc(var(--hh) + 36px)}
.faq-v5 .h2{margin-top:22px}
.faq-v5 .lead{margin-top:20px;max-width:36ch}
.faq-v5 .row{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-top:26px}
.faq-v5 .cnt{display:flex;align-items:baseline;gap:6px;color:var(--muted);font:500 13px/1 var(--fb);font-variant-numeric:tabular-nums}
.faq-v5 .cnt b{position:relative;display:inline-block;overflow:hidden;height:1.1em;width:1.2em;font:italic 600 26px/1.1 var(--fs);color:var(--acc-ink)}
.faq-v5 .cnt b span{position:absolute;left:0;top:0;transition:transform .7s var(--ease),opacity .5s}
.faq-v5 .ph{margin-top:0}
.faq-v5 .fig{position:relative;margin-top:clamp(28px,3vw,40px);aspect-ratio:4/3;border-radius:20px;overflow:hidden;background:var(--ink)}
.faq-v5 .fig img{position:absolute;inset:-6% 0;width:100%;height:112%;object-fit:cover;object-position:50% 40%;will-change:transform}
.faq-v5 .ls{display:flex;flex-direction:column;gap:10px}
.faq-v5 .fq{border-radius:18px;background:rgba(251,250,248,.5);border:1px solid rgba(20,29,45,.06);transition:background-color .6s var(--ease),box-shadow .7s var(--ease),border-color .5s}
.faq-v5 .fq:hover{background:rgba(251,250,248,.85)}
.faq-v5 .fq.open{background:var(--card);border-color:transparent;box-shadow:0 26px 60px -38px rgba(20,29,45,.38)}
.faq-v5 .fq-b{display:grid;grid-template-columns:34px minmax(0,1fr) 30px;align-items:center;gap:12px;padding:clamp(20px,1.9vw,26px) clamp(20px,2.2vw,30px)}
.faq-v5 .fq-b:focus-visible{outline-offset:-3px;border-radius:18px}
.faq-v5 .fq-n{font:italic 600 16px/1 var(--fs);color:var(--acc-ink)}
.faq-v5 .fq-q{font:600 clamp(16px,1.3vw,18.5px)/1.38 var(--fd);letter-spacing:-.012em}
.faq-v5 .fq-ic{display:grid;place-items:center;color:var(--muted);transition:transform .6s var(--ease),color .3s}
.faq-v5 .fq-ic .ic{width:18px;height:18px}
.faq-v5 .fq.open .fq-ic{transform:rotate(180deg);color:var(--acc-ink)}
.faq-v5 .fq-tx{padding:0 clamp(20px,2.2vw,30px) 26px calc(clamp(20px,2.2vw,30px) + 46px);max-width:62ch;font-size:15.5px;line-height:1.72;color:var(--muted)}
@media (max-width:1023px){.faq-v5 .g{grid-template-columns:1fr}.faq-v5 .pin{position:static}.faq-v5 .fig{aspect-ratio:16/10}}
@media (max-width:639px){.faq-v5 .fq-tx{padding-left:clamp(20px,2.2vw,30px)}.faq-v5 .cnt{display:none}}
`,
html:function(C,H){var f=C.faq;return '<div class="wrap g">'+
  '<div class="pin"><p class="eb" data-r="fade">'+H.esc(f.eyebrow)+'</p><h2 class="h2" data-r="line">'+H.h(f.h,{lines:1,i:1})+'</h2>'+
  '<p class="lead" data-r style="--i:2">'+H.esc(f.p)+'</p>'+
  '<div class="row" data-r style="--i:3">'+phone(C,H)+'<span class="cnt" aria-hidden="true"><b>'+f.items.map(function(x,i){return '<span data-n="'+i+'">'+NUM[i]+'</span>';}).join('')+'</b>/ '+NUM[f.items.length-1]+'</span></div>'+
  '<div class="fig" data-r="up" style="--i:3"><img src="img/site/prevent-early-detection.jpg" alt="" width="1200" height="912" loading="lazy" decoding="async"></div></div>'+
  '<div class="ls">'+list(C,H,{num:1,icon:'chev',i0:2})+'</div></div>';},
init:function(root,A){var ns=[].slice.call(root.querySelectorAll('.cnt b span')),last=0;
  function show(i){if(i<0)return;ns.forEach(function(s,j){s.style.transform='translate3d(0,'+(j===i?0:(j<i?-110:110))+'%,0)';s.style.opacity=j===i?1:0;});last=i;}
  bind(root,A,{cb:show});
  if(A.RM)return;var fig=root.querySelector('.fig'),img=fig.querySelector('img'),r=A.track(fig);
  A.frame(function(F){if(F.m){U.sty(img,'transform','none');return;}if(F.y+F.vh<r.top-80||F.y>r.top+r.h+80)return;
    var p=A.prog(r);U.sty(img,'transform','translate3d(0,'+((0.5-p)*7).toFixed(2)+'%,0)');});}},

/* ---------------- 6. Quiet single column ---------------- */
{n:'Quiet column',tone:'paper',
css:acss('.faq-v6','.7s')+`
.faq-v6{${PAD}}
.faq-v6 .col{max-width:780px;margin:0 auto}
.faq-v6 .hd{text-align:center;margin-bottom:clamp(40px,5vw,72px)}
.faq-v6 .eb::after{content:"";width:26px;height:1px;background:currentColor;opacity:.7}
.faq-v6 .h2{margin-top:22px}
.faq-v6 .lead{margin:20px auto 0;max-width:44ch}
.faq-v6 .ph{margin-top:22px}
.faq-v6 .ls{border-top:1px solid var(--line)}
.faq-v6 .fq{border-bottom:1px solid var(--line)}
.faq-v6 .fq-b{display:flex;align-items:center;justify-content:space-between;gap:28px;padding:26px 2px}
.faq-v6 .fq-q{font:500 clamp(17px,1.4vw,20px)/1.4 var(--fd);letter-spacing:-.014em;transition:color .4s}
.faq-v6 .fq:not(.open) .fq-q{color:#36404F}
.faq-v6 .fq-b:hover .fq-q{color:var(--text)}
.faq-v6 .fq-ic{display:grid;place-items:center;width:20px;height:20px;flex:none;color:var(--muted);transition:color .3s}
.faq-v6 .fq.open .fq-ic{color:var(--acc-ink)}
.faq-v6 .fq-tx{padding:0 48px 30px 2px;font-size:16px;line-height:1.75;color:var(--muted)}
@media (max-width:639px){.faq-v6 .fq-tx{padding-right:0}}
`,
html:function(C,H){var f=C.faq;return '<div class="wrap"><div class="col">'+
  '<div class="hd"><p class="eb" data-r="fade">'+H.esc(f.eyebrow)+'</p><h2 class="h2" data-r="line">'+H.h(f.h,{lines:1,i:1})+'</h2>'+
  '<p class="lead" data-r="fade" style="--i:2">'+H.esc(f.p)+'</p><div data-r="fade" style="--i:3">'+phone(C,H)+'</div></div>'+
  '<div class="ls">'+list(C,H,{icon:'pm',r:'fade',i0:3})+'</div></div></div>';},
init:function(root,A){bind(root,A);}}
];
V.forEach(function(v,i){v.css=(v.css||'')+' .faq-v'+(i+1)+' [data-r]:not([data-r=clip]).in{clip-path:none}';});
S.add('faq',V);
})();
