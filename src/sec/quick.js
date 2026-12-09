/* Quick access: four ways in (cost estimate, prepare, results, location). Content: C.quick. No headline on the live site. */
(function(){
var PH=['img/site/about-lobby.jpg','img/site/care-moment.jpg','img/site/about-radiologists.jpg','img/site/about-facility.jpg'];
function q(C,fn){return C.quick.map(fn).join('');}
function n2(i){return '0'+(i+1);}

S.add('quick',[

/* 1. Live, refined: four quiet cards; icon tile turns ink, card lifts, arrow slides */
{n:'Refined cards',tone:'paper',
css:`
.quick-v1{padding:clamp(56px,6.5vw,96px) 0}
.quick-v1 ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(12px,1.4vw,20px)}
.quick-v1 li{display:flex}
.quick-v1 a{position:relative;flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:26px;padding:24px;border-radius:20px;background:var(--card);box-shadow:inset 0 0 0 1px rgba(20,29,45,.08),0 1px 2px rgba(20,29,45,.04);transition:transform .6s var(--ease),box-shadow .6s var(--ease)}
.quick-v1 a:hover{transform:translateY(-3px);box-shadow:inset 0 0 0 1px rgba(20,29,45,.12),0 28px 50px -30px rgba(20,29,45,.4)}
.quick-v1 .ico{flex:none;width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:var(--stone);color:var(--ink);transition:background-color .45s var(--ease),color .45s var(--ease)}
.quick-v1 a:hover .ico{background:var(--ink);color:var(--on)}
.quick-v1 .tx{flex:1;min-width:0}
.quick-v1 h3{font:600 17.5px/1.25 var(--fd);letter-spacing:-.015em}
.quick-v1 .d{display:block;margin-top:5px;font-size:14px;line-height:1.4;color:var(--muted)}
.quick-v1 .ar{position:absolute;right:22px;top:24px;color:rgba(20,29,45,.4);transition:transform .5s var(--ease),color .3s}
.quick-v1 .ar .ic{width:17px;height:17px}
.quick-v1 a:hover .ar{transform:translateX(4px);color:var(--acc-ink)}
@media (max-width:1023px){.quick-v1 ul{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:600px){.quick-v1 ul{grid-template-columns:1fr;gap:10px}.quick-v1 a{flex-direction:row;align-items:center;gap:16px;padding:18px}.quick-v1 .ar{position:static;margin-left:auto}.quick-v1 .ico{width:44px;height:44px}}
`,
html:function(C,H){
 return '<div class="wrap"><ul>'+q(C,function(o,i){
  return '<li data-r style="--i:'+i+'">'+H.a(o,'','<span class="ico">'+H.i(o.i)+'</span><span class="tx"><h3>'+H.esc(o.t)+'</h3><span class="d">'+H.esc(o.d)+'</span></span><span class="ar">'+H.i('arrow')+'</span>')+'</li>';})+'</ul></div>';
}},

/* 2. Editorial index: four large type rows; on hover a stone band wipes in, the numeral turns into the icon, title steps right */
{n:'Editorial index',tone:'paper',
css:`
.quick-v2{padding:clamp(64px,7.5vw,112px) 0}
.quick-v2 ol{list-style:none;margin:0;padding:0;border-bottom:1px solid var(--line)}
.quick-v2 li{border-top:1px solid var(--line)}
.quick-v2 a{position:relative;display:grid;grid-template-columns:72px minmax(0,1.25fr) minmax(0,.8fr) 52px;align-items:center;gap:24px;padding:clamp(20px,2.2vw,30px) 0;isolation:isolate}
.quick-v2 a::before{content:"";position:absolute;inset:0 calc(-1 * clamp(12px,1.4vw,20px));z-index:-1;border-radius:16px;background:var(--stone);clip-path:inset(0 100% 0 0 round 16px);transition:clip-path .8s var(--ease)}
.quick-v2 a:hover::before,.quick-v2 a:focus-visible::before{clip-path:inset(0 0 0 0 round 16px)}
.quick-v2 .no{position:relative;height:24px}
.quick-v2 .no b{position:absolute;left:0;top:2px;font:500 12px/1 var(--fb);letter-spacing:.16em;color:var(--acc-ink);transition:opacity .4s,transform .6s var(--ease)}
.quick-v2 .no .ic{position:absolute;left:0;top:0;width:22px;height:22px;opacity:0;transform:translateY(8px);transition:opacity .4s,transform .6s var(--ease)}
.quick-v2 a:hover .no b{opacity:0;transform:translateY(-8px)}
.quick-v2 a:hover .no .ic{opacity:1;transform:none}
.quick-v2 h3{font:600 clamp(26px,3.3vw,48px)/1.04 var(--fd);letter-spacing:-.035em;transition:transform .8s var(--ease)}
.quick-v2 a:hover h3{transform:translateX(10px)}
.quick-v2 .d{font-size:clamp(15px,1.1vw,17px);line-height:1.5;color:var(--muted)}
.quick-v2 .ar{justify-self:end;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(20,29,45,.16);transition:background-color .45s var(--ease),color .45s,box-shadow .45s,transform .6s var(--ease)}
.quick-v2 .ar .ic{width:18px;height:18px}
.quick-v2 a:hover .ar{background:var(--ink);color:var(--on);box-shadow:none;transform:rotate(-45deg)}
@media (max-width:860px){
 .quick-v2 a{grid-template-columns:36px minmax(0,1fr) 40px;grid-template-areas:"n t a" ". d a";gap:6px 14px}
 .quick-v2 .no{grid-area:n;align-self:start;margin-top:6px}.quick-v2 h3{grid-area:t}.quick-v2 .d{grid-area:d;font-size:14.5px}.quick-v2 .ar{grid-area:a;width:40px;height:40px}
 .quick-v2 h3{font-size:clamp(22px,6vw,30px)}
}
`,
html:function(C,H){
 return '<div class="wrap"><ol>'+q(C,function(o,i){
  return '<li data-r style="--i:'+i+'">'+H.a(o,'','<span class="no" aria-hidden="true"><b>'+n2(i)+'</b>'+H.i(o.i)+'</span><h3>'+H.esc(o.t)+'</h3><span class="d">'+H.esc(o.d)+'</span><span class="ar">'+H.i('arrow')+'</span>')+'</li>';})+'</ol></div>';
}},

/* 3. Bento with photo: a wide ink tile for the estimate, two quiet tiles, and the building itself as the location tile */
{n:'Bento with photo',tone:'paper',
css:`
.quick-v3{padding:clamp(60px,7vw,104px) 0}
.quick-v3 .g{display:grid;grid-template-columns:1fr 1fr 1.2fr;grid-template-rows:repeat(2,minmax(196px,auto));gap:clamp(12px,1.3vw,18px)}
.quick-v3 .c{display:flex}
.quick-v3 .c>a{flex:1}
.quick-v3 .t{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:28px;padding:clamp(22px,2vw,30px);border-radius:24px;overflow:hidden;isolation:isolate;background:var(--card);box-shadow:inset 0 0 0 1px rgba(20,29,45,.08);transition:transform .7s var(--ease),box-shadow .7s var(--ease)}
.quick-v3 .t:hover{transform:translateY(-3px);box-shadow:inset 0 0 0 1px rgba(20,29,45,.1),0 30px 60px -34px rgba(20,29,45,.45)}
.quick-v3 .c1{grid-column:1 / span 2}.quick-v3 .c4{grid-column:3;grid-row:1 / span 2}
.quick-v3 .t1{background:var(--ink);color:var(--on);box-shadow:none}
.quick-v3 .t4{color:var(--on);background:var(--ink);box-shadow:none}
.quick-v3 .row{display:flex;justify-content:space-between;align-items:flex-start}
.quick-v3 .ico{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--stone);color:var(--ink)}
.quick-v3 .t1 .ico,.quick-v3 .t4 .ico{background:rgba(242,240,236,.12);color:var(--on);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.quick-v3 .ar{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px currentColor;opacity:.4;transition:opacity .4s,transform .6s var(--ease),background-color .4s,color .4s}
.quick-v3 .ar .ic{width:17px;height:17px}
.quick-v3 .t:hover .ar{opacity:1;transform:rotate(-45deg)}
.quick-v3 .t4 .ar{opacity:.9;background:rgba(14,21,34,.28);box-shadow:inset 0 0 0 1px rgba(242,240,236,.5);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.quick-v3 h3{font:600 clamp(20px,1.8vw,26px)/1.15 var(--fd);letter-spacing:-.025em}
.quick-v3 .t1 h3{font-size:clamp(26px,2.6vw,38px);letter-spacing:-.03em}
.quick-v3 .d{display:block;margin-top:8px;font-size:15px;line-height:1.45;color:var(--muted)}
.quick-v3 .t1 .d,.quick-v3 .t4 .d{color:var(--on-muted)}
.quick-v3 .ph{position:absolute;inset:-6% 0;z-index:-2;will-change:transform}
.quick-v3 .ph img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
.quick-v3 .t4:hover .ph img{transform:scale(1.04)}
.quick-v3 .t4::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(14,21,34,.15) 0%,rgba(14,21,34,0) 35%,rgba(14,21,34,.78) 100%)}
.quick-v3 .t1::after{content:"";position:absolute;right:-12%;top:-40%;width:60%;aspect-ratio:1;border-radius:50%;z-index:-1;background:radial-gradient(closest-side,rgba(242,240,236,.07),rgba(242,240,236,0))}
@media (max-width:1023px){
 .quick-v3 .g{grid-template-columns:1fr 1fr;grid-template-rows:auto}
 .quick-v3 .c1{grid-column:1 / -1}
 .quick-v3 .c4{grid-column:1 / -1;grid-row:auto}
 .quick-v3 .t4{min-height:300px}
}
@media (max-width:600px){
 .quick-v3 .g{grid-template-columns:1fr}
 .quick-v3 .t{gap:22px;border-radius:20px}
 .quick-v3 .t4{min-height:280px}
}
`,
html:function(C,H){
 var Q=C.quick;
 function tile(o,i,extra){return '<div class="c c'+(i+1)+'" data-r style="--i:'+[0,1,2,1][i]+'">'+H.a(o,'t t'+(i+1),(extra||'')+'<span class="row"><span class="ico">'+H.i(o.i)+'</span><span class="ar">'+H.i('arrow')+'</span></span><span><h3>'+H.esc(o.t)+'</h3><span class="d">'+H.esc(o.d)+'</span></span>')+'</div>';}
 return '<div class="wrap"><div class="g">'+tile(Q[0],0)+tile(Q[1],1)+tile(Q[2],2)+
  tile(Q[3],3,'<span class="ph" aria-hidden="true"><img src="'+PH[3]+'" alt="" loading="lazy" decoding="async" width="1280" height="960"></span>')+
 '</div></div>';
},
init:function(root,A){
 if(A.RM)return;
 var ph=root.querySelector('.ph'),r=A.track(ph.parentNode);
 A.frame(function(F){if(!r.h)return;var p=A.prog(r);if(p<=0||p>=1)return;U.sty(ph,'transform','translate3d(0,'+((p-.5)*-7).toFixed(2)+'%,0)');});
}},

/* 4. Photo rail: four photo cards in a rail that drifts sideways as you scroll past; a swipeable rail on mobile */
{n:'Photo rail',tone:'paper',
css:`
.quick-v4{padding:clamp(64px,7.5vw,112px) 0;overflow:hidden}
.quick-v4 .rail{display:flex;gap:clamp(14px,1.6vw,24px);width:max-content;will-change:transform}
.quick-v4 .c{width:clamp(280px,27vw,400px);flex:none}
.quick-v4 a{display:block}
.quick-v4 .ph{position:relative;aspect-ratio:4/3;border-radius:22px;overflow:hidden;background:var(--stone)}
.quick-v4 .ph img{width:100%;height:100%;object-fit:cover;transform:scale(1.02);transition:transform 1.4s var(--ease)}
.quick-v4 a:hover .ph img{transform:scale(1.07)}
.quick-v4 .ph .ico{position:absolute;left:16px;top:16px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(251,250,248,.86);color:var(--ink);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.quick-v4 .ph .ic{width:18px;height:18px}
.quick-v4 .meta{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:20px 4px 0}
.quick-v4 .no{display:block;margin-bottom:10px;font:500 11.5px/1 var(--fb);letter-spacing:.16em;color:var(--acc-ink)}
.quick-v4 h3{font:600 clamp(19px,1.6vw,23px)/1.2 var(--fd);letter-spacing:-.02em}
.quick-v4 .d{display:block;margin-top:6px;font-size:14.5px;line-height:1.45;color:var(--muted)}
.quick-v4 .ar{flex:none;margin-top:20px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(20,29,45,.16);transition:background-color .45s var(--ease),color .45s,box-shadow .45s,transform .6s var(--ease)}
.quick-v4 .ar .ic{width:17px;height:17px}
.quick-v4 a:hover .ar{background:var(--ink);color:var(--on);box-shadow:none;transform:rotate(-45deg)}
.quick-v4 .bar{margin-top:clamp(28px,3vw,44px);height:1px;background:var(--line);position:relative;overflow:hidden}
.quick-v4 .bar i{position:absolute;left:0;top:0;bottom:0;width:100%;background:var(--ink);transform-origin:0 50%;transform:scaleX(.25)}
@media (max-width:1023px){
 .quick-v4 .vp{overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 calc(-1 * var(--pad));padding:0 var(--pad)}
 .quick-v4 .vp::-webkit-scrollbar{display:none}
 .quick-v4 .rail{transform:none!important;padding-right:var(--pad)}
 .quick-v4 .c{width:min(78vw,340px);scroll-snap-align:start;scroll-margin-left:var(--pad)}
}
`,
html:function(C,H){
 return '<div class="wrap"><div class="vp"><div class="rail">'+q(C,function(o,i){
  return '<div class="c" data-r style="--i:'+i+'">'+H.a(o,'','<span class="ph"><img src="'+PH[i]+'" alt="" loading="lazy" decoding="async" width="1280" height="960"><span class="ico">'+H.i(o.i)+'</span></span><span class="meta"><span><span class="no" aria-hidden="true">'+n2(i)+'</span><h3>'+H.esc(o.t)+'</h3><span class="d">'+H.esc(o.d)+'</span></span><span class="ar">'+H.i('arrow')+'</span></span>')+'</div>';})+
  '</div></div><div class="bar" aria-hidden="true"><i></i></div></div>';
},
init:function(root,A){
 var rail=root.querySelector('.rail'),vp=root.querySelector('.vp'),bar=root.querySelector('.bar i'),rr=A.track(rail),rv=A.track(vp),x=null;
 A.on(vp,'scroll',function(){if(!A.m())return;var mx=vp.scrollWidth-vp.clientWidth;U.sty(bar,'transform','scaleX('+(0.25+0.75*(mx>0?vp.scrollLeft/mx:1)).toFixed(3)+')');},{passive:true});
 A.frame(function(F){
  if(F.m||!rr.w)return;
  var over=Math.max(0,rr.w-rv.w),p=A.prog(rv),k=A.RM?0.5:U.sm(p,0.34,0.84),t=-over*k;
  x=x==null||A.RM?t:U.lerp(x,t,1-Math.exp(-F.dt*7));
  U.sty(rail,'transform','translate3d('+x.toFixed(1)+'px,0,0)');
  U.sty(bar,'transform','scaleX('+(0.25+0.75*k).toFixed(3)+')');
 });
}},

/* 5. Expanding panels: four tall panels; the one you point at (or focus) widens, turns ink and reveals its line */
{n:'Expanding panels',tone:'paper',
css:`
.quick-v5{padding:clamp(60px,7vw,104px) 0}
.quick-v5 ul{list-style:none;margin:0;padding:0;display:flex;gap:clamp(10px,1.1vw,16px);height:clamp(300px,30vw,380px)}
.quick-v5 li{flex:1 1 0;min-width:0;display:flex;transition:flex-grow .9s var(--ease)}
.quick-v5 li.on{flex-grow:2.3}
.js .quick-v5 li[data-r]{transition:flex-grow .9s var(--ease),opacity 1s var(--ease),transform 1.15s var(--ease);transition-delay:0s,calc(var(--i,0) * 80ms),calc(var(--i,0) * 80ms)}
.quick-v5 a{position:relative;flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,2vw,30px);border-radius:24px;overflow:hidden;background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 1px rgba(20,29,45,.08);transition:background-color .7s var(--ease),color .7s var(--ease),box-shadow .7s}
.quick-v5 li.on a{background:var(--ink);color:var(--on);box-shadow:none}
.quick-v5 .top{display:flex;justify-content:space-between;align-items:center}
.quick-v5 .no{font:500 12px/1 var(--fb);letter-spacing:.16em;color:var(--acc-ink);transition:color .6s}
.quick-v5 li.on .no{color:var(--acc-soft)}
.quick-v5 .big{width:44px;height:44px;stroke-width:1.1;opacity:.75;transition:transform .9s var(--ease),opacity .6s}
.quick-v5 li.on .big{transform:scale(1.25) translate(-6px,6px);opacity:1}
.quick-v5 h3{font:600 clamp(19px,1.7vw,25px)/1.15 var(--fd);letter-spacing:-.025em;max-width:14ch}
.quick-v5 .d{display:block;margin-top:10px;font-size:15px;line-height:1.45;color:var(--on-muted);opacity:0;transform:translateY(10px);transition:opacity .5s,transform .8s var(--ease);white-space:nowrap}
.quick-v5 li.on .d{opacity:1;transform:none;transition-delay:.25s}
.quick-v5 .ar{position:absolute;right:clamp(22px,2vw,30px);bottom:clamp(22px,2vw,30px);width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--acc);color:#141D2D;opacity:0;transform:scale(.7);transition:opacity .45s,transform .7s var(--ease)}
.quick-v5 .ar .ic{width:18px;height:18px}
.quick-v5 li.on .ar{opacity:1;transform:none;transition-delay:.2s}
@media (max-width:1023px){
 .quick-v5 ul{flex-direction:column;height:auto}
 .quick-v5 li,.quick-v5 li.on{flex:none}
 .quick-v5 a,.quick-v5 li.on a{flex-direction:row;align-items:center;justify-content:flex-start;gap:18px;padding:20px;background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 1px rgba(20,29,45,.08)}
 .quick-v5 .top{order:0}.quick-v5 .no{display:none}
 .quick-v5 .big,.quick-v5 li.on .big{width:30px;height:30px;transform:none;stroke-width:1.4}
 .quick-v5 h3{font-size:18px;max-width:none}
 .quick-v5 .d,.quick-v5 li.on .d{opacity:1;transform:none;margin-top:4px;color:var(--muted);white-space:normal;font-size:14px}
 .quick-v5 .ar,.quick-v5 li.on .ar{position:static;margin-left:auto;flex:none;opacity:1;transform:none;width:36px;height:36px;background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(20,29,45,.16)}
}
`,
html:function(C,H){
 return '<div class="wrap"><ul>'+q(C,function(o,i){
  return '<li class="'+(i===0?'on':'')+'" data-r style="--i:'+i+'">'+H.a(o,'','<span class="top"><span class="no" aria-hidden="true">'+n2(i)+'</span>'+H.i(o.i,'big')+'</span><span class="tx"><h3>'+H.esc(o.t)+'</h3><span class="d">'+H.esc(o.d)+'</span></span><span class="ar">'+H.i('arrow')+'</span>')+'</li>';})+'</ul></div>';
},
init:function(root,A){
 var lis=[].slice.call(root.querySelectorAll('li'));
 function set(li){lis.forEach(function(x){x.classList.toggle('on',x===li);});}
 lis.forEach(function(li){A.on(li,'mouseenter',function(){if(!A.m())set(li);});A.on(li,'focusin',function(){set(li);});});
}},

/* 6. Deck spread: the four cards arrive stacked like a small deck and fan out into their row as you scroll in */
{n:'Deck spread',tone:'paper',
css:`
.quick-v6{padding:clamp(64px,7.5vw,112px) 0}
.quick-v6 ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(12px,1.4vw,20px)}
.quick-v6 li{display:flex;position:relative;will-change:transform}
.quick-v6 li>div{flex:1;display:flex}
.quick-v6 li:nth-child(1){z-index:4}.quick-v6 li:nth-child(2){z-index:3}.quick-v6 li:nth-child(3){z-index:2}.quick-v6 li:nth-child(4){z-index:1}
.quick-v6 a{flex:1;display:flex;flex-direction:column;gap:46px;justify-content:space-between;min-height:clamp(230px,20vw,270px);padding:clamp(22px,2vw,28px);border-radius:24px;background:var(--card);box-shadow:inset 0 0 0 1px rgba(20,29,45,.08),0 24px 48px -36px rgba(20,29,45,.5);transition:box-shadow .6s var(--ease),transform .6s var(--ease)}
.quick-v6 a:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(20,29,45,.12),0 36px 60px -34px rgba(20,29,45,.5)}
.quick-v6 .top{display:flex;justify-content:space-between;align-items:center}
.quick-v6 .ico{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--ink);color:var(--on)}
.quick-v6 .no{font:600 clamp(28px,2.6vw,38px)/1 var(--fd);letter-spacing:-.04em;color:rgba(20,29,45,.14)}
.quick-v6 h3{font:600 clamp(19px,1.6vw,22px)/1.2 var(--fd);letter-spacing:-.02em}
.quick-v6 .d{display:block;margin-top:6px;font-size:14.5px;line-height:1.45;color:var(--muted)}
.quick-v6 .go{display:inline-flex;align-items:center;margin-top:18px;color:rgba(20,29,45,.45);transition:color .3s,transform .5s var(--ease)}
.quick-v6 .go .ic{width:18px;height:18px}
.quick-v6 a:hover .go{color:var(--acc-ink);transform:translateX(4px)}
@media (max-width:1023px){.quick-v6 ul{grid-template-columns:repeat(2,minmax(0,1fr))}.quick-v6 a{gap:30px;min-height:0}}
@media (max-width:600px){.quick-v6 ul{grid-template-columns:1fr;gap:10px}.quick-v6 a{flex-direction:row;align-items:center;justify-content:flex-start;gap:16px;padding:18px}.quick-v6 a>span:last-child{flex:1;min-width:0}.quick-v6 .top{order:0}.quick-v6 .no{display:none}.quick-v6 .ico{width:44px;height:44px}.quick-v6 .go{display:none}}
`,
html:function(C,H){
 return '<div class="wrap"><ul>'+q(C,function(o,i){
  return '<li><div data-r="fade" style="--i:'+i+'">'+H.a(o,'','<span class="top"><span class="ico">'+H.i(o.i)+'</span><span class="no" aria-hidden="true">'+n2(i)+'</span></span><span><h3>'+H.esc(o.t)+'</h3><span class="d">'+H.esc(o.d)+'</span><span class="go">'+H.i('arrow')+'</span></span>')+'</div></li>';})+'</ul></div>';
},
init:function(root,A){
 var ul=root.querySelector('ul'),lis=[].slice.call(ul.children),r=A.track(ul),cur=null;
 A.frame(function(F){
  if(!r.w)return;
  var flat=F.m||A.RM;
  var k=flat?1:U.eo(U.sm(A.prog(r),0.05,0.42));
  if(k===cur)return;cur=k;
  var gap=U.clamp(F.vw*0.014,12,20),cw=(r.w-gap*3)/4,mid=r.w/2;
  lis.forEach(function(li,i){
   if(flat){U.sty(li,'transform','none');U.sty(li,'opacity','1');return;}
   var cx=i*(cw+gap)+cw/2,stack=mid+(i-1.5)*14,q=1-k;
   var tx=(stack-cx)*q,ty=(i*10)*q,s=1-(0.05+i*0.015)*q;
   U.sty(li,'transform','translate3d('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px,0) scale('+s.toFixed(4)+')');
   U.sty(li,'opacity',(i===0?1:0.55+0.45*k).toFixed(3));
  });
 });
}}
]);
})();
