/* ============ HEADER: 6 options ============
   Every option carries the live header: logo, the eight nav items with their dropdowns (Services as a mega menu),
   the phone number and Book Appointment, and a mobile menu. The header reads the tone of whatever is beneath it
   and switches between its dark and light treatments, so the logo and links always stay legible. */
(function(){
var LOGO=null,LOGOP=null;
function logoSvg(){if(!LOGOP)LOGOP=fetch(C.logo).then(function(r){return r.text();}).then(function(t){LOGO=t.replace(/<\?xml[^>]*>/,'').replace(/id="_x31_"/,'');return LOGO;}).catch(function(){return null;});return LOGOP;}
function fillLogo(root){[].forEach.call(root.querySelectorAll('.lg'),function(a){if(LOGO){a.innerHTML=LOGO;return;}logoSvg().then(function(t){if(t&&a.isConnected)a.innerHTML=t;});});}
function lg(C,H){return '<a class="lg" href="'+H.esc(C.home)+'" aria-label="'+H.esc(C.logoAlt)+'"><img src="'+H.esc(C.logo)+'" alt="'+H.esc(C.logoAlt)+'"></a>';}
function link(l,H){return '<a href="'+H.esc(H.L(l[1]))+'">'+H.esc(l[0])+'</a>';}
function dd(n,H){
  if(n.mega)return '<div class="dd mega"><div class="ddp">'+n.mega.map(function(g){return '<div class="col"><a class="ct" href="'+H.esc(g.h)+'">'+H.esc(g.t)+'</a>'+g.l.map(function(l){return link(l,H);}).join('')+'</div>';}).join('')+'</div></div>';
  if(n.l)return '<div class="dd'+(n.r?' r':'')+'"><div class="ddp">'+n.l.map(function(l){return link(l,H);}).join('')+'</div></div>';return '';}
function items(list,H){return list.map(function(n){var has=n.mega||n.l,lab=H.esc(n.t)+(has?H.i('chev'):'');
  return '<li class="hi'+(has?' has':'')+'">'+(n.h?'<a class="ht'+(n.cur?' cur':'')+'" href="'+H.esc(n.h)+'"'+(n.cur?' aria-current="page"':'')+'>'+lab+'</a>':'<button class="ht" type="button" aria-haspopup="true">'+lab+'</button>')+dd(n,H)+'</li>';}).join('');}
function nav(C,H,list){return '<nav class="hn" aria-label="Main"><ul>'+items(list||C.nav,H)+'</ul></nav>';}
function phone(C,H,cls){return '<a class="hp'+(cls?' '+cls:'')+'" href="'+C.tel+'">'+H.i('phone')+'<span>'+H.esc(C.phone)+'</span></a>';}
function book(C,H,k){return H.btn(C.book,k||'p');}
function burger(){return '<button class="mb" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>';}
/* the mobile / overlay menu: every group, every link */
function sheet(C,H,big){
  var g=C.nav.map(function(n,i){var kids=n.mega?n.mega.map(function(m){return '<a class="sg" href="'+H.esc(m.h)+'">'+H.esc(m.t)+'</a>'+m.l.map(function(l){return link(l,H);}).join('');}).join(''):n.l?n.l.map(function(l){return link(l,H);}).join(''):'';
    if(!kids)return '<div class="mi" style="--i:'+i+'"><a class="mt" href="'+H.esc(n.h)+'">'+H.esc(n.t)+'</a></div>';
    return '<details class="mi" style="--i:'+i+'"><summary class="mt">'+H.esc(n.t)+H.i('plus')+'</summary><div class="ml">'+(n.h?'<a class="sg" href="'+H.esc(n.h)+'">'+H.esc(n.t)+'</a>':'')+kids+'</div></details>';}).join('');
  return '<div class="ms'+(big?' big':'')+'" role="dialog" aria-modal="true" aria-label="Menu"><div class="msi wrap"><div class="mg">'+g+'</div><div class="mf">'+phone(C,H)+book(C,H)+'</div></div></div>';}
/* tone under the header: dark or light */
function under(y){var ks=S.order;for(var i=0;i<ks.length;i++){var k=ks[i],el=S.roots[k];if(k==='header'||!el.__h)continue;if(y>=el.__top&&y<el.__top+el.__h){if(el.__hdr)return el.__hdr;return (el.__tone==='ink'||el.__tone==='deep')?'dark':'light';}}return 'light';}
function run(root,A,o){o=o||{};var bar=root.querySelector('.hb'),last=0,acc=0,dark=null,sc=null,hid=false,mb=root.querySelector('.mb');
  fillLogo(root);
  A.frame(function(F){var y=F.y,d=under(y+(o.probe||34))==='dark';
    if(d!==dark){dark=d;root.classList.toggle('on-dark',d);root.classList.toggle('on-light',!d);}
    var s=y>(o.solid||24);if(s!==sc){sc=s;root.classList.toggle('scrolled',s);}
    if(o.hide&&!root.classList.contains('open')){var dy=y-last;acc=(dy>0)===(acc>0)?acc+dy:dy;
      if(!hid&&y>320&&acc>60){hid=true;root.classList.add('hid');}else if(hid&&(acc<-30||y<200)){hid=false;root.classList.remove('hid');}}
    last=y;});
  function close(){root.classList.remove('open');if(mb){mb.setAttribute('aria-expanded','false');mb.setAttribute('aria-label','Open menu');}document.documentElement.style.overflow='';}
  if(mb)A.on(mb,'click',function(){var op=!root.classList.contains('open');if(!op){close();return;}root.classList.add('open');mb.setAttribute('aria-expanded','true');mb.setAttribute('aria-label','Close menu');document.documentElement.style.overflow='hidden';});
  A.on(document,'keydown',function(e){if(e.key==='Escape')close();});
  A.clean(close);
  /* dropdown buttons (items without their own page) toggle on click for touch and keyboard users */
  [].forEach.call(root.querySelectorAll('button.ht'),function(b){A.on(b,'click',function(){var li=b.parentNode,on=!li.classList.contains('op');[].forEach.call(root.querySelectorAll('.hi.op'),function(x){x.classList.remove('op');});li.classList.toggle('op',on);b.setAttribute('aria-expanded',on);});});
  A.on(document,'click',function(e){if(!root.contains(e.target))[].forEach.call(root.querySelectorAll('.hi.op'),function(x){x.classList.remove('op');});});
}
/* ---------- shared header CSS (dropdowns, mobile sheet, logo recolouring) ---------- */
var base=document.createElement('style');base.textContent=`
.s-header{position:relative;height:0;z-index:70}
.s-header .hb{position:fixed;left:0;right:0;top:0;z-index:70;color:var(--on);transition:transform .7s var(--ease),background-color .5s,color .4s,box-shadow .5s,border-color .5s,top .6s var(--ease),max-width .7s var(--ease),padding .6s var(--ease)}
.s-header.on-light .hb{color:var(--text)}
.s-header .row{display:flex;align-items:center;gap:20px;height:var(--hh)}
.s-header .lg{display:block;height:38px;flex:none;line-height:0}
.s-header .lg img,.s-header .lg svg{height:100%;width:auto;display:block}
.s-header .lg stop{transition:stop-color .4s}
.s-header.on-light .lg .st4{fill:#1F2B40}
.s-header.on-light .lg stop:nth-child(1),.s-header.on-light .lg stop:nth-child(2){stop-color:#1F2B40}
.s-header.on-light .lg stop:nth-child(3){stop-color:#4C6488}
.s-header.on-light .lg img{filter:brightness(.25)}
.s-header .hn ul{display:flex;align-items:center;gap:0;list-style:none;margin:0;padding:0}
.s-header .hi{position:relative}
.s-header .ht{display:inline-flex;align-items:center;gap:4px;height:38px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:inherit;font:500 14px/1 var(--fb);letter-spacing:-.005em;cursor:pointer;opacity:.82;white-space:nowrap;transition:opacity .25s,background-color .25s}
.s-header .ht.cur{opacity:1}
.s-header .ht .ic{width:13px;height:13px;stroke-width:2;opacity:.6;transition:transform .35s var(--ease)}
.s-header .hi:hover>.ht,.s-header .hi:focus-within>.ht,.s-header .hi.op>.ht{opacity:1;background:color-mix(in srgb,currentColor 9%,transparent)}
.s-header .hi:hover>.ht .ic,.s-header .hi.op>.ht .ic{transform:rotate(180deg)}
.s-header .dd{position:absolute;top:100%;left:-6px;padding-top:12px;opacity:0;visibility:hidden;transform:translate3d(0,8px,0);transition:opacity .3s var(--ease),transform .45s var(--ease),visibility 0s .3s;z-index:2}
.s-header .dd.r{left:auto;right:-6px}
.s-header .hi:hover>.dd,.s-header .hi:focus-within>.dd,.s-header .hi.op>.dd{opacity:1;visibility:visible;transform:none;transition-delay:0s}
.s-header .ddp{min-width:250px;padding:8px;border-radius:18px;background:#FBFAF8;color:#141D2D;box-shadow:0 0 0 1px rgba(20,29,45,.06),0 30px 60px -24px rgba(14,21,34,.35),0 8px 20px -12px rgba(14,21,34,.2)}
.s-header .ddp a{display:block;padding:10px 14px;border-radius:11px;font:500 14px/1.3 var(--fb);color:#2A3549;transition:background-color .2s,color .2s}
.s-header .ddp a:hover{background:#EFECE6;color:#141D2D}
.s-header .mega .ddp{display:grid;grid-template-columns:repeat(5,minmax(150px,1fr));gap:4px;width:min(940px,calc(100vw - 80px));padding:14px}
.s-header .mega .col{display:flex;flex-direction:column}
.s-header .mega .ct{font-weight:600;color:var(--acc-ink);font-size:12px;letter-spacing:.14em;text-transform:uppercase;padding-bottom:12px}
.s-header .hp{display:inline-flex;align-items:center;gap:8px;font:600 14px/1 var(--fb);white-space:nowrap;opacity:.9;transition:opacity .2s}
.s-header .hp:hover{opacity:1}
.s-header .hp .ic{width:16px;height:16px}
.s-header .btn{min-height:42px;padding:0 20px;font-size:14px;white-space:nowrap;flex:none}
.s-header .mb{display:none;position:relative;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 22%,transparent);background:transparent;cursor:pointer;flex:none}
.s-header .mb span{position:absolute;left:13px;right:13px;height:1.5px;background:currentColor;border-radius:2px;transition:transform .5s var(--ease),top .5s var(--ease)}
.s-header .mb span:first-child{top:17px}.s-header .mb span:last-child{top:25px}
.s-header.open .mb span:first-child{top:21px;transform:rotate(45deg)}.s-header.open .mb span:last-child{top:21px;transform:rotate(-45deg)}
.s-header .ms{position:fixed;inset:0;z-index:60;background:#141D2D;color:var(--on);overflow:auto;opacity:0;visibility:hidden;transition:opacity .5s var(--ease),visibility 0s .5s;padding:calc(var(--hh) + 24px) 0 120px}
.s-header.open .ms{opacity:1;visibility:visible;transition-delay:0s}
.s-header.open .hb{color:var(--on)}
.s-header.open .lg .st4{fill:#c7d2e0}.s-header.open .lg stop:nth-child(1),.s-header.open .lg stop:nth-child(2){stop-color:#c7d2e0}.s-header.open .lg stop:nth-child(3){stop-color:#5f7799}
.s-header .mi{border-bottom:1px solid var(--on-line);opacity:0;transform:translate3d(0,16px,0);transition:opacity .6s var(--ease),transform .8s var(--ease);transition-delay:calc(var(--i)*45ms + 100ms)}
.s-header.open .mi{opacity:1;transform:none}
.s-header .mt{display:flex;justify-content:space-between;align-items:center;padding:18px 0;font:600 22px/1.2 var(--fd);letter-spacing:-.02em;cursor:pointer;list-style:none}
.s-header .mt::-webkit-details-marker{display:none}
.s-header .mt .ic{width:18px;height:18px;opacity:.6;transition:transform .4s var(--ease)}
.s-header details[open] .mt .ic{transform:rotate(45deg)}
.s-header .ml{display:grid;padding:0 0 16px}
.s-header .ml a{padding:9px 0;color:var(--on-muted);font-size:16px}
.s-header .ml a:hover{color:var(--on)}
.s-header .ml .sg{color:var(--acc-soft);font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;padding-top:16px}
.s-header .mf{display:flex;flex-wrap:wrap;gap:14px 24px;align-items:center;margin-top:32px}
.s-header .mf .hp{font-size:16px}
@media (max-width:1279px){.s-header .hn,.s-header .row>.hp,.s-header .row>.btn{display:none!important}.s-header .mb{display:block}.s-header .row{justify-content:space-between}}
@media (min-width:1280px){.s-header .ms:not(.big){display:none}}
@media (max-width:1599px) and (min-width:1280px){.s-header .ht{padding:0 8px;font-size:13.5px}.s-header .row{gap:12px}.s-header .hp span{display:none}.s-header .hp{width:40px;height:40px;justify-content:center;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 22%,transparent)}}
@media (max-width:1359px) and (min-width:1280px){.s-header .ht{padding:0 6px;font-size:13px}.s-header .ht .ic{display:none}}
`;document.head.appendChild(base);

S.add('header',[
/* 1 */{n:'Live header, refined',css:`
.header-v1 .hb{border-bottom:1px solid transparent}
.header-v1.scrolled .hb{background:rgba(20,29,45,.78);backdrop-filter:saturate(1.4) blur(18px);-webkit-backdrop-filter:saturate(1.4) blur(18px);border-color:rgba(242,240,236,.08)}
.header-v1.scrolled.on-light .hb{background:rgba(242,240,236,.82);border-color:rgba(20,29,45,.08)}
.header-v1 .hn{margin-left:auto}
.header-v1 .row>.hp{margin-left:8px}
`,html:function(C,H){return '<header class="hb"><div class="wrap row">'+lg(C,H)+nav(C,H)+phone(C,H)+book(C,H)+burger()+'</div></header>'+sheet(C,H);},
 init:function(root,A){run(root,A,{solid:20});}},

/* 2 */{n:'Quiet bar, hides as you read',css:`
.header-v2 .hb{border-bottom:1px solid rgba(242,240,236,.1)}
.header-v2.on-light .hb{border-color:rgba(20,29,45,.1)}
.header-v2.scrolled .hb{background:#141D2D}
.header-v2.scrolled.on-light .hb{background:#F2F0EC}
.header-v2.hid .hb{transform:translate3d(0,-105%,0)}
.header-v2 .row{height:76px}
.header-v2 .hn{margin:0 auto}
.header-v2 .ht{font-size:14px}
.header-v2 .ht::after{content:"";position:absolute;left:10px;right:10px;bottom:6px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .45s var(--ease)}
.header-v2 .ht{position:relative;background:transparent!important}
.header-v2 .hi:hover>.ht::after,.header-v2 .ht.cur::after{transform:scaleX(1)}
.header-v2 .hp{padding-right:4px}
`,html:function(C,H){return '<header class="hb"><div class="wrap row">'+lg(C,H)+nav(C,H)+phone(C,H)+book(C,H,'p')+burger()+'</div></header>'+sheet(C,H);},
 init:function(root,A){run(root,A,{hide:1,solid:30});}},

/* 3 */{n:'Floating capsule',css:`
.header-v3 .hb{top:14px;left:50%;right:auto;width:calc(100% - 28px);max-width:1400px;transform:translate3d(-50%,0,0);border-radius:999px;background:rgba(20,29,45,.55);backdrop-filter:saturate(1.4) blur(20px);-webkit-backdrop-filter:saturate(1.4) blur(20px);box-shadow:0 0 0 1px rgba(242,240,236,.1),0 20px 40px -24px rgba(0,0,0,.5)}
.header-v3.on-light .hb{background:rgba(251,250,248,.78);box-shadow:0 0 0 1px rgba(20,29,45,.08),0 20px 40px -26px rgba(14,21,34,.35)}
.header-v3.scrolled .hb{top:10px;max-width:1260px}
.header-v3 .row{height:60px;padding:0 10px 0 22px;max-width:none;gap:10px}
.header-v3 .lg{height:32px}
.header-v3 .hn{margin-left:auto}
.header-v3 .btn{min-height:42px}
.header-v3 .ms{border-radius:0}
.header-v3.open .hb{background:rgba(20,29,45,.9)}
@media (max-width:1279px){.header-v3 .hb{top:10px;width:calc(100% - 20px)}.header-v3 .row{padding:0 8px 0 18px}}
`,html:function(C,H){return '<header class="hb"><div class="row">'+lg(C,H)+nav(C,H)+phone(C,H)+book(C,H)+burger()+'</div></header>'+sheet(C,H);},
 init:function(root,A){run(root,A,{probe:44,solid:30});}},

/* 4 */{n:'Two-tier with visit line',css:`
.header-v4 .ut{height:38px;overflow:hidden;border-bottom:1px solid rgba(242,240,236,.1);font:500 12.5px/1 var(--fb);transition:height .6s var(--ease),opacity .4s,border-color .4s}
.header-v4.on-light .ut{border-color:rgba(20,29,45,.1)}
.header-v4 .ut .wrap{display:flex;align-items:center;gap:28px;height:38px;opacity:.75}
.header-v4 .ut a{display:inline-flex;align-items:center;gap:8px}
.header-v4 .ut .ic{width:14px;height:14px}
.header-v4 .ut .hr{margin-left:auto;display:inline-flex;gap:8px}
.header-v4.scrolled .ut{height:0;opacity:0}
.header-v4.scrolled .hb{background:rgba(20,29,45,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.header-v4.scrolled.on-light .hb{background:rgba(242,240,236,.9);box-shadow:0 1px 0 rgba(20,29,45,.08)}
.header-v4 .hn{margin-left:28px}
.header-v4 .row>.btn{margin-left:auto}
.header-v4 .row{height:72px}
@media (max-width:760px){.header-v4 .ut .ad{display:none}}
`,html:function(C,H){var h=C.foot.hours[0];return '<header class="hb"><div class="ut"><div class="wrap"><a class="ad" href="'+H.esc(C.map)+'" target="_blank" rel="noopener">'+H.i('pin')+H.esc(C.addr)+'</a><a href="'+C.tel+'">'+H.i('phone')+H.esc(C.phone)+'</a><span class="hr">'+H.i('clock')+H.esc(h[0]+' '+h[1])+'</span></div></div>'+
  '<div class="wrap row">'+lg(C,H)+nav(C,H)+book(C,H)+burger()+'</div></header>'+sheet(C,H);},
 init:function(root,A){run(root,A,{probe:60,solid:24});}},

/* 5 */{n:'Minimal with full-screen menu',css:`
.header-v5 .row{height:84px}
.header-v5 .hn{display:none!important}
.header-v5 .row>.hp{margin-left:auto}
.header-v5 .mb{display:block}
.header-v5 .row>.btn{display:inline-flex}
.header-v5.scrolled .row{height:68px}
.header-v5.scrolled .hb{background:rgba(20,29,45,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
.header-v5.scrolled.on-light .hb{background:rgba(242,240,236,.8)}
.header-v5 .row{transition:height .6s var(--ease)}
.header-v5 .ms.big{background:#141D2D}
.header-v5 .ms.big .mg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 48px;padding-top:28px}
.header-v5 .ms.big .mi{border:0;border-top:1px solid var(--on-line)}
.header-v5 .ms.big .mt{font-size:clamp(22px,2.2vw,30px);pointer-events:none;padding:22px 0 10px}
.header-v5 .ms.big .mt .ic{display:none}
.header-v5 .ms.big details:not([open]) .ml{display:grid}
.header-v5 .ms.big .ml a{font-size:15px;padding:6px 0}
@media (max-width:1279px){.header-v5 .ms.big .mg{grid-template-columns:1fr;gap:0}.header-v5 .ms.big .mt{pointer-events:auto;padding:18px 0}.header-v5 .ms.big .mt .ic{display:block}.header-v5 .row>.btn{display:none}}
@media (max-width:1279px) and (min-width:600px){.header-v5 .row>.hp{display:inline-flex!important}}
`,html:function(C,H){return '<header class="hb"><div class="wrap row">'+lg(C,H)+phone(C,H)+book(C,H)+burger()+'</div></header>'+sheet(C,H,1);},
 init:function(root,A){run(root,A,{solid:30});
   /* on wide screens every group is shown open in the overlay */
   var mq=matchMedia('(min-width:1280px)');function sync(){[].forEach.call(root.querySelectorAll('.ms details'),function(d){d.open=mq.matches;});}sync();A.on(mq,'change',sync);}},

/* 6 */{n:'Centred logo, split navigation',css:`
.header-v6 .row{display:grid;grid-template-columns:1fr auto 1fr;height:80px}
.header-v6 .hn.l{justify-self:start}
.header-v6 .hn.r{justify-self:end;display:flex;align-items:center;gap:6px}
.header-v6 .lg{height:42px;justify-self:center}
.header-v6 .hn.r .hp{margin:0 6px 0 4px}
.header-v6 .hn.r .hp span{display:none}
.header-v6 .hn.r .hp{width:40px;height:40px;justify-content:center;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 24%,transparent)}
.header-v6.scrolled .row{height:66px}.header-v6 .row{transition:height .6s var(--ease)}
.header-v6.scrolled .lg{height:34px}.header-v6 .lg{transition:height .6s var(--ease)}
.header-v6.scrolled .hb{background:rgba(20,29,45,.8);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.header-v6.scrolled.on-light .hb{background:rgba(242,240,236,.86);box-shadow:0 1px 0 rgba(20,29,45,.07)}
@media (max-width:1279px){.header-v6 .row{display:flex}.header-v6 .lg{justify-self:auto}}
`,html:function(C,H){var L=C.nav.slice(0,5),R=C.nav.slice(5);
  return '<header class="hb"><div class="wrap row"><nav class="hn l" aria-label="Main"><ul>'+items(L,H)+'</ul></nav>'+lg(C,H)+'<div class="hn r"><nav aria-label="More"><ul>'+items(R,H)+'</ul></nav>'+phone(C,H)+book(C,H)+'</div>'+burger()+'</div></header>'+sheet(C,H);},
 init:function(root,A){run(root,A,{solid:24});}}
]);
})();
