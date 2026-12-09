/* How it works: six options. Every option keeps the With Insurance / Cash-Pay tabs working
   (real buttons, role=tab, aria-selected, arrow keys) and labels steps "Step 01" from C.how.step. */
(function(){
var esc=H.esc;
function pad(i){return (i<9?'0':'')+(i+1);}
function lab(C,i){return esc(C.how.step)+' '+pad(i);}
function sv(el,k,v){var c=el.__v||(el.__v={});if(c[k]!==v){c[k]=v;el.style.setProperty(k,v);}}
function $$(r,s){return [].slice.call(r.querySelectorAll(s));}
function eb(C){return '<span class="eb" data-r>'+esc(C.how.eyebrow)+'</span>';}
function h2(C){return '<h2 class="h2" data-r="line">'+H.h(C.how.h,{lines:1,i:1})+'</h2>';}
function lead(C,i){return '<p class="lead" data-r style="--i:'+(i||2)+'">'+esc(C.how.p)+'</p>';}
/* the tab pill: equal columns, an ink indicator that slides under the chosen label */
function tl(C,id){return '<div class="tl" role="tablist" aria-label="'+esc(H.plain(C.how.h))+'"><span class="tl-i" aria-hidden="true"></span>'+
  C.how.tabs.map(function(t,i){return '<button type="button" class="tl-b" role="tab" id="'+id+'-t'+i+'" aria-controls="'+id+'-p'+i+'" aria-selected="'+(i?'false':'true')+'"'+(i?' tabindex="-1"':'')+'>'+esc(t.t)+'</button>';}).join('')+'</div>';}
function paneAttr(id,i){return ' role="tabpanel" id="'+id+'-p'+i+'" aria-labelledby="'+id+'-t'+i+'" data-pane="'+i+'"'+(i?' inert':'');}
function tlCss(S,dark){return S+' [data-r].in{clip-path:none}'+
  S+'{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center}'+S+'>*{width:100%}'+S+' .tl{position:relative;display:inline-grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:5px;border-radius:999px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line),0 14px 34px -26px rgba(20,29,45,.45)}'+
  S+' .tl-i{position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);border-radius:999px;background:var(--ink);transition:transform .75s var(--ease)}'+
  S+'[data-tab="1"] .tl-i{transform:translateX(100%)}'+
  S+' .tl-b{position:relative;z-index:1;border:0;background:none;cursor:pointer;min-height:46px;padding:0 24px;border-radius:999px;font:600 14px/1.2 var(--fb);letter-spacing:-.005em;color:var(--muted);white-space:nowrap;transition:color .5s var(--ease)}'+
  S+' .tl-b:hover{color:var(--text)}'+S+' .tl-b[aria-selected=true]{color:var(--on)}'+
  '@media (max-width:520px){'+S+' .tl{display:grid;width:100%}'+S+' .tl-b{padding:0 8px;font-size:13.5px}}';}
/* panes are stacked in one grid cell so the height never jumps; steps (.st) stagger in on reveal and on every tab change */
function paneCss(S){return S+' .panes{display:grid}'+S+' .pane{grid-area:1/1;min-width:0;visibility:hidden;transition:visibility 0s linear .5s}'+S+' .pane.on{visibility:visible;transition-delay:0s}'+
  S+' .st{opacity:0;transform:translate3d(0,18px,0);transition:opacity .3s var(--ease),transform .45s var(--ease)}'+
  S+' .in .pane.on .st,'+S+' .panes.in .pane.on .st{opacity:1;transform:none;transition:opacity .9s var(--ease) calc(var(--k,0)*75ms + 140ms),transform 1.1s var(--ease) calc(var(--k,0)*75ms + 140ms)}'+
  '@media (prefers-reduced-motion:reduce){'+S+' .st,'+S+' .pane{transition:none!important}}';}
function tabs(root,A,cb){var bs=$$(root,'[role=tab]'),ps=$$(root,'[data-pane]'),cur=-1;
  function set(i,f){if(i===cur)return;cur=i;
    bs.forEach(function(b,j){b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1;});
    ps.forEach(function(p){var on=+p.getAttribute('data-pane')===i;p.classList.toggle('on',on);if(on)p.removeAttribute('inert');else p.setAttribute('inert','');});
    root.setAttribute('data-tab',String(i));if(f)bs[i].focus();if(cb)cb(i);}
  bs.forEach(function(b,j){A.on(b,'click',function(){set(j);});
    A.on(b,'keydown',function(e){var n=bs.length,k=e.key,t=k==='ArrowRight'?(j+1)%n:k==='ArrowLeft'?(j-1+n)%n:k==='Home'?0:k==='End'?n-1:-1;if(t>-1){e.preventDefault();set(t,true);}});});
  set(0);return {set:set,get:function(){return cur;}};}
var PADV='padding:clamp(72px,9vw,140px) 0';

S.add('how',[
/* ---------------------------------------------------------------- 1. live, refined */
{n:'Refined path',tone:'paper',
css:tlCss('.how-v1')+paneCss('.how-v1')+`
.how-v1{${PADV}}
.how-v1 .hd{display:grid;grid-template-columns:1.1fr .9fr;gap:28px 64px;align-items:end}
.how-v1 .h2{margin-top:20px}
.how-v1 .hd .lead{max-width:420px;justify-self:end}
.how-v1 .tw{margin-top:48px}
.how-v1 .panes{margin-top:60px}
.how-v1 .row{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:32px;position:relative}
.how-v1 .row::before,.how-v1 .row::after{content:"";position:absolute;left:28px;right:calc((100% - 128px)/5 - 28px);top:28px;height:1px;background:var(--line)}
.how-v1 .row::after{background:linear-gradient(90deg,var(--acc) 0%,rgba(232,121,58,.35) 60%,rgba(20,29,45,.25) 100%);transform:scaleX(0);transform-origin:left;transition:transform .4s var(--ease)}
.how-v1 .panes.in .pane.on .row::after{transform:scaleX(1);transition:transform 2s var(--ease) .25s}
.how-v1 .nd{position:relative;z-index:1;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--card);color:var(--text);box-shadow:0 0 0 1px var(--line),0 14px 28px -20px rgba(20,29,45,.5);transition:transform .7s var(--ease),box-shadow .5s var(--ease),background-color .5s}
.how-v1 .nd .ic{width:21px;height:21px}
.how-v1 .it:hover .nd{transform:translateY(-4px);box-shadow:0 0 0 1px rgba(232,121,58,.55),0 20px 34px -20px rgba(20,29,45,.55)}
.how-v1 .it:last-child .nd{background:var(--ink);color:var(--on)}
.how-v1 .lb{display:block;margin-top:26px;font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.how-v1 .lb::before{content:"";display:inline-block;vertical-align:middle;width:16px;height:1px;margin:-2px 10px 0 0;background:currentColor;opacity:.6}
.how-v1 .h3{margin-top:12px;font-size:clamp(17px,1.4vw,20px)}
@media (max-width:1023px){.how-v1 .hd{grid-template-columns:1fr}.how-v1 .hd .lead{justify-self:start}}
@media (max-width:767px){
 .how-v1 .tw{margin-top:36px}.how-v1 .panes{margin-top:40px}
 .how-v1 .row{grid-template-columns:1fr;gap:0}
 .how-v1 .row::before,.how-v1 .row::after{left:27px;right:auto;width:1px;height:auto;top:28px;bottom:56px}
 .how-v1 .row::after{transform:scaleY(0);transform-origin:top}
 .how-v1 .panes.in .pane.on .row::after{transform:scaleY(1)}
 .how-v1 .it{display:grid;grid-template-columns:56px 1fr;column-gap:20px;align-items:center;padding-bottom:28px}
 .how-v1 .nd{grid-row:1/3}.how-v1 .lb{margin-top:0;align-self:end}.how-v1 .lb::before{display:none}.how-v1 .h3{margin-top:6px;align-self:start}
}`,
html:function(C,H){var id='how-v1';
 return '<div class="wrap"><div class="hd"><div>'+eb(C)+h2(C)+'</div>'+lead(C)+'</div>'+
  '<div class="tw" data-r style="--i:3">'+tl(C,id)+'</div>'+
  '<div class="panes" data-r="fade">'+C.how.tabs.map(function(t,ti){
    return '<div class="pane'+(ti?'':' on')+'"'+paneAttr(id,ti)+'><ol class="row">'+t.steps.map(function(s,i){
      return '<li class="it st" style="--k:'+i+'"><span class="nd">'+H.i(s.i)+'</span><span class="lb">'+lab(C,i)+'</span><h3 class="h3">'+esc(s.t)+'</h3></li>';}).join('')+'</ol></div>';}).join('')+
  '</div></div>';},
init:function(root,A){tabs(root,A);}},

/* ---------------------------------------------------------------- 2. a line that draws through the steps */
{n:'Drawn path',tone:'paper',
css:tlCss('.how-v2')+paneCss('.how-v2')+`
.how-v2{${PADV}}
.how-v2 .hd{display:grid;grid-template-columns:1fr minmax(0,460px);gap:28px 72px;align-items:end}
.how-v2 .h2{margin-top:20px}
.how-v2 .hd .r .tl{margin-top:28px}
.how-v2 .box{position:relative;margin-top:clamp(40px,5vw,72px);height:440px}
.how-v2 .sv{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.how-v2 .sv path{fill:none;vector-effect:non-scaling-stroke;stroke-linecap:round}
.how-v2 .sv .b{stroke:rgba(20,29,45,.14);stroke-width:1.5;stroke-dasharray:2 7}
.how-v2 .fw{position:absolute;inset:0;clip-path:inset(-20px calc(100% - var(--p,0) * 100%) -20px -20px)}
.how-v2 .fw .f{stroke:var(--ink);stroke-width:1.75}
.how-v2 .tip{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 5px rgba(232,121,58,.16);will-change:transform}
.how-v2 .ns{list-style:none;margin:0;padding:0;position:absolute;inset:0}
.how-v2 .n{position:absolute;width:0;height:0}
.how-v2 .dot{position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1.5px rgba(20,29,45,.28)}
.how-v2 .dot i{position:absolute;inset:4px;border-radius:50%;background:var(--ink);opacity:0;transform:scale(.4);transition:opacity .6s var(--ease),transform .8s var(--ease)}
.how-v2 .n.on .dot i{opacity:1;transform:none}
.how-v2 .tx{position:absolute;left:0;width:200px;margin-left:-100px;text-align:center}
.how-v2 .n.up .tx{bottom:30px}.how-v2 .n.dn .tx{top:30px}
.how-v2 .ic2{display:grid;place-items:center;width:46px;height:46px;margin:0 auto 16px;border-radius:50%;background:var(--card);box-shadow:0 0 0 1px var(--line);transition:background-color .6s,color .6s}
.how-v2 .n.on .ic2{background:var(--ink);color:var(--on)}
.how-v2 .lb{display:block;font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.how-v2 .h3{margin-top:10px;font-size:clamp(17px,1.4vw,20px)}
.how-v2 .vl{display:none}
@media (max-width:1100px){.how-v2 .tx{width:160px;margin-left:-80px}}
@media (max-width:1023px){
 .how-v2 .hd{grid-template-columns:1fr}
 .how-v2 .box{height:auto;padding-left:0}
 .how-v2 .sv,.how-v2 .fw,.how-v2 .tip{display:none}
 .how-v2 .ns{position:relative;inset:auto}
 .how-v2 .n{position:relative;width:auto;height:auto;left:auto!important;top:auto!important;display:grid;grid-template-columns:18px 1fr;column-gap:24px;padding:0 0 34px}
 .how-v2 .dot{position:relative;left:0;top:14px}
 .how-v2 .tx,.how-v2 .n.up .tx,.how-v2 .n.dn .tx{position:relative;top:auto;bottom:auto;width:auto;margin:0;text-align:left;display:grid;grid-template-columns:46px 1fr;column-gap:16px;align-items:center}
 .how-v2 .ic2{grid-row:1/3;margin:0}
 .how-v2 .lb{align-self:end}.how-v2 .h3{margin-top:4px;align-self:start}
 .how-v2 .vl{display:block;position:absolute;left:8px;top:16px;bottom:50px;width:2px}
 .how-v2 .vl::before,.how-v2 .vl i{content:"";position:absolute;inset:0;left:.5px;width:1px;background:rgba(20,29,45,.16)}
 .how-v2 .vl i{background:var(--ink);clip-path:inset(0 0 calc(100% - var(--p,0) * 100%) 0)}
}`,
html:function(C,H){var id='how-v2';
 var P=[[0,160],[100,160],[300,96],[500,160],[700,96],[900,160],[1000,160]],d='M'+P[0][0]+' '+P[0][1];
 for(var i=1;i<P.length;i++){var a=P[i-1],b=P[i],cx=(b[0]-a[0])/2;d+=' C'+(a[0]+cx)+' '+a[1]+' '+(b[0]-cx)+' '+b[1]+' '+b[0]+' '+b[1];}
 var svg=function(c){return '<svg class="sv" viewBox="0 0 1000 250" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="'+c+'" d="'+d+'"/></svg>';};
 return '<div class="wrap"><div class="hd"><div>'+eb(C)+h2(C)+'</div><div class="r">'+lead(C)+'<div data-r style="--i:3">'+tl(C,id)+'</div></div></div>'+
  '<div class="box" data-r="fade">'+svg('b')+'<div class="fw" aria-hidden="true">'+svg('f')+'</div><span class="tip" aria-hidden="true"></span><span class="vl" aria-hidden="true"><i></i></span>'+
  '<div class="panes" style="position:absolute;inset:0">'+C.how.tabs.map(function(t,ti){
    return '<div class="pane'+(ti?'':' on')+'"'+paneAttr(id,ti)+'><ol class="ns">'+t.steps.map(function(s,i){var p=P[i+1];
      return '<li class="n '+(p[1]<120?'up':'dn')+'" style="left:'+(p[0]/10)+'%;top:'+(p[1]/2.5)+'%"><span class="dot" aria-hidden="true"><i></i></span><div class="tx st" style="--k:'+i+'"><span class="ic2">'+H.i(s.i)+'</span><span class="lb">'+lab(C,i)+'</span><h3 class="h3">'+esc(s.t)+'</h3></div></li>';}).join('')+'</ol></div>';}).join('')+
  '</div></div></div>';},
init:function(root,A){tabs(root,A);
 var box=root.querySelector('.box'),panes=root.querySelector('.panes'),tip=root.querySelector('.tip'),rec=A.track(box),path=root.querySelector('.sv .b'),cur=A.RM?1:0,lk=[];
 /* sample the curve once so the leading dot can ride it */
 try{var L=path.getTotalLength();for(var i=0;i<=160;i++){var q=path.getPointAtLength(L*i/160);lk.push([q.x,q.y]);}}catch(e){lk=[[0,165],[1000,165]];}
 function yAt(x){for(var i=1;i<lk.length;i++){if(lk[i][0]>=x){var a=lk[i-1],b=lk[i],t=(x-a[0])/Math.max(.001,b[0]-a[0]);return a[1]+(b[1]-a[1])*t;}}return lk[lk.length-1][1];}
 var ns=$$(root,'.n');
 /* mobile layout grows with content: the absolute panes wrapper only applies on desktop */
 function lay(){panes.style.position=A.m()?'relative':'absolute';A.relayout();}
 lay();A.on(window,'resize',lay);
 A.frame(function(F){var m=F.m,tg;
  if(A.RM)tg=1;else if(m)tg=U.clamp((F.y+F.vh*.72-rec.top)/Math.max(1,rec.h*.92),0,1);else tg=U.clamp((F.y+F.vh*.8-rec.top)/(F.vh*.66),0,1);
  cur+=(tg-cur)*(1-Math.exp(-F.dt*5));if(Math.abs(tg-cur)<.0005)cur=tg;
  sv(box,'--p',cur.toFixed(4));
  if(!m){var x=cur*1000,y=yAt(x);U.sty(tip,'transform','translate3d('+(x/1000*rec.w).toFixed(1)+'px,'+(y/250*rec.h).toFixed(1)+'px,0)');U.sty(tip,'opacity',cur>.005&&cur<.995?'1':'0');}
  for(var i=0;i<ns.length;i++){var k=i%5,th=m?(k/4)*.86+.02:(k*200+100)/1000-.004;var on=cur>=th;if(ns[i].__on!==on){ns[i].__on=on;ns[i].classList.toggle('on',on);}}
 });}},

/* ---------------------------------------------------------------- 3. pinned sequence */
{n:'Pinned stage',tone:'paper',
css:tlCss('.how-v3')+`
.how-v3 .pin{position:relative;${PADV}}
.how-v3 .g{display:grid;grid-template-columns:minmax(0,1fr);gap:40px}
.how-v3 .h2{margin-top:20px}
.how-v3 .lead{margin-top:20px;max-width:440px}
.how-v3 .tw{margin-top:32px}
.how-v3 .idx,.how-v3 .bar{display:none}
.how-v3 .stg{display:grid}
.how-v3 .pane{grid-area:1/1;min-width:0;visibility:hidden;opacity:0;transition:opacity .45s var(--ease),visibility 0s linear .45s}
.how-v3 .pane.on{visibility:visible;opacity:1;transition:opacity .9s var(--ease) .1s,visibility 0s}
.how-v3 .sl{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.how-v3 .s{position:relative;display:grid;grid-template-columns:52px 1fr;column-gap:18px;align-items:center;padding:20px 22px;border-radius:20px;background:var(--card);box-shadow:0 0 0 1px var(--line);overflow:hidden}
.how-v3 .num{position:absolute;right:18px;top:50%;transform:translateY(-50%);font:italic 600 54px/1 var(--fs);color:rgba(20,29,45,.08);pointer-events:none}
.how-v3 .nd{grid-row:1/3;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}
.how-v3 .s:last-child .nd{background:var(--ink);color:var(--on)}
.how-v3 .lb{align-self:end;font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.how-v3 .h3{align-self:start;margin-top:6px;font-size:clamp(17px,1.6vw,20px)}
@media (min-width:1024px){
 .how-v3:not(.rm) .pin{height:360vh;padding:0}
 .how-v3:not(.rm) .stk{position:sticky;top:0;height:100vh;padding-top:calc(var(--hh) * .6);display:flex;align-items:center}
 .how-v3:not(.rm) .g{grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);gap:clamp(48px,6vw,104px);align-items:center}
 .how-v3:not(.rm) .idx{display:block;list-style:none;margin:40px 0 0;padding:0}
 .how-v3:not(.rm) .ix{grid-area:1/1;visibility:hidden;opacity:0;transition:opacity .45s var(--ease),visibility 0s linear .45s}
 .how-v3:not(.rm) .ix.on{visibility:visible;opacity:1;transition:opacity .9s var(--ease) .1s,visibility 0s}
 .how-v3:not(.rm) .idxs{display:grid}
 .how-v3:not(.rm) .ix li{display:flex;align-items:baseline;gap:16px;padding:9px 0;font:600 15px/1.3 var(--fd);color:var(--text);opacity:.62;transition:opacity .6s var(--ease)}
 .how-v3:not(.rm) .ix li b{font:600 11px/1 var(--fb);letter-spacing:.16em;color:var(--muted);width:22px}
 .how-v3:not(.rm) .ix li::after{content:"";flex:1;height:1px;align-self:center;background:var(--acc);transform:scaleX(0);transform-origin:left;transition:transform .8s var(--ease)}
 .how-v3:not(.rm) .ix li.on{opacity:1}
 .how-v3:not(.rm) .ix li.on::after{transform:scaleX(.35)}
 .how-v3:not(.rm) .bar{display:block;position:relative;margin-top:28px;height:2px;max-width:320px;background:rgba(20,29,45,.1);border-radius:2px;overflow:hidden}
 .how-v3:not(.rm) .bar i{position:absolute;inset:0;background:var(--ink);transform-origin:left;transform:scaleX(0)}
 .how-v3:not(.rm) .sl{display:grid;gap:0;height:min(72vh,600px)}
 .how-v3:not(.rm) .s{grid-area:1/1;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:clamp(36px,3.6vw,56px);border-radius:32px;box-shadow:0 0 0 1px var(--line),0 50px 90px -60px rgba(20,29,45,.45);opacity:0;transform:translate3d(0,26px,0);transition:opacity .85s var(--ease),transform 1.1s var(--ease)}
 .how-v3:not(.rm) .num{top:clamp(28px,3vw,44px);left:clamp(32px,3.4vw,52px);right:auto;transform:none;font-size:clamp(150px,15vw,230px);line-height:.8;color:rgba(20,29,45,.07)}
 .how-v3:not(.rm) .nd{width:76px;height:76px;margin-bottom:auto}
 .how-v3:not(.rm) .nd .ic{width:28px;height:28px}
 .how-v3:not(.rm) .s .nd{position:absolute;top:clamp(36px,3.6vw,56px);right:clamp(36px,3.6vw,56px)}
 .how-v3:not(.rm) .lb{font-size:12px;align-self:flex-start}
 .how-v3:not(.rm) .h3{align-self:flex-start}
 .how-v3:not(.rm) .h3{margin-top:16px;font-size:clamp(34px,3.6vw,54px);line-height:1.04;letter-spacing:-.03em}
}
@media (prefers-reduced-motion:reduce){.how-v3 .pane,.how-v3 .s{transition:none!important}}`,
html:function(C,H){var id='how-v3',T=C.how.tabs;
 return '<div class="pin"><div class="stk"><div class="wrap g"><div class="l">'+eb(C)+h2(C)+lead(C)+'<div class="tw" data-r style="--i:3">'+tl(C,id)+'</div>'+
  '<div class="idxs" aria-hidden="true">'+T.map(function(t,ti){return '<ol class="idx ix'+(ti?'':' on')+'" data-pane="'+ti+'">'+t.steps.map(function(s,i){return '<li><b>'+pad(i)+'</b>'+esc(s.t)+'</li>';}).join('')+'</ol>';}).join('')+'</div>'+
  '<div class="bar" aria-hidden="true"><i></i></div></div>'+
  '<div class="stg" data-r="fade" style="--i:2">'+T.map(function(t,ti){
    return '<div class="pane'+(ti?'':' on')+'"'+paneAttr(id,ti)+'><ol class="sl">'+t.steps.map(function(s,i){
      return '<li class="s"><span class="num" aria-hidden="true">'+pad(i)+'</span><span class="nd">'+H.i(s.i)+'</span><span class="lb">'+lab(C,i)+'</span><h3 class="h3">'+esc(s.t)+'</h3></li>';}).join('')+'</ol></div>';}).join('')+
  '</div></div></div></div>';},
init:function(root,A){if(A.RM)root.classList.add('rm');tabs(root,A);
 var rec=A.track(root.querySelector('.pin')),bar=root.querySelector('.bar i'),sl=$$(root,'.sl'),ix=$$(root,'.ix'),last=-1;
 function flat(){sl.forEach(function(o){$$(o,'.s').forEach(function(s){s.style.opacity='';s.style.transform='';s.__s={};});});last=-1;}
 A.frame(function(F){
  if(F.m||A.RM){if(last!==-2){flat();last=-2;}return;}
  var s=A.stick(rec),idx=Math.min(4,Math.floor(s*5));
  U.sty(bar,'transform','scaleX('+s.toFixed(4)+')');
  if(idx===last)return;last=idx;
  sl.forEach(function(o){$$(o,'.s').forEach(function(el,i){U.sty(el,'opacity',i===idx?'1':'0');U.sty(el,'transform',i===idx?'translate3d(0,0,0)':'translate3d(0,'+(i<idx?-26:26)+'px,0)');});});
  ix.forEach(function(o){$$(o,'li').forEach(function(li,i){li.classList.toggle('on',i===idx);});});
 });}},

/* ---------------------------------------------------------------- 4. vertical editorial timeline */
{n:'Editorial timeline',tone:'paper',
css:tlCss('.how-v4')+paneCss('.how-v4')+`
.how-v4{${PADV}}
.how-v4 .g{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(40px,7vw,120px);align-items:start}
.how-v4 .l{align-self:stretch}
.how-v4 .ls{position:sticky;top:120px}
.how-v4 .h2{margin-top:20px}
.how-v4 .lead{margin-top:22px;max-width:420px}
.how-v4 .tw{margin-top:34px}
.how-v4 .pane{position:relative}
.how-v4 .tlx{list-style:none;margin:0;padding:0;position:relative}
.how-v4 .rail{position:absolute;left:calc(clamp(64px,7vw,104px) - 1px);top:0;bottom:0;width:1px;background:var(--line)}
.how-v4 .rail i{position:absolute;inset:0;background:var(--ink);transform-origin:top;transform:scaleY(0)}
.how-v4 .row{display:grid;grid-template-columns:clamp(64px,7vw,104px) 1fr;align-items:start;border-top:1px solid var(--line)}
.how-v4 .row:last-child{border-bottom:1px solid var(--line)}
.how-v4 .num{padding-top:clamp(26px,3vw,38px);font:italic 600 clamp(40px,4.4vw,68px)/.9 var(--fs);letter-spacing:-.02em;color:var(--text);opacity:.2;transition:opacity .8s var(--ease)}
.how-v4 .row.on .num{opacity:1}
.how-v4 .c{position:relative;padding:clamp(28px,3vw,40px) 0 clamp(28px,3vw,40px) clamp(24px,3vw,44px)}
.how-v4 .c::before{content:"";position:absolute;left:-5px;top:clamp(40px,4vw,54px);width:9px;height:9px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1.5px rgba(20,29,45,.35);transition:background-color .6s,box-shadow .6s}
.how-v4 .row.on .c::before{background:var(--acc);box-shadow:0 0 0 4px rgba(232,121,58,.16)}
.how-v4 .meta{display:flex;align-items:center;gap:12px;font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.how-v4 .meta .ic{width:18px;height:18px;color:var(--text)}
.how-v4 .h3{margin-top:14px;font-size:clamp(24px,2.5vw,38px);line-height:1.08;letter-spacing:-.028em;transition:transform .7s var(--ease)}
.how-v4 .row:hover .h3{transform:translateX(6px)}
@media (max-width:1023px){.how-v4 .g{grid-template-columns:1fr}.how-v4 .ls{position:static}}
`,
html:function(C,H){var id='how-v4';
 return '<div class="wrap g"><div class="l"><div class="ls">'+eb(C)+h2(C)+lead(C)+'<div class="tw" data-r style="--i:3">'+tl(C,id)+'</div></div></div>'+
  '<div class="panes" data-r="fade">'+C.how.tabs.map(function(t,ti){
    return '<div class="pane'+(ti?'':' on')+'"'+paneAttr(id,ti)+'><span class="rail" aria-hidden="true"><i></i></span><ol class="tlx">'+t.steps.map(function(s,i){
      return '<li class="row st" style="--k:'+i+'"><span class="num" aria-hidden="true">'+pad(i)+'</span><div class="c"><div class="meta">'+H.i(s.i)+'<span>'+lab(C,i)+'</span></div><h3 class="h3">'+esc(s.t)+'</h3></div></li>';}).join('')+'</ol></div>';}).join('')+
  '</div></div>';},
init:function(root,A){tabs(root,A);
 var rec=A.track(root.querySelector('.panes')),rails=$$(root,'.rail i'),rows=$$(root,'.row'),cur=A.RM?1:0;
 A.frame(function(F){var tg=A.RM?1:U.clamp((F.y+F.vh*.62-rec.top)/Math.max(1,rec.h),0,1);
  cur+=(tg-cur)*(1-Math.exp(-F.dt*6));if(Math.abs(tg-cur)<.0005)cur=tg;
  for(var i=0;i<rails.length;i++)U.sty(rails[i],'transform','scaleY('+cur.toFixed(4)+')');
  for(var j=0;j<rows.length;j++){var on=cur>=((j%5)+.25)/5;if(rows[j].__on!==on){rows[j].__on=on;rows[j].classList.toggle('on',on);}}
 });}},

/* ---------------------------------------------------------------- 5. segmented journey bar */
{n:'Journey bar',tone:'paper',
css:tlCss('.how-v5')+paneCss('.how-v5')+`
.how-v5{${PADV}}
.how-v5 .hd{text-align:center;max-width:760px;margin:0 auto}
.how-v5 .h2{margin-top:20px}
.how-v5 .lead{margin:20px auto 0;max-width:520px}
.how-v5 .tw{margin-top:36px;display:flex;justify-content:center}
.how-v5 .panes{margin-top:clamp(40px,5vw,64px)}
.how-v5 .jb{list-style:none;margin:0;padding:0;display:flex;border-radius:30px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 40px 80px -60px rgba(20,29,45,.45);overflow:hidden}
.how-v5 .sg{position:relative;flex:1 1 0;min-width:0;transition:flex-grow .8s var(--ease),background-color .6s}
.how-v5 .sg+.sg{box-shadow:-1px 0 0 var(--line)}
.how-v5 .fl{position:absolute;left:0;right:0;top:0;height:3px;background:var(--ink);transform:scaleX(0);transform-origin:left;transition:transform .3s}
.how-v5 .sg:last-child .fl{background:var(--acc)}
.how-v5 .panes.in .pane.on .fl{transform:scaleX(1);transition:transform .6s cubic-bezier(.45,0,.55,1) calc(var(--k)*520ms + 380ms)}
.how-v5 .bx{display:flex;flex-direction:column;min-height:clamp(220px,19vw,270px);padding:clamp(22px,2.2vw,32px)}
.how-v5 .lb{font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.how-v5 .nd{display:grid;place-items:center;width:54px;height:54px;margin:auto 0 22px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);transition:background-color .6s,color .6s,transform .8s var(--ease)}
.how-v5 .h3{font-size:clamp(17px,1.45vw,21px)}
@media (hover:hover) and (min-width:1024px){
 .how-v5 .jb:hover .sg{flex-grow:.86}
 .how-v5 .jb .sg:hover{flex-grow:1.55;background:rgba(242,240,236,.6)}
 .how-v5 .sg:hover .nd{background:var(--ink);color:var(--on);transform:translateY(-4px)}
}
@media (max-width:899px){
 .how-v5 .jb{flex-direction:column;border-radius:24px}
 .how-v5 .sg+.sg{box-shadow:0 -1px 0 var(--line)}
 .how-v5 .fl{right:auto;bottom:0;width:3px;height:auto;transform:scaleY(0);transform-origin:top}
 .how-v5 .panes.in .pane.on .fl{transform:scaleY(1)}
 .how-v5 .bx{min-height:0;display:grid;grid-template-columns:48px 1fr;column-gap:16px;align-items:center;padding:20px 22px}
 .how-v5 .nd{grid-row:1/3;margin:0;width:48px;height:48px}
 .how-v5 .lb{align-self:end}.how-v5 .h3{margin-top:6px;align-self:start}
}`,
html:function(C,H){var id='how-v5';
 return '<div class="wrap"><div class="hd">'+eb(C)+h2(C)+lead(C)+'</div><div class="tw" data-r style="--i:3">'+tl(C,id)+'</div>'+
  '<div class="panes" data-r="fade">'+C.how.tabs.map(function(t,ti){
    return '<div class="pane'+(ti?'':' on')+'"'+paneAttr(id,ti)+'><ol class="jb">'+t.steps.map(function(s,i){
      return '<li class="sg" style="--k:'+i+'"><span class="fl" aria-hidden="true"></span><div class="bx st" style="--k:'+i+'"><span class="lb">'+lab(C,i)+'</span><span class="nd">'+H.i(s.i)+'</span><h3 class="h3">'+esc(s.t)+'</h3></div></li>';}).join('')+'</ol></div>';}).join('')+
  '</div></div>';},
init:function(root,A){tabs(root,A);}},

/* ---------------------------------------------------------------- 6. large-numeral editorial cards */
{n:'Numeral cards',tone:'stone',
css:tlCss('.how-v6')+paneCss('.how-v6')+`
.how-v6{${PADV}}
.how-v6 .hd{display:grid;grid-template-columns:1fr minmax(0,440px);gap:28px 72px;align-items:end}
.how-v6 .h2{margin-top:20px}
.how-v6 .hd .r .tl{margin-top:28px}
.how-v6 .panes{margin-top:clamp(36px,4vw,56px)}
.how-v6 .cs{list-style:none;margin:0;padding:120px 0 0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
.how-v6 .cs>li{will-change:transform}
.how-v6 .cd{position:relative;display:flex;flex-direction:column;justify-content:space-between;min-height:clamp(280px,25vw,340px);padding:clamp(20px,1.8vw,28px);border-radius:24px;background:var(--card);box-shadow:0 0 0 1px rgba(20,29,45,.07),0 30px 60px -50px rgba(20,29,45,.5);transition:transform .7s var(--ease),box-shadow .7s var(--ease)}
.how-v6 .cd:hover{transform:translateY(-6px);box-shadow:0 0 0 1px rgba(20,29,45,.1),0 40px 70px -46px rgba(20,29,45,.55)}
.how-v6 .num{font:italic 600 clamp(64px,6.6vw,108px)/.82 var(--fs);letter-spacing:-.03em;color:rgba(20,29,45,.13)}
.how-v6 .nd{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}
.how-v6 .lb{display:block;margin-top:18px;font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.how-v6 .h3{margin-top:10px;font-size:clamp(17px,1.45vw,21px)}
.how-v6 li:last-child .cd{background:var(--ink);color:var(--on)}
.how-v6 li:last-child .num{color:var(--acc-soft);opacity:.75}
.how-v6 li:last-child .nd{background:rgba(242,240,236,.08);box-shadow:inset 0 0 0 1px var(--on-line)}
.how-v6 li:last-child .lb{color:var(--on-muted)}
@media (max-width:1023px){
 .how-v6 .hd{grid-template-columns:1fr}
 .how-v6 .cs{display:flex;gap:12px;padding:4px var(--pad) 8px;margin:0 calc(var(--pad) * -1);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 var(--pad);scrollbar-width:none;-webkit-overflow-scrolling:touch}
 .how-v6 .cs::-webkit-scrollbar{display:none}
 .how-v6 .cs>li{flex:0 0 min(72%,300px);scroll-snap-align:start;transform:none!important}
 .how-v6 .cd{min-height:250px}
}`,
html:function(C,H){var id='how-v6';
 return '<div class="wrap"><div class="hd"><div>'+eb(C)+h2(C)+'</div><div class="r">'+lead(C)+'<div data-r style="--i:3">'+tl(C,id)+'</div></div></div>'+
  '<div class="panes" data-r="fade">'+C.how.tabs.map(function(t,ti){
    return '<div class="pane'+(ti?'':' on')+'"'+paneAttr(id,ti)+'><ol class="cs" tabindex="0" aria-label="'+esc(t.t)+'">'+t.steps.map(function(s,i){
      return '<li style="--k:'+i+'"><div class="st" style="--k:'+i+'"><div class="cd"><span class="num" aria-hidden="true">'+pad(i)+'</span><div><span class="nd">'+H.i(s.i)+'</span><span class="lb">'+lab(C,i)+'</span><h3 class="h3">'+esc(s.t)+'</h3></div></div></div></li>';}).join('')+'</ol></div>';}).join('')+
  '</div></div>';},
init:function(root,A){tabs(root,A);
 var rec=A.track(root.querySelector('.panes')),lis=$$(root,'.cs>li'),cur=A.RM?1:0;
 /* the five cards rise into a gentle staircase toward "Your Results" as the row enters */
 A.frame(function(F){if(F.m)return;var tg=A.RM?1:U.eo(U.clamp((F.y+F.vh*.95-rec.top)/(F.vh*.6),0,1));
  cur+=(tg-cur)*(1-Math.exp(-F.dt*5));if(Math.abs(tg-cur)<.0005)cur=tg;
  for(var i=0;i<lis.length;i++){var k=i%5;U.sty(lis[i],'transform','translate3d(0,'+(-k*28*cur+ (1-cur)*k*10).toFixed(2)+'px,0)');}
 });}}
]);
})();
