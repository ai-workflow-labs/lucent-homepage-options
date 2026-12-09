/* Services: "what we do". Six options. Copy from C.services only; extra photos are decorative (alt=""). */
(function(){
var IM=['img/site/mri-hero-real.webp','img/site/mri-whole-body-real.webp','img/site/ct-hero-real.webp','img/site/us-hero-real.webp',
  'img/site/xray-hero-real.webp','img/site/mammo-3d-real.webp','img/site/mammo-screening-real.webp','img/site/about-story-real.webp'];
function nn(i){return (i<9?'0':'')+(i+1);}
function pic(i,cls,ex){return '<img src="'+IM[i]+'" alt="" width="671" height="503"'+(cls?' class="'+cls+'"':'')+' loading="lazy" decoding="async"'+(ex||'')+'>';}
function head(C,H){var s=C.services;return '<div class="eb" data-r="fade">'+H.esc(s.eyebrow)+'</div><h2 class="h2" data-r="line">'+H.h(s.h,{lines:1})+'</h2>';}
function more(C,H,cls){return '<span class="'+(cls||'more')+'">'+H.esc(C.services.more)+H.i('arrow')+'</span>';}
var RMQ='@media (prefers-reduced-motion:reduce){';

S.add('services',[

/* ------------------------------------------------------------------ 1. live, refined */
{n:'Refined cards',tone:'paper',css:`
.services-v1{padding:clamp(72px,9vw,140px) 0}
.services-v1 .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:24px 48px;flex-wrap:wrap;margin-bottom:clamp(36px,4.5vw,64px)}
.services-v1 .h2{margin-top:20px}
.services-v1 .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(12px,1.3vw,20px);list-style:none;margin:0;padding:0}
.services-v1 .grid>li{display:flex}
.services-v1 .cd{position:relative;display:flex;flex-direction:column;width:100%;padding:clamp(24px,2.3vw,34px);border-radius:var(--r);background:var(--card);border:1px solid rgba(20,29,45,.07);box-shadow:0 1px 2px rgba(20,29,45,.04),0 24px 48px -38px rgba(20,29,45,.3);transition:transform .8s var(--ease),box-shadow .8s var(--ease),border-color .4s}
.services-v1 .cd:hover{transform:translateY(-6px);border-color:rgba(20,29,45,.14);box-shadow:0 1px 2px rgba(20,29,45,.05),0 44px 70px -44px rgba(20,29,45,.45)}
.services-v1 .ico{width:48px;height:48px;border-radius:15px;display:grid;place-items:center;background:var(--stone);color:var(--ink);transition:background .5s var(--ease),color .5s var(--ease)}
.services-v1 .cd:hover .ico{background:var(--ink);color:var(--on)}
.services-v1 .h3{margin-top:34px}
.services-v1 .d{margin-top:10px;flex:1;font-size:15px;line-height:1.6;color:var(--muted)}
.services-v1 .more{margin-top:28px;display:inline-flex;align-items:center;gap:8px;font:600 14px/1 var(--fb);color:var(--acc-ink)}
.services-v1 .more .ic{width:15px;height:15px;transition:transform .5s var(--ease)}
.services-v1 .cd:hover .more .ic{transform:translateX(5px)}
@media (max-width:1023px){.services-v1 .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:599px){.services-v1 .grid{grid-template-columns:1fr;gap:10px}
 .services-v1 .cd{display:grid;grid-template-columns:46px 1fr;column-gap:18px;padding:22px 20px}
 .services-v1 .ico{grid-row:1/4;width:46px;height:46px}.services-v1 .h3{margin-top:2px}
 .services-v1 .d,.services-v1 .more{grid-column:2}.services-v1 .more{margin-top:14px}}
`,html:function(C,H){var s=C.services;
 return '<div class="wrap"><div class="hd"><div>'+head(C,H)+'</div><div data-r="fade" style="--i:3">'+H.lnk(s.all)+'</div></div>'+
 '<ul class="grid">'+s.items.map(function(it,i){return '<li data-r style="--i:'+(i%4+(i>3?1:0))+'">'+H.a(it,'cd',
   '<span class="ico">'+H.i(it.i)+'</span><h3 class="h3">'+H.esc(it.t)+'</h3><p class="d">'+H.esc(it.d)+'</p>'+more(C,H))+'</li>';}).join('')+'</ul></div>';}},

/* ------------------------------------------------------------------ 2. editorial index, photo follows the cursor */
{n:'Editorial index',tone:'paper',css:`
.services-v2{padding:clamp(72px,9vw,140px) 0}
.services-v2 .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:24px 48px;flex-wrap:wrap;margin-bottom:clamp(40px,5vw,80px)}
.services-v2 .h2{margin-top:20px}
.services-v2 .list{position:relative;list-style:none;margin:0;padding:0;border-bottom:1px solid var(--line)}
.services-v2 .list>li{position:relative}
.services-v2 .list>li:not(.fl)::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--line);transform:scaleX(0);transform-origin:0 50%;transition:transform 1.3s var(--ease);transition-delay:calc(var(--i,0) * 70ms)}
.services-v2 .list>li.in::before{transform:none}
.services-v2 .row{position:relative;display:grid;grid-template-columns:72px minmax(0,1.2fr) minmax(0,1fr) auto;align-items:center;gap:24px;padding:clamp(24px,2.5vw,36px) 0;transition:opacity .5s var(--ease)}
.services-v2 .n{font:500 13px/1 var(--fb);letter-spacing:.08em;color:var(--muted);font-variant-numeric:tabular-nums}
.services-v2 .th{display:none}
.services-v2 .t{font:600 clamp(24px,2.5vw,38px)/1.08 var(--fd);letter-spacing:-.028em;transition:transform .8s var(--ease)}
.services-v2 .d{font-size:15px;line-height:1.55;color:var(--muted);max-width:34ch}
.services-v2 .go{display:inline-flex;align-items:center;gap:14px;font:600 14px/1 var(--fb);color:var(--muted);transition:color .4s}
.services-v2 .go .ic{width:16px;height:16px}
.services-v2 .ar{width:46px;height:46px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;color:var(--ink);transition:background .45s var(--ease),border-color .45s,color .45s,transform .7s var(--ease)}
.services-v2 .row:hover .go,.services-v2 .row:focus-visible .go{color:var(--acc-ink)}
.services-v2 .row:hover .ar,.services-v2 .row:focus-visible .ar{background:var(--ink);border-color:var(--ink);color:var(--on);transform:rotate(-45deg)}
.services-v2 .row:hover .t,.services-v2 .row:focus-visible .t{transform:translateX(14px)}
@media (hover:hover) and (pointer:fine){.services-v2 .list:hover .row:not(:hover){opacity:.42}}
.services-v2 .list>li.fl{position:absolute;left:0;top:0;width:clamp(240px,21vw,320px);aspect-ratio:4/3;z-index:3;pointer-events:none;will-change:transform}
.services-v2 .fr{position:absolute;inset:0;border-radius:18px;overflow:hidden;background:var(--stone);box-shadow:0 34px 70px -34px rgba(20,29,45,.5);opacity:0;transform:scale(.86);transition:opacity .45s var(--ease),transform .8s var(--ease)}
.services-v2 .fl.on .fr{opacity:1;transform:none}
.services-v2 .fr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.1);transition:opacity .55s var(--ease),transform 1.3s var(--ease)}
.services-v2 .fr img.on{opacity:1;transform:none}
@media (max-width:1023px){
 .services-v2 .row{grid-template-columns:84px minmax(0,1fr);gap:6px 20px;align-items:start;padding:24px 0}
 .services-v2 .th{display:block;grid-row:1/span 4;width:84px;aspect-ratio:1;border-radius:16px;overflow:hidden;background:var(--stone)}
 .services-v2 .th img{width:100%;height:100%;object-fit:cover}
 .services-v2 .n,.services-v2 .t,.services-v2 .d,.services-v2 .go{grid-column:2}
 .services-v2 .t{font-size:clamp(21px,3.4vw,28px)}
 .services-v2 .d{font-size:14.5px}
 .services-v2 .go{margin-top:8px;color:var(--acc-ink);gap:10px}.services-v2 .ar{width:30px;height:30px}
 .services-v2 .fl{display:none}}
@media (max-width:599px){.services-v2 .row{grid-template-columns:64px minmax(0,1fr);column-gap:16px}.services-v2 .th{width:64px;border-radius:13px}}
`,html:function(C,H){var s=C.services;
 return '<div class="wrap"><div class="hd"><div>'+head(C,H)+'</div><div data-r="fade" style="--i:3">'+H.lnk(s.all)+'</div></div>'+
 '<ul class="list">'+s.items.map(function(it,i){return '<li data-r="fade" style="--i:'+i+'">'+H.a(it,'row',
   '<span class="th">'+pic(i)+'</span><span class="n">'+nn(i)+'</span><h3 class="t">'+H.esc(it.t)+'</h3><p class="d">'+H.esc(it.d)+'</p>'+
   '<span class="go"><span>'+H.esc(s.more)+'</span><span class="ar">'+H.i('arrow')+'</span></span>')+'</li>';}).join('')+
 '<li class="fl" aria-hidden="true"><div class="fr">'+s.items.map(function(it,i){return pic(i);}).join('')+'</div></li></ul></div>';},
init:function(root,A){
 var list=root.querySelector('.list'),fl=root.querySelector('.fl'),ims=[].slice.call(fl.querySelectorAll('img')),rows=[].slice.call(root.querySelectorAll('.row'));
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 var r=A.track(list),act=-1,x=0,y=0,snap=true,kb=null;
 function set(i){if(i===act)return;if(act<0)snap=true;act=i;fl.classList.toggle('on',i>=0);ims.forEach(function(im,j){im.classList.toggle('on',j===i);});}
 rows.forEach(function(row,i){
   A.on(row,'mouseenter',function(){kb=null;set(i);});
   A.on(row,'focus',function(){kb={x:row.offsetWidth*0.5,y:row.offsetTop+row.offsetHeight/2};set(i);});
   A.on(row,'blur',function(){if(kb){kb=null;set(-1);}});});
 A.on(list,'mouseleave',function(){set(-1);});
 A.frame(function(F){if(F.m||act<0)return;
   var fw=Math.min(320,Math.max(240,F.vw*0.21)),fh=fw*0.75,tx,ty;
   if(kb){tx=kb.x;ty=kb.y;}else{tx=(F.mx+1)/2*F.vw-r.left+36;ty=(F.my+1)/2*F.vh+F.y-r.top;}
   tx=U.clamp(tx,0,r.w-fw);ty=U.clamp(ty-fh/2,-fh*0.2,r.h-fh*0.8);
   if(snap||A.RM){x=tx;y=ty;snap=false;}else{var k=1-Math.exp(-F.dt*9);x+=(tx-x)*k;y+=(ty-y)*k;}
   var rot=A.RM?0:U.clamp((tx-x)*0.025,-4,4);
   U.sty(fl,'transform','translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+rot.toFixed(2)+'deg)');});
}},

/* ------------------------------------------------------------------ 3. pinned story: the photo changes as each service passes */
{n:'Pinned story',tone:'paper',css:`
.services-v3{padding:clamp(72px,9vw,140px) 0}
.services-v3 .h2{margin-top:20px}
.services-v3 .nav{list-style:none;margin:clamp(36px,4vw,56px) 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:36px 20px}
.services-v3 .it{display:grid;grid-template-columns:36px minmax(0,1fr);gap:0 10px}
.services-v3 .mi{grid-column:1/-1;display:block;aspect-ratio:16/10;border-radius:18px;overflow:hidden;margin-bottom:18px;background:var(--stone)}
.services-v3 .mi img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
.services-v3 .it:hover .mi img{transform:scale(1.04)}
.services-v3 .n{font:500 12.5px/1 var(--fb);letter-spacing:.08em;color:var(--muted);padding-top:7px;font-variant-numeric:tabular-nums}
.services-v3 .t{font:600 clamp(19px,1.5vw,22px)/1.25 var(--fd);letter-spacing:-.015em;transition:color .4s}
.services-v3 .ex{display:grid;grid-template-rows:1fr}
.services-v3 .exi{overflow:hidden;min-height:0}
.services-v3 .d{padding-top:8px;font-size:15px;line-height:1.55;color:var(--muted);max-width:40ch}
.services-v3 .more{display:inline-flex;align-items:center;gap:8px;margin-top:12px;font:600 14px/1 var(--fb);color:var(--acc-ink)}
.services-v3 .more .ic{width:15px;height:15px;transition:transform .5s var(--ease)}
.services-v3 .it:hover .more .ic{transform:translateX(4px)}
.services-v3 .all{margin-top:clamp(36px,4vw,48px)}
.services-v3 .ph{display:none}
@media (min-width:1024px) and (min-height:760px){
 .services-v3{padding:0}
 .services-v3 .pin{height:calc(100vh + 8 * 46vh)}
 .services-v3 .st{position:sticky;top:0;height:100vh;display:flex;align-items:center;padding-top:var(--hh)}
 .services-v3 .gr{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1fr);gap:clamp(48px,6vw,112px);align-items:center}
 .services-v3 .nav{display:block;margin-top:clamp(28px,3.5vh,44px)}
 .services-v3 .mi{display:none}
 .services-v3 .it{padding:clamp(6px,1vh,10px) 0;opacity:.56;transition:opacity .6s var(--ease)}
 .services-v3 .it:hover{opacity:.8}
 .services-v3 .it.on{opacity:1}
 .services-v3 .ex{grid-template-rows:0fr;transition:grid-template-rows .8s var(--ease)}
 .services-v3 .it.on .ex{grid-template-rows:1fr}
 .services-v3 .d{opacity:0;transform:translateY(6px);transition:opacity .5s,transform .8s var(--ease)}
 .services-v3 .it.on .d{opacity:1;transform:none;transition-delay:.15s}
 .services-v3 .more{margin-bottom:6px}
 .services-v3 .all{margin-top:clamp(24px,3.5vh,40px)}
 .services-v3 .ph{display:block;position:relative;width:100%;aspect-ratio:4/3.3;max-height:calc(100vh - var(--hh) - 96px);border-radius:28px;overflow:hidden;background:var(--stone);box-shadow:0 50px 90px -60px rgba(20,29,45,.55)}
 .services-v3 .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(100% 0 0 0);transform:scale(1.14);transition:clip-path 1.15s var(--ease2),transform 1.8s var(--ease)}
 .services-v3 .ph img.on{clip-path:inset(0 0 0 0);transform:scale(calc(1.06 - var(--k,0) * .06))}
 .services-v3 .ph::after{content:"";position:absolute;inset:auto 0 0;height:34%;background:linear-gradient(180deg,transparent,rgba(14,21,34,.5));z-index:9;pointer-events:none}
 .services-v3 .ctr{position:absolute;left:24px;bottom:24px;z-index:10;display:flex;align-items:center;gap:14px;color:#fff;font:600 13px/1 var(--fb);letter-spacing:.08em;font-variant-numeric:tabular-nums}
 .services-v3 .ctr .ico{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
 .services-v3 .ctr .ico .ic{position:absolute;opacity:0;transition:opacity .5s}
 .services-v3 .ctr .ico .ic.on{opacity:1}
 .services-v3 .ctr .of{opacity:.6}
 .services-v3 .bar{position:absolute;left:24px;right:24px;bottom:0;height:2px;z-index:10;background:rgba(255,255,255,.22);transform-origin:0 50%}
 .services-v3 .bar i{position:absolute;inset:0;background:#fff;transform-origin:0 50%;transform:scaleX(0)}
}
@media (max-width:1023px){.services-v3 .nav{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:599px){.services-v3 .nav{grid-template-columns:1fr;gap:32px}}
@media (prefers-reduced-motion:reduce){.services-v3 .ph img{transition:none}}
`,html:function(C,H){var s=C.services;
 return '<div class="pin"><div class="st"><div class="wrap gr"><div class="lt">'+head(C,H)+
 '<ol class="nav">'+s.items.map(function(it,i){return '<li data-r style="--i:'+(i%4)+'">'+H.a(it,'it'+(i?'':' on'),
   '<span class="mi">'+pic(i)+'</span><span class="n">'+nn(i)+'</span><span class="tx"><h3 class="t">'+H.esc(it.t)+'</h3><span class="ex"><span class="exi"><p class="d">'+H.esc(it.d)+'</p>'+more(C,H)+'</span></span></span>')+'</li>';}).join('')+'</ol>'+
 '<div class="all" data-r="fade">'+H.lnk(s.all)+'</div></div>'+
 '<div class="ph" aria-hidden="true" data-r="fade">'+s.items.map(function(it,i){return pic(i,i?'':'on',' style="z-index:'+(i+1)+'"');}).join('')+
 '<div class="ctr"><span class="ico">'+s.items.map(function(it,i){return H.i(it.i,i?'':'on');}).join('')+'</span><span class="c">01</span><span class="of">/ 08</span></div><div class="bar"><i></i></div></div>'+
 '</div></div></div>';},
init:function(root,A){
 var mq=matchMedia('(min-width:1024px) and (min-height:760px)'),on=mq.matches;A.on(mq,'change',function(){on=mq.matches;A.relayout();});
 var pin=root.querySelector('.pin'),r=A.track(pin),its=[].slice.call(root.querySelectorAll('.it')),ims=[].slice.call(root.querySelectorAll('.ph img')),
   ics=[].slice.call(root.querySelectorAll('.ctr .ic')),c=root.querySelector('.ctr .c'),bar=root.querySelector('.bar i'),ph=root.querySelector('.ph'),cur=0;
 function set(i){if(i===cur)return;cur=i;its.forEach(function(it,j){it.classList.toggle('on',j===i);});ims.forEach(function(im,j){im.classList.toggle('on',j<=i);});
   ics.forEach(function(ic,j){ic.classList.toggle('on',j===i);});c.textContent=nn(i);}
 A.frame(function(F){if(!on)return;var p=A.stick(r),f=p*8,i=Math.min(7,Math.floor(f));set(i);
   U.sty(bar,'transform','scaleX('+p.toFixed(4)+')');if(!A.RM)ph.style.setProperty('--k',U.clamp(f-i,0,1).toFixed(3));});
}},

/* ------------------------------------------------------------------ 4. photo rail: drag, arrows, keys */
{n:'Photo rail',tone:'paper',css:`
.services-v4{padding:clamp(72px,9vw,140px) 0;overflow:hidden}
.services-v4 .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:28px 48px;flex-wrap:wrap;margin-bottom:clamp(36px,4.5vw,64px)}
.services-v4 .h2{margin-top:20px}
.services-v4 .ctl{display:flex;align-items:center;gap:28px}
.services-v4 .nb{display:flex;gap:10px}
.services-v4 .nb button{width:50px;height:50px;border-radius:50%;border:1px solid rgba(20,29,45,.18);background:transparent;display:grid;place-items:center;cursor:pointer;color:var(--ink);transition:background .4s var(--ease),color .4s,border-color .4s,opacity .4s}
.services-v4 .nb button:hover{background:var(--ink);color:var(--on);border-color:var(--ink)}
.services-v4 .nb button[disabled]{opacity:.3;cursor:default;background:transparent;color:var(--ink);border-color:rgba(20,29,45,.18)}
.services-v4 .nb .pv .ic{transform:scaleX(-1)}
.services-v4 .rail{--edge:max(var(--pad),calc((100vw - var(--max)) / 2 + var(--pad)));overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding-left:var(--edge);scrollbar-width:none;cursor:grab;overscroll-behavior-x:contain;outline-offset:-2px}
.services-v4 .rail::-webkit-scrollbar{display:none}
.services-v4 .rail.drag{cursor:grabbing;scroll-snap-type:none;user-select:none;-webkit-user-select:none}
.services-v4 .rail.drag a{pointer-events:none}
.services-v4 .trk{display:flex;gap:clamp(14px,1.6vw,24px);list-style:none;margin:0;padding:4px var(--edge) 8px;width:max-content}
.services-v4 .trk>li{width:clamp(262px,24vw,350px);flex:none;scroll-snap-align:start}
.services-v4 .cd{display:block;-webkit-user-drag:none}
.services-v4 .fig{position:relative;display:block;aspect-ratio:4/5;border-radius:22px;overflow:hidden;background:var(--stone);transform:translateZ(0)}
.services-v4 .zm{position:absolute;inset:0;transition:transform 1.4s var(--ease)}
.services-v4 .fig img{position:absolute;top:0;left:-10%;width:120%;height:100%;max-width:none;object-fit:cover;will-change:transform;-webkit-user-drag:none}
.services-v4 .cd:hover .zm{transform:scale(1.045)}
.services-v4 .ico{position:absolute;left:16px;top:16px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(251,250,248,.9);color:var(--ink);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.services-v4 .ico .ic{width:18px;height:18px}
.services-v4 .tx{display:block;padding:22px 4px 0}
.services-v4 .d{margin-top:8px;font-size:15px;line-height:1.55;color:var(--muted)}
.services-v4 .more{display:inline-flex;align-items:center;gap:8px;margin-top:16px;font:600 14px/1 var(--fb);color:var(--acc-ink)}
.services-v4 .more .ic{width:15px;height:15px;transition:transform .5s var(--ease)}
.services-v4 .cd:hover .more .ic{transform:translateX(5px)}
.services-v4 .pg{position:relative;margin-top:clamp(32px,4vw,52px);height:2px;border-radius:2px;background:var(--line);overflow:hidden}
.services-v4 .pg i{position:absolute;top:0;bottom:0;left:0;width:var(--w,30%);background:var(--ink);border-radius:2px;transform:translateX(0);transition:transform .25s linear}
@media (max-width:1023px){.services-v4 .nb{display:none}}
@media (max-width:599px){.services-v4 .trk>li{width:78vw}.services-v4 .hd{margin-bottom:28px}}
`,html:function(C,H){var s=C.services;
 return '<div class="wrap hd"><div>'+head(C,H)+'</div><div class="ctl" data-r="fade" style="--i:3">'+H.lnk(s.all)+
 '<span class="nb"><button type="button" class="pv" aria-label="Previous">'+H.i('arrow')+'</button><button type="button" class="nx" aria-label="Next">'+H.i('arrow')+'</button></span></div></div>'+
 '<div class="rail" tabindex="0" role="region" aria-label="'+H.esc(s.eyebrow)+'"><ul class="trk">'+s.items.map(function(it,i){return '<li data-r="right" style="--i:'+Math.min(i,5)+'">'+H.a(it,'cd',
   '<span class="fig"><span class="zm">'+pic(i,'',' draggable="false"')+'</span><span class="ico">'+H.i(it.i)+'</span></span><span class="tx"><h3 class="h3">'+H.esc(it.t)+'</h3><p class="d">'+H.esc(it.d)+'</p>'+more(C,H)+'</span>')+'</li>';}).join('')+
 '</ul></div><div class="wrap"><div class="pg" aria-hidden="true"><i></i></div></div>';},
init:function(root,A){
 var rail=root.querySelector('.rail'),lis=[].slice.call(root.querySelectorAll('.trk>li')),ims=lis.map(function(li){return li.querySelector('img');}),
   pv=root.querySelector('.pv'),nx=root.querySelector('.nx'),bar=root.querySelector('.pg i'),pg=root.querySelector('.pg');
 var sl=0,max=1,cw=1,step=300,offs=[],down=false,sx=0,s0=0,moved=false;
 function measure(){cw=rail.clientWidth;max=Math.max(1,rail.scrollWidth-cw);offs=lis.map(function(li){return li.offsetLeft+li.offsetWidth/2;});
   step=lis[1]?lis[1].offsetLeft-lis[0].offsetLeft:300;pg.style.setProperty('--w',Math.max(8,cw/rail.scrollWidth*100).toFixed(2)+'%');read();}
 function read(){sl=rail.scrollLeft;var p=U.clamp(sl/max,0,1);bar.style.transform='translateX('+(p*(1/Math.max(.08,cw/rail.scrollWidth)-1)*100).toFixed(2)+'%)';
   pv.disabled=sl<4;nx.disabled=sl>max-4;}
 A.on(rail,'scroll',read,{passive:true});A.on(window,'resize',measure);A.after(60,measure);A.after(900,measure);
 A.on(pv,'click',function(){rail.scrollBy({left:-step,behavior:'smooth'});});
 A.on(nx,'click',function(){rail.scrollBy({left:step,behavior:'smooth'});});
 A.on(rail,'wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){rail.scrollLeft+=e.deltaX;e.preventDefault();}},{passive:false});
 A.on(rail,'pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;sx=e.clientX;s0=rail.scrollLeft;});
 A.on(window,'pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(!moved&&Math.abs(dx)>5){moved=true;rail.classList.add('drag');}if(moved)rail.scrollLeft=s0-dx;});
 A.on(window,'pointerup',function(){if(!down)return;down=false;if(moved){var v=rail.scrollLeft;rail.classList.remove('drag');rail.scrollLeft=v;}});
 A.on(rail,'click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
 if(A.RM)return;
 A.frame(function(F){if(!offs.length)return;for(var i=0;i<ims.length;i++){var c=(offs[i]-sl-cw/2)/cw;U.sty(ims[i],'transform','translate3d('+(U.clamp(c,-1.2,1.2)*-7).toFixed(2)+'%,0,0)');}});
}},

/* ------------------------------------------------------------------ 5. bento: photo and quiet tiles in one composed grid */
{n:'Bento grid',tone:'paper',css:`
.services-v5{padding:clamp(72px,9vw,140px) 0}
.services-v5 .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:24px 48px;flex-wrap:wrap;margin-bottom:clamp(36px,4.5vw,64px)}
.services-v5 .h2{margin-top:20px}
.services-v5 .bento{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:clamp(220px,19.5vw,286px);gap:clamp(10px,1.1vw,16px);list-style:none;margin:0;padding:0}
.services-v5 .bento>li{display:flex;min-width:0}
.services-v5 .b0{grid-column:1/3;grid-row:1/3}.services-v5 .b1{grid-column:3/5;grid-row:1}.services-v5 .b2{grid-column:3;grid-row:2}.services-v5 .b3{grid-column:4;grid-row:2}
.services-v5 .b4{grid-column:1;grid-row:3}.services-v5 .b5{grid-column:2;grid-row:3}.services-v5 .b6{grid-column:3;grid-row:3}.services-v5 .b7{grid-column:4;grid-row:3}
.services-v5 .tl{position:relative;display:flex;flex-direction:column;justify-content:space-between;width:100%;padding:clamp(20px,2vw,30px);border-radius:24px;overflow:hidden;background:var(--card);border:1px solid rgba(20,29,45,.07);transition:transform .8s var(--ease),box-shadow .8s var(--ease)}
.services-v5 .tl:hover{transform:translateY(-4px);box-shadow:0 40px 70px -46px rgba(20,29,45,.5)}
.services-v5 .ico{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--stone);color:var(--ink);transition:background .5s var(--ease),color .5s}
.services-v5 .tl:hover .ico{background:var(--ink);color:var(--on)}
.services-v5 .bx{position:relative;z-index:2;display:block}
.services-v5 .d{margin-top:8px;font-size:14.5px;line-height:1.5;color:var(--muted);max-width:36ch}
.services-v5 .more{display:inline-flex;align-items:center;gap:8px;margin-top:14px;font:600 14px/1 var(--fb);color:var(--acc-ink)}
.services-v5 .more .ic{width:15px;height:15px;transition:transform .5s var(--ease)}
.services-v5 .tl:hover .more .ic{transform:translateX(5px)}
.services-v5 .ph{border:0;background:var(--ink);color:#fff}
.services-v5 .ph .im{position:absolute;inset:0;overflow:hidden;transition:transform 1.6s var(--ease)}
.services-v5 .ph:hover .im{transform:scale(1.05)}
.services-v5 .ph img{position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover;will-change:transform}
.services-v5 .ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,21,34,.18) 0%,rgba(14,21,34,0) 22%,rgba(14,21,34,.5) 52%,rgba(14,21,34,.9) 100%);z-index:1}
.services-v5 .b0 .tl::after,.services-v5 .b1 .tl::after{background:linear-gradient(180deg,rgba(14,21,34,.12) 0%,rgba(14,21,34,0) 30%,rgba(14,21,34,.45) 62%,rgba(14,21,34,.88) 100%)}
.services-v5 .ph .ico{background:rgba(251,250,248,.92)}
.services-v5 .ph .d{color:rgba(255,255,255,.82)}
.services-v5 .ph .more{color:var(--acc-soft)}
.services-v5 .b0 .h3{font-size:clamp(24px,2.2vw,32px)}
.services-v5 .dk{background:var(--ink);border-color:transparent;color:var(--on)}
.services-v5 .dk .ico{background:rgba(242,240,236,.08);color:var(--on);box-shadow:inset 0 0 0 1px var(--on-line)}
.services-v5 .dk:hover .ico{background:var(--acc);color:var(--ink);box-shadow:none}
.services-v5 .dk .d{color:var(--on-muted)}.services-v5 .dk .more{color:var(--acc-soft)}
@media (max-width:1023px){
 .services-v5 .bento{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:auto;grid-auto-flow:dense}
 .services-v5 .bento>li{grid-column:auto!important;grid-row:auto!important}
 .services-v5 .bento>li.b0,.services-v5 .bento>li.b1,.services-v5 .bento>li.b3,.services-v5 .bento>li.b5{grid-column:span 2!important}
 .services-v5 .ph{min-height:clamp(260px,52vw,380px)}
 .services-v5 .tl:not(.ph){gap:28px}}
@media (max-width:599px){.services-v5 .tl{padding:18px;border-radius:20px}.services-v5 .tl:not(.ph) .h3{font-size:17px}.services-v5 .tl:not(.ph) .d{font-size:14px}.services-v5 .ico{width:40px;height:40px;border-radius:12px}}
`,html:function(C,H){var s=C.services,PH={0:1,1:1,3:1,5:1};
 return '<div class="wrap"><div class="hd"><div>'+head(C,H)+'</div><div data-r="fade" style="--i:3">'+H.lnk(s.all)+'</div></div>'+
 '<ul class="bento">'+s.items.map(function(it,i){var ph=PH[i],cls='tl'+(ph?' ph':'')+(i===7?' dk':'');
   return '<li class="b'+i+'" data-r="scale" style="--i:'+[0,1,2,3,3,4,5,6][i]+'">'+H.a(it,cls,
   (ph?'<span class="im">'+pic(i)+'</span>':'')+'<span class="bx"><span class="ico">'+H.i(it.i)+'</span></span><span class="bx"><h3 class="h3">'+H.esc(it.t)+'</h3><p class="d">'+H.esc(it.d)+'</p>'+more(C,H)+'</span>')+'</li>';}).join('')+'</ul></div>';},
init:function(root,A){if(A.RM)return;
 var g=root.querySelector('.bento'),r=A.track(g),ims=[].slice.call(g.querySelectorAll('.ph img'));
 A.frame(function(F){var p=A.prog(r)-.5;for(var i=0;i<ims.length;i++)U.sty(ims[i],'transform','translate3d(0,'+(p*(i%2?-9:-6)).toFixed(2)+'%,0)');});
}},

/* ------------------------------------------------------------------ 6. quiet: two columns of large type */
{n:'Quiet columns',tone:'paper',css:`
.services-v6{padding:clamp(80px,10vw,160px) 0}
.services-v6 .hd{display:flex;flex-direction:column;align-items:center;text-align:center;margin-bottom:clamp(48px,6.5vw,104px)}
.services-v6 .h2{margin-top:22px}
.services-v6 .eb::after{content:"";width:26px;height:1px;background:currentColor;opacity:.7}
.services-v6 .ls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(40px,7vw,128px);list-style:none;margin:0 auto;padding:0;max-width:1200px}
.services-v6 .ls>li{position:relative}
.services-v6 .ls>li::before,.services-v6 .ls>li:nth-last-child(-n+2)::after{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(20,29,45,.16);transform:scaleX(0);transform-origin:0 50%;transition:transform 1.5s var(--ease);transition-delay:calc(var(--i,0) * 90ms)}
.services-v6 .ls>li:nth-last-child(-n+2)::after{top:auto;bottom:0}
.services-v6 .ls>li.in::before,.services-v6 .ls>li.in::after{transform:none}
.services-v6 .it{display:grid;grid-template-columns:52px minmax(0,1fr) auto;column-gap:16px;align-items:start;padding:clamp(28px,2.8vw,40px) 0}
.services-v6 .n{font:500 italic 17px/1 var(--fs);color:var(--acc-ink);padding-top:.55em}
.services-v6 .t{font:500 clamp(26px,2.7vw,40px)/1.08 var(--fd);letter-spacing:-.032em;transition:transform .8s var(--ease)}
.services-v6 .d{margin-top:12px;font-size:15.5px;line-height:1.6;color:var(--muted);max-width:38ch}
.services-v6 .more{display:inline-flex;align-items:center;gap:8px;margin-top:16px;font:600 13.5px/1 var(--fb);color:var(--ink);opacity:.72;transition:opacity .4s,color .4s}
.services-v6 .more .ic{width:14px;height:14px;transition:transform .5s var(--ease)}
.services-v6 .ar{width:44px;height:44px;margin-top:2px;border-radius:50%;display:grid;place-items:center;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(20,29,45,.16);transition:background .5s var(--ease),color .5s,box-shadow .5s,transform .8s var(--ease)}
.services-v6 .ar .ic{width:16px;height:16px}
.services-v6 .it:hover .t,.services-v6 .it:focus-visible .t{transform:translateX(8px)}
.services-v6 .it:hover .more,.services-v6 .it:focus-visible .more{opacity:1;color:var(--acc-ink)}
.services-v6 .it:hover .more .ic{transform:translateX(4px)}
.services-v6 .it:hover .ar,.services-v6 .it:focus-visible .ar{background:var(--ink);color:var(--on);box-shadow:none;transform:rotate(-45deg)}
.services-v6 .ft{display:flex;justify-content:center;margin-top:clamp(48px,6vw,88px)}
@media (max-width:767px){.services-v6 .ls{grid-template-columns:1fr}.services-v6 .ls>li:nth-last-child(2)::after{display:none}
 .services-v6 .it{grid-template-columns:40px minmax(0,1fr) auto;column-gap:12px;padding:26px 0}.services-v6 .ar{width:38px;height:38px}.services-v6 .t{font-size:clamp(24px,6.6vw,30px)}}
`,html:function(C,H){var s=C.services;
 return '<div class="wrap"><div class="hd">'+head(C,H)+'</div><ul class="ls">'+s.items.map(function(it,i){return '<li data-r="fade" style="--i:'+i+'">'+H.a(it,'it',
   '<span class="n">'+nn(i)+'</span><span class="tx"><h3 class="t">'+H.esc(it.t)+'</h3><p class="d">'+H.esc(it.d)+'</p>'+more(C,H)+'</span><span class="ar" aria-hidden="true">'+H.i('arrowUR')+'</span>')+'</li>';}).join('')+
 '</ul><div class="ft" data-r="up">'+H.btn(s.all,'g',1)+'</div></div>';}}
]);
})();
