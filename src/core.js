/* ============ Lucent story preview: engine ============
   Sections register variants with S.add(key,[variant,...]). A variant is
     {n:'Name', tone:'paper'|'stone'|'mist'|'ink'|'deep', css:`...`, html:function(C,H){return '...'}, init:function(root,A){... return optionalCleanup}}
   The engine mounts the chosen variant into <div class="sec" data-sec="key">, runs reveals, and gives init an API (A)
   that reads layout only on resize, never inside a frame, and writes styles only when they change. */
(function(){
'use strict';
var D=document,W=window,FORCE=/[?&]motion=1/.test(location.search),RM=!FORCE&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ?motion=1 shows the motion even where the OS asks for reduced motion: the reduced-motion rules are removed from every stylesheet */
function stripRM(sh){if(!FORCE)return;try{var r=sh.cssRules;for(var i=r.length-1;i>=0;i--){if(r[i].media&&/prefers-reduced-motion/.test(r[i].media.mediaText))sh.deleteRule(i);}}catch(e){}}
function stripAll(){if(FORCE)[].forEach.call(D.styleSheets,stripRM);}
D.documentElement.classList.add('js');
var S=W.S={V:{},order:[],pick:{},roots:{},names:{}};
S.add=function(k,list){S.V[k]=list;};

/* ---------------- helpers for templates ---------------- */
var I={
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
 steth:'<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 12 0v-4"/><circle cx="20" cy="10" r="2"/>',
 spark:'<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
 scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
 heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/><path d="M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3"/>',
 clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
 file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>',
 arrowUR:'<path d="M7 17 17 7M7 7h10v10"/>',
 brain:'<path d="M12 5a3 3 0 1 0-6 .1 4 4 0 0 0-2.5 5.8 4 4 0 0 0 .5 6.6A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 6 .1 4 4 0 0 1 2.5 5.8 4 4 0 0 1-.5 6.6A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/>',
 radiation:'<circle cx="12" cy="12" r="1.5"/><path d="M7.5 4.2C5 5.6 3.3 8.2 3 11h5a4 4 0 0 1 2-3.4Z"/><path d="M16.5 4.2C19 5.6 20.7 8.2 21 11h-5a4 4 0 0 0-2-3.4Z"/><path d="M8 19.6a9 9 0 0 0 8 0l-2.5-4.3a4 4 0 0 1-3 0Z"/>',
 waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
 activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
 micro:'<path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 usercheck:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
 upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
 chev:'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',fax:'<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'
};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var H=W.H={
 esc:esc,icons:I,
 i:function(n,c){return '<svg class="ic'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||'')+'</svg>';},
 /* headline: '|' line break, '*x*' serif accent. o.lines wraps each line for the 'line' reveal */
 h:function(src,o){o=o||{};var L=String(src).split('|').map(function(l){return esc(l).replace(/\*([^*]+)\*/g,'<em class="acc">$1</em>');});
   return o.lines?L.map(function(l,i){return '<span class="ln"><span style="--i:'+((o.i||0)+i)+'">'+l+'</span></span>';}).join(''):L.join('<br>');},
 plain:function(src){return String(src).replace(/\*/g,'').replace(/\|/g,' ');},
 /* the live hero h1: three lines, "Early Detection" in the warm gradient, "Peace" in the serif */
 h1:function(o){o=o||{};var h=W.C.hero,L=[esc(h.h1[0]),esc(h.h1[1]).replace(esc(h.gold),'<span class="gold">'+esc(h.gold)+'</span>'),esc(h.h1[2]).replace(esc(h.serif),'<em class="acc">'+esc(h.serif)+'</em>')];
   return o.lines?L.map(function(l,i){return '<span class="ln"><span style="--i:'+((o.i||0)+i)+'">'+l+'</span></span>';}).join(''):L.map(function(l){return '<span style="display:block">'+l+'</span>';}).join('');},
 a:function(o,cls,inner){return '<a href="'+esc(o.h)+'"'+(cls?' class="'+cls+'"':'')+(/^https?:/.test(o.h)&&o.h.indexOf('lucentscan.com')<0?' target="_blank" rel="noopener"':'')+'>'+(inner==null?esc(o.t):inner)+'</a>';},
 btn:function(o,kind,arrow){return H.a(o,'btn btn-'+(kind||'p'),(o.i?H.i(o.i):'')+'<span>'+esc(o.t)+'</span>'+(arrow?H.i('arrow'):''));},
 lnk:function(o){return H.a(o,'lnk','<span>'+esc(o.t)+'</span>'+H.i('arrow'));},
 img:function(o,cls,extra){return '<img src="'+esc(o.src)+'" alt="'+esc(o.alt||'')+'"'+(cls?' class="'+cls+'"':'')+' loading="lazy" decoding="async"'+(extra||'')+'>';},
 L:function(p){return W.L(p);}
};

/* ---------------- frame + layout ---------------- */
var F={t:0,dt:1/60,y:0,vh:innerHeight,vw:innerWidth,m:innerWidth<1024,mx:0,my:0,vy:0};
var subs=[],tracked=[],layoutQ=true;
function sty(el,k,v){var c=el.__s||(el.__s={});if(c[k]!==v){c[k]=v;el.style[k]=v;}}
function clamp(v,a,b){return v<a?a:v>b?b:v;}
function sm(x,a,b){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
function lerp(a,b,t){return a+(b-a)*t;}
function eio(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
function eo(t){return 1-Math.pow(1-t,3);}
var U=W.U={stripAll:stripAll,sty:sty,clamp:clamp,sm:sm,lerp:lerp,eio:eio,eo:eo,F:F,RM:RM};
function relayout(){layoutQ=true;}
function doLayout(){layoutQ=false;F.vh=innerHeight;F.vw=innerWidth;F.m=F.vw<1024;var y=scrollY;
  for(var i=0;i<tracked.length;i++){var r=tracked[i],b=r.el.getBoundingClientRect();r.top=b.top+y;r.h=b.height;r.left=b.left;r.w=b.width;}
  S.order.forEach(function(k){var el=S.roots[k],b=el.getBoundingClientRect();el.__top=b.top+y;el.__h=b.height;});}
addEventListener('resize',relayout);addEventListener('load',relayout);
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(relayout);
if(W.ResizeObserver){var ro=new ResizeObserver(function(){relayout();});ro.observe(D.body);}
addEventListener('mousemove',function(e){F.mx=e.clientX/innerWidth*2-1;F.my=e.clientY/innerHeight*2-1;},{passive:true});

/* ---------------- smooth wheel (desktop) ---------------- */
var sm_on=!RM&&!/[?&]smooth=0/.test(location.search),tgt=scrollY,cur=scrollY,run=false,own=false;
function maxY(){return D.documentElement.scrollHeight-innerHeight;}
if(sm_on){
  addEventListener('wheel',function(e){if(e.ctrlKey||e.defaultPrevented)return;var n=e.target;
    while(n&&n!==D.body){if(n.nodeType===1){var o=getComputedStyle(n).overflowY;if((o==='auto'||o==='scroll')&&n.scrollHeight>n.clientHeight+1)return;}n=n.parentNode;}
    e.preventDefault();var d=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1);
    if(!run){cur=tgt=scrollY;}tgt=clamp(tgt+d,0,maxY());run=true;},{passive:false});
  addEventListener('scroll',function(){if(!own){cur=tgt=scrollY;run=false;}own=false;},{passive:true});
  ['keydown','touchstart','mousedown'].forEach(function(ev){addEventListener(ev,function(){run=false;},{passive:true});});
}
S.scrollTo=function(y){if(!sm_on){scrollTo({top:y,behavior:'smooth'});return;}cur=scrollY;tgt=clamp(y,0,maxY());run=true;};
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var t=D.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();S.scrollTo(t.getBoundingClientRect().top+scrollY-60);});

/* ---------------- backdrop: the page colour flows from one section's tone to the next ---------------- */
var TONE={paper:[242,240,236],stone:[230,226,219],mist:[223,227,232],ink:[20,29,45],deep:[14,21,34]};
var bgx=D.createElement('div');bgx.id='bgx';D.body.insertBefore(bgx,D.body.firstChild);
function backdrop(){var c=F.y+F.vh*0.5,z=F.vh*0.12,L=S.order.map(function(k){return S.roots[k];}).filter(function(el){return el.__h;}),col=null;
  function mix(a,b,k){return [0,1,2].map(function(q){return Math.round(lerp(a[q],b[q],k));});}
  for(var i=0;i<L.length;i++){var el=L[i],a=TONE[el.__tone]||TONE.paper,top=el.__top,bot=top+el.__h;
    if(c>=top&&c<bot){var nx=L[i+1],pv=L[i-1];
      if(nx&&c>bot-z)col=mix(a,TONE[nx.__tone]||a,sm(c,bot-z,bot+z));
      else if(pv&&c<top+z)col=mix(TONE[pv.__tone]||a,a,sm(c,top-z,top+z));
      else col=a;break;}}
  if(col)sty(bgx,'background','rgb('+col.join(',')+')');}

/* ---------------- loop ---------------- */
var last=0;
function tick(now){var t=now/1000,dt=last?Math.min(0.1,Math.max(0.001,t-last)):1/60;last=t;F.t=t;F.dt=dt;
  if(run){var k=1-Math.exp(-dt*8.5);cur+=(tgt-cur)*k;if(Math.abs(tgt-cur)<0.4){cur=tgt;run=false;}own=true;scrollTo(0,cur);}
  if(layoutQ)doLayout();var y=scrollY;F.vy=(y-F.y)/dt;F.y=y;
  for(var i=0;i<subs.length;i++){try{subs[i].fn(F);}catch(err){console.error(err);subs.splice(i--,1);}}
  backdrop();requestAnimationFrame(tick);}

/* ---------------- reveals ---------------- */
/* a fully clipped element never intersects, so data-r="clip" is watched through its parent */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;
  if(t.__rv){t.__rv.forEach(function(x){x.classList.add('in');});t.__rv=null;}if(t.hasAttribute('data-r')&&!t.__rvOnly)t.classList.add('in');io.unobserve(t);});},{rootMargin:'0px 0px -9% 0px',threshold:0.12});

/* ---------------- mounting ---------------- */
var styled={};
function cssFor(k,i,v){var id=k+'-v'+(i+1);if(styled[id]||!v.css)return;styled[id]=1;var s=D.createElement('style');s.id='css-'+id;s.textContent=v.css;D.head.appendChild(s);stripRM(s.sheet);}
function mount(k,i,keep){var root=S.roots[k],L=S.V[k];if(!L||!L.length)return;i=clamp(i|0,0,L.length-1);var v=L[i];
  var before=keep?root.getBoundingClientRect().top:0;
  if(root.__clean)root.__clean.forEach(function(f){try{f();}catch(e){}});root.__clean=[];
  subs=subs.filter(function(s){return s.k!==k;});tracked=tracked.filter(function(r){return r.k!==k;});
  cssFor(k,i,v);root.__tone=v.tone||'paper';
  root.className='sec s-'+k+' '+k+'-v'+(i+1)+' t-'+root.__tone;root.setAttribute('data-v',i+1);
  root.innerHTML=v.html(W.C,H);
  var A={root:root,F:F,U:U,m:function(){return F.m;},RM:RM,
    frame:function(fn){subs.push({k:k,fn:fn});},
    track:function(el){var r={k:k,el:el,top:0,h:0,left:0,w:0};tracked.push(r);layoutQ=true;return r;},
    /* 0 when the element's top meets the viewport bottom, 1 when its bottom meets the viewport top */
    prog:function(r){return clamp((F.y+F.vh-r.top)/(r.h+F.vh),0,1);},
    /* progress through a tall element whose child is position:sticky: 0 at its top, 1 when its end reaches the viewport bottom */
    stick:function(r){return clamp((F.y-r.top)/Math.max(1,r.h-F.vh),0,1);},
    on:function(t,ev,fn,o){t.addEventListener(ev,fn,o);root.__clean.push(function(){t.removeEventListener(ev,fn,o);});},
    after:function(ms,fn){var id=setTimeout(fn,ms);root.__clean.push(function(){clearTimeout(id);});},
    clean:function(fn){root.__clean.push(fn);},relayout:relayout};
  if(v.init){var c=v.init(root,A);if(typeof c==='function')root.__clean.push(c);}
  [].forEach.call(root.querySelectorAll('[data-r]'),function(el){if(RM){el.classList.add('in');return;}
    if(el.getAttribute('data-r')==='clip'){var p=el.parentNode;if(!p.hasAttribute('data-r'))p.__rvOnly=1;(p.__rv=p.__rv||[]).push(el);io.unobserve(p);io.observe(p);}else io.observe(el);});
  S.pick[k]=i;save();relayout();doLayout();
  if(keep){var after=root.getBoundingClientRect().top;if(Math.abs(after-before)>1){var ny=scrollY+(after-before);cur=tgt=ny;run=false;own=true;scrollTo(0,ny);}}
  if(S.ui)S.ui.sync();}
S.mount=mount;

/* ---------------- choices: URL ?o=hero-2.services-4 , remembered locally ---------------- */
function save(){var s=S.order.map(function(k){return k+'-'+((S.pick[k]||0)+1);}).join('.');
  try{localStorage.setItem('lucent-story',s);}catch(e){}
  var u=new URL(location.href);u.searchParams.set('o',s);history.replaceState(null,'',u);}
function load(){var s=new URLSearchParams(location.search).get('o');if(!s){try{s=localStorage.getItem('lucent-story');}catch(e){}}
  var o={};(s||'').split('.').forEach(function(p){var m=p.match(/^([a-z]+)-(\d+)$/);if(m)o[m[1]]=+m[2]-1;});return o;}

/* ---------------- preview switcher ---------------- */
function ui(){var sw=D.createElement('div');sw.id='sw';sw.setAttribute('role','toolbar');sw.setAttribute('aria-label','Section options (preview only)');
  sw.innerHTML='<div class="sw-m" role="menu"></div><button class="sw-s" type="button" aria-haspopup="menu"><small>Section</small><b></b><svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg></button><div class="sw-n"></div><span class="sw-t"></span>';
  D.body.appendChild(sw);var menu=sw.querySelector('.sw-m'),sb=sw.querySelector('.sw-s b'),nums=sw.querySelector('.sw-n'),nm=sw.querySelector('.sw-t'),cur=null,lock=null,lockT=0;
  function render(){var k=lock||cur;if(!k)return;var L=S.V[k]||[],p=S.pick[k]||0;sb.textContent=S.names[k]||k;
    nums.innerHTML=L.map(function(v,i){return '<button type="button" data-i="'+i+'" class="'+(i===p?'on':'')+'" title="'+esc(v.n)+'" aria-pressed="'+(i===p)+'">'+(i+1)+'</button>';}).join('');
    nm.textContent=L[p]?L[p].n:'';
    menu.innerHTML='<div class="sw-h">Jump to a section</div>'+S.order.map(function(q){return '<button type="button" data-k="'+q+'" class="'+(q===k?'cur':'')+'">'+esc(S.names[q]||q)+'<span>'+(S.V[q]?'Option '+((S.pick[q]||0)+1)+' of '+S.V[q].length:'')+'</span></button>';}).join('');}
  nums.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=lock||cur;lock=k;lockT=F.t+1.2;mount(k,+b.dataset.i,true);render();});
  sw.querySelector('.sw-s').addEventListener('click',function(){sw.classList.toggle('open');});
  menu.addEventListener('click',function(e){var b=e.target.closest('button[data-k]');if(!b)return;sw.classList.remove('open');var k=b.dataset.k,el=S.roots[k];lock=k;lockT=F.t+2.2;render();
    S.scrollTo(k==='header'?0:el.getBoundingClientRect().top+scrollY-(k==='hero'?0:40));});
  D.addEventListener('click',function(e){if(!sw.contains(e.target))sw.classList.remove('open');});
  addEventListener('keydown',function(e){if(e.target.closest&&e.target.closest('input,textarea,select'))return;var n=+e.key;var k=lock||cur;if(n>=1&&n<=9&&k&&S.V[k]&&S.V[k][n-1]){mount(k,n-1,true);render();}});
  subs.push({k:'__ui',fn:function(){if(lock&&F.t>lockT&&!sw.matches(':hover'))lock=null;var c=F.y+F.vh*0.5,f=null;
    S.order.forEach(function(k){var el=S.roots[k];if(k!=='header'&&el.__h&&c>=el.__top&&c<el.__top+el.__h)f=k;});if(F.y<8)f='hero';
    if(f&&f!==cur){cur=f;if(!lock)render();}}});
  S.ui={sync:render};cur='hero';render();}

/* ---------------- boot ---------------- */
S.boot=function(){stripAll();var picks=load();
  [].forEach.call(D.querySelectorAll('.sec[data-sec]'),function(el){var k=el.dataset.sec;S.order.push(k);S.roots[k]=el;S.names[k]=el.dataset.name||k;});
  var mb=D.createElement('nav');mb.className='mbar';mb.setAttribute('aria-label','Quick actions');
  mb.innerHTML='<a href="'+W.C.tel+'">'+H.i('phone')+W.C.mbar.call+'</a><a href="'+esc(W.C.book.h)+'">'+W.C.mbar.book+'</a>';D.body.appendChild(mb);
  S.order.forEach(function(k){mount(k,picks[k]||0,false);});
  if(!/[?&]ui=0/.test(location.search))ui();
  requestAnimationFrame(tick);};
})();
