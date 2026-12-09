/* ============ Ready for clarity (final CTA): six options ============
   Every option: eyebrow, two-line headline, Request Appointment + phone (with phone icon). */
(function(){
function head(C,H,cls){return '<p class="eb" data-r="fade">'+H.esc(C.cta.eyebrow)+'</p><h2 class="h2 '+(cls||'')+'" data-r="line">'+H.h(C.cta.h,{lines:1,i:1})+'</h2>';}
function btns(C,H,i){return '<div class="bt" data-r style="--i:'+(i||3)+'">'+H.btn(C.cta.cta1,'p',true)+H.btn(C.cta.cta2,'g')+'</div>';}
function base(s){return s+' .bt{display:flex;flex-wrap:wrap;gap:12px}'+s+' .btn-g:hover .ic{transform:none}'+s+' .h2{margin-top:22px}';}
function cv(el,n,v){var c=el.__v||(el.__v={});if(c[n]!==v){c[n]=v;el.style.setProperty(n,v);}}
function vis(r,F,m){return F.y+F.vh>r.top-m&&F.y<r.top+r.h+m;}
function img(src,w,h,cls){return '<img'+(cls?' class="'+cls+'"':'')+' src="'+src+'" alt="" width="'+w+'" height="'+h+'" loading="lazy" decoding="async">';}

var V=[

/* ---------------- 1. Live, refined: centred invitation under a soft light ---------------- */
{n:'Centred invitation',tone:'ink',
css:base('.cta-v1')+`
.cta-v1{position:relative;overflow:hidden;padding:clamp(64px,7vw,104px) 0 clamp(96px,11vw,160px)}
.cta-v1 .lt{position:absolute;left:50%;top:-30%;width:min(1100px,120vw);aspect-ratio:1.6;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(242,240,236,.075),rgba(242,240,236,0));pointer-events:none;will-change:transform,opacity}
.cta-v1 .inr{position:relative;max-width:920px;margin:0 auto;text-align:center}
.cta-v1 .eb::after{content:"";width:26px;height:1px;background:currentColor;opacity:.7}
.cta-v1 .h2{font-size:clamp(34px,4.7vw,66px);line-height:1.04}
.cta-v1 .h2 em.acc{color:var(--acc-soft)}
.cta-v1 .bt{justify-content:center;margin-top:clamp(36px,4vw,52px)}
.cta-v1 .rule{display:block;width:1px;height:clamp(40px,5vw,72px);margin:0 auto clamp(32px,4vw,56px);background:linear-gradient(rgba(242,240,236,0),rgba(242,240,236,.4));transform-origin:50% 0;transform:scaleY(0);transition:opacity 1s var(--ease),transform 1.4s var(--ease)}
`,
html:function(C,H){return '<div class="lt" aria-hidden="true"></div><div class="wrap"><div class="inr"><span class="rule" data-r="fade" aria-hidden="true"></span>'+head(C,H)+btns(C,H)+'</div></div>';},
init:function(root,A){if(A.RM)return;var lt=root.querySelector('.lt'),r=A.track(root);
  A.frame(function(F){if(!vis(r,F,100))return;var p=A.prog(r);U.sty(lt,'transform','translate3d(-50%,'+((p-.5)*-60).toFixed(1)+'px,0)');U.sty(lt,'opacity',(0.4+U.sm(p,.15,.5)*0.6).toFixed(3));});}},

/* ---------------- 2. Photo split: words left, a framed care moment right ---------------- */
{n:'Photo split',tone:'ink',
css:base('.cta-v2')+`
.cta-v2{padding:clamp(80px,9vw,140px) 0}
.cta-v2 .g{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(40px,6vw,104px);align-items:center}
.cta-v2 .h2{font-size:clamp(32px,4vw,58px)}
.cta-v2 .bt{margin-top:clamp(32px,3.6vw,48px)}
.cta-v2 .fig{position:relative;aspect-ratio:1/1;border-radius:24px;overflow:hidden;background:var(--ink2)}
.cta-v2 .fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:58% 50%;transform:scale(1.08);will-change:transform}
.cta-v2 .fig::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(242,240,236,.08);pointer-events:none}
@media (max-width:1023px){.cta-v2 .g{grid-template-columns:1fr}.cta-v2 .fig{aspect-ratio:4/3;order:-1}}
`,
html:function(C,H){return '<div class="wrap g"><div>'+head(C,H)+btns(C,H)+'</div><div class="fig" data-r="up" style="--i:1">'+img('img/site/care-moment.jpg',1280,896)+'</div></div>';},
init:function(root,A){if(A.RM)return;var fig=root.querySelector('.fig'),im=fig.querySelector('img'),r=A.track(fig);
  A.frame(function(F){if(!vis(r,F,80))return;var p=A.prog(r);U.sty(im,'transform','translate3d(0,'+((0.5-p)*5).toFixed(2)+'%,0) scale('+(1.14-U.eo(U.clamp(p*1.6,0,1))*0.06).toFixed(4)+')');});}},

/* ---------------- 3. Photo bleed: the photograph runs off the right edge and fades into the night ---------------- */
{n:'Photo bleed',tone:'ink',
css:base('.cta-v3')+`
.cta-v3{position:relative;overflow:hidden;min-height:min(84vh,760px);display:flex;align-items:center;padding:clamp(80px,9vw,140px) 0}
.cta-v3 .ph{position:absolute;top:0;bottom:0;right:0;width:62%;-webkit-mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.35) 14%,#000 40%);mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.35) 14%,#000 40%)}
.cta-v3 .ph .v{position:absolute;inset:0;overflow:hidden;-webkit-mask-image:linear-gradient(transparent 0,#000 16%,#000 82%,transparent 100%);mask-image:linear-gradient(transparent 0,#000 16%,#000 82%,transparent 100%)}
.cta-v3 .ph img{position:absolute;inset:-6% 0;width:100%;height:112%;object-fit:cover;object-position:62% 40%;opacity:.86;will-change:transform}
.cta-v3 .tx{position:relative;max-width:min(600px,48%)}
.cta-v3 .h2{font-size:clamp(32px,4.2vw,60px)}
.cta-v3 .bt{margin-top:clamp(32px,3.6vw,48px)}
@media (max-width:1023px){
 .cta-v3{display:block;min-height:0;padding-top:0}
 .cta-v3 .ph{position:relative;width:100%;aspect-ratio:4/3;max-height:62vh;-webkit-mask-image:none;mask-image:none}
 .cta-v3 .ph .v{-webkit-mask-image:linear-gradient(transparent 0,#000 12%,#000 62%,transparent 100%);mask-image:linear-gradient(transparent 0,#000 12%,#000 62%,transparent 100%)}
 .cta-v3 .tx{max-width:none;margin-top:-12%}
}
`,
html:function(C,H){return '<div class="ph" data-r="fade" aria-hidden="true"><div class="v">'+img('img/site/about-story.jpg',1280,960)+'</div></div><div class="wrap"><div class="tx">'+head(C,H)+btns(C,H)+'</div></div>';},
init:function(root,A){if(A.RM)return;var im=root.querySelector('.ph img'),r=A.track(root);
  A.frame(function(F){if(!vis(r,F,80))return;var p=A.prog(r);U.sty(im,'transform','translate3d('+((0.5-p)*-2).toFixed(2)+'%,'+((0.5-p)*6).toFixed(2)+'%,0) scale('+(1.08-p*0.06).toFixed(4)+')');});}},

/* ---------------- 4. Editorial statement: large type that settles into place as you arrive ---------------- */
{n:'Editorial statement',tone:'ink',
css:base('.cta-v4')+`
.cta-v4{padding:clamp(96px,11vw,168px) 0 clamp(80px,9vw,140px);overflow:hidden}
.cta-v4 .h2{font-size:clamp(38px,6.4vw,104px);line-height:.98;letter-spacing:-.045em;margin-top:clamp(28px,3vw,44px)}
.cta-v4 .h2 .ln>span{will-change:transform}
.cta-v4 .h2 .ln:nth-child(2){color:rgba(242,240,236,.62)}
.cta-v4 .h2 em.acc{color:var(--on)}
.cta-v4 .foot{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:clamp(48px,6vw,88px);padding-top:clamp(24px,2.6vw,34px);position:relative}
.cta-v4 .foot::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--on-line);transform:scaleX(var(--k,1));transform-origin:0 50%}
.cta-v4 .mark{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;border:1px solid var(--on-line);color:var(--acc-soft)}.cta-v4 .mark .ic{width:20px;height:20px}
@media (max-width:767px){.cta-v4 .foot{flex-direction:column;align-items:flex-start}.cta-v4 .mark{display:none}}
`,
html:function(C,H){return '<div class="wrap">'+head(C,H)+'<div class="foot"><span class="mark" aria-hidden="true" data-r="fade" style="--i:3">→</span>'+btns(C,H)+'</div></div>';},
init:function(root,A){var ls=[].slice.call(root.querySelectorAll('.h2 .ln')),ft=root.querySelector('.foot'),r=A.track(root);
  if(A.RM)return;
  A.frame(function(F){if(!vis(r,F,60))return;var k=U.eo(U.clamp((F.y+F.vh-r.top)/(F.vh*0.95),0,1));
    U.sty(ls[0],'transform','translate3d('+((1-k)*-4).toFixed(2)+'%,0,0)');if(ls[1])U.sty(ls[1],'transform','translate3d('+((1-k)*5).toFixed(2)+'%,0,0)');
    cv(ft,'--k',U.clamp(k*1.05,0,1).toFixed(3));});}},

/* ---------------- 5. Inset card: an ink card that opens up on a light page ---------------- */
{n:'Inset card',tone:'paper',
css:base('.cta-v5')+`
.cta-v5{padding:clamp(56px,7vw,112px) 0}
.cta-v5 .card{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);align-items:stretch;background:var(--ink);color:var(--on);border-radius:clamp(22px,2.4vw,32px);overflow:hidden;transform-origin:50% 100%;will-change:transform;box-shadow:0 50px 100px -60px rgba(20,29,45,.6)}
.cta-v5 .tx{padding:clamp(40px,5.6vw,88px)}
.cta-v5 .eb{color:var(--acc-soft)}
.cta-v5 .h2{font-size:clamp(30px,3.8vw,54px)}
.cta-v5 .bt{margin-top:clamp(32px,3.6vw,48px)}
.cta-v5 .fig{position:relative;min-height:360px;overflow:hidden}
.cta-v5 .fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:40% 45%;transform:scale(1.08);will-change:transform}
.cta-v5 .fig::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,var(--ink) 0,rgba(20,29,45,0) 28%);pointer-events:none}
@media (max-width:1023px){.cta-v5 .card{grid-template-columns:1fr}.cta-v5 .fig{min-height:0;aspect-ratio:16/10;order:-1}.cta-v5 .fig::before{background:linear-gradient(0deg,var(--ink) 0,rgba(20,29,45,0) 35%)}}
`,
html:function(C,H){return '<div class="wrap"><div class="card t-ink"><div class="tx">'+head(C,H)+btns(C,H)+'</div><div class="fig" aria-hidden="true">'+img('img/site/mammo-hero.jpg',1280,960)+'</div></div></div>';},
init:function(root,A){if(A.RM)return;var card=root.querySelector('.card'),im=card.querySelector('.fig img'),r=A.track(card);
  A.frame(function(F){if(!vis(r,F,80))return;var k=U.eo(U.clamp((F.y+F.vh-r.top)/(F.vh*0.75),0,1));
    U.sty(card,'transform','translate3d(0,'+((1-k)*40).toFixed(1)+'px,0) scale('+(0.94+k*0.06).toFixed(4)+')');
    U.sty(im,'transform','scale('+(1.14-k*0.08).toFixed(4)+')');});}},

/* ---------------- 6. Quiet light: words in the open, a wide photograph opens beneath ---------------- */
{n:'Quiet light',tone:'paper',
css:base('.cta-v6')+`
.cta-v6{padding:clamp(88px,10vw,152px) 0 clamp(56px,7vw,104px)}
.cta-v6 .inr{max-width:880px;margin:0 auto;text-align:center}
.cta-v6 .eb::after{content:"";width:26px;height:1px;background:currentColor;opacity:.7}
.cta-v6 .h2{font-size:clamp(32px,4.4vw,62px)}
.cta-v6 .bt{justify-content:center;margin-top:clamp(32px,3.6vw,48px)}
.cta-v6 .bt .btn-g{color:var(--text)}
.cta-v6 .strip{position:relative;margin-top:clamp(56px,7vw,104px);aspect-ratio:21/8;border-radius:24px;overflow:hidden;clip-path:inset(0 var(--x,0%) round 24px);will-change:clip-path}
.cta-v6 .strip img{position:absolute;inset:-8% 0;width:100%;height:116%;object-fit:cover;object-position:50% 38%;will-change:transform}
@media (max-width:767px){.cta-v6 .strip{aspect-ratio:4/3;border-radius:18px;clip-path:none}}
`,
html:function(C,H){return '<div class="wrap"><div class="inr">'+head(C,H)+btns(C,H)+'</div><div class="strip" data-r="fade" style="--i:2" aria-hidden="true">'+img('img/site/mammo-screening.jpg',1280,960)+'</div></div>';},
init:function(root,A){if(A.RM)return;var st=root.querySelector('.strip'),im=st.querySelector('img'),r=A.track(st);
  A.frame(function(F){if(!vis(r,F,80))return;var p=A.prog(r),k=U.eo(U.clamp((F.y+F.vh-r.top)/(F.vh*0.8),0,1));
    if(!F.m||F.vw>=768)cv(st,'--x',((1-k)*9).toFixed(2)+'%');
    U.sty(im,'transform','translate3d(0,'+((0.5-p)*8).toFixed(2)+'%,0)');});}}
];
V.forEach(function(v,i){v.css=(v.css||'')+' .cta-v'+(i+1)+' [data-r]:not([data-r=clip]).in{clip-path:none}';});
S.add('cta',V);
})();
