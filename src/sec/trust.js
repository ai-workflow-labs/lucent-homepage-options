/* Trust bar: five reassurance marks under the hero. Content: C.trust (icon + label). No headline on the live site. */
(function(){
function items(C,H,fn){return C.trust.map(fn).join('');}

S.add('trust',[

/* 1. Live, refined: one calm row of five, hairline dividers, icons in soft rings */
{n:'Refined row',tone:'stone',
css:`
.trust-v1{padding:clamp(28px,3.4vw,44px) 0 0}
.trust-v1 .bar{padding-bottom:clamp(28px,3.4vw,44px);border-bottom:1px solid var(--line)}
.trust-v1 ul{list-style:none;margin:0;padding:0;display:flex;justify-content:space-between;align-items:center}
.trust-v1 li{display:flex;align-items:center;gap:11px;font:500 14.5px/1.3 var(--fb);color:rgba(20,29,45,.8);letter-spacing:-.005em;white-space:nowrap}
.trust-v1 li.sep{width:1px;height:26px;background:var(--line)}
.trust-v1 .ring{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:var(--ink);background:rgba(251,250,248,.55);box-shadow:inset 0 0 0 1px rgba(20,29,45,.1);transition:background-color .5s var(--ease),color .5s var(--ease),box-shadow .5s var(--ease)}
.trust-v1 .ring .ic{width:17px;height:17px}
.trust-v1 li:hover .ring{background:var(--ink);color:var(--on);box-shadow:inset 0 0 0 1px var(--ink)}
@media (max-width:1180px){.trust-v1 li{font-size:13.5px;gap:9px}.trust-v1 .ring{width:32px;height:32px}}
@media (max-width:1023px){
 .trust-v1 ul{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));row-gap:18px}
 .trust-v1 li{white-space:normal;padding-right:12px}
 .trust-v1 li.sep{display:none}
}
@media (max-width:640px){
 .trust-v1 ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 14px}
 .trust-v1 li{font-size:13.5px}
}
`,
html:function(C,H){
 return '<div class="wrap"><div class="bar"><ul>'+items(C,H,function(o,i){
  return (i?'<li class="sep" role="presentation" aria-hidden="true"></li>':'')+'<li data-r="fade" style="--i:'+i+'"><span class="ring">'+H.i(o.i)+'</span><span>'+H.esc(o.t)+'</span></li>';})+'</ul></div></div>';
}},

/* 2. Quiet line: a single typographic sentence of five marks, tiny orange separators, a hairline that opens from the centre */
{n:'Quiet line',tone:'stone',
css:`
.trust-v2{padding:clamp(30px,3.6vw,48px) 0}
.trust-v2 ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:12px}
.trust-v2 li{display:inline-flex;align-items:center;gap:9px;font:500 15px/1.3 var(--fd);letter-spacing:-.01em;color:var(--ink)}
.trust-v2 li .ic{width:16px;height:16px;color:var(--muted)}
.trust-v2 li+li::before{content:"";width:4px;height:4px;border-radius:50%;background:var(--acc);margin:0 clamp(16px,2.2vw,30px);opacity:.85}
.trust-v2 .rule{height:1px;margin:clamp(22px,2.6vw,32px) auto 0;max-width:780px;background:linear-gradient(90deg,transparent,rgba(20,29,45,.18) 20%,rgba(20,29,45,.18) 80%,transparent);transform:scaleX(0);transition:transform 1.6s var(--ease) .35s}
.trust-v2 .rule.in{transform:none}
@media (max-width:860px){
 .trust-v2 ul{gap:12px 22px}
 .trust-v2 li+li::before{display:none}
 .trust-v2 li{font-size:14px}
}
@media (prefers-reduced-motion:reduce){.trust-v2 .rule{transform:none;transition:none}}
`,
html:function(C,H){
 return '<div class="wrap"><ul>'+items(C,H,function(o,i){
  return '<li data-r="fade" style="--i:'+(i+1)+'">'+H.i(o.i)+'<span>'+H.esc(o.t)+'</span></li>';})+'</ul><div class="rule" data-r="fade" aria-hidden="true"></div></div>';
}},

/* 3. Slow marquee: the five marks drift right-to-left at walking pace, ease to a stop on hover, nudge with scroll speed */
{n:'Slow marquee',tone:'stone',
css:`
.trust-v3{padding:clamp(26px,3vw,40px) 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.trust-v3 .vp{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}
.trust-v3 .tr{display:flex;width:max-content;will-change:transform}
.trust-v3 ul{list-style:none;margin:0;padding:0;display:flex;align-items:center;flex:none}
.trust-v3 li{display:flex;align-items:center;gap:14px;padding:0 clamp(26px,3vw,44px);font:500 clamp(17px,1.6vw,22px)/1.2 var(--fd);letter-spacing:-.02em;color:var(--ink);white-space:nowrap}
.trust-v3 li .ic{width:22px;height:22px;color:rgba(20,29,45,.55)}
.trust-v3 li::after{content:"";width:5px;height:5px;border-radius:50%;background:var(--acc);margin-left:clamp(26px,3vw,44px);margin-right:calc(-1 * clamp(26px,3vw,44px))}
.trust-v3.static .vp{-webkit-mask-image:none;mask-image:none}
.trust-v3.static .tr{width:auto}
.trust-v3.static ul{flex-wrap:wrap;justify-content:center;row-gap:14px;flex:1}
.trust-v3.static ul[aria-hidden]{display:none}
.trust-v3.static li{font-size:16px}
.trust-v3.static li::after{display:none}
`,
html:function(C,H){
 var one=function(hid){return '<ul'+(hid?' aria-hidden="true"':'')+'>'+items(C,H,function(o){return '<li>'+H.i(o.i)+'<span>'+H.esc(o.t)+'</span></li>';})+'</ul>';};
 return '<div class="vp" data-r="fade"><div class="tr">'+one(0)+one(1)+'</div></div>';
},
init:function(root,A){
 if(A.RM){root.classList.add('static');return;}
 var tr=root.querySelector('.tr'),ul=root.querySelector('ul'),r=A.track(ul),x=0,sp=1,hov=0;
 A.on(root,'mouseenter',function(){hov=1;});A.on(root,'mouseleave',function(){hov=0;});
 A.frame(function(F){
  var vis=F.y+F.vh>r.top-200&&F.y<r.top+r.h+200;if(!vis||!r.w)return;
  sp=U.lerp(sp,hov?0:1,1-Math.exp(-F.dt*3));
  var nudge=Math.min(Math.abs(F.vy)*0.04,60);
  x-=(26+nudge)*sp*F.dt; if(x<=-r.w)x+=r.w;
  U.sty(tr,'transform','translate3d('+x.toFixed(2)+'px,0,0)');
 });
}},

/* 4. Ledger: five columns like a printed spec sheet; numerals, a rule that draws left to right, label and mark */
{n:'Ledger',tone:'stone',
css:`
.trust-v4{padding:clamp(30px,3.6vw,48px) 0}
.trust-v4 ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));column-gap:clamp(16px,2vw,28px)}
.trust-v4 li{position:relative;padding-top:16px}
.trust-v4 li::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(20,29,45,.22);transform:scaleX(0);transform-origin:0 50%;transition:transform 1.3s var(--ease);transition-delay:calc(var(--i,0) * 110ms + 100ms)}
.trust-v4 li.in::before{transform:none}
.trust-v4 .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.trust-v4 .no{font:500 11.5px/1 var(--fb);letter-spacing:.16em;color:var(--acc-ink);font-variant-numeric:tabular-nums}
.trust-v4 .ic{width:19px;height:19px;color:rgba(20,29,45,.5);transition:color .4s,transform .6s var(--ease)}
.trust-v4 li:hover .ic{color:var(--ink);transform:translateY(-2px)}
.trust-v4 .t{display:block;font:600 15.5px/1.3 var(--fd);letter-spacing:-.015em;color:var(--ink);max-width:16ch}
@media (max-width:1023px){.trust-v4 ul{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:24px}}
@media (max-width:640px){.trust-v4 ul{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:22px}.trust-v4 .t{font-size:14.5px}.trust-v4 .top{margin-bottom:10px}}
@media (prefers-reduced-motion:reduce){.trust-v4 li::before{transform:none;transition:none}}
`,
html:function(C,H){
 return '<div class="wrap"><ul>'+items(C,H,function(o,i){
  return '<li data-r="fade" style="--i:'+i+'"><span class="top"><span class="no" aria-hidden="true">0'+(i+1)+'</span>'+H.i(o.i)+'</span><span class="t">'+H.esc(o.t)+'</span></li>';})+'</ul></div>';
}},

/* 5. Drawn marks: larger line icons that draw themselves in, one after another, over short centred labels */
{n:'Drawn marks',tone:'stone',
css:`
.trust-v5{padding:clamp(34px,4vw,56px) 0}
.trust-v5 ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
.trust-v5 li{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;padding:0 12px}
.trust-v5 li+li::before{content:"";position:absolute;left:0;top:6px;bottom:6px;width:1px;background:var(--line);transform:scaleY(0);transition:transform 1.2s var(--ease) .3s}
.trust-v5 li.in::before{transform:none}
.trust-v5 .ic{width:32px;height:32px;stroke-width:1.15;color:var(--ink)}
.trust-v5 .ic *{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.8s cubic-bezier(.45,.05,.2,1);transition-delay:calc(var(--i,0) * 160ms + 150ms)}
.trust-v5 li.in .ic *{stroke-dashoffset:0}
.trust-v5 .t{font:500 14px/1.35 var(--fb);color:rgba(20,29,45,.78);max-width:19ch}
@media (max-width:1023px){
 .trust-v5 ul{grid-template-columns:repeat(6,minmax(0,1fr));row-gap:26px}
 .trust-v5 li{grid-column:span 2}
 .trust-v5 li:nth-child(4){grid-column:2 / span 2}
 .trust-v5 li::before{display:none}
 .trust-v5 .ic{width:28px;height:28px}
 .trust-v5 .t{font-size:13px}
}
@media (prefers-reduced-motion:reduce){.trust-v5 .ic *{stroke-dashoffset:0;transition:none}.trust-v5 li::before{transform:none}}
`,
html:function(C,H){
 return '<div class="wrap"><ul>'+items(C,H,function(o,i){
  return '<li data-r="fade" style="--i:'+i+'">'+H.i(o.i)+'<span class="t">'+H.esc(o.t)+'</span></li>';})+'</ul></div>';
},
init:function(root){
 [].forEach.call(root.querySelectorAll('.ic path,.ic circle,.ic rect'),function(p){p.setAttribute('pathLength','1');});
}},

/* 6. Gathering pills: soft pills start loosely spread and settle into one aligned row as you scroll in */
{n:'Gathering pills',tone:'mist',
css:`
.trust-v6{padding:clamp(30px,3.6vw,48px) 0}
.trust-v6 ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.trust-v6 li{display:inline-flex;align-items:center;gap:10px;padding:11px 18px 11px 12px;border-radius:999px;background:rgba(251,250,248,.78);box-shadow:inset 0 0 0 1px rgba(20,29,45,.08),0 10px 24px -18px rgba(20,29,45,.35);font:500 14.5px/1.2 var(--fb);color:var(--ink);will-change:transform,opacity;transition:background-color .4s,box-shadow .5s var(--ease)}
.trust-v6 li:hover{background:#fff;box-shadow:inset 0 0 0 1px rgba(20,29,45,.12),0 16px 30px -18px rgba(20,29,45,.4)}
.trust-v6 .ico{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--ink);color:var(--on);flex:none}
.trust-v6 .ico .ic{width:15px;height:15px}
@media (max-width:640px){.trust-v6 ul{flex-wrap:nowrap;justify-content:flex-start;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1 * var(--pad));padding:6px var(--pad) 14px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}.trust-v6 ul::-webkit-scrollbar{display:none}.trust-v6 li{flex:none;white-space:nowrap;font-size:13.5px;padding:9px 15px 9px 9px}}
`,
html:function(C,H){
 return '<div class="wrap"><ul>'+items(C,H,function(o){
  return '<li><span class="ico">'+H.i(o.i)+'</span><span>'+H.esc(o.t)+'</span></li>';})+'</ul></div>';
},
init:function(root,A){
 if(A.RM)return;
 var ul=root.querySelector('ul'),r=A.track(ul),lis=[].slice.call(ul.children);
 var off=[[-46,14],[-22,-12],[0,18],[24,-10],[48,12]];
 A.frame(function(F){
  if(!r.h)return;var p=A.prog(r);if(p<=0||p>=1)return;
  var k=F.m?1:U.eo(U.sm(p,0.04,0.36));
  lis.forEach(function(li,i){var o=off[i],q=1-U.clamp(k*1.25-i*0.06,0,1);
   U.sty(li,'transform','translate3d('+(o[0]*q).toFixed(1)+'px,'+(o[1]*q).toFixed(1)+'px,0)');
   U.sty(li,'opacity',(0.15+0.85*(1-q)).toFixed(3));});
 });
}}
]);
})();
