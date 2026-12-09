/* Technology: "The most advanced imaging in Glendale." The machine behind the promise.
   Every option carries: eyebrow, headline, paragraph, the home-technology photo, the four technology cards with links, "See all our technology". */
(function(){
var E=function(s){return H.esc(s);};
function eb(T,i){return '<span class="eb" data-r="fade"'+(i?' style="--i:'+i+'"':'')+'>'+E(T.eyebrow)+'</span>';}
function h2(T,i){return '<h2 class="h2" data-r="line">'+H.h(T.h,{lines:1,i:i||1})+'</h2>';}
function lead(T,i,cls){return '<p class="lead'+(cls?' '+cls:'')+'" data-r style="--i:'+(i||3)+'">'+E(T.p)+'</p>';}
function pic(T,cls){return H.img(T.img,cls,' width="900" height="900"');}
function all(T,i){return '<div class="al" data-r style="--i:'+(i||6)+'">'+H.lnk(T.all)+'</div>';}
function nn(i){return '0'+(i+1);}
/* extra photos from the client's library for the focus-swap option (decorative, alt="") */
var XI=[null,{src:'img/site/mri-3t-real.webp',alt:''},{src:'img/site/us-sonocine.jpg',alt:''},{src:'img/site/tech-ge-hero-ai.jpg',alt:''}];

S.add('tech',[

/* ---------------- 1. Live, refined ---------------- */
{n:'Refined grid',tone:'stone',
css:`
.tech-v1 [data-r]:not([data-r=clip]).in{clip-path:none}
.tech-v1{padding:clamp(72px,9vw,140px) 0}
.tech-v1 .hd{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:40px;align-items:end}
.tech-v1 .h2{margin-top:20px}
.tech-v1 .hd .lead{max-width:440px;justify-self:end;text-align:right}
.tech-v1 .g{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(32px,4vw,56px);margin-top:clamp(44px,5vw,72px);align-items:start}
.tech-v1 .fr{position:relative;aspect-ratio:4/3.4;border-radius:28px;overflow:hidden;background:var(--mist);box-shadow:0 50px 90px -55px rgba(20,29,45,.5)}
.tech-v1 .fr img{position:absolute;left:0;top:-5%;width:100%;height:110%;object-fit:cover;will-change:transform}
.tech-v1 .cds{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.tech-v1 .cd{position:relative;display:flex;flex-direction:column;height:100%;padding:26px 26px 28px;border-radius:22px;background:var(--card);box-shadow:0 0 0 1px var(--line);transition:transform .6s var(--ease),box-shadow .6s var(--ease)}
.tech-v1 .cd:hover{transform:translateY(-4px);box-shadow:0 0 0 1px rgba(20,29,45,.18),0 30px 50px -30px rgba(20,29,45,.35)}
.tech-v1 .tile{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:rgba(20,29,45,.06);color:rgba(20,29,45,.7);transition:background .4s,color .4s}
.tech-v1 .cd:hover .tile{background:var(--ink);color:var(--on)}
.tech-v1 .go{position:absolute;top:26px;right:24px;opacity:0;transform:translate(-6px,6px);transition:opacity .4s,transform .6s var(--ease)}
.tech-v1 .go .ic{width:18px;height:18px}
.tech-v1 .cd:hover .go,.tech-v1 .cd:focus-visible .go{opacity:1;transform:none}
.tech-v1 .h3{margin-top:22px}
.tech-v1 .cd p{margin-top:8px;font-size:15px;line-height:1.55;color:var(--muted)}
.tech-v1 .al{margin-top:28px}
@media(max-width:1023px){.tech-v1 .hd{grid-template-columns:1fr;gap:20px}.tech-v1 .hd .lead{justify-self:start;text-align:left}.tech-v1 .g{grid-template-columns:1fr}}
@media(max-width:600px){.tech-v1 .cds{grid-template-columns:1fr}}
`,
html:function(C){var T=C.tech;return '<div class="wrap"><div class="hd"><div>'+eb(T)+h2(T)+'</div>'+lead(T)+'</div>'+
  '<div class="g"><div class="fr" data-r="scale" style="--i:2">'+pic(T)+'</div><div><div class="cds">'+
  T.items.map(function(it,i){return '<div data-r style="--i:'+(3+i)+'">'+H.a(it,'cd','<span class="tile">'+H.i(it.i)+'</span><span class="go">'+H.i('arrowUR')+'</span><h3 class="h3">'+E(it.t)+'</h3><p>'+E(it.d)+'</p>')+'</div>';}).join('')+
  '</div>'+all(T,7)+'</div></div></div>';},
init:function(root,A){if(A.RM)return;var fr=root.querySelector('.fr'),im=fr.querySelector('img'),r=A.track(fr);
  A.frame(function(){U.sty(im,'transform','translate3d(0,'+((0.5-A.prog(r))*7).toFixed(2)+'%,0)');});}
},

/* ---------------- 2. Sticky photo, cards scroll past ---------------- */
{n:'Sticky photo',tone:'stone',
css:`
.tech-v2 [data-r]:not([data-r=clip]).in{clip-path:none}
.tech-v2{padding:clamp(72px,9vw,140px) 0}
.tech-v2 .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(40px,6vw,104px)}
.tech-v2 .h2{margin-top:20px}
.tech-v2 .hd .lead{margin-top:22px;max-width:480px}
.tech-v2 .list{position:relative;margin-top:clamp(40px,5vw,64px)}
.tech-v2 .bar{position:absolute;left:0;top:0;width:2px;height:100px;background:var(--acc);transform-origin:0 0;will-change:transform}
.tech-v2 .cd{display:grid;grid-template-columns:auto 1fr auto;gap:12px 22px;align-items:start;align-content:center;min-height:30vh;padding:40px 8px 40px 30px;border-top:1px solid var(--line);transition:background .5s}
.tech-v2 .cd:last-child{border-bottom:1px solid var(--line)}
.tech-v2 .cd:hover{background:rgba(251,250,248,.5)}
.tech-v2 .no{font:600 12px/1 var(--fb);letter-spacing:.14em;color:var(--muted);padding-top:9px}
.tech-v2 .cd .tl{display:flex;align-items:center;gap:14px}
.tech-v2 .cd .tl .ic{width:22px;height:22px;color:var(--acc-ink)}
.tech-v2 .cd h3{font:600 clamp(22px,2vw,30px)/1.15 var(--fd);letter-spacing:-.025em}
.tech-v2 .cd p{grid-column:2;max-width:400px;font-size:16px;line-height:1.6;color:var(--muted)}
.tech-v2 .go{grid-row:1;grid-column:3;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--line);transition:background .4s,color .4s,transform .6s var(--ease)}
.tech-v2 .go .ic{width:17px;height:17px}
.tech-v2 .cd:hover .go{background:var(--ink);color:var(--on);transform:translateX(4px)}
.tech-v2 .al{margin-top:36px}
.tech-v2 .fr{position:sticky;top:calc(var(--hh) + 5vh);height:calc(100vh - var(--hh) - 10vh);max-height:860px;border-radius:30px;overflow:hidden;background:var(--mist);box-shadow:0 50px 90px -55px rgba(20,29,45,.5)}
.tech-v2 .fr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:62% 50%;will-change:transform}
@media(max-width:1023px){
 .tech-v2 .g{grid-template-columns:1fr;gap:0}.tech-v2 .l{display:contents}
 .tech-v2 .hd{order:1}.tech-v2 .r{order:2;margin-top:40px}.tech-v2 .list{order:3}.tech-v2 .al{order:4}
 .tech-v2 .fr{position:relative;top:auto;height:auto;aspect-ratio:4/3}
 .tech-v2 .bar{display:none}.tech-v2 .cd{min-height:0;padding:30px 0;gap:8px 16px}
}
@media(max-width:600px){.tech-v2 .cd{grid-template-columns:auto 1fr}.tech-v2 .go{display:none}.tech-v2 .cd p{grid-column:1/-1}}
`,
html:function(C){var T=C.tech;return '<div class="wrap g"><div class="l">'+
  '<div class="hd">'+eb(T)+h2(T)+lead(T)+'</div>'+
  '<div class="list"><span class="bar" aria-hidden="true"></span>'+T.items.map(function(it,i){return H.a(it,'cd','<span class="no">'+nn(i)+'</span><span class="tl">'+H.i(it.i)+'<h3>'+E(it.t)+'</h3></span><span class="go">'+H.i('arrow')+'</span><p>'+E(it.d)+'</p>');}).join('')+'</div>'+
  all(T,1)+'</div><div class="r"><div class="fr" data-r="fade">'+pic(T)+'</div></div></div>';},
init:function(root,A){
  var cds=[].slice.call(root.querySelectorAll('.cd')),bar=root.querySelector('.bar'),list=root.querySelector('.list'),im=root.querySelector('.fr img'),
      rl=A.track(list),rc=cds.map(function(c){return A.track(c);}),rg=A.track(root.querySelector('.g'));
  /* each card gently moves the camera to a different part of the machine */
  var FOC=[[62,50,1.0],[66,44,1.14],[44,36,1.2],[32,64,1.12]],cur=[62,50,1],bp=0,bs=1;
  A.frame(function(F){
    if(F.m){U.sty(im,'transform','none');return;}
    var c=F.y+F.vh*0.5,best=0,bd=1e9;
    rc.forEach(function(r,i){var d=Math.abs(r.top+r.h/2-c);if(d<bd){bd=d;best=i;}});
    var f=FOC[best],k=A.RM?1:1-Math.exp(-F.dt*3.2);
    cur[0]+= (f[0]-cur[0])*k;cur[1]+=(f[1]-cur[1])*k;cur[2]+=(f[2]-cur[2])*k;
    U.sty(im,'transformOrigin',cur[0].toFixed(2)+'% '+cur[1].toFixed(2)+'%');
    U.sty(im,'transform','scale('+cur[2].toFixed(4)+')');
    var r=rc[best],tp=r.top-rl.top,ts=r.h/100;bp+=(tp-bp)*k;bs+=(ts-bs)*k;
    U.sty(bar,'transform','translate3d(0,'+bp.toFixed(1)+'px,0) scaleY('+bs.toFixed(4)+')');
  });}
},

/* ---------------- 3. Focus swap (hover rows change the photo) ---------------- */
{n:'Focus swap',tone:'stone',
css:`
.tech-v3 [data-r]:not([data-r=clip]).in{clip-path:none}
.tech-v3{padding:clamp(72px,9vw,140px) 0}
.tech-v3 .g{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr);gap:clamp(40px,5.5vw,96px);align-items:center}
.tech-v3 .fig{position:relative;aspect-ratio:4/5;max-height:calc(100vh - var(--hh) - 8vh);width:100%;border-radius:30px;overflow:hidden;background:var(--mist);box-shadow:0 50px 90px -55px rgba(20,29,45,.5)}
.tech-v3 .im{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.05);transition:opacity .9s var(--ease),transform 1.6s var(--ease)}
.tech-v3 .im.on{opacity:1;transform:none}
.tech-v3 .h2{margin-top:20px}
.tech-v3 .cp .lead{margin-top:20px;max-width:480px}
.tech-v3 .rows{margin-top:clamp(28px,4vw,44px)}
.tech-v3 .rw{position:relative;display:grid;grid-template-columns:34px 1fr auto;gap:4px 14px;align-items:center;padding:20px 22px 20px 18px;border-radius:18px;transition:background .5s var(--ease),box-shadow .5s var(--ease)}
.tech-v3 .rw+.rw::before{content:"";position:absolute;left:18px;right:18px;top:0;height:1px;background:var(--line);transition:opacity .4s}
.tech-v3 .rw.on,.tech-v3 .rw.on+.rw::before{background-clip:padding-box}
.tech-v3 .rw.on{background:var(--card);box-shadow:0 20px 40px -28px rgba(20,29,45,.35),0 0 0 1px var(--line)}
.tech-v3 .rw.on::before,.tech-v3 .rw.on+.rw::before{opacity:0}
.tech-v3 .rw .ic{color:rgba(20,29,45,.55);transition:color .4s}
.tech-v3 .rw.on .ic{color:var(--acc-ink)}
.tech-v3 .rw h3{font:600 clamp(18px,1.45vw,21px)/1.25 var(--fd);letter-spacing:-.015em}
.tech-v3 .rw p{grid-column:2;font-size:15px;line-height:1.55;color:var(--muted)}
.tech-v3 .rw .go{grid-row:1;grid-column:3;opacity:.35;transition:opacity .4s,transform .6s var(--ease)}
.tech-v3 .rw.on .go{opacity:1;transform:translateX(3px)}
.tech-v3 .al{margin-top:28px;padding-left:18px}
@media(max-width:1023px){.tech-v3 .g{grid-template-columns:1fr}.tech-v3 .fig{aspect-ratio:4/3;max-height:none}.tech-v3 .rw{padding:18px 6px}.tech-v3 .rw+.rw::before{left:6px;right:6px}.tech-v3 .al{padding-left:6px}}
`,
html:function(C){var T=C.tech;return '<div class="wrap g">'+
  '<div class="fig" data-r="scale">'+T.items.map(function(it,i){return H.img(i?XI[i]:T.img,'im'+(i?'':' on'),' width="900" height="900"'+(i?' aria-hidden="true"':''));}).join('')+'</div>'+
  '<div class="cp">'+eb(T)+h2(T)+lead(T)+'<div class="rows">'+
  T.items.map(function(it,i){return '<div data-r style="--i:'+(4+i)+'">'+H.a(it,'rw'+(i?'':' on'),H.i(it.i)+'<h3>'+E(it.t)+'</h3>'+H.i('arrow','go')+'<p>'+E(it.d)+'</p>').replace('<a ','<a data-k="'+i+'" ')+'</div>';}).join('')+
  '</div>'+all(T,8)+'</div></div>';},
init:function(root,A){var rows=[].slice.call(root.querySelectorAll('.rw')),ims=[].slice.call(root.querySelectorAll('.im')),cur=0;
  function set(i){if(i===cur)return;cur=i;rows.forEach(function(r,j){r.classList.toggle('on',j===i);});ims.forEach(function(m,j){m.classList.toggle('on',j===i);});}
  rows.forEach(function(r){var i=+r.dataset.k;A.on(r,'mouseenter',function(){set(i);});A.on(r,'focus',function(){set(i);});});
  /* touch screens: the row nearest the middle of the screen leads the photo */
  var rr=rows.map(function(r){return A.track(r);}),rf=A.track(root.querySelector('.fig'));
  A.frame(function(F){if(!F.m)return;var c=F.y+F.vh*0.55,b=0,bd=1e9;rr.forEach(function(r,i){var d=Math.abs(r.top+r.h/2-c);if(d<bd){bd=d;b=i;}});
    if(rf.top+rf.h>F.y+60)b=0;set(b);});}
},

/* ---------------- 4. Exploded view ---------------- */
{n:'Exploded view',tone:'stone',
css:`
.tech-v4 [data-r]:not([data-r=clip]).in{clip-path:none}
.tech-v4{padding:clamp(72px,9vw,140px) 0}
.tech-v4 .hd{display:flex;flex-direction:column;align-items:center;text-align:center}
.tech-v4 .h2{margin-top:20px}
.tech-v4 .hd .lead{margin-top:20px;max-width:560px}
.tech-v4 .ex{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr) minmax(0,1fr);align-items:stretch;margin-top:clamp(48px,6vw,88px)}
.tech-v4 .cw{position:relative}
.tech-v4 .col{display:flex;flex-direction:column;justify-content:space-around;gap:16px;position:relative;z-index:1}
.tech-v4 .mid{display:flex;align-items:center;padding:0 clamp(44px,5vw,76px)}
.tech-v4 .mid .fr{flex:1}
.tech-v4 .fr{position:relative;aspect-ratio:1;border-radius:36px;overflow:hidden;background:var(--mist);box-shadow:0 60px 100px -60px rgba(20,29,45,.55);will-change:transform}
.tech-v4 .fr img{width:100%;height:100%;object-fit:cover}
.tech-v4 .cd{position:relative;display:block;padding:24px 26px;border-radius:22px;background:var(--card);box-shadow:0 0 0 1px var(--line);transition:box-shadow .6s var(--ease);will-change:transform}
.tech-v4 .cd:hover{box-shadow:0 0 0 1px rgba(20,29,45,.2),0 30px 50px -30px rgba(20,29,45,.35)}
.tech-v4 .ld{position:absolute;top:50%;width:clamp(44px,5vw,76px);height:1px;background:rgba(20,29,45,.28);transform-origin:var(--o) 50%;transform:scaleX(var(--k,1))}
.tech-v4 .ld::after{content:"";position:absolute;top:-4px;width:9px;height:9px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1.5px rgba(20,29,45,.55)}
.tech-v4 .l .ld{right:calc(-1 * clamp(44px,5vw,76px));--o:0%}.tech-v4 .l .ld::after{right:-4px}
.tech-v4 .r .ld{left:calc(-1 * clamp(44px,5vw,76px));--o:100%}.tech-v4 .r .ld::after{left:-4px}
.tech-v4 .top{display:flex;align-items:center;justify-content:space-between}
.tech-v4 .top .ic{color:var(--acc-ink)}
.tech-v4 .no{font:600 12px/1 var(--fb);letter-spacing:.14em;color:var(--muted)}
.tech-v4 .h3{margin-top:18px}
.tech-v4 .cd p{margin-top:8px;font-size:15px;line-height:1.55;color:var(--muted)}
.tech-v4 .go{display:inline-flex;margin-top:14px;color:var(--acc-ink);transition:transform .5s var(--ease)}
.tech-v4 .go .ic{width:18px;height:18px}
.tech-v4 .cd:hover .go{transform:translateX(4px)}
.tech-v4 .al{display:flex;justify-content:center;margin-top:clamp(44px,5vw,72px)}
@media(max-width:1023px){
 .tech-v4 .ex{grid-template-columns:1fr 1fr;gap:16px}
 .tech-v4 .mid{grid-column:1/-1;order:-1;padding:0;margin-bottom:16px}.tech-v4 .col{justify-content:flex-start}
 .tech-v4 .fr{aspect-ratio:4/3}
 .tech-v4 .col{gap:16px}
 .tech-v4 .ld{display:none}
}
@media(max-width:600px){.tech-v4 .ex{grid-template-columns:1fr}.tech-v4 .hd{align-items:flex-start;text-align:left}}
`,
html:function(C){var T=C.tech;function cd(it,i){return '<div class="cw">'+H.a(it,'cd','<span class="top"><span class="no">'+nn(i)+'</span>'+H.i(it.i)+'</span><h3 class="h3">'+E(it.t)+'</h3><p>'+E(it.d)+'</p><span class="go">'+H.i('arrow')+'</span>')+'<i class="ld" aria-hidden="true"></i></div>';}
  return '<div class="wrap"><div class="hd">'+eb(T)+h2(T)+lead(T)+'</div>'+
  '<div class="ex"><div class="col l">'+cd(T.items[0],0)+cd(T.items[1],1)+'</div>'+
  '<div class="mid"><div class="fr">'+pic(T)+'</div></div>'+
  '<div class="col r">'+cd(T.items[2],2)+cd(T.items[3],3)+'</div></div>'+all(T,1)+'</div>';},
init:function(root,A){var ex=root.querySelector('.ex'),fr=root.querySelector('.fr'),re=A.track(ex),
  ws=[].slice.call(root.querySelectorAll('.cw')).map(function(w,i){return {w:w,cd:w.querySelector('.cd'),ln:w.querySelector('.ld'),s:i<2?1:-1,j:i%2};});
  A.frame(function(F){
    if(F.m||A.RM){ws.forEach(function(o){U.sty(o.cd,'transform','none');U.sty(o.cd,'opacity','1');if(o.ln.__k!=='1'){o.ln.__k='1';o.ln.style.setProperty('--k','1');}});U.sty(fr,'transform','none');return;}
    var p=A.prog(re);
    U.sty(fr,'transform','scale('+(0.94+0.06*U.sm(p,0.1,0.5)).toFixed(4)+')');
    ws.forEach(function(o){var a=0.1+o.j*0.06,k=U.eo(U.sm(p,a,a+0.32)),o2=U.sm(p,a,a+0.18);
      U.sty(o.cd,'transform','translate3d('+(o.s*(1-k)*70).toFixed(1)+'px,0,0)');U.sty(o.cd,'opacity',o2.toFixed(3));
      var v=U.sm(p,a+0.18,a+0.4).toFixed(3);if(o.ln.__k!==v){o.ln.__k=v;o.ln.style.setProperty('--k',v);}});
  });}
},

/* ---------------- 5. Horizontal rail ---------------- */
{n:'Drag rail',tone:'stone',
css:`
.tech-v5 [data-r]:not([data-r=clip]).in{clip-path:none}
.tech-v5{padding:clamp(72px,9vw,140px) 0}
.tech-v5 .hd{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:end}
.tech-v5 .h2{margin-top:20px}
.tech-v5 .hd .lead{margin-top:20px;max-width:520px}
.tech-v5 .ctl{display:flex;align-items:center;gap:18px}
.tech-v5 .ar{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;border:1px solid rgba(20,29,45,.2);background:transparent;cursor:pointer;transition:background .3s,color .3s,border-color .3s,opacity .3s}
.tech-v5 .ar:hover{background:var(--ink);color:var(--on);border-color:var(--ink)}
.tech-v5 .ar[disabled]{opacity:.35;pointer-events:none}
.tech-v5 .ar.pv .ic{transform:scaleX(-1)}
.tech-v5 .rail{--lp:max(var(--pad),calc((100vw - var(--max)) / 2 + var(--pad)));display:flex;gap:16px;margin-top:clamp(40px,5vw,64px);padding:4px var(--lp) 8px;scroll-padding-inline:var(--lp);overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scrollbar-width:none;cursor:grab;user-select:none;-webkit-user-select:none}
.tech-v5 .rail::-webkit-scrollbar{display:none}
.tech-v5 .rail.drag{cursor:grabbing;scroll-snap-type:none}
.tech-v5 .rail:focus-visible{outline-offset:-2px}
.tech-v5 .pic,.tech-v5 .cd{flex:none;height:clamp(400px,34vw,480px);scroll-snap-align:start;border-radius:26px}
.tech-v5 .pic{position:relative;width:clamp(320px,40vw,600px);overflow:hidden;background:var(--mist)}
.tech-v5 .pic img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.tech-v5 .cd{display:flex;flex-direction:column;justify-content:space-between;width:clamp(280px,24vw,340px);padding:30px 28px;background:var(--card);box-shadow:0 0 0 1px var(--line);transition:background .5s var(--ease),color .5s var(--ease),transform .6s var(--ease)}
.tech-v5 .cd:hover{background:var(--ink);color:var(--on)}
.tech-v5 .cd:hover p,.tech-v5 .cd:hover .no{color:var(--on-muted)}
.tech-v5 .top{display:flex;align-items:center;justify-content:space-between}
.tech-v5 .no{font:600 12px/1 var(--fb);letter-spacing:.14em;color:var(--muted);transition:color .5s}
.tech-v5 .top .ic{width:26px;height:26px;color:var(--acc-ink);transition:color .5s}
.tech-v5 .cd:hover .top .ic{color:var(--acc-soft)}
.tech-v5 .cd h3{font:600 clamp(22px,1.9vw,27px)/1.15 var(--fd);letter-spacing:-.025em}
.tech-v5 .cd p{margin-top:10px;font-size:15px;line-height:1.55;color:var(--muted);transition:color .5s}
.tech-v5 .go{display:inline-flex;margin-top:22px;transition:transform .5s var(--ease)}
.tech-v5 .cd:hover .go{transform:translateX(5px)}
.tech-v5 .prog{position:relative;height:1px;margin-top:28px;background:var(--line);overflow:hidden}
.tech-v5 .prog i{position:absolute;inset:0;background:var(--text);transform-origin:0 50%;transform:scaleX(0)}
@media(max-width:1023px){.tech-v5 .hd{grid-template-columns:1fr}.tech-v5 .ctl{justify-content:space-between}}
@media(max-width:600px){.tech-v5 .ar{display:none}.tech-v5 .pic{width:84vw}.tech-v5 .cd{width:76vw}.tech-v5 .pic,.tech-v5 .cd{height:400px}}
`,
html:function(C){var T=C.tech;return '<div class="wrap hd"><div>'+eb(T)+h2(T)+lead(T)+'</div>'+
  '<div class="ctl" data-r style="--i:4">'+H.lnk(T.all)+'<span style="display:flex;gap:10px"><button type="button" class="ar pv" aria-label="Previous">'+H.i('arrow')+'</button><button type="button" class="ar nx" aria-label="Next">'+H.i('arrow')+'</button></span></div></div>'+
  '<div class="rail" tabindex="0" role="region" aria-label="'+E(T.eyebrow)+'" data-r="left" style="--i:3"><div class="pic">'+pic(T)+'</div>'+
  T.items.map(function(it,i){return H.a(it,'cd','<span class="top"><span class="no">'+nn(i)+'</span>'+H.i(it.i)+'</span><span><h3>'+E(it.t)+'</h3><p>'+E(it.d)+'</p><span class="go">'+H.i('arrow')+'</span></span>');}).join('')+
  '</div><div class="wrap"><div class="prog"><i></i></div></div>';},
init:function(root,A){var rail=root.querySelector('.rail'),bar=root.querySelector('.prog i'),pv=root.querySelector('.pv'),nx=root.querySelector('.nx'),
    down=false,moved=false,sx=0,sl=0;
  function upd(){var m=rail.scrollWidth-rail.clientWidth,p=m>0?rail.scrollLeft/m:0;U.sty(bar,'transform','scaleX('+Math.max(0.06,p).toFixed(4)+')');pv.disabled=rail.scrollLeft<4;nx.disabled=rail.scrollLeft>m-4;}
  function step(d){var c=rail.querySelector('.cd'),w=c?c.getBoundingClientRect().width+16:320;rail.scrollBy({left:d*w,behavior:A.RM?'auto':'smooth'});}
  A.on(rail,'scroll',upd,{passive:true});A.on(pv,'click',function(){step(-1);});A.on(nx,'click',function(){step(1);});
  /* let horizontal trackpad swipes scroll the rail natively instead of the page's smooth wheel */
  A.on(rail,'wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY))e.stopPropagation();},{passive:true});
  A.on(rail,'pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;sx=e.clientX;sl=rail.scrollLeft;});
  A.on(window,'pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(!moved&&Math.abs(dx)>5){moved=true;rail.classList.add('drag');}if(moved)rail.scrollLeft=sl-dx;});
  A.on(window,'pointerup',function(){if(!down)return;down=false;rail.classList.remove('drag');});
  A.on(rail,'click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
  A.on(rail,'dragstart',function(e){e.preventDefault();});
  A.after(60,upd);upd();}
},

/* ---------------- 6. Spec sheet ---------------- */
{n:'Spec sheet',tone:'mist',
css:`
.tech-v6 [data-r]:not([data-r=clip]).in{clip-path:none}
.tech-v6{padding:clamp(72px,9vw,140px) 0}
.tech-v6 .hd{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(32px,5vw,88px);align-items:end}
.tech-v6 .h2{margin-top:20px}
.tech-v6 .hd .lead{max-width:440px}
.tech-v6 .hd .al{margin-top:22px}
.tech-v6 .band{position:relative;margin-top:clamp(44px,5vw,72px);aspect-ratio:2/1;border-radius:24px;overflow:hidden;background:var(--stone)}
.tech-v6 .band img{position:absolute;left:0;top:-10%;width:100%;height:120%;object-fit:cover;object-position:50% 52%;will-change:transform}
.tech-v6 .sp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:clamp(28px,3vw,40px)}
.tech-v6 .cw{position:relative}
.tech-v6 .cw::before{content:"";position:absolute;left:0;top:0;bottom:0;width:1px;background:rgba(20,29,45,.16);transform-origin:50% 0;transform:scaleY(0);transition:transform 1.4s var(--ease);transition-delay:calc(var(--i,0) * 90ms + 150ms)}
.tech-v6 .cw.in::before{transform:none}
.tech-v6 .cw:first-child::before{display:none}
.tech-v6 .cd{display:flex;flex-direction:column;height:100%;padding:8px clamp(18px,2vw,30px) 16px;border-radius:4px;transition:background .5s}
.tech-v6 .cw:first-child .cd{padding-left:0}
.tech-v6 .top{display:flex;align-items:center;justify-content:space-between}
.tech-v6 .no{font:600 12px/1 var(--fb);letter-spacing:.14em;color:var(--muted)}
.tech-v6 .top .ic{color:rgba(20,29,45,.6)}
.tech-v6 .h3{margin-top:28px}
.tech-v6 .cd p{margin-top:10px;font-size:15px;line-height:1.6;color:var(--muted)}
.tech-v6 .go{display:inline-flex;align-items:center;gap:8px;margin-top:auto;padding-top:22px;color:var(--acc-ink);transition:transform .5s var(--ease)}
.tech-v6 .go .ic{width:18px;height:18px}
.tech-v6 .cd:hover .go{transform:translateX(5px)}
.tech-v6 .cd:hover .h3{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
@media(max-width:1023px){.tech-v6 .hd{grid-template-columns:1fr;gap:22px}.tech-v6 .band{aspect-ratio:16/10}.tech-v6 .sp{grid-template-columns:1fr 1fr;row-gap:36px}.tech-v6 .cw:nth-child(3)::before{display:none}.tech-v6 .cw:nth-child(3) .cd{padding-left:0}}
@media(max-width:600px){.tech-v6 .sp{grid-template-columns:1fr;row-gap:0}.tech-v6 .cw::before{display:none}.tech-v6 .cw .cd{padding:24px 0;border-top:1px solid rgba(20,29,45,.14)}}
`,
html:function(C){var T=C.tech;return '<div class="wrap"><div class="hd"><div>'+eb(T)+h2(T)+'</div><div>'+lead(T)+all(T,4)+'</div></div>'+
  '<div class="band" data-r="clip" style="--i:2">'+pic(T)+'</div>'+
  '<div class="sp">'+T.items.map(function(it,i){return '<div class="cw" data-r style="--i:'+(i+2)+'">'+H.a(it,'cd','<span class="top"><span class="no">'+nn(i)+'</span>'+H.i(it.i)+'</span><h3 class="h3">'+E(it.t)+'</h3><p>'+E(it.d)+'</p><span class="go">'+H.i('arrow')+'</span>')+'</div>';}).join('')+'</div></div>';},
init:function(root,A){if(A.RM)return;var b=root.querySelector('.band'),im=b.querySelector('img'),r=A.track(b);
  A.frame(function(){U.sty(im,'transform','translate3d(0,'+((0.5-A.prog(r))*12).toFixed(2)+'%,0)');});}
}
]);
})();
