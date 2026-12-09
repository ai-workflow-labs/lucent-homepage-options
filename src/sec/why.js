/* Why Lucent: "who we are, human". Six options. Every option carries: headline + paragraph, the "Meet our radiologists"
   link with its three photos and sub-line, the care photo with its kicker and line, and all six points. */
(function(){
function nn(i){return '0'+(i+1);}
function head(C,H,o){o=o||{};var w=C.why;return '<div class="eb" data-r="fade">'+H.esc(w.eyebrow)+'</div><h2 class="h2" data-r="line">'+H.h(w.h,{lines:1})+'</h2>'+
  (o.nop?'':'<p class="lead" data-r style="--i:2">'+H.esc(w.p)+'</p>');}
function lead(C,H,i){return '<p class="lead" data-r style="--i:'+(i||0)+'">'+H.esc(C.why.p)+'</p>';}
function rads(C,H,cls,ex){var r=C.why.rads;return '<a class="rads'+(cls?' '+cls:'')+'" href="'+H.esc(r.h)+'"'+(ex||'')+'><span class="av">'+
  r.people.map(function(p){return '<img src="'+H.esc(p.src)+'" alt="'+H.esc(p.alt)+'" width="120" height="120" loading="lazy" decoding="async">';}).join('')+
  '</span><span class="rx"><span class="rt">'+H.esc(r.t)+H.i('arrow')+'</span><span class="rs">'+H.esc(r.s)+'</span></span></a>';}
function care(C,H,cls,ex){var c=C.why.care;return '<figure class="care'+(cls?' '+cls:'')+'"'+(ex||'')+'><span class="cim"><img src="'+H.esc(c.src)+'" alt="'+H.esc(c.alt)+
  '" width="605" height="759" loading="lazy" decoding="async"></span><figcaption><span class="ck">'+H.esc(c.k)+'</span><span class="ct">'+H.esc(c.t)+'</span></figcaption></figure>';}
function pt(H,p,i,o){o=o||{};return '<span class="pi">'+H.i(p.i)+'</span>'+(o.n?'<span class="n" aria-hidden="true">'+nn(i)+'</span>':'')+'<h3 class="h3">'+H.esc(p.t)+'</h3><p class="pd">'+H.esc(p.d)+'</p>';}
/* shared look for the radiologists link and the care caption, scoped per option by prefix */
function base(k,dark){var s='.'+k;return `
${s} .rads{display:inline-flex;align-items:center;gap:18px;color:inherit}
${s} .av{display:flex;flex:none}
${s} .av img{width:54px;height:54px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px ${dark?'var(--ink)':'var(--stone)'};transition:transform .6s var(--ease)}
${s} .av img+img{margin-left:-14px}
${s} .rads:hover .av img:first-child{transform:translateX(-5px)}
${s} .rads:hover .av img:last-child{transform:translateX(5px)}
${s} .rt{display:flex;align-items:center;gap:8px;font:600 16.5px/1.3 var(--fd);letter-spacing:-.01em;transition:color .35s}
${s} .rt .ic{width:16px;height:16px;transition:transform .5s var(--ease)}
${s} .rads:hover .rt{color:${dark?'var(--acc-soft)':'var(--acc-ink)'}}
${s} .rads:hover .rt .ic{transform:translateX(4px)}
${s} .rs{display:block;margin-top:5px;font-size:13px;line-height:1.4;color:${dark?'var(--on-muted)':'var(--muted)'}}
${s} .care{position:relative;margin:0;border-radius:var(--r);overflow:hidden;background:var(--ink2);isolation:isolate}
${s} .cim{position:absolute;inset:0;overflow:hidden}
${s} .cim img{position:absolute;left:0;top:-7%;width:100%;height:114%;object-fit:cover;filter:saturate(.9);will-change:transform}
${s} .care figcaption{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:clamp(20px,2.2vw,30px);padding-top:90px;background:linear-gradient(180deg,rgba(14,21,34,0),rgba(14,21,34,.55) 45%,rgba(14,21,34,.88))}
${s} .ck{display:block;font:600 11px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;color:var(--acc-soft)}
${s} .ct{display:block;margin-top:10px;font:600 clamp(17px,1.4vw,20px)/1.35 var(--fd);letter-spacing:-.01em;color:#fff;max-width:26ch}
${s} .pi{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;flex:none}
${s} .pd{margin-top:8px;font-size:15px;line-height:1.6;color:${dark?'var(--on-muted)':'var(--muted)'}}
`;}
function par(A,el,box,amt){if(A.RM||!el)return;var r=A.track(box);A.frame(function(){U.sty(el,'transform','translate3d(0,'+((A.prog(r)-.5)*-amt).toFixed(2)+'%,0)');});}

S.add('why',[

/* ------------------------------------------------------------------ 1. live, refined */
{n:'Refined split',tone:'ink',css:base('why-v1',1)+`
.why-v1{padding:clamp(72px,9vw,140px) 0}
.why-v1 .g{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(48px,7vw,120px);align-items:center}
.why-v1 .h2{margin-top:20px}
.why-v1 .lead{margin-top:24px;max-width:30em}
.why-v1 .rads{margin-top:36px}
.why-v1 .care{margin-top:44px;max-width:560px;aspect-ratio:4/3.4}
.why-v1 .pts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:44px clamp(28px,3vw,48px);list-style:none;margin:0;padding:0 0 56px}
.why-v1 .pts>li:nth-child(even){translate:0 56px}
.why-v1 .pt{position:relative;padding-left:24px}
.why-v1 .pt::before,.why-v1 .pt::after{content:"";position:absolute;left:0;top:2px;bottom:2px;width:1px;background:var(--on-line)}
.why-v1 .pt::after{background:var(--acc);transform:scaleY(0);transform-origin:50% 0;transition:transform .7s var(--ease)}
.why-v1 .pt:hover::after{transform:none}
.why-v1 .pi{background:rgba(242,240,236,.05);box-shadow:inset 0 0 0 1px var(--on-line);color:rgba(242,240,236,.85);transition:background .5s,color .5s}
.why-v1 .pt:hover .pi{background:rgba(242,240,236,.1);color:var(--acc-soft)}
.why-v1 .h3{margin-top:22px}
@media (max-width:1023px){.why-v1 .g{grid-template-columns:1fr}.why-v1 .care{max-width:none;aspect-ratio:16/11}.why-v1 .pts{padding:0}.why-v1 .pts>li:nth-child(even){translate:none}}
@media (max-width:599px){.why-v1 .pts{grid-template-columns:1fr;gap:32px}.why-v1 .care{aspect-ratio:4/4.4;margin-top:36px}.why-v1 .rads{gap:14px}.why-v1 .av img{width:46px;height:46px}}
`,html:function(C,H){var w=C.why;
 return '<div class="wrap g"><div class="lt">'+head(C,H)+'<div data-r style="--i:3">'+rads(C,H)+'</div>'+care(C,H,'','data-r="clip" style="--i:3"')+'</div>'+
 '<ul class="pts">'+w.points.map(function(p,i){return '<li data-r style="--i:'+i+'"><div class="pt">'+pt(H,p,i)+'</div></li>';}).join('')+'</ul></div>';},
init:function(root,A){par(A,root.querySelector('.cim img'),root.querySelector('.care'),10);}},

/* ------------------------------------------------------------------ 2. sticky portrait, points scroll past */
{n:'Sticky portrait',tone:'ink',css:base('why-v2',1)+`
.why-v2{padding:clamp(72px,9vw,140px) 0}
.why-v2 .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"ph hd" "ph pts";column-gap:clamp(48px,7vw,128px);align-items:start}
.why-v2 .lc{grid-area:ph;align-self:stretch}
.why-v2 .hd{grid-area:hd;padding-top:clamp(8px,4vh,48px)}
.why-v2 .h2{margin-top:20px}
.why-v2 .lead{margin-top:24px;max-width:30em}
.why-v2 .rads{margin-top:36px}
.why-v2 .sk{position:sticky;top:calc(var(--hh) + 28px);height:min(calc(100vh - var(--hh) - 56px),860px)}
.why-v2 .care{height:100%;border-radius:30px}
.why-v2 .cim img{top:0;height:100%;transform:scale(var(--z,1.08));transform-origin:50% 35%}
.why-v2 .pts{grid-area:pts;position:relative;list-style:none;margin:clamp(56px,9vh,104px) 0 0;padding:0 0 0 28px}
.why-v2 .pl{position:absolute;left:0;top:0;bottom:0;width:1px;background:var(--on-line)}
.why-v2 .pl i{position:absolute;inset:0;background:var(--acc-soft);transform-origin:50% 0;transform:scaleY(var(--p,0))}
.why-v2 .pt{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:18px;align-items:center;padding:clamp(36px,7vh,72px) 0;border-top:1px solid var(--on-line)}
.why-v2 .pt:first-child{border-top:0;padding-top:0}
.why-v2 .n{grid-column:1/-1;font:500 italic 15px/1 var(--fs);color:var(--on-muted);margin-bottom:18px;transition:color .6s}
.why-v2 .pi{grid-row:2;background:rgba(242,240,236,.05);box-shadow:inset 0 0 0 1px var(--on-line);color:rgba(242,240,236,.75);transition:background .6s,color .6s,box-shadow .6s}
.why-v2 .h3{grid-row:2;font-size:clamp(21px,1.9vw,27px);color:var(--on-muted);transition:color .6s}
.why-v2 .pd{grid-column:1/-1;margin-top:14px;max-width:38ch;font-size:16px}
.why-v2 .pt.on .n{color:var(--acc-soft)}
.why-v2 .pt.on .h3{color:var(--on)}
.why-v2 .pt.on .pi{background:var(--acc);color:var(--ink);box-shadow:none}
.why-v2 .pt:first-child .n{margin-top:0}
@media (max-width:1023px){.why-v2 .g{grid-template-columns:1fr;grid-template-areas:"hd" "ph" "pts"}.why-v2 .hd{padding-top:0}
 .why-v2 .sk{position:relative;top:0;height:auto;margin-top:44px}.why-v2 .care{height:auto;aspect-ratio:4/4.3}
 .why-v2 .pts{margin-top:48px}.why-v2 .pt{padding:32px 0}}
@media (max-width:599px){.why-v2 .care{aspect-ratio:4/4.8;border-radius:22px}.why-v2 .pts{padding-left:20px}.why-v2 .av img{width:46px;height:46px}.why-v2 .rads{gap:14px}}
`,html:function(C,H){var w=C.why;
 return '<div class="wrap g"><div class="hd">'+head(C,H)+'<div data-r style="--i:3">'+rads(C,H)+'</div></div>'+
 '<div class="lc"><div class="sk">'+care(C,H,'','data-r="fade"')+'</div></div>'+
 '<ol class="pts"><span class="pl" aria-hidden="true"><i></i></span>'+w.points.map(function(p,i){return '<li class="pt'+(i?'':' on')+'" data-r>'+pt(H,p,i,{n:1})+'</li>';}).join('')+'</ol></div>';},
init:function(root,A){var list=root.querySelector('.pts'),lis=[].slice.call(list.querySelectorAll('.pt')),rl=A.track(list),rs=lis.map(function(li){return A.track(li);}),
   care=root.querySelector('.care'),rc=A.track(root),cur=0;
 A.frame(function(F){var c=F.y+F.vh*0.55,a=0;for(var i=0;i<rs.length;i++){if(rs[i].top<=c)a=i;}
   if(a!==cur){lis[cur].classList.remove('on');lis[a].classList.add('on');cur=a;}
   var p=U.clamp((c-rl.top)/Math.max(1,rl.h),0,1);list.style.setProperty('--p',p.toFixed(3));
   if(!A.RM)care.style.setProperty('--z',(1.1-A.prog(rc)*0.1).toFixed(4));});
}},

/* ------------------------------------------------------------------ 3. full-bleed split: the care photo opens as you arrive */
{n:'Unveil split',tone:'ink',css:base('why-v3',1)+`
.why-v3{padding:clamp(72px,9vw,140px) 0}
.why-v3 .g{--edge:max(var(--pad),calc((100vw - var(--max)) / 2 + var(--pad)));display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center}
.why-v3 .ph{position:relative;height:clamp(540px,86vh,860px)}
.why-v3 .care{position:absolute;inset:0;border-radius:0;clip-path:inset(var(--t,0%) var(--r,0%) var(--t,0%) var(--l,0%) round var(--rd,0px));will-change:clip-path}
.why-v3 .cim img{top:0;height:100%;transform:scale(var(--z,1));transform-origin:50% 40%}
.why-v3 .care figcaption{padding-left:var(--edge);opacity:var(--o,1);transform:translateY(calc((1 - var(--o,1)) * 14px))}
.why-v3 .tx{padding:0 var(--edge) 0 clamp(48px,7vw,128px)}
.why-v3 .h2{margin-top:20px}
.why-v3 .lead{margin-top:24px;max-width:28em}
.why-v3 .rads{margin-top:40px}
.why-v3 .pts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:clamp(32px,4vw,72px);list-style:none;margin:clamp(72px,8vw,120px) 0 0;padding:0}
.why-v3 .pt{position:relative;padding:32px 0 40px;border-top:1px solid var(--on-line)}
.why-v3 .pt::before{content:"";position:absolute;left:0;top:-1px;height:1px;width:48px;background:var(--acc-soft)}
.why-v3 .th{display:flex;align-items:center;gap:14px}
.why-v3 .pi{width:auto;height:auto;color:var(--acc-soft)}
.why-v3 .pi .ic{width:22px;height:22px}
.why-v3 .h3{margin-top:0}
.why-v3 .pd{max-width:34ch}
@media (max-width:1023px){.why-v3 .g{grid-template-columns:1fr}.why-v3 .tx{order:-1;padding:0 var(--edge)}
 .why-v3 .ph{height:auto;aspect-ratio:4/3.6;margin-top:48px}.why-v3 .care figcaption{padding-left:var(--edge);padding-right:var(--edge)}
 .why-v3 .pts{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:56px}}
@media (max-width:599px){.why-v3 .ph{aspect-ratio:4/4.6}.why-v3 .pts{grid-template-columns:1fr}.why-v3 .pt{padding:26px 0 30px}.why-v3 .av img{width:46px;height:46px}.why-v3 .rads{gap:14px}}
`,html:function(C,H){var w=C.why;
 return '<div class="g"><div class="ph">'+care(C,H)+'</div><div class="tx">'+head(C,H)+'<div data-r style="--i:3">'+rads(C,H)+'</div></div></div>'+
 '<div class="wrap"><ul class="pts">'+w.points.map(function(p,i){return '<li class="pt" data-r style="--i:'+(i%3)+'"><div class="th"><span class="pi">'+H.i(p.i)+'</span><h3 class="h3">'+H.esc(p.t)+'</h3></div><p class="pd">'+H.esc(p.d)+'</p></li>';}).join('')+'</ul></div>';},
init:function(root,A){var ph=root.querySelector('.ph'),care=root.querySelector('.care'),r=A.track(ph);
 function set(k,m){var e=U.eo(k);care.style.setProperty('--t',((1-e)*(m?7:13)).toFixed(2)+'%');care.style.setProperty('--r',((1-e)*(m?8:34)).toFixed(2)+'%');
   care.style.setProperty('--l',((1-e)*(m?8:10)).toFixed(2)+'%');care.style.setProperty('--rd',((1-e)*32).toFixed(1)+'px');
   care.style.setProperty('--z',(1+(1-e)*0.22).toFixed(4));care.style.setProperty('--o',U.sm(k,.7,1).toFixed(3));}
 if(A.RM){set(1,0);return;}
 var last=-1;A.frame(function(F){var p=A.prog(r),k=U.clamp((p-.06)/.44,0,1);k=Math.round(k*1000)/1000;if(k!==last){last=k;set(k,F.m);}});
}},

/* ------------------------------------------------------------------ 4. calm light: a centred triptych around the care photo */
{n:'Calm light',tone:'stone',css:base('why-v4',0)+`
.why-v4{padding:clamp(80px,10vw,150px) 0}
.why-v4 .hd{display:flex;flex-direction:column;align-items:center;text-align:center}
.why-v4 .eb::after{content:"";width:26px;height:1px;background:currentColor;opacity:.7}
.why-v4 .h2{margin-top:22px}
.why-v4 .lead{margin-top:24px;max-width:36em}
.why-v4 .rads{margin-top:36px;padding:8px 24px 8px 8px;border-radius:999px;background:var(--card);box-shadow:0 1px 2px rgba(20,29,45,.05),0 18px 40px -26px rgba(20,29,45,.35);text-align:left;transition:transform .7s var(--ease),box-shadow .7s var(--ease)}
.why-v4 .rads:hover{transform:translateY(-3px);box-shadow:0 1px 2px rgba(20,29,45,.05),0 30px 50px -30px rgba(20,29,45,.45)}
.why-v4 .av img{width:48px;height:48px;box-shadow:0 0 0 2px var(--card)}
.why-v4 .tri{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.92fr) minmax(0,1fr);gap:clamp(36px,5vw,88px);align-items:center;margin-top:clamp(64px,7vw,104px)}
.why-v4 .pts{display:flex;flex-direction:column;gap:clamp(36px,4vw,60px);list-style:none;margin:0;padding:0}
.why-v4 .pt{display:flex;flex-direction:column;align-items:flex-start}
.why-v4 .l .pt{align-items:flex-end;text-align:right}
.why-v4 .pi{background:var(--card);color:var(--ink);box-shadow:0 1px 2px rgba(20,29,45,.05),0 14px 30px -22px rgba(20,29,45,.4)}
.why-v4 .h3{margin-top:18px}
.why-v4 .pd{max-width:30ch}
.why-v4 .care{aspect-ratio:4/5;border-radius:999px 999px 28px 28px;box-shadow:0 60px 100px -70px rgba(20,29,45,.7)}
.why-v4 .care figcaption{text-align:center;display:flex;flex-direction:column;align-items:center}
@media (max-width:1023px){.why-v4 .tri{grid-template-columns:1fr 1fr;gap:48px 40px}.why-v4 .care{grid-column:1/-1;grid-row:1;width:min(460px,100%);justify-self:center}
 .why-v4 .l .pt{align-items:flex-start;text-align:left}}
@media (max-width:599px){.why-v4 .tri{grid-template-columns:1fr;gap:36px}.why-v4 .pts{gap:32px}.why-v4 .rads{padding-right:18px;gap:12px}.why-v4 .av img{width:40px;height:40px}.why-v4 .av img+img{margin-left:-12px}.why-v4 .rt{font-size:15px}.why-v4 .rs{font-size:12px}}
`,html:function(C,H){var w=C.why;function list(a,b,side){return '<ul class="pts '+side+'">'+w.points.slice(a,b).map(function(p,i){return '<li class="pt" data-r="'+(side==='l'?'left':'right')+'" style="--i:'+(i+2)+'">'+pt(H,p,a+i)+'</li>';}).join('')+'</ul>';}
 return '<div class="wrap"><div class="hd">'+head(C,H)+'<div data-r style="--i:3">'+rads(C,H)+'</div></div>'+
 '<div class="tri">'+list(0,3,'l')+care(C,H,'','data-r="scale"')+list(3,6,'r')+'</div></div>';},
init:function(root,A){par(A,root.querySelector('.cim img'),root.querySelector('.care'),9);}},

/* ------------------------------------------------------------------ 5. points light one after another as you scroll */
{n:'Lit sequence',tone:'ink',css:base('why-v5',1)+`
.why-v5{padding:clamp(72px,9vw,140px) 0}
.why-v5 .hd{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:28px clamp(48px,6vw,104px);align-items:end;margin-bottom:clamp(48px,5.5vw,88px)}
.why-v5 .h2{margin-top:20px}
.why-v5 .lead{max-width:30em}
.why-v5 .rads{margin-top:28px}
.why-v5 .gr{display:grid;grid-template-columns:minmax(0,1.05fr) repeat(3,minmax(0,1fr));grid-template-rows:auto auto;border-top:1px solid var(--on-line)}
.why-v5 .care{grid-row:1/3;border-radius:0 0 0 var(--r);min-height:100%}
.why-v5 .care{border-radius:0}
.why-v5 .pt{position:relative;padding:clamp(28px,2.6vw,40px) clamp(22px,2.2vw,34px) clamp(32px,3vw,44px);border-left:1px solid var(--on-line);border-bottom:1px solid var(--on-line);transition:background .9s var(--ease)}
.why-v5 .pt::before{content:"";position:absolute;left:-1px;right:0;top:-1px;height:2px;background:var(--acc);transform:scaleX(0);transform-origin:0 50%;transition:transform 1.1s var(--ease)}
.why-v5 .n{position:absolute;right:clamp(22px,2.2vw,34px);top:clamp(30px,2.8vw,42px);font:500 italic 15px/1 var(--fs);color:var(--on-muted);transition:color .8s}
.why-v5 .pi{border-radius:50%;box-shadow:inset 0 0 0 1px var(--on-line);color:rgba(242,240,236,.55);transition:color .8s,box-shadow .8s,background .8s}
.why-v5 .h3{margin-top:clamp(28px,3vw,48px);color:var(--on-muted);transition:color .8s}
.why-v5 .pt.lit{background:rgba(242,240,236,.035)}
.why-v5 .pt.lit::before{transform:none}
.why-v5 .pt.lit .n{color:var(--acc-soft)}
.why-v5 .pt.lit .pi{color:var(--acc-soft);background:rgba(244,168,119,.08);box-shadow:inset 0 0 0 1px rgba(244,168,119,.5)}
.why-v5 .pt.lit .h3{color:var(--on)}
@media (max-width:1023px){.why-v5 .hd{grid-template-columns:1fr}.why-v5 .gr{grid-template-columns:repeat(2,minmax(0,1fr))}
 .why-v5 .care{grid-row:auto;grid-column:1/-1;aspect-ratio:16/11;border-radius:var(--r) var(--r) 0 0}.why-v5 .gr{border-top:0}
 .why-v5 .pt:nth-of-type(odd){border-left:0}}
@media (max-width:599px){.why-v5 .gr{grid-template-columns:1fr}.why-v5 .care{aspect-ratio:4/4.4}.why-v5 .pt{border-left:0;padding:26px 0 30px}.why-v5 .n{right:0;top:30px}.why-v5 .h3{margin-top:20px}.why-v5 .av img{width:46px;height:46px}.why-v5 .rads{gap:14px}}
`,html:function(C,H){var w=C.why;
 return '<div class="wrap"><div class="hd"><div>'+head(C,H,{nop:1})+'</div><div>'+lead(C,H,2)+'<div data-r style="--i:3">'+rads(C,H)+'</div></div></div>'+
 '<div class="gr" data-r="fade">'+care(C,H)+w.points.map(function(p,i){return '<div class="pt">'+pt(H,p,i,{n:1})+'</div>';}).join('')+'</div></div>';},
init:function(root,A){var g=root.querySelector('.gr'),rg=A.track(g),cells=[].slice.call(g.querySelectorAll('.pt')),rc=cells.map(function(c){return A.track(c);}),
   st=cells.map(function(){return false;});par(A,root.querySelector('.cim img'),root.querySelector('.care'),8);
 A.frame(function(F){var n;if(F.m){n=0;for(var i=0;i<rc.length;i++)if(rc[i].top<F.y+F.vh*0.78)n=i+1;}
   else{var p=U.clamp((F.y+F.vh*0.85-rg.top)/(rg.h*0.5+F.vh*0.3),0,1);n=Math.ceil(p*6-0.001);}
   if(A.RM)n=6;for(var j=0;j<cells.length;j++){var on=j<n;if(on!==st[j]){st[j]=on;cells[j].classList.toggle('lit',on);}}});
}},

/* ------------------------------------------------------------------ 6. portrait-led: the radiologists first */
{n:'Portraits',tone:'ink',css:base('why-v6',1)+`
.why-v6{padding:clamp(72px,9vw,140px) 0}
.why-v6 .hd{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:28px clamp(48px,6vw,104px);align-items:end}
.why-v6 .h2{margin-top:20px}
.why-v6 .lead{max-width:30em}
.why-v6 .rads{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1.38fr);gap:clamp(32px,5vw,88px);align-items:end;margin-top:clamp(48px,6vw,88px)}
.why-v6 .av{order:2;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(10px,1.3vw,20px);align-items:start;padding-bottom:clamp(24px,4vw,56px)}
.why-v6 .av img{width:100%;height:auto;aspect-ratio:4/5;border-radius:clamp(14px,1.5vw,22px);margin:0;box-shadow:none;filter:saturate(.82);transition:filter .8s var(--ease)!important;will-change:transform}
.why-v6 .av img+img{margin-left:0}
.why-v6 .av img:nth-child(2){margin-top:clamp(24px,4vw,56px)}
.why-v6 .rads:hover .av img{filter:saturate(1)}
.why-v6 .rx{display:block;padding:26px 0 calc(clamp(24px,4vw,56px) + 4px);border-top:1px solid var(--on-line)}
.why-v6 .rt{font-size:clamp(20px,1.8vw,26px)}
.why-v6 .rt .ic{width:20px;height:20px}
.why-v6 .rs{margin-top:10px;font-size:14px;max-width:24ch}
.why-v6 .bt{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(40px,6vw,104px);align-items:center;margin-top:clamp(64px,7vw,112px)}
.why-v6 .care{aspect-ratio:4/4.8}
.why-v6 .pts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px clamp(28px,3vw,52px);list-style:none;margin:0;padding:0}
.why-v6 .pt{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:16px}
.why-v6 .pi{width:40px;height:40px;border-radius:50%;background:rgba(242,240,236,.06);box-shadow:inset 0 0 0 1px var(--on-line);color:var(--acc-soft)}
.why-v6 .pi .ic{width:18px;height:18px}
.why-v6 .h3{font-size:clamp(18px,1.4vw,20px);padding-top:8px}
.why-v6 .pd{grid-column:2}
@media (max-width:1023px){.why-v6 .hd,.why-v6 .bt,.why-v6 .rads{grid-template-columns:1fr}.why-v6 .av{order:0;padding-bottom:0}.why-v6 .rx{padding-bottom:0;border-top:0}.why-v6 .care{aspect-ratio:16/12}}
@media (max-width:599px){.why-v6 .pts{grid-template-columns:1fr;gap:28px}.why-v6 .care{aspect-ratio:4/4.5}}
`,html:function(C,H){var w=C.why;
 return '<div class="wrap"><div class="hd"><div>'+head(C,H,{nop:1})+'</div>'+lead(C,H,2)+'</div>'+rads(C,H,'','data-r="up"')+
 '<div class="bt">'+care(C,H,'','data-r="clip"')+'<ul class="pts">'+w.points.map(function(p,i){return '<li class="pt" data-r style="--i:'+i+'">'+pt(H,p,i)+'</li>';}).join('')+'</ul></div></div>';},
init:function(root,A){par(A,root.querySelector('.cim img'),root.querySelector('.care'),8);if(A.RM)return;
 var av=root.querySelector('.av'),ims=[].slice.call(av.querySelectorAll('img')),r=A.track(av),sp=[-4,7,-1];
 A.frame(function(F){if(F.m)return;var p=A.prog(r)-.5;for(var i=0;i<3;i++)U.sty(ims[i],'transform','translate3d(0,'+(p*sp[i]*8).toFixed(1)+'px,0)');});
}}
]);
})();
