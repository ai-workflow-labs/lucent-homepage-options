/* ============ HERO: 6 options ============
   Every option carries the full live hero: the eyebrow, the three-line headline, the sub-line, both buttons,
   the "board-certified / 24–48 hrs" line, the body-scan card (photo, its caption and three chips) and the scroll cue.
   Each option uses a different photograph of the client's own rooms and machines. */
(function(){
var TONES={paper:'#F2F0EC',stone:'#E6E2DB',mist:'#DFE3E8',ink:'#141D2D',deep:'#0E1522'};
function nextTone(){var i=S.order.indexOf('hero'),k=S.order[i+1],el=k&&S.roots[k];return TONES[(el&&el.__tone)||'stone'];}
function eb(C,H,typed){var t=H.esc(C.hero.eyebrow);return typed?'<p class="eb hx-eb ty" aria-label="'+t+'"><span class="tw" aria-hidden="true"></span><span class="car" aria-hidden="true"></span></p>':'<p class="eb hx-eb" data-r="fade">'+t+'</p>';}
function h1(C,H,i){return '<h1 class="hx-h1" data-r="line">'+H.h1({lines:1,i:i||1})+'</h1>';}
function sub(C,H,i){return '<p class="hx-sub lead" data-r style="--i:'+(i||4)+'">'+H.esc(C.hero.sub)+'</p>';}
function ctas(C,H,i,k2){return '<div class="hx-cta" data-r style="--i:'+(i||5)+'">'+H.btn(C.hero.cta1,'p',1)+H.btn(C.hero.cta2,k2||'g')+'</div>';}
function ticks(C,H,i){return '<p class="hx-tk mono" data-r="fade" style="--i:'+(i||6)+'">'+C.hero.ticks.map(H.esc).join('<span class="dot">•</span>')+'</p>';}
function card(C,H,cls,i){var h=C.hero;return '<figure class="hx-card'+(cls?' '+cls:'')+'" data-r="up" style="--i:'+(i||5)+'"><div class="hx-ci">'+H.img(h.img,'',' width="1024" height="1024" fetchpriority="high"')+'</div><figcaption><span class="mono hx-hud"><i></i>'+H.esc(h.hud)+'</span><ul class="hx-chips">'+h.chips.map(function(c){return '<li>'+H.esc(c)+'</li>';}).join('')+'</ul></figcaption></figure>';}
function cue(C,H){return '<a class="hx-cue mono" href="#next-after-hero" aria-hidden="true" tabindex="-1"><span>'+H.esc(C.hero.scroll)+'</span><i></i></a>';}
/* the live typewriter eyebrow, calm: one pass, then the caret fades */
function type(root,A,C){var el=root.querySelector('.hx-eb.ty .tw');if(!el)return;var s=C.hero.eyebrow,i=0;if(A.RM){el.textContent=s;root.querySelector('.hx-eb').classList.add('done');return;}
  function step(){i++;el.textContent=s.slice(0,i);if(i<s.length)A.after(i%9===0?70:28,step);else A.after(1400,function(){root.querySelector('.hx-eb').classList.add('done');});}A.after(450,step);}
/* jump target for the scroll cue */
function cueTo(root,A){var a=root.querySelector('.hx-cue');if(a)A.on(a,'click',function(e){e.preventDefault();var i=S.order.indexOf('hero'),k=S.order[i+1];if(k)S.scrollTo(S.roots[k].__top-20);});}

var base=document.createElement('style');base.textContent=`
.s-hero{position:relative}
.s-hero .hx-h1{font:600 clamp(40px,4.9vw,80px)/1.0 var(--fd);letter-spacing:-.038em;margin:22px 0 0}
.s-hero .hx-h1 em.acc{font-weight:500;letter-spacing:-.02em}
.s-hero .hx-sub{max-width:520px;margin-top:26px}
.s-hero .hx-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}
.s-hero .hx-tk{margin-top:28px;opacity:.7;display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center}
.s-hero .hx-tk .dot{color:var(--acc)}
.s-hero .hx-eb.ty{min-height:1em}
.s-hero .hx-eb .car{display:inline-block;width:1px;height:1.15em;margin-left:3px;background:currentColor;vertical-align:-2px;animation:hxblink 1s steps(1) infinite}
.s-hero .hx-eb.done .car{opacity:0;transition:opacity .8s;animation:none}
@keyframes hxblink{50%{opacity:0}}
.s-hero .hx-card{margin:0;display:grid;grid-template-columns:96px 1fr;gap:16px;align-items:center;padding:12px 18px 12px 12px;border-radius:20px;background:rgba(251,250,248,.94);color:#141D2D;box-shadow:0 30px 60px -30px rgba(14,21,34,.55),0 0 0 1px rgba(20,29,45,.06);max-width:400px}
.s-hero .hx-ci{width:96px;height:96px;border-radius:13px;overflow:hidden;background:#07070F}
.s-hero .hx-ci img{width:100%;height:100%;object-fit:cover;object-position:50% 34%;transform:scale(1.5);transform-origin:50% 30%}
.s-hero .hx-hud{display:flex;align-items:center;gap:8px;font-size:10.5px;letter-spacing:.12em;color:#4A5568}
.s-hero .hx-hud i{width:6px;height:6px;border-radius:50%;background:#4FA37A;box-shadow:0 0 0 3px rgba(79,163,122,.18)}
.s-hero .hx-chips{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.s-hero .hx-chips li{font:500 12.5px/1 var(--fb);padding:7px 10px;border-radius:999px;background:#EEEAE3;color:#2A3549}
.s-hero .hx-cue{display:inline-flex;flex-direction:column;align-items:center;gap:10px;font-size:10px;letter-spacing:.3em;opacity:.6}
.s-hero .hx-cue i{display:block;width:1px;height:44px;background:currentColor;opacity:.5;transform-origin:top;animation:hxcue 2.6s var(--ease2) infinite}
@keyframes hxcue{0%{transform:scaleY(0)}45%{transform:scaleY(1);transform-origin:top}55%{transform:scaleY(1);transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
@media (max-width:1023px){.s-hero .hx-card{grid-template-columns:72px 1fr;padding:10px 14px 10px 10px}.s-hero .hx-ci{width:72px;height:72px}.s-hero .hx-chips li{font-size:11.5px;padding:6px 9px}}
@media (max-width:600px){.s-hero .hx-eb{font-size:10px;letter-spacing:.16em;gap:8px}.s-hero .hx-eb::before{width:14px}.s-hero .hx-h1{font-size:clamp(34px,9.6vw,44px)}.s-hero .hx-sub{margin-top:18px}.s-hero .hx-cta{margin-top:24px}.s-hero .hx-cta .btn{flex:1 1 100%}.s-hero .hx-cue{display:none}}
@media (prefers-reduced-motion:reduce){.s-hero .hx-cue i,.s-hero .hx-eb .car{animation:none}}
`;document.head.appendChild(base);

S.add('hero',[
/* ---------- 1. Through the bore. The photo eases gently into the bore as the page scrolls; nothing is ever hidden ---------- */
{n:'Through the bore',tone:'stone',css:`
.hero-v1{height:100vh}
.hero-v1 .bf{position:absolute;left:0;right:0;bottom:0;height:55%;opacity:0;pointer-events:none;will-change:opacity}
.hero-v1 .st{position:relative;height:100vh;overflow:hidden;background:#0B1220;color:var(--on)}
.hero-v1 .bi{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;will-change:transform;opacity:0;transition:opacity 1.6s var(--ease)}
.hero-v1 .bi.ld{opacity:1}
.hero-v1 .vl{position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,18,32,.92) 0%,rgba(11,18,32,.7) 34%,rgba(11,18,32,.18) 62%,rgba(11,18,32,0) 80%),linear-gradient(0deg,rgba(11,18,32,.55),rgba(11,18,32,0) 34%);will-change:opacity}
.hero-v1 .fl{position:absolute;left:0;top:0;width:400px;height:400px;margin:-200px 0 0 -200px;border-radius:50%;opacity:0;will-change:transform,opacity}
.hero-v1 .cp{position:absolute;inset:0;z-index:2;display:flex;align-items:center;padding-top:var(--hh);will-change:transform,opacity}
.hero-v1 .cp .wrap{width:100%}
.hero-v1 .tx{max-width:min(900px,62vw)}
.hero-v1 .hx-sub{color:var(--on-muted)}
.hero-v1 .eb{color:var(--acc-soft)}
.hero-v1 .hx-card{position:absolute;right:max(var(--pad),calc((100vw - var(--max))/2 + var(--pad)));bottom:48px;z-index:3;background:rgba(251,250,248,.9);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.hero-v1 .hx-cue{position:absolute;left:50%;bottom:30px;transform:translateX(-50%);z-index:3}
@media (max-width:1023px){.hero-v1{height:auto}.hero-v1 .st{position:relative;height:auto;min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end}
 .hero-v1 .vl{background:linear-gradient(0deg,rgba(11,18,32,.97) 0%,rgba(11,18,32,.9) 52%,rgba(11,18,32,.25) 78%,rgba(11,18,32,.45) 100%)}
 .hero-v1 .cp{position:relative;inset:auto;padding:calc(var(--hh) + 30vh) 0 20px}.hero-v1 .fl{display:none}
 .hero-v1 .hx-card{position:relative;left:auto;right:auto;bottom:auto;margin:0 var(--pad) 28px;max-width:none}.hero-v1 .hx-cue{display:none}}
`,html:function(C,H){return '<div class="st"><img class="bi" src="img/site/tech-3t-mri.jpg" alt="" width="1280" height="960" fetchpriority="high"><div class="vl"></div><div class="fl"></div><div class="bf"></div>'+
  '<div class="cp"><div class="wrap"><div class="tx">'+eb(C,H,1)+h1(C,H)+sub(C,H)+ctas(C,H)+ticks(C,H)+'</div></div></div>'+card(C,H,'',7)+cue(C,H)+'</div>';},
 init:function(root,A){var C=window.C,U=A.U,st=root.querySelector('.st'),bi=root.querySelector('.bi'),vl=root.querySelector('.vl'),fl=root.querySelector('.fl'),cp=root.querySelector('.cp'),cd=root.querySelector('.hx-card'),cu=root.querySelector('.hx-cue'),
   R=A.track(root),key='',box=null,t0=0,col='',mx=0,my=0;type(root,A,C);cueTo(root,A);
   function ready(){bi.classList.add('ld');}if(bi.complete)ready();else A.on(bi,'load',ready);
   A.frame(function(F){var W=F.vw,Hh=F.vh,m=F.m,k=W+'x'+Hh;if(!t0)t0=F.t;
     if(k!==key){key=k;var iw=1280,ih=960,BX=0.5,BY=0.536,ex=m?W*0.5:W*0.66,ey=m?Hh*0.3:Hh*0.5,
       s0=1.04*Math.max(2*ex/iw,2*(W-ex)/iw,ey/(BY*ih),(Hh-ey)/((1-BY)*ih));
       box={ex:ex,ey:ey,w:iw*s0,h:ih*s0,L:ex-BX*iw*s0,T:ey-BY*ih*s0,rb:103*s0};bi.style.width=box.w+'px';bi.style.height=box.h+'px';}
     var p=A.RM?0:(m?U.clamp(F.y/Math.max(1,R.h),0,1)*0.35:U.clamp((F.y-R.top)/Math.max(1,F.vh),0,1)),e=U.eio(U.sm(p,0,0.9)),I=U.eo(U.clamp((F.t-t0)/2.4,0,1));
     mx+=(F.mx-mx)*0.05;my+=(F.my-my)*0.05;var par=(1-e)*(m?0:1);
     var z=(1+0.08*(1-I))*(1+0.01*Math.sin(F.t*0.4))*Math.exp(Math.log(1.22)*e),
       px=-mx*14*par,py=-my*9*par,x=box.ex-(box.ex-box.L)*z+px,y=box.ey-(box.ey-box.T)*z+py;
     U.sty(bi,'transform','translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+z.toFixed(4)+')');
     U.sty(vl,'opacity',(1-0.35*U.sm(p,0.2,0.8)).toFixed(3));
     /* the light at the end of the bore opens until it becomes the page */
     var fk=U.sm(p,0.3,1),R0=box.rb*z,Rf=U.lerp(R0*1.1,R0*2.6,U.eio(fk)),nc=nextTone();
     if(nc!==col){col=nc;fl.style.background='radial-gradient(circle,rgba(255,236,222,.85) 0%,rgba(255,226,206,.35) 38%,rgba(255,226,206,0) 70%)';root.querySelector('.bf').style.background='linear-gradient(0deg,'+nc+' 0%,'+nc+'cc 30%,'+nc+'00 100%)';}
     U.sty(fl,'opacity','0');U.sty(root.querySelector('.bf'),'opacity','0');
     U.sty(fl,'transform','translate3d('+(box.ex+px).toFixed(1)+'px,'+(box.ey+py).toFixed(1)+'px,0) scale('+(Rf/140).toFixed(3)+')');
     var ca=1;U.sty(cp,'opacity',ca.toFixed(3));U.sty(cp,'transform','translate3d(0,'+(m?0:-p*60).toFixed(1)+'px,0)');
     U.sty(cd,'opacity','1');U.sty(cu,'opacity',(0.6*(1-U.sm(p,0,0.06))).toFixed(3));
     root.__hdr='dark';});}},

/* ---------- 2. Daylight suite: warm paper, the skylight MRI suite in a tall frame, the scan card resting on it ---------- */
{n:'Daylight suite (light)',tone:'paper',css:`
.hero-v2{padding:calc(var(--hh) + clamp(36px,6vh,80px)) 0 clamp(64px,9vh,110px)}
.hero-v2 .g{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(32px,5vw,90px);align-items:center;min-height:calc(100vh - var(--hh) - 120px)}
.hero-v2 .hx-h1{font-size:clamp(38px,3.7vw,64px)}
.hero-v2 .fr{position:relative;aspect-ratio:4/5;max-height:76vh;justify-self:end;width:100%}
.hero-v2 .ph{position:absolute;inset:0;border-radius:28px;overflow:hidden;background:#DCD6CC;clip-path:inset(100% 0 0 0 round 28px);transition:clip-path 1.6s var(--ease) .15s}
.hero-v2 .in .ph,.hero-v2 .fr.in .ph{clip-path:inset(0 0 0 0 round 28px)}
.hero-v2 .ph img{position:absolute;left:0;top:-7%;width:100%;height:114%;object-fit:cover;object-position:58% 50%;transform:scale(1.16);transition:transform 2.4s var(--ease) .15s;will-change:transform}
.hero-v2 .fr.in .ph img{transform:scale(1.0)}
.hero-v2 .hx-card{position:absolute;left:-56px;bottom:40px;z-index:2}
.hero-v2 .hx-cue{position:absolute;left:var(--pad);bottom:28px}
.hero-v2 .wrap{position:relative}
@media (max-width:1023px){.hero-v2 .g{grid-template-columns:1fr;min-height:0}.hero-v2 .fr{aspect-ratio:4/3.4;max-height:none;margin-top:12px}.hero-v2 .hx-card{left:14px;right:14px;bottom:14px;max-width:none}.hero-v2 .hx-cue{display:none}}
`,html:function(C,H){return '<div class="wrap"><div class="g"><div class="tx">'+eb(C,H)+h1(C,H)+sub(C,H)+ctas(C,H,5,'g')+ticks(C,H)+'</div>'+
  '<div class="fr" data-r="fade"><div class="ph"><img src="img/site/prevent-suite.jpg" alt="" width="1200" height="900" fetchpriority="high"></div>'+card(C,H,'',6)+'</div></div></div>';},
 init:function(root,A){var U=A.U,im=root.querySelector('.ph img'),R=A.track(root.querySelector('.fr'));
   A.frame(function(F){if(A.RM)return;var p=A.prog(R),y=(p-0.5)*-60;if(root.querySelector('.fr.in'))U.sty(im,'translate','0 '+y.toFixed(1)+'px');});}},

/* ---------- 3. Blue suite: the blue MRI room full-bleed, copy low on the left, the scan card on glass ---------- */
{n:'Blue suite (full-bleed)',tone:'ink',css:`
.hero-v3{position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:flex-end;overflow:hidden;color:var(--on);padding:calc(var(--hh) + 40px) 0 clamp(56px,9vh,96px)}
.hero-v3 .bg{position:absolute;inset:-6% 0;will-change:transform}
.hero-v3 .bg img{width:100%;height:100%;object-fit:cover;object-position:60% 42%;transform:scale(1.12);transition:transform 2.8s var(--ease)}
.hero-v3.ld .bg img{transform:scale(1.0)}
.hero-v3 .vl{position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,21,34,.88) 0%,rgba(14,21,34,.62) 40%,rgba(14,21,34,.08) 72%),linear-gradient(0deg,rgba(14,21,34,.85) 0%,rgba(14,21,34,0) 48%)}
.hero-v3 .wrap{position:relative;z-index:2;width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:40px;align-items:end}
.hero-v3 .tx{max-width:900px}
.hero-v3 .hx-sub{color:var(--on-muted)}
.hero-v3 .eb{color:var(--acc-soft)}
.hero-v3 .hx-card{background:rgba(20,29,45,.5);color:var(--on);backdrop-filter:blur(18px) saturate(1.3);-webkit-backdrop-filter:blur(18px) saturate(1.3);box-shadow:0 0 0 1px rgba(242,240,236,.14),0 30px 60px -30px rgba(0,0,0,.6)}
.hero-v3 .hx-card .hx-hud{color:var(--on-muted)}
.hero-v3 .hx-card .hx-chips li{background:rgba(242,240,236,.1);color:var(--on)}
.hero-v3 .hx-cue{position:absolute;right:var(--pad);top:50%;writing-mode:vertical-rl;z-index:2;flex-direction:row}
.hero-v3 .hx-cue i{width:1px;height:44px}
@media (max-width:1023px){.hero-v3 .wrap{grid-template-columns:1fr}.hero-v3 .hx-card{max-width:none}.hero-v3 .hx-cue{display:none}.hero-v3 .vl{background:linear-gradient(0deg,rgba(14,21,34,.95) 0%,rgba(14,21,34,.75) 55%,rgba(14,21,34,.25) 100%)}}
`,html:function(C,H){return '<div class="bg"><img src="img/site/tech-hub-hero.jpg" alt="" width="1280" height="960" fetchpriority="high"></div><div class="vl"></div>'+
  '<div class="wrap"><div class="tx">'+eb(C,H)+h1(C,H)+sub(C,H)+ctas(C,H)+ticks(C,H)+'</div>'+card(C,H,'',7)+'</div>'+cue(C,H);},
 init:function(root,A){var U=A.U,bg=root.querySelector('.bg'),tx=root.querySelector('.tx'),R=A.track(root),im=bg.querySelector('img');cueTo(root,A);
   function ld(){root.classList.add('ld');}if(im.complete)A.after(60,ld);else A.on(im,'load',ld);
   A.frame(function(F){if(A.RM)return;var p=U.clamp(F.y/Math.max(1,R.h),0,1);U.sty(bg,'transform','translate3d(0,'+(p*90).toFixed(1)+'px,0)');
     U.sty(tx,'transform','translate3d(0,'+(p*-40).toFixed(1)+'px,0)');U.sty(tx,'opacity',(1-U.sm(p,0.25,0.8)).toFixed(3));});}},

/* ---------- 4. Editorial, centred: a magazine opening; the white MRI room below widens to the edges as you scroll ---------- */
{n:'Editorial, centred',tone:'stone',css:`
.hero-v4{padding:calc(var(--hh) + clamp(48px,9vh,110px)) 0 0;text-align:center}
.hero-v4 .tx{max-width:1060px;margin:0 auto;display:flex;flex-direction:column;align-items:center}
.hero-v4 .hx-h1{font-size:clamp(42px,5.6vw,92px);line-height:.98}
.hero-v4 .hx-sub{margin-left:auto;margin-right:auto;max-width:560px}
.hero-v4 .hx-cta,.hero-v4 .hx-tk{justify-content:center}
.hero-v4 .band{position:relative;margin-top:clamp(48px,8vh,88px);height:min(78vh,760px);will-change:clip-path}
.hero-v4 .band .im{position:absolute;inset:0;overflow:hidden}
.hero-v4 .band .im img{position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover;object-position:50% 56%;will-change:transform}
.hero-v4 .hx-card{position:absolute;right:max(var(--pad),calc((100vw - var(--max))/2 + var(--pad)));bottom:36px;text-align:left;z-index:2}
@media (max-width:1023px){.hero-v4 .band{height:56vh}.hero-v4 .hx-card{left:var(--pad);right:var(--pad);bottom:16px;max-width:none}}
`,html:function(C,H){return '<div class="wrap"><div class="tx">'+eb(C,H)+h1(C,H)+sub(C,H)+ctas(C,H,5,'g')+ticks(C,H)+'</div></div>'+
  '<div class="band"><div class="im"><img src="img/site/mri-breast.jpg" alt="" width="1280" height="960" fetchpriority="high"></div>'+card(C,H,'',2)+'</div>';},
 init:function(root,A){var U=A.U,b=root.querySelector('.band'),im=b.querySelector(".im img"),R=A.track(b);
   A.frame(function(F){var p=A.RM?1:U.clamp((F.y+F.vh-R.top)/(F.vh*0.9),0,1),e=U.eio(p),ins=F.m?(1-e)*5:(1-e)*14,rad=(1-e)*28;
     U.sty(b,'clipPath','inset(0 '+ins.toFixed(2)+'% 0 '+ins.toFixed(2)+'% round '+rad.toFixed(1)+'px)');
     U.sty(im,'transform','translate3d(0,'+((A.prog(R)-0.5)*-70).toFixed(1)+'px,0) scale('+(1.12-0.12*e).toFixed(4)+')');});}},

/* ---------- 5. Split screen: copy on ink at the left, the bright white scanner filling the right half ---------- */
{n:'Split screen',tone:'ink',css:`
.hero-v5{position:relative;min-height:100vh;min-height:100svh;color:var(--on);display:grid;grid-template-columns:1fr 1fr;overflow:hidden}
.hero-v5 .l{display:flex;align-items:center;padding:calc(var(--hh) + 40px) clamp(28px,4vw,72px) 80px max(var(--pad),calc((100vw - var(--max))/2 + var(--pad)))}
.hero-v5 .hx-h1{font-size:clamp(38px,3.7vw,64px)}
.hero-v5 .hx-sub{color:var(--on-muted)}
.hero-v5 .eb{color:var(--acc-soft)}
.hero-v5 .r{position:relative;overflow:hidden;clip-path:inset(0 0 0 100%);transition:clip-path 1.5s var(--ease2) .1s}
.hero-v5.ld .r{clip-path:inset(0 0 0 0)}
.hero-v5 .r img{position:absolute;inset:-8% 0;width:100%;height:116%;object-fit:cover;object-position:46% 50%;transform:scale(1.14);transition:transform 2.6s var(--ease) .1s;will-change:transform}
.hero-v5.ld .r img{transform:scale(1)}
.hero-v5 .r::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,21,34,.6) 0%,rgba(14,21,34,0) 24%);pointer-events:none}
.hero-v5 .hx-card{position:absolute;left:50%;bottom:104px;transform:translateX(-50%);z-index:3}
.hero-v5 .hx-card.in{transform:translateX(-50%)}
.hero-v5 .hx-cue{position:absolute;left:max(var(--pad),calc((100vw - var(--max))/2 + var(--pad)));bottom:28px}
@media (max-width:1023px){.hero-v5{grid-template-columns:1fr;grid-template-rows:auto 46vh}.hero-v5 .l{padding:calc(var(--hh) + 32px) var(--pad) 48px}.hero-v5 .hx-card{left:var(--pad);right:var(--pad);bottom:16px;transform:none;max-width:none}.hero-v5 .hx-card.in{transform:none}.hero-v5 .hx-cue{display:none}}
`,html:function(C,H){return '<div class="l"><div class="tx">'+eb(C,H,1)+h1(C,H)+sub(C,H)+ctas(C,H)+ticks(C,H)+'</div></div><div class="r"><img src="img/site/ct-scanner.jpg" alt="" width="1280" height="960" fetchpriority="high"></div>'+card(C,H,'',8)+cue(C,H);},
 init:function(root,A){var U=A.U,C=window.C,im=root.querySelector('.r img'),R=A.track(root);type(root,A,C);cueTo(root,A);
   var i0=root.querySelector('.r img');function ld(){root.classList.add('ld');}if(i0.complete)A.after(60,ld);else A.on(i0,'load',ld);
   A.frame(function(F){if(A.RM)return;var p=U.clamp(F.y/Math.max(1,R.h),0,1);U.sty(im,'translate','0 '+(p*80).toFixed(1)+'px');});}},

/* ---------- 6. The scan card, large: the live body-scan card becomes the hero's picture, on a cool mist ground ---------- */
{n:'Scan card, large',tone:'mist',css:`
.hero-v6{padding:calc(var(--hh) + clamp(40px,7vh,90px)) 0 clamp(64px,10vh,120px)}
.hero-v6 .g{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(32px,6vw,110px);align-items:center;min-height:calc(100vh - var(--hh) - 140px)}
.hero-v6 .hx-h1{font-size:clamp(40px,4.4vw,74px)}
.hero-v6 .stage{perspective:1400px;justify-self:end;width:100%;max-width:520px}
.hero-v6 .tilt{transform-style:preserve-3d;will-change:transform}
.hero-v6 .big{position:relative;border-radius:30px;background:#0B0B16;color:var(--on);overflow:hidden;box-shadow:0 60px 100px -50px rgba(14,21,34,.7),0 20px 40px -24px rgba(14,21,34,.4);transform-style:preserve-3d;will-change:transform}
.hero-v6 .big .ci{aspect-ratio:4/4.6;overflow:hidden}
.hero-v6 .big .ci img{width:100%;height:100%;object-fit:cover;object-position:50% 40%;transform:scale(1.08);transition:transform 2.6s var(--ease)}
.hero-v6 .big.in .ci img{transform:scale(1)}
.hero-v6 .big .tp{position:absolute;left:22px;right:22px;top:20px;display:flex;justify-content:space-between;align-items:center}
.hero-v6 .big .hx-hud{color:rgba(242,240,236,.78)}
.hero-v6 .big .bt{position:absolute;left:0;right:0;bottom:0;padding:60px 22px 22px;background:linear-gradient(0deg,rgba(11,11,22,.95),rgba(11,11,22,0))}
.hero-v6 .big .hx-chips{margin:0}
.hero-v6 .big .hx-chips li{background:rgba(242,240,236,.12);color:var(--on);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.hero-v6 .gl{position:absolute;inset:0;pointer-events:none;background:radial-gradient(600px circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.08),transparent 40%)}
.hero-v6 .hx-cue{position:absolute;left:var(--pad);bottom:28px}
.hero-v6 .wrap{position:relative}
@media (max-width:1023px){.hero-v6 .g{grid-template-columns:1fr;min-height:0}.hero-v6 .stage{justify-self:stretch;max-width:none}.hero-v6 .big .ci{aspect-ratio:4/3.6}.hero-v6 .hx-cue{display:none}}
`,html:function(C,H){var h=C.hero;return '<div class="wrap"><div class="g"><div class="tx">'+eb(C,H,1)+h1(C,H)+sub(C,H)+ctas(C,H,5,'d')+ticks(C,H)+'</div>'+
  '<div class="stage"><div class="tilt"><figure class="big" data-r="scale" style="--i:3;margin:0"><div class="ci">'+H.img(h.img,'',' width="1024" height="1024" fetchpriority="high"')+'</div>'+
  '<div class="tp"><span class="mono hx-hud"><i></i>'+H.esc(h.hud)+'</span></div><figcaption class="bt"><ul class="hx-chips">'+h.chips.map(function(c){return '<li>'+H.esc(c)+'</li>';}).join('')+'</ul></figcaption><div class="gl"></div></figure></div></div></div></div>';},
 init:function(root,A){var U=A.U,C=window.C,b=root.querySelector('.big'),tl=root.querySelector('.tilt'),R=A.track(b),rx=0,ry=0;type(root,A,C);
   A.frame(function(F){if(A.RM||F.m)return;var p=A.prog(R),tx=F.my*-3.5,ty=F.mx*5;rx+=(tx-rx)*0.06;ry+=(ty-ry)*0.06;
     U.sty(tl,'transform','translate3d(0,'+((p-0.5)*-50).toFixed(1)+'px,0) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)');
     b.style.setProperty('--gx',(50+F.mx*40).toFixed(1)+'%');b.style.setProperty('--gy',(30+F.my*30).toFixed(1)+'%');});}}
]);
})();
