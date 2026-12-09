/* For referring providers: six options. Every option carries the full live content: eyebrow, headline, paragraph,
   Refer a Patient (upload icon) + Provider Portal, the providers photo with its alt, the kicker and "Built for clinical teams." */
(function(){
var esc=H.esc;
function eb(C){return '<span class="eb" data-r>'+esc(C.prov.eyebrow)+'</span>';}
function h2(C,cls){return '<h2 class="h2'+(cls?' '+cls:'')+'" data-r="line">'+H.h(C.prov.h,{lines:1,i:1})+'</h2>';}
function pp(C,i){return '<p class="lead" data-r style="--i:'+i+'">'+esc(C.prov.p)+'</p>';}
function bt(C,i,k2){return '<div class="bt" data-r style="--i:'+i+'">'+H.btn(C.prov.cta1,'p')+H.btn(C.prov.cta2,k2||'g')+'</div>';}
function im(C,cls){return H.img(C.prov.img,cls,' width="518" height="645"');}
function cap(C){return '<span class="kk">'+esc(C.prov.k)+'</span><span class="kt">'+esc(C.prov.t)+'</span>';}
function base(S,dark){return S+'{padding:clamp(72px,9vw,140px) 0}'+
  S+'{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center}'+S+'>*{width:100%}'+
  S+' [data-r].in{clip-path:none}'+S+' .h2{font-size:clamp(30px,3.5vw,50px)}'+
  S+' .h2{margin-top:20px}'+S+' .lead{margin-top:22px;max-width:520px}'+
  S+' .bt{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}'+
  S+' .btn-p:hover .ic{transform:translateY(-2px)}'+
  S+' .kk{display:block;font:600 11px/1.3 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:'+(dark?'var(--acc-soft)':'var(--acc-ink)')+'}'+
  S+' .kt{display:block;margin-top:6px;font:600 17px/1.3 var(--fd);letter-spacing:-.01em}'+
  (dark?S+' .h2 em.acc{color:var(--acc-soft)}':'')+
  '@media (max-width:520px){'+S+' .bt .btn{flex:1 1 auto}}';}

S.add('prov',[
/* ---------------------------------------------------------------- 1. live band, refined */
{n:'Provider band',tone:'ink',
css:base('.prov-v1',1)+`
.prov-v1{overflow:hidden}
.prov-v1 .g{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(40px,6vw,96px);align-items:center}
.prov-v1 .fig{position:relative;margin:0;justify-self:end;width:100%;max-width:430px;aspect-ratio:518/645;border-radius:26px;overflow:hidden;box-shadow:0 0 0 1px var(--on-line),0 50px 90px -50px rgba(0,0,0,.7)}
.prov-v1 .ph{position:absolute;left:0;top:-6%;width:100%;height:112%;object-fit:cover;filter:saturate(.92) contrast(1.04);will-change:transform}
.prov-v1 .fig::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,21,34,0) 48%,rgba(14,21,34,.82) 100%)}
.prov-v1 figcaption{position:absolute;z-index:1;left:24px;right:24px;bottom:22px;color:var(--on)}
@media (max-width:1023px){.prov-v1 .g{grid-template-columns:1fr}.prov-v1 .fig{justify-self:start;max-width:420px}}`,
html:function(C,H){return '<div class="wrap g"><div class="tx">'+eb(C)+h2(C)+pp(C,2)+bt(C,3)+'</div>'+
  '<figure class="fig" data-r="scale" style="--i:2">'+im(C,'ph')+'<figcaption>'+cap(C)+'</figcaption></figure></div>';},
init:function(root,A){var f=root.querySelector('.fig'),ph=root.querySelector('.ph'),r=A.track(f);
 A.frame(function(F){if(A.RM)return;var p=A.prog(r);U.sty(ph,'transform','translate3d(0,'+((p-.5)*-7).toFixed(2)+'%,0)');});}},

/* ---------------------------------------------------------------- 2. split, photo slowly unmasks */
{n:'Slow unmask',tone:'ink',
css:base('.prov-v2',1)+`
.prov-v2 .g{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(40px,6vw,96px);align-items:center}
.prov-v2 .fig{position:relative;margin:0;width:100%;max-width:520px;aspect-ratio:518/645}
.prov-v2 .mk{position:absolute;inset:0;overflow:hidden;border-radius:28px;clip-path:inset(var(--a,0%) var(--b,0%) var(--a,0%) var(--b,0%) round 28px);will-change:clip-path}
.prov-v2 .ph{width:100%;height:100%;object-fit:cover;filter:saturate(.92) contrast(1.04);will-change:transform}
.prov-v2 .mk::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,21,34,0) 52%,rgba(14,21,34,.8) 100%)}
.prov-v2 figcaption{position:absolute;z-index:1;left:28px;right:28px;bottom:26px;color:var(--on);will-change:transform,opacity}
.prov-v2 .tx{max-width:640px}
@media (max-width:1023px){.prov-v2 .g{grid-template-columns:1fr}.prov-v2 .fig{max-width:460px}}`,
html:function(C,H){return '<div class="wrap g"><figure class="fig">'+'<div class="mk">'+im(C,'ph')+'</div><figcaption>'+cap(C)+'</figcaption></figure>'+
  '<div class="tx">'+eb(C)+h2(C)+pp(C,2)+bt(C,3)+'</div></div>';},
init:function(root,A){var f=root.querySelector('.fig'),mk=root.querySelector('.mk'),ph=root.querySelector('.ph'),fc=root.querySelector('figcaption'),r=A.track(f),cur=A.RM?1:0;
 A.frame(function(F){var tg=A.RM?1:U.clamp((F.y+F.vh-r.top)/(F.vh*(F.m?.7:.8)),0,1);
  cur+=(tg-cur)*(1-Math.exp(-F.dt*4));if(Math.abs(tg-cur)<.0005)cur=tg;var e=U.eio(cur);
  var vs=mk.style;var a=(16*(1-e)).toFixed(2)+'%',b=(26*(1-e)).toFixed(2)+'%';
  if(mk.__a!==a){mk.__a=a;vs.setProperty('--a',a);vs.setProperty('--b',b);}
  U.sty(ph,'transform','scale('+(1.16-.16*e).toFixed(4)+')');
  var c=U.sm(e,.72,1);U.sty(fc,'opacity',c.toFixed(3));U.sty(fc,'transform','translate3d(0,'+((1-c)*14).toFixed(1)+'px,0)');});}},

/* ---------------------------------------------------------------- 3. full-bleed band, photo bleeding off the edge */
{n:'Edge bleed',tone:'ink',
css:base('.prov-v3',1)+`
.prov-v3{position:relative;overflow:hidden;padding:clamp(96px,11vw,170px) 0}
.prov-v3 .bl{position:absolute;top:0;right:0;bottom:0;width:min(54vw,860px);margin:0}
.prov-v3 .pi{position:absolute;inset:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 42%),linear-gradient(180deg,transparent 0%,#000 16%,#000 84%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0%,#000 42%),linear-gradient(180deg,transparent 0%,#000 16%,#000 84%,transparent 100%);mask-composite:intersect}
.prov-v3 .ph{position:absolute;left:0;top:-6%;width:100%;height:112%;object-fit:cover;object-position:60% 30%;filter:saturate(.9) contrast(1.04);will-change:transform}
.prov-v3 .pi::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,21,34,0) 50%,rgba(14,21,34,.7) 100%)}
.prov-v3 figcaption{position:absolute;z-index:1;right:var(--pad);bottom:clamp(48px,6vw,88px);text-align:right;color:var(--on)}
.prov-v3 .tx{position:relative;z-index:1;max-width:min(660px,48vw)}
@media (max-width:1023px){
 .prov-v3{padding:0 0 clamp(72px,9vw,120px)}
 .prov-v3 .bl{position:relative;width:100%;height:min(92vw,560px)}
 .prov-v3 .pi{-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent 100%);mask-image:linear-gradient(180deg,#000 55%,transparent 100%)}
 .prov-v3 .ph{object-position:50% 25%}
 .prov-v3 figcaption{left:var(--pad);right:var(--pad);bottom:20%;text-align:left}
 .prov-v3 .tx{max-width:620px;margin-top:8px}
}`,
html:function(C,H){return '<figure class="bl" data-r="fade"><div class="pi">'+im(C,'ph')+'</div><figcaption data-r style="--i:4">'+cap(C)+'</figcaption></figure>'+
  '<div class="wrap"><div class="tx">'+eb(C)+h2(C)+pp(C,2)+bt(C,3)+'</div></div>';},
init:function(root,A){var ph=root.querySelector('.ph'),r=A.track(root.querySelector('.bl'));
 A.frame(function(F){if(A.RM)return;var p=A.prog(r);U.sty(ph,'transform','translate3d(0,'+((p-.5)*-8).toFixed(2)+'%,0) scale(1.02)');});}},

/* ---------------------------------------------------------------- 4. light variant */
{n:'Light card',tone:'mist',
css:base('.prov-v4',0)+`
.prov-v4 .cd{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(32px,5vw,80px);align-items:center;padding:clamp(28px,4.4vw,72px);border-radius:36px;background:var(--card);box-shadow:0 0 0 1px rgba(20,29,45,.06),0 60px 120px -80px rgba(20,29,45,.55)}
.prov-v4 .fig{position:relative;margin:0;width:100%;max-width:420px;justify-self:end;aspect-ratio:518/645;border-radius:24px;overflow:hidden}
.prov-v4 .ph{position:absolute;left:0;top:-5%;width:100%;height:110%;object-fit:cover;will-change:transform}
.prov-v4 figcaption{position:absolute;left:16px;right:16px;bottom:16px;padding:16px 18px;border-radius:18px;background:rgba(251,250,248,.94);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 16px 36px -22px rgba(20,29,45,.5)}
.prov-v4 .kt{font-size:16px}
@media (max-width:1023px){.prov-v4 .cd{grid-template-columns:1fr}.prov-v4 .fig{justify-self:start}}
@media (max-width:767px){.prov-v4 .wrap{padding-left:12px;padding-right:12px}.prov-v4 .cd{border-radius:28px;padding:32px 22px 22px}.prov-v4 .fig{max-width:none}}`,
html:function(C,H){return '<div class="wrap"><div class="cd" data-r>'+
  '<div class="tx">'+eb(C)+h2(C)+pp(C,2)+bt(C,3)+'</div>'+
  '<figure class="fig">'+im(C,'ph')+'<figcaption data-r style="--i:5">'+cap(C)+'</figcaption></figure></div></div>';},
init:function(root,A){var ph=root.querySelector('.ph'),r=A.track(root.querySelector('.fig'));
 A.frame(function(F){if(A.RM)return;var p=A.prog(r);U.sty(ph,'transform','translate3d(0,'+((p-.5)*-6).toFixed(2)+'%,0)');});}},

/* ---------------------------------------------------------------- 5. framed card stack */
{n:'Framed stack',tone:'ink',
css:base('.prov-v5',1)+`
.prov-v5 .g{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(48px,7vw,120px);align-items:center}
.prov-v5 .stk{position:relative;margin:0 0 0 auto;width:calc(100% - 40px);max-width:400px;aspect-ratio:518/645}
.prov-v5 .fr{position:absolute;inset:0;border-radius:26px;will-change:transform}
.prov-v5 .f3{background:rgba(242,240,236,.04);box-shadow:inset 0 0 0 1px var(--on-line)}
.prov-v5 .f2{background:#1E2A3E;box-shadow:inset 0 0 0 1px var(--on-line),0 30px 60px -40px rgba(0,0,0,.6)}
.prov-v5 .f1{overflow:hidden;box-shadow:0 0 0 1px var(--on-line),0 50px 90px -50px rgba(0,0,0,.75)}
.prov-v5 .ph{width:100%;height:100%;object-fit:cover;filter:saturate(.92) contrast(1.04)}
.prov-v5 figcaption{position:absolute;z-index:2;left:-40px;bottom:40px;max-width:260px;padding:18px 20px;border-radius:18px;background:var(--paper);color:var(--text);box-shadow:0 30px 60px -30px rgba(0,0,0,.6);will-change:transform}
.prov-v5 .kk{color:var(--acc-ink)}
@media (max-width:1023px){.prov-v5 .g{grid-template-columns:1fr}.prov-v5 .stk{margin:24px auto 0 24px;width:calc(100% - 48px);max-width:380px}.prov-v5 figcaption{left:-16px;bottom:24px}}`,
html:function(C,H){return '<div class="wrap g"><div class="tx">'+eb(C)+h2(C)+pp(C,2)+bt(C,3)+'</div>'+
  '<figure class="stk" data-r="fade" style="--i:2"><span class="fr f3" aria-hidden="true"></span><span class="fr f2" aria-hidden="true"></span><div class="fr f1">'+im(C,'ph')+'</div><figcaption>'+cap(C)+'</figcaption></figure></div>';},
init:function(root,A){var st=root.querySelector('.stk'),f2=root.querySelector('.f2'),f3=root.querySelector('.f3'),f1=root.querySelector('.f1'),fc=root.querySelector('figcaption'),r=A.track(st),cur=A.RM?1:0;
 /* the frames start squared behind the photo and fan out a little as the band settles in */
 A.frame(function(F){var tg=A.RM?1:U.clamp((F.y+F.vh*.95-r.top)/(F.vh*.7),0,1);
  cur+=(tg-cur)*(1-Math.exp(-F.dt*4));if(Math.abs(tg-cur)<.0005)cur=tg;var e=U.eo(cur),k=F.m?.6:1;
  U.sty(f2,'transform','translate3d('+(-16*e*k).toFixed(1)+'px,'+(-16*e*k).toFixed(1)+'px,0) rotate('+(-2*e).toFixed(2)+'deg)');
  U.sty(f3,'transform','translate3d('+(-32*e*k).toFixed(1)+'px,'+(-32*e*k).toFixed(1)+'px,0) rotate('+(-4*e).toFixed(2)+'deg)');
  U.sty(f1,'transform','translate3d(0,'+((1-e)*20).toFixed(1)+'px,0)');
  var c=U.sm(e,.45,1);U.sty(fc,'opacity',c.toFixed(3));U.sty(fc,'transform','translate3d('+((1-c)*-16).toFixed(1)+'px,'+((1-c)*20).toFixed(1)+'px,0)');});}},

/* ---------------------------------------------------------------- 6. minimal, type-led */
{n:'Type-led',tone:'deep',
css:base('.prov-v6',1)+`
.prov-v6 .h2.big{font-size:clamp(34px,5vw,72px);line-height:1.02;letter-spacing:-.036em}
.prov-v6 .rule{position:relative;height:1px;margin:clamp(40px,5vw,72px) 0 clamp(32px,4vw,48px);background:var(--on-line)}
.prov-v6 .rule i{position:absolute;left:0;top:0;height:1px;width:96px;background:var(--acc);transform:scaleX(0);transform-origin:left;transition:transform 1.4s var(--ease) .3s}
.prov-v6 .rule.in i{transform:none}
.prov-v6 .row{display:grid;grid-template-columns:200px minmax(0,1fr) auto;gap:clamp(28px,4vw,64px);align-items:end}
.prov-v6 .th{margin:0}
.prov-v6 .tf{aspect-ratio:518/645;border-radius:18px;overflow:hidden;box-shadow:0 0 0 1px var(--on-line)}
.prov-v6 .ph{width:100%;height:100%;object-fit:cover;filter:saturate(.9) contrast(1.04);transition:transform 1.2s var(--ease)}
.prov-v6 .th:hover .ph{transform:scale(1.04)}
.prov-v6 figcaption{margin-top:16px}
.prov-v6 .kt{font-size:15px}
.prov-v6 .lead{margin:0;max-width:440px}
.prov-v6 .bt{margin:0;justify-content:flex-end}
@media (max-width:1023px){.prov-v6 .row{grid-template-columns:150px minmax(0,1fr);align-items:start}.prov-v6 .bt{grid-column:1/-1;justify-content:flex-start}}
@media (max-width:600px){.prov-v6 .row{grid-template-columns:1fr}.prov-v6 .th{display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:end}.prov-v6 figcaption{margin:0}}`,
html:function(C,H){return '<div class="wrap">'+eb(C)+h2(C,'big')+'<div class="rule" data-r="fade" aria-hidden="true"><i></i></div>'+
  '<div class="row"><figure class="th" data-r style="--i:1"><div class="tf">'+im(C,'ph')+'</div><figcaption>'+cap(C)+'</figcaption></figure>'+
  pp(C,2)+bt(C,3)+'</div></div>';}}
]);
})();
