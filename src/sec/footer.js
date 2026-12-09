/* ============ Footer: six options ============
   Every option: logo, tagline, address (map link), phone, fax, hours, four link columns,
   copyright / HIPAA Compliant / All rights reserved, three legal links, The Gud Agency credit. */
(function(){
var LW=172,LH=49; /* logo 562.8 x 159.6 */
function logo(C,H,cls,w){w=w||LW;return H.a({h:C.home},'ft-logo'+(cls?' '+cls:''),'<img src="'+H.esc(C.logo)+'" alt="'+H.esc(C.logoAlt)+'" width="'+w+'" height="'+Math.round(w/3.526)+'">');}
function addr(C,H){return H.a({h:C.map},'ft-c',H.i('pin')+'<span>'+H.esc(C.addr)+'</span>');}
function tel(C,H){return H.a({h:C.tel},'ft-c ft-tel',H.i('phone')+'<span>'+H.esc(C.phone)+'</span>');}
function fax(C,H){return '<span class="ft-c">'+H.i('fax')+'<span>'+H.esc(C.fax)+'</span></span>';}
function nap(C,H){return '<div class="ft-nap">'+addr(C,H)+tel(C,H)+fax(C,H)+'</div>';}
function hours(C,H,cls){var f=C.foot;return '<div class="ft-hrs'+(cls?' '+cls:'')+'"><p class="ft-hh">'+H.i('clock')+'<span>'+H.esc(f.hoursT)+'</span></p><dl>'+
  f.hours.map(function(h){return '<div class="'+(h[1]==='Closed'?'cl':'')+'"><dt>'+H.esc(h[0])+'</dt><dd>'+H.esc(h[1])+'</dd></div>';}).join('')+'</dl></div>';}
function cols(C,H,o){o=o||{};return '<nav class="ft-cols" aria-label="Footer">'+C.foot.cols.map(function(c,i){var id='ftc-'+(i+1);
  return '<div class="ft-col"'+(o.r?' data-r="up" style="--i:'+(i+(o.i0||0))+'"':'')+'><p class="ft-t" id="'+id+'">'+H.esc(c.t)+'</p><ul aria-labelledby="'+id+'">'+
    c.l.map(function(l){return '<li>'+H.a({t:l[0],h:H.L(l[1])},'ft-l','<span>'+H.esc(l[0])+'</span>')+'</li>';}).join('')+'</ul></div>';}).join('')+'</nav>';}
function copy(C,H){var f=C.foot;return '<p class="ft-cp"><span>'+H.esc(f.copy)+'</span><i aria-hidden="true"></i><span class="hp">'+H.i('shield')+H.esc(f.hipaa)+'</span><i aria-hidden="true"></i><span>'+H.esc(f.rights)+'</span></p>';}
function legal(C,H){return '<ul class="ft-lg">'+C.foot.legal.map(function(l){return '<li>'+H.a({t:l[0],h:H.L(l[1])})+'</li>';}).join('')+'</ul>';}
function credit(C,H){var c=C.foot.credit;return '<p class="ft-cr">'+H.esc(c.pre)+' '+H.a({t:c.t,h:c.h})+'</p>';}
function tag(C,H,cls){return '<p class="ft-tag'+(cls?' '+cls:'')+'">'+H.esc(C.foot.tag)+'</p>';}
function vis(r,F,m){return F.y+F.vh>r.top-m&&F.y<r.top+r.h+m;}

/* base styles shared by every option (dark by default; light options override the colours) */
function base(s){return `
${s}{--fl:rgba(242,240,236,.12);--fm:rgba(242,240,236,.62);--fx:rgba(242,240,236,.84);--fh:var(--acc-soft);padding:clamp(64px,7vw,104px) 0 clamp(28px,3vw,40px);font-size:14px;line-height:1.55}
${s} .ft-logo{display:inline-block;border-radius:6px}
${s} .ft-logo img{width:${LW}px;height:auto}
${s} .ft-tag{color:var(--fm);max-width:36ch}
${s} .ft-nap{display:flex;flex-direction:column;gap:10px}
${s} .ft-c{display:inline-flex;align-items:flex-start;gap:12px;width:fit-content;color:var(--fx);transition:color .3s}
${s} .ft-c .ic{width:16px;height:16px;margin-top:2px;color:var(--fh)}
${s} a.ft-c:hover{color:var(--on)}
${s} a.ft-c span{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .6s var(--ease)}
${s} a.ft-c:hover span{background-size:100% 1px}
${s} .ft-tel{font-weight:600}
${s} .ft-hrs .ft-hh{display:flex;align-items:center;gap:10px;margin-bottom:12px;font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--fm)}
${s} .ft-hrs .ft-hh .ic{width:15px;height:15px;color:var(--fh)}
${s} .ft-hrs dl{margin:0;display:flex;flex-direction:column;gap:7px}
${s} .ft-hrs dl>div{display:flex;justify-content:space-between;gap:20px}
${s} .ft-hrs dt{color:var(--fm)}
${s} .ft-hrs dd{margin:0;font-weight:500;color:var(--fx);font-variant-numeric:tabular-nums}
${s} .ft-hrs .cl dd{color:var(--fm);font-weight:400}
${s} .ft-cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(24px,3vw,48px)}
${s} .ft-t{display:flex;align-items:center;gap:10px;margin-bottom:18px;font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--fh)}
${s} .ft-col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11px}
${s} .ft-l{display:inline-block;color:var(--fm);transition:color .3s}
${s} .ft-l span{background:linear-gradient(var(--acc),var(--acc)) 0 100%/0 1px no-repeat;padding-bottom:2px;transition:background-size .6s var(--ease)}
${s} .ft-l:hover{color:var(--on)}
${s} .ft-l:hover span{background-size:100% 1px}
${s} .ft-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 32px;font-size:12.5px;color:var(--fm)}
${s} .ft-cp{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}
${s} .ft-cp i{width:3px;height:3px;border-radius:50%;background:currentColor;opacity:.45}
${s} .ft-cp .hp{display:inline-flex;align-items:center;gap:6px}
${s} .ft-cp .hp .ic{width:14px;height:14px;color:var(--fh)}
${s} .ft-lg{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 26px}
${s} .ft-lg a{transition:color .3s}
${s} .ft-lg a:hover{color:var(--on)}
${s} .ft-cr{font-size:12px;color:var(--fm)}
${s} .ft-cr a{color:var(--fx);font-weight:600;transition:color .3s}
${s} .ft-cr a:hover{color:var(--on)}
@media (max-width:1023px){${s}{padding-bottom:56px}${s} .ft-cols{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:40px}}
@media (max-width:639px){${s} .ft-cp{gap:6px 16px}${s} .ft-cp i{display:none}}
`;}
/* light colour set */
function light(s){return `${s}{--fl:var(--line);--fm:var(--muted);--fx:#2B3446;--fh:var(--acc-ink)}
${s} a.ft-c:hover,${s} .ft-l:hover,${s} .ft-lg a:hover,${s} .ft-cr a:hover{color:var(--text)}`;}

var V=[

/* ---------------- 1. Live, refined dark footer ---------------- */
{n:'Refined dark',tone:'deep',
css:base('.footer-v1')+`
.footer-v1 .top{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(40px,6vw,96px)}
.footer-v1 .ft-tag{margin-top:22px}
.footer-v1 .ft-nap{margin-top:28px}
.footer-v1 .ft-hrs{margin-top:28px;max-width:320px;padding:18px 20px;border:1px solid var(--fl);border-radius:16px;background:rgba(242,240,236,.025)}
.footer-v1 .ft-t::before{content:"";width:12px;height:1px;background:currentColor}
.footer-v1 .ft-bar{margin-top:clamp(56px,6vw,88px);padding-top:24px;border-top:1px solid var(--fl)}
.footer-v1 .ft-cr{margin-top:22px;text-align:center}
@media (max-width:1023px){.footer-v1 .top{grid-template-columns:1fr}}
`,
html:function(C,H){return '<footer class="wrap"><div class="top"><div data-r="fade">'+logo(C,H)+tag(C,H)+nap(C,H)+hours(C,H)+'</div>'+cols(C,H,{r:1,i0:1})+'</div>'+
  '<div class="ft-bar">'+copy(C,H)+legal(C,H)+'</div>'+credit(C,H)+'</footer>';}},

/* ---------------- 2. Editorial: tagline as a statement, the logo set large at the foot ---------------- */
{n:'Editorial large logo',tone:'deep',
css:base('.footer-v2')+`
.footer-v2{padding-top:clamp(80px,9vw,136px)}
.footer-v2 .top{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(40px,6vw,104px);align-items:start;padding-bottom:clamp(48px,5.5vw,80px);border-bottom:1px solid var(--fl)}
.footer-v2 .ft-tag{max-width:24ch;font:500 clamp(24px,2.6vw,38px)/1.22 var(--fd);letter-spacing:-.025em;color:var(--on)}
.footer-v2 .info{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px 40px}
.footer-v2 .ft-cols{padding:clamp(44px,5vw,72px) 0}
.footer-v2 .big{display:block;margin-top:clamp(8px,2vw,24px);overflow:hidden}
.footer-v2 .big a{display:block;border-radius:8px}
.footer-v2 .big img{width:100%;height:auto;transform-origin:50% 100%;will-change:transform,opacity}
.footer-v2 .ft-bar{margin-top:clamp(28px,3vw,44px);padding-top:22px;border-top:1px solid var(--fl)}
.footer-v2 .ft-cr{margin-top:18px}
@media (max-width:1023px){.footer-v2 .top{grid-template-columns:1fr}}
@media (max-width:639px){.footer-v2 .info{grid-template-columns:1fr}}
`,
html:function(C,H){return '<footer class="wrap"><div class="top">'+'<div data-r="up">'+tag(C,H)+'</div><div class="info" data-r="up" style="--i:1">'+nap(C,H)+hours(C,H)+'</div></div>'+
  cols(C,H,{r:1,i0:1})+'<div class="big">'+H.a({h:C.home},'','<img src="'+H.esc(C.logo)+'" alt="'+H.esc(C.logoAlt)+'" width="1407" height="399" loading="lazy">')+'</div>'+
  '<div class="ft-bar">'+copy(C,H)+legal(C,H)+'</div>'+credit(C,H)+'</footer>';},
init:function(root,A){var big=root.querySelector('.big'),im=big.querySelector('img'),r=A.track(big);if(A.RM)return;
  A.frame(function(F){if(!vis(r,F,40))return;var k=U.eo(U.clamp((F.y+F.vh-r.top)/(r.h*1.15),0,1));
    U.sty(im,'transform','translate3d(0,'+((1-k)*34).toFixed(2)+'%,0)');U.sty(im,'opacity',(0.12+k*0.8).toFixed(3));});}},

/* ---------------- 3. Light footer with an ink brand card ---------------- */
{n:'Light footer',tone:'paper',
css:base('.footer-v3')+light('.footer-v3')+`
.footer-v3{padding-top:clamp(56px,6vw,96px)}
.footer-v3 .top{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(32px,5vw,80px);align-items:stretch}
.footer-v3 .brand{--fm:var(--on-muted);--fx:rgba(242,240,236,.88);--fh:var(--acc-soft);display:flex;flex-direction:column;gap:22px;padding:clamp(28px,3vw,40px);border-radius:24px;background:var(--ink);color:var(--on);box-shadow:0 40px 80px -50px rgba(20,29,45,.55)}
.footer-v3 .brand a.ft-c:hover{color:var(--on)}
.footer-v3 .brand .ft-nap{margin-top:auto;padding-top:22px;border-top:1px solid var(--on-line)}
.footer-v3 .rt{display:flex;flex-direction:column;justify-content:space-between;gap:40px}
.footer-v3 .ft-cols{padding-top:8px}
.footer-v3 .ft-hrs{display:flex;flex-wrap:wrap;align-items:center;gap:12px 32px;padding-top:24px;border-top:1px solid var(--line)}
.footer-v3 .ft-hrs .ft-hh{margin:0}
.footer-v3 .ft-hrs dl{flex-direction:row;flex-wrap:wrap;gap:10px 32px}
.footer-v3 .ft-hrs dl>div{gap:10px}
.footer-v3 .ft-bar{margin-top:clamp(48px,5vw,72px);padding-top:22px;border-top:1px solid var(--line)}
.footer-v3 .ft-cr{margin-top:18px}
.footer-v3 .ft-cr a,.footer-v3 .ft-lg a{color:#2B3446}
@media (max-width:1023px){.footer-v3 .top{grid-template-columns:1fr}}
`,
html:function(C,H){return '<footer class="wrap"><div class="top"><div class="brand" data-r="up">'+logo(C,H)+tag(C,H)+nap(C,H)+'</div>'+
  '<div class="rt">'+cols(C,H,{r:1,i0:1})+'<div data-r="fade" style="--i:3">'+hours(C,H)+'</div></div></div>'+
  '<div class="ft-bar">'+copy(C,H)+legal(C,H)+'</div>'+credit(C,H)+'</footer>';}},

/* ---------------- 4. Map card: a drawn map that opens Google Maps, with contact and hours ---------------- */
{n:'Map card',tone:'deep',
css:base('.footer-v4')+`
.footer-v4 .top{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(40px,6vw,96px);align-items:start}
.footer-v4 .ft-tag{margin-top:20px}
.footer-v4 .card{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:clamp(48px,5vw,72px);border-radius:24px;overflow:hidden;background:var(--ink2);border:1px solid var(--fl)}
.footer-v4 .map{position:relative;display:block;min-height:280px;overflow:hidden;background:#1A2436;border-radius:0}
.footer-v4 .map svg{position:absolute;inset:0;width:100%;height:100%;transition:transform 1.2s var(--ease)}
.footer-v4 .map:hover svg{transform:scale(1.04)}
.footer-v4 .map .pin{position:absolute;left:58%;top:52%;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 6px rgba(232,121,58,.18)}
.footer-v4 .map .pin::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:1px solid rgba(232,121,58,.5);animation:footerv4ring 3.6s var(--ease) infinite}
@keyframes footerv4ring{0%{transform:scale(.6);opacity:.9}70%,100%{transform:scale(2.6);opacity:0}}
.footer-v4 .map .go{position:absolute;right:14px;top:14px;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:rgba(14,21,34,.7);color:var(--on);transition:background-color .3s}
.footer-v4 .map:hover .go{background:var(--acc);color:#141D2D}
.footer-v4 .map .go .ic{width:16px;height:16px}
.footer-v4 .cb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-content:center;gap:28px 40px;padding:clamp(26px,3vw,44px)}
@media (max-width:1180px){.footer-v4 .cb{grid-template-columns:1fr}.footer-v4 .ft-hrs{padding-top:24px;border-top:1px solid var(--fl)}}
.footer-v4 .ft-bar{margin-top:clamp(44px,5vw,64px);padding-top:24px;border-top:1px solid var(--fl)}
.footer-v4 .ft-cr{margin-top:20px}
.footer-v4 .ft-cols{padding-top:6px}
@media (max-width:1023px){.footer-v4 .top{grid-template-columns:1fr}.footer-v4 .card{grid-template-columns:1fr}.footer-v4 .map{min-height:0;aspect-ratio:16/8}}
@media (max-width:639px){.footer-v4 .cb{grid-template-columns:1fr}.footer-v4 .map{aspect-ratio:16/10}}
@media (prefers-reduced-motion:reduce){.footer-v4 .map .pin::after{animation:none;opacity:0}}
`,
html:function(C,H){
  var svg='<svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">'+
   '<g fill="rgba(242,240,236,.035)"><rect x="20" y="20" width="120" height="96" rx="6"/><rect x="160" y="20" width="170" height="96" rx="6"/><rect x="398" y="22" width="110" height="94" rx="6"/><rect x="528" y="22" width="120" height="94" rx="6"/>'+
   '<rect x="20" y="196" width="120" height="104" rx="6"/><rect x="160" y="196" width="110" height="104" rx="6"/><rect x="290" y="196" width="80" height="104" rx="6"/><rect x="398" y="196" width="210" height="104" rx="6"/></g>'+
   '<path d="M40 140c60 6 130 0 190 8" stroke="rgba(242,240,236,.05)" stroke-width="22"/>'+
   '<g stroke="rgba(242,240,236,.09)" stroke-width="6" stroke-linecap="round"><path d="M150 0v320M380 0v320M520 0l-8 320M282 150 274 320"/><path d="M0 132h640"/><path d="M0 184h640" stroke-width="5"/><path d="M0 0l210 320" stroke-width="4"/></g>'+
   '<path d="M0 166h640" stroke="rgba(242,240,236,.2)" stroke-width="12" stroke-linecap="round"/>'+
   '<path d="M371 0v320" stroke="rgba(242,240,236,.14)" stroke-width="9"/>'+
   '</svg>';
  return '<footer class="wrap"><div class="top"><div data-r="fade">'+logo(C,H)+tag(C,H)+
  '</div>'+cols(C,H,{r:1,i0:1})+'</div>'+
  '<div class="card" data-r="up">'+H.a({h:C.map},'map',svg+'<span class="pin" aria-hidden="true"></span><span class="go" aria-hidden="true">'+H.i('arrowUR')+'</span><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">'+H.esc(C.addr)+'</span>')+
  '<div class="cb">'+nap(C,H)+hours(C,H)+'</div></div>'+
  '<div class="ft-bar">'+copy(C,H)+legal(C,H)+'</div>'+credit(C,H)+'</footer>';}},

/* ---------------- 5. Facility photo: the building at the top, a contact sheet overlapping it ---------------- */
{n:'Facility photo',tone:'deep',
css:base('.footer-v5')+`
.footer-v5{padding-top:0}
.footer-v5 .ph{position:relative;height:clamp(280px,40vw,560px);overflow:hidden;-webkit-mask-image:linear-gradient(transparent 0,#000 22%,#000 55%,transparent 100%);mask-image:linear-gradient(transparent 0,#000 22%,#000 55%,transparent 100%)}
.footer-v5 .ph img{position:absolute;inset:-8% 0;width:100%;height:116%;object-fit:cover;object-position:50% 58%;opacity:.8;will-change:transform}
.footer-v5 .sheet{position:relative;margin-top:calc(clamp(280px,40vw,560px) * -.34);display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,.9fr);gap:clamp(28px,3.6vw,56px);padding:clamp(28px,3.4vw,48px);border-radius:24px;background:rgba(20,29,45,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid var(--fl);box-shadow:0 40px 80px -40px rgba(0,0,0,.6)}
.footer-v5 .ft-tag{margin-top:18px}
.footer-v5 .ft-cols{margin-top:clamp(56px,6vw,88px)}
.footer-v5 .ft-bar{margin-top:clamp(56px,6vw,88px);padding-top:24px;border-top:1px solid var(--fl)}
.footer-v5 .ft-cr{margin-top:20px;text-align:center}
@media (max-width:1023px){.footer-v5 .sheet{grid-template-columns:1fr 1fr}.footer-v5 .sheet>div:first-child{grid-column:1/-1}}
@media (max-width:639px){.footer-v5 .sheet{grid-template-columns:1fr}}
`,
html:function(C,H){return '<div class="ph" aria-hidden="true"><img src="img/site/about-facility.jpg" alt="" width="1280" height="960" loading="lazy" decoding="async"></div>'+
  '<footer class="wrap"><div class="sheet" data-r="up"><div>'+logo(C,H)+tag(C,H)+'</div>'+nap(C,H)+hours(C,H)+'</div>'+cols(C,H,{r:1,i0:1})+
  '<div class="ft-bar">'+copy(C,H)+legal(C,H)+'</div>'+credit(C,H)+'</footer>';},
init:function(root,A){if(A.RM)return;var ph=root.querySelector('.ph'),im=ph.querySelector('img'),r=A.track(ph);
  A.frame(function(F){if(!vis(r,F,60))return;var p=A.prog(r);U.sty(im,'transform','translate3d(0,'+((0.5-p)*10).toFixed(2)+'%,0) scale(1.04)');});}},

/* ---------------- 6. Quiet centred: one calm column ---------------- */
{n:'Quiet centred',tone:'deep',
css:base('.footer-v6')+`
.footer-v6{padding-top:clamp(80px,9vw,128px);text-align:center}
.footer-v6 .ft-logo img{width:196px}
.footer-v6 .ft-tag{margin:22px auto 0;max-width:46ch;font-size:15px}
.footer-v6 .ft-nap{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:12px 32px;margin-top:32px}
.footer-v6 .ft-c{text-align:left}
.footer-v6 .ft-hrs{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 28px;margin:22px auto 0}
.footer-v6 .ft-hrs .ft-hh{margin:0}
.footer-v6 .ft-hrs dl{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:8px 28px}
.footer-v6 .ft-hrs dl>div{gap:10px}
.footer-v6 .rule{width:1px;height:56px;margin:clamp(44px,5vw,64px) auto;background:linear-gradient(rgba(242,240,236,0),rgba(242,240,236,.3));transform-origin:50% 0;transform:scaleY(0);transition:opacity 1s var(--ease),transform 1.4s var(--ease)}
.footer-v6 .ft-cols{max-width:1000px;margin:0 auto}
.footer-v6 .ft-t{justify-content:center}
.footer-v6 .ft-col ul{align-items:center}
.footer-v6 .ft-bar{flex-direction:column;justify-content:center;margin-top:clamp(56px,6vw,88px);padding-top:28px;border-top:1px solid var(--fl)}
.footer-v6 .ft-cp,.footer-v6 .ft-lg{justify-content:center}
.footer-v6 .ft-cr{margin-top:16px}
`,
html:function(C,H){return '<footer class="wrap"><div data-r="fade">'+logo(C,H,'',196)+tag(C,H)+'</div><div data-r="fade" style="--i:1">'+nap(C,H)+hours(C,H)+'</div>'+
  '<div class="rule" aria-hidden="true" data-r="fade" style="--i:2"></div>'+cols(C,H,{r:1,i0:2})+
  '<div class="ft-bar">'+copy(C,H)+legal(C,H)+'</div>'+credit(C,H)+'</footer>';}}
];
V.forEach(function(v,i){v.css=(v.css||'')+' .footer-v'+(i+1)+' [data-r]:not([data-r=clip]).in{clip-path:none}';});
S.add('footer',V);
})();
