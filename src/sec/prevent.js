/* Lucent Prevent: "See the full picture of your health." The emotional peak of the story.
   Every option carries: eyebrow, headline, paragraph, both buttons, the four stats, the prevent-suite photo, the "No radiation" note. */
(function(){
var E=function(s){return H.esc(s);};
function eb(P,i){return '<span class="eb" data-r="fade"'+(i?' style="--i:'+i+'"':'')+'>'+E(P.eyebrow)+'</span>';}
function h2(P,i){return '<h2 class="h2" data-r="line">'+H.h(P.h,{lines:1,i:i||1})+'</h2>';}
function lead(P,i){return '<p class="lead" data-r style="--i:'+(i||3)+'">'+E(P.p)+'</p>';}
function btns(P,i){return '<div class="bt" data-r style="--i:'+(i||4)+'">'+H.btn(P.cta1,'p',1)+H.btn(P.cta2,'g',1)+'</div>';}
function pic(P,cls){return H.img(P.img,cls,' width="1200" height="900"');}
function note(P,cls,extra){return '<div class="'+cls+'"'+(extra||'')+'><p class="nt">'+E(P.note.t)+'</p><p class="np">'+E(P.note.p)+'</p></div>';}
function stats(P,cls,cell,extra){return '<div class="'+cls+'"'+(extra||'')+'>'+P.stats.map(function(s,i){return cell(s,i);}).join('')+'</div>';}
function nn(i){return (i<9?'0':'')+(i+1);}
var BTN_M='@media(max-width:600px){.KEY .bt .btn{flex:1 1 100%}}';
function bm(k){return BTN_M.replace('KEY',k);}

S.add('prevent',[

/* ---------------- 1. Live, refined ---------------- */
{n:'Refined split',tone:'paper',
css:`
.prevent-v1 [data-r]:not([data-r=clip]).in{clip-path:none}
.prevent-v1{padding:clamp(72px,9vw,140px) 0}
.prevent-v1 .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(48px,6.5vw,112px);align-items:center}
.prevent-v1 .cp{max-width:580px}
.prevent-v1 .h2{margin-top:22px}
.prevent-v1 .lead{margin-top:24px;max-width:520px}
.prevent-v1 .bt{display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}
.prevent-v1 .st{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:52px;padding-top:28px;border-top:1px solid var(--line)}
.prevent-v1 .st b{display:block;font:600 clamp(26px,2.3vw,34px)/1 var(--fd);letter-spacing:-.03em;white-space:nowrap}
.prevent-v1 .st span{display:block;margin-top:12px;font:600 11px/1.3 var(--fb);letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.prevent-v1 .vis{position:relative;margin-right:22px}
.prevent-v1 .fw{position:relative}
.prevent-v1 .bk{position:absolute;inset:0;border-radius:30px;background:var(--stone);transform:translate3d(20px,20px,0);transition:transform 1.1s var(--ease)}
.prevent-v1 .vis:hover .bk{transform:translate3d(28px,28px,0)}
.prevent-v1 .fr{position:relative;aspect-ratio:4/3;border-radius:30px;overflow:hidden;background:var(--stone);box-shadow:0 50px 90px -50px rgba(20,29,45,.45)}
.prevent-v1 .fr img{position:absolute;left:0;top:-5%;width:100%;height:110%;object-fit:cover;will-change:transform;transition:scale 1.4s var(--ease)}
.prevent-v1 .vis:hover .fr img{scale:1.025}
.prevent-v1 .nc{position:absolute;left:-44px;bottom:-34px;width:272px;padding:20px 22px;border-radius:20px;background:var(--card);box-shadow:0 30px 60px -28px rgba(20,29,45,.35),0 0 0 1px var(--line)}
.prevent-v1 .nt{display:flex;align-items:center;gap:10px;font:600 11px/1 var(--fb);letter-spacing:.18em;text-transform:uppercase}
.prevent-v1 .nt::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--acc)}
.prevent-v1 .np{margin-top:10px;font-size:14px;line-height:1.55;color:var(--muted)}
@media(max-width:1023px){.prevent-v1 .g{grid-template-columns:1fr;gap:56px}.prevent-v1 .vis{margin-right:20px}.prevent-v1 .nc{position:relative;left:auto;bottom:auto;width:auto;max-width:420px;margin:-44px 0 0 18px}}
@media(max-width:600px){.prevent-v1 .st{grid-template-columns:1fr 1fr;row-gap:28px}}
`+bm('prevent-v1'),
html:function(C){var P=C.prevent;return '<div class="wrap g">'+
  '<div class="cp">'+eb(P)+h2(P)+lead(P)+btns(P)+
   stats(P,'st',function(s,i){return '<div data-r style="--i:'+(5+i)+'"><b>'+E(s.v)+'</b><span>'+E(s.k)+'</span></div>';})+'</div>'+
  '<div class="vis" data-r="scale" style="--i:2"><div class="fw"><div class="bk"></div><div class="fr">'+pic(P)+'</div></div>'+
   note(P,'nc',' data-r style="--i:6"')+'</div></div>';},
init:function(root,A){if(A.RM)return;var fr=root.querySelector('.fr'),im=fr.querySelector('img'),r=A.track(fr);
  A.frame(function(){var p=A.prog(r);U.sty(im,'transform','translate3d(0,'+((0.5-p)*7).toFixed(2)+'%,0)');});}
},

/* ---------------- 2. Skylight opening ---------------- */
{n:'Skylight opening',tone:'paper',
css:`
.prevent-v2 [data-r]:not([data-r=clip]).in{clip-path:none}
.prevent-v2{padding-top:clamp(72px,9vw,140px)}
.prevent-v2 .hd{display:flex;flex-direction:column;align-items:center;text-align:center}
.prevent-v2 .h2{margin-top:22px}
.prevent-v2 .lead{margin-top:22px;max-width:600px}
.prevent-v2 .bt{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:32px}
.prevent-v2 .pin{position:relative;height:250vh;margin-top:clamp(36px,4.5vw,64px)}
.prevent-v2 .stage{position:sticky;top:0;height:100vh;overflow:hidden}
.prevent-v2 .win{position:absolute;inset:0;clip-path:inset(13% 21% 13% 21% round 36px);will-change:clip-path;background:var(--stone)}
.prevent-v2 .win img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:34% 26%;transform:scale(1.3);will-change:transform}
.prevent-v2 .sc{position:absolute;inset:0;background:linear-gradient(to top,rgba(14,21,34,.42),rgba(14,21,34,0) 42%);opacity:0}
.prevent-v2 .ov{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding-bottom:clamp(28px,7vh,72px)}
.prevent-v2 .gl{background:rgba(244,242,238,.84);-webkit-backdrop-filter:blur(20px) saturate(1.15);backdrop-filter:blur(20px) saturate(1.15);box-shadow:0 30px 60px -30px rgba(14,21,34,.45),inset 0 0 0 1px rgba(255,255,255,.55);color:var(--text)}
.prevent-v2 .nc{max-width:330px;padding:20px 22px;border-radius:20px;opacity:0}
.prevent-v2 .nt{display:flex;align-items:center;gap:10px;font:600 11px/1 var(--fb);letter-spacing:.18em;text-transform:uppercase}
.prevent-v2 .nt::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--acc)}
.prevent-v2 .np{margin-top:10px;font-size:14px;line-height:1.55;color:var(--muted)}
.prevent-v2 .st{display:flex;border-radius:22px;padding:22px 6px;opacity:0}
.prevent-v2 .st div{padding:0 clamp(18px,2.2vw,34px)}
.prevent-v2 .st div+div{border-left:1px solid var(--line)}
.prevent-v2 .st b{display:block;font:600 clamp(26px,2.3vw,34px)/1 var(--fd);letter-spacing:-.03em;white-space:nowrap}
.prevent-v2 .st span{display:block;margin-top:10px;font:600 11px/1.3 var(--fb);letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
@media(max-width:1023px){
 .prevent-v2 .pin{height:auto}
 .prevent-v2 .stage{position:relative;height:auto;overflow:visible}
 .prevent-v2 .win{position:relative;aspect-ratio:4/5;clip-path:inset(4% 6% 4% 6% round 28px)}
 .prevent-v2 .win img{transform:none}
 .prevent-v2 .ov{position:relative;flex-direction:column-reverse;align-items:stretch;gap:14px;margin-top:-56px;padding-bottom:clamp(72px,9vw,140px)}
 .prevent-v2 .st{display:grid;grid-template-columns:1fr 1fr;padding:6px 0;opacity:1}
 .prevent-v2 .st div{padding:18px 20px}
 .prevent-v2 .st div+div{border-left:0}
 .prevent-v2 .st div:nth-child(even){border-left:1px solid var(--line)}
 .prevent-v2 .st div:nth-child(n+3){border-top:1px solid var(--line)}
 .prevent-v2 .nc{max-width:none;opacity:1}
}
@media(prefers-reduced-motion:reduce){.prevent-v2 .pin{height:auto}.prevent-v2 .stage{position:relative}.prevent-v2 .win{clip-path:none}.prevent-v2 .win img{transform:none}.prevent-v2 .sc,.prevent-v2 .st,.prevent-v2 .nc{opacity:1}}
`+bm('prevent-v2'),
html:function(C){var P=C.prevent;return '<div class="wrap hd">'+eb(P)+h2(P)+lead(P)+btns(P)+'</div>'+
  '<div class="pin"><div class="stage">'+
   '<div class="win">'+pic(P)+'<div class="sc"></div></div>'+
   '<div class="wrap ov">'+note(P,'nc gl')+
    stats(P,'st gl',function(s){return '<div><b>'+E(s.v)+'</b><span>'+E(s.k)+'</span></div>';})+'</div>'+
  '</div></div>';},
init:function(root,A){if(A.RM)return;
  var pin=root.querySelector('.pin'),win=root.querySelector('.win'),im=win.querySelector('img'),sc=root.querySelector('.sc'),
      st=root.querySelector('.st'),nc=root.querySelector('.nc'),rp=A.track(pin),rw=A.track(win),wasM=null;
  A.frame(function(F){
    if(F.m){
      if(wasM!==true){wasM=true;U.sty(im,'transform','none');U.sty(sc,'opacity','0');U.sty(st,'opacity','');U.sty(st,'transform','');U.sty(nc,'opacity','');U.sty(nc,'transform','');}
      var q=U.sm(A.prog(rw),0.04,0.42);
      U.sty(win,'clipPath','inset('+(4*(1-q)).toFixed(2)+'% '+(6*(1-q)).toFixed(2)+'% '+(4*(1-q)).toFixed(2)+'% '+(6*(1-q)).toFixed(2)+'% round '+(28*(1-q)).toFixed(1)+'px)');
      return;}
    wasM=false;
    var e=A.stick(rp),k=U.eio(U.clamp(e/0.62,0,1)),
        t=(13*(1-k)).toFixed(3),l=(21*(1-k)).toFixed(3),rr=(36*(1-k)).toFixed(2);
    U.sty(win,'clipPath','inset('+t+'% '+l+'% '+t+'% '+l+'% round '+rr+'px)');
    U.sty(im,'transform','scale('+(1.3-0.3*k).toFixed(4)+')');
    U.sty(sc,'opacity',U.sm(e,0.42,0.7).toFixed(3));
    var a=U.sm(e,0.56,0.8),b=U.sm(e,0.62,0.86);
    U.sty(st,'opacity',a.toFixed(3));U.sty(st,'transform','translate3d(0,'+((1-a)*28).toFixed(1)+'px,0)');
    U.sty(nc,'opacity',b.toFixed(3));U.sty(nc,'transform','translate3d(0,'+((1-b)*28).toFixed(1)+'px,0)');
  });}
},

/* ---------------- 3. Pinned stats ---------------- */
{n:'Stats in sequence',tone:'paper',
css:`
.prevent-v3 [data-r]:not([data-r=clip]).in{clip-path:none}
.prevent-v3 .pin{position:relative;height:240vh}
.prevent-v3 .stage{position:sticky;top:0;height:100vh;display:flex;align-items:center}
.prevent-v3 .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(40px,5.5vw,96px);align-items:center;height:100%;padding-top:calc(var(--hh) + 3vh);padding-bottom:5vh}
.prevent-v3 .fig{position:relative;height:100%;max-height:760px;border-radius:30px;overflow:hidden;background:var(--stone);box-shadow:0 50px 90px -50px rgba(20,29,45,.45)}
.prevent-v3 .fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:56% 50%;transform-origin:40% 30%;will-change:transform}
.prevent-v3 .h2{margin-top:22px}
.prevent-v3 .lead{margin-top:22px;max-width:520px}
.prevent-v3 .bt{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.prevent-v3 .st{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:clamp(32px,5vh,52px)}
.prevent-v3 .s{position:relative;padding-top:22px}
.prevent-v3 .s i{position:absolute;left:0;right:0;top:0;height:1px;background:var(--line);overflow:hidden}
.prevent-v3 .s i::after{content:"";position:absolute;inset:0;background:var(--acc);transform-origin:0 50%;transform:scaleX(var(--k,0))}
.prevent-v3 .s b{display:block;font:600 clamp(30px,3vw,46px)/1 var(--fd);letter-spacing:-.035em;white-space:nowrap}
.prevent-v3 .s span{display:block;margin-top:12px;font:600 11px/1.3 var(--fb);letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.prevent-v3 .nc{display:flex;gap:14px;align-items:flex-start;margin-top:clamp(24px,4vh,36px);max-width:480px}
.prevent-v3 .nc .ic{margin-top:1px;color:var(--acc-ink)}
.prevent-v3 .nt{font:600 11px/1.4 var(--fb);letter-spacing:.18em;text-transform:uppercase}
.prevent-v3 .np{margin-top:6px;font-size:14px;line-height:1.55;color:var(--muted)}
@media(max-width:1023px){
 .prevent-v3{padding:clamp(72px,9vw,140px) 0}
 .prevent-v3 .pin{height:auto}.prevent-v3 .stage{position:relative;height:auto;display:block}
 .prevent-v3 .g{grid-template-columns:1fr;height:auto;padding:0;gap:44px}
 .prevent-v3 .fig{height:auto;aspect-ratio:4/3;order:2}
 .prevent-v3 .st{grid-template-columns:1fr 1fr;row-gap:28px}
}
@media(max-height:760px) and (min-width:1024px){.prevent-v3 .lead{font-size:16px}.prevent-v3 .s b{font-size:34px}}
@media(prefers-reduced-motion:reduce){.prevent-v3 .pin{height:auto}.prevent-v3 .stage{position:relative;height:auto;min-height:100vh}.prevent-v3 .s i::after{transform:none}}
`+bm('prevent-v3'),
html:function(C){var P=C.prevent;return '<div class="pin"><div class="stage"><div class="wrap g">'+
  '<div class="fig" data-r="fade">'+pic(P)+'</div>'+
  '<div class="cp">'+eb(P)+h2(P)+lead(P)+btns(P)+
   stats(P,'st',function(s){return '<div class="s"><i></i><b>'+E(s.v)+'</b><span>'+E(s.k)+'</span></div>';})+
   '<div class="nc">'+H.i('shield')+'<div><p class="nt">'+E(P.note.t)+'</p><p class="np">'+E(P.note.p)+'</p></div></div>'+
  '</div></div></div></div>';},
init:function(root,A){
  var cells=[].slice.call(root.querySelectorAll('.s')),nc=root.querySelector('.nc'),im=root.querySelector('.fig img'),
      rp=A.track(root.querySelector('.pin')),rs=A.track(root.querySelector('.st'));
  function show(el,k){U.sty(el,'opacity',(0.12+0.88*k).toFixed(3));U.sty(el,'transform','translate3d(0,'+((1-k)*22).toFixed(1)+'px,0)');}
  if(A.RM){return;}
  A.frame(function(F){
    var base,span;
    if(F.m){base=U.sm(A.prog(rs),0.12,0.55);U.sty(im,'transform','none');
      cells.forEach(function(c,i){var k=U.sm(base,i*0.2,i*0.2+0.4);show(c,k);c.style.setProperty('--k',k.toFixed(3));});
      var kn=U.sm(base,0.3,0.7);show(nc,kn);return;}
    var e=A.stick(rp);
    U.sty(im,'transform','scale('+(1.12-0.12*U.eo(e)).toFixed(4)+')');
    cells.forEach(function(c,i){var a=0.08+i*0.17,k=U.sm(e,a,a+0.14),w=U.sm(e,a,a+0.22);show(c,k);
      var v=w.toFixed(3);if(c.__k!==v){c.__k=v;c.style.setProperty('--k',v);}});
    show(nc,U.sm(e,0.27,0.43));
  });}
},

/* ---------------- 4. Calm editorial ---------------- */
{n:'Calm editorial',tone:'paper',
css:`
.prevent-v4 [data-r]:not([data-r=clip]).in{clip-path:none}
.prevent-v4{padding:clamp(72px,9vw,140px) 0}
.prevent-v4 .top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5vw,88px);align-items:end}
.prevent-v4 .h2{margin-top:22px}
.prevent-v4 .lead{max-width:520px}
.prevent-v4 .bt{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.prevent-v4 .fig{position:relative;margin:clamp(48px,6vw,88px) 0 0;aspect-ratio:2/1;border-radius:26px;overflow:hidden;background:var(--stone)}
.prevent-v4 .fig img{position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover;object-position:50% 34%;will-change:transform}
.prevent-v4 .low{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(32px,5vw,88px);margin-top:clamp(28px,3.5vw,44px)}
.prevent-v4 .cap{padding-top:22px;border-top:1px solid var(--text);max-width:360px}
.prevent-v4 .nt{font:600 11px/1.4 var(--fb);letter-spacing:.18em;text-transform:uppercase}
.prevent-v4 .np{margin-top:10px;font-size:15px;line-height:1.6;color:var(--muted)}
.prevent-v4 .st{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.prevent-v4 .st div{padding:22px 0 0 22px;border-top:1px solid var(--line);border-left:1px solid var(--line)}
.prevent-v4 .st div:first-child{border-left:0;padding-left:0}
.prevent-v4 .st i{display:block;font:600 11px/1 var(--fb);letter-spacing:.16em;color:var(--muted);font-style:normal}
.prevent-v4 .st b{display:block;margin-top:22px;font:italic 600 clamp(34px,3.4vw,52px)/1 var(--fs);letter-spacing:-.02em;white-space:nowrap}
.prevent-v4 .st span{display:block;margin-top:12px;font:600 11px/1.3 var(--fb);letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
@media(max-width:1023px){.prevent-v4 .top{grid-template-columns:1fr;gap:26px}.prevent-v4 .fig{aspect-ratio:4/3}.prevent-v4 .low{grid-template-columns:1fr;gap:40px}.prevent-v4 .cap{order:2}}
@media(max-width:600px){.prevent-v4 .st{grid-template-columns:1fr 1fr}.prevent-v4 .st div:nth-child(3){border-left:0;padding-left:0}.prevent-v4 .st div{padding-bottom:22px}}
`+bm('prevent-v4'),
html:function(C){var P=C.prevent;return '<div class="wrap">'+
  '<div class="top"><div>'+eb(P)+h2(P)+'</div><div>'+lead(P,3)+btns(P,4)+'</div></div>'+
  '<figure class="fig" data-r="clip">'+pic(P)+'</figure>'+
  '<div class="low">'+note(P,'cap',' data-r style="--i:2"')+
   stats(P,'st',function(s,i){return '<div data-r style="--i:'+(i+1)+'"><i>'+nn(i)+'</i><b>'+E(s.v)+'</b><span>'+E(s.k)+'</span></div>';})+'</div>'+
  '</div>';},
init:function(root,A){if(A.RM)return;var fig=root.querySelector('.fig'),im=fig.querySelector('img'),r=A.track(fig);
  A.frame(function(){var p=A.prog(r);U.sty(im,'transform','translate3d(0,'+((0.5-p)*10).toFixed(2)+'%,0)');});}
},

/* ---------------- 5. Full-bleed, glass card ---------------- */
{n:'Full-bleed glass',tone:'paper',
css:`
.prevent-v5 [data-r]:not([data-r=clip]).in{clip-path:none}
.prevent-v5 .bl{position:relative;height:clamp(720px,100vh,1000px);overflow:hidden;display:flex;align-items:flex-end;background:var(--stone)}
.prevent-v5 .ph{position:absolute;inset:0;overflow:hidden}
.prevent-v5 .ph img{position:absolute;left:0;top:-6%;width:100%;height:112%;object-fit:cover;object-position:50% 30%;will-change:transform}
.prevent-v5 .ph::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(14,21,34,.34),rgba(14,21,34,0) 40%)}
.prevent-v5 .lay{position:relative;display:flex;justify-content:space-between;align-items:flex-end;gap:28px;padding-bottom:clamp(28px,5vh,56px)}
.prevent-v5 .gl{background:rgba(244,242,238,.8);-webkit-backdrop-filter:blur(22px) saturate(1.15);backdrop-filter:blur(22px) saturate(1.15);box-shadow:0 40px 80px -36px rgba(14,21,34,.5),inset 0 0 0 1px rgba(255,255,255,.6);color:var(--text)}
.prevent-v5 .card{width:min(580px,100%);padding:clamp(30px,3vw,44px);border-radius:28px}
.prevent-v5 .h2{margin-top:20px}
.prevent-v5 .lead{margin-top:18px;font-size:16px}
.prevent-v5 .bt{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.prevent-v5 .side{display:flex;flex-direction:column;align-items:flex-end;gap:14px}
.prevent-v5 .nc{max-width:300px;padding:18px 20px;border-radius:18px}
.prevent-v5 .nt{display:flex;align-items:center;gap:10px;font:600 11px/1 var(--fb);letter-spacing:.18em;text-transform:uppercase}
.prevent-v5 .nt::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--acc)}
.prevent-v5 .np{margin-top:10px;font-size:14px;line-height:1.55;color:var(--muted)}
.prevent-v5 .st{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-radius:22px;overflow:hidden}
.prevent-v5 .st div{padding:20px 26px;min-width:150px}
.prevent-v5 .st div:nth-child(even){border-left:1px solid var(--line)}
.prevent-v5 .st div:nth-child(n+3){border-top:1px solid var(--line)}
.prevent-v5 .st b{display:block;font:600 clamp(26px,2.2vw,32px)/1 var(--fd);letter-spacing:-.03em;white-space:nowrap}
.prevent-v5 .st span{display:block;margin-top:10px;font:600 11px/1.3 var(--fb);letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
@media(max-width:1023px){
 .prevent-v5{padding-bottom:clamp(72px,9vw,140px)}
 .prevent-v5 .bl{height:auto;display:block;background:none;overflow:visible}
 .prevent-v5 .ph{position:relative;aspect-ratio:4/5;max-height:72vh;width:100%}
 .prevent-v5 .ph::after{display:none}
 .prevent-v5 .lay{flex-direction:column;align-items:stretch;margin-top:-88px;padding-bottom:0}
 .prevent-v5 .card{width:auto}
 .prevent-v5 .side{align-items:stretch}
 .prevent-v5 .nc{max-width:none}
}
`+bm('prevent-v5'),
html:function(C){var P=C.prevent;return '<div class="bl"><div class="ph" data-r="fade">'+pic(P)+'</div>'+
  '<div class="wrap lay"><div class="card gl" data-r>'+eb(P)+h2(P,2)+lead(P,4)+btns(P,5)+'</div>'+
  '<div class="side">'+note(P,'nc gl',' data-r style="--i:4"')+
   stats(P,'st gl',function(s){return '<div><b>'+E(s.v)+'</b><span>'+E(s.k)+'</span></div>';},' data-r style="--i:6"')+'</div></div></div>';},
init:function(root,A){if(A.RM)return;var bl=root.querySelector('.ph'),im=bl.querySelector('img'),r=A.track(bl);
  A.frame(function(){var p=A.prog(r);U.sty(im,'transform','translate3d(0,'+((0.5-p)*8).toFixed(2)+'%,0) scale('+(1.06-0.06*U.sm(p,0.1,0.6)).toFixed(4)+')');});}
},

/* ---------------- 6. Sky to room ---------------- */
{n:'Sky to room',tone:'paper',
css:`
.prevent-v6 [data-r]:not([data-r=clip]).in{clip-path:none}
.prevent-v6{padding:clamp(72px,9vw,140px) 0}
.prevent-v6 .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(40px,6vw,104px)}
.prevent-v6 .blk{min-height:72vh;display:flex;flex-direction:column;justify-content:center}
.prevent-v6 .b1{min-height:calc(100vh - var(--hh) - 12vh);justify-content:center}
.prevent-v6 .b3{min-height:calc(100vh - var(--hh) - 12vh)}
.prevent-v6 .h2{margin-top:22px}
.prevent-v6 .lead{margin-top:22px;max-width:500px}
.prevent-v6 .bt{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.prevent-v6 .st{display:grid;grid-template-columns:1fr 1fr;gap:clamp(36px,4vw,56px) clamp(24px,3vw,48px);max-width:520px}
.prevent-v6 .st div{padding-top:20px;border-top:1px solid var(--line)}
.prevent-v6 .st b{display:block;font:600 clamp(44px,5vw,76px)/.95 var(--fd);letter-spacing:-.045em;white-space:nowrap}
.prevent-v6 .st span{display:block;margin-top:14px;font:600 11px/1.3 var(--fb);letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.prevent-v6 .nc{max-width:500px}
.prevent-v6 .nt{display:flex;align-items:center;gap:12px;font:600 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--acc-ink)}
.prevent-v6 .nt::before{content:"";width:26px;height:1px;background:currentColor}
.prevent-v6 .np{margin-top:22px;font:500 clamp(22px,2vw,30px)/1.3 var(--fd);letter-spacing:-.02em}
.prevent-v6 .fr{position:sticky;top:calc(var(--hh) + 6vh);height:calc(100vh - var(--hh) - 12vh);border-radius:32px;overflow:hidden;background:var(--stone);box-shadow:0 50px 90px -50px rgba(20,29,45,.45)}
.prevent-v6 .fr img{position:absolute;top:0;left:0;height:150%;width:auto;max-width:none;transform:translate3d(-24%,0,0);will-change:transform}
@media(max-width:1023px){
 .prevent-v6 .g{grid-template-columns:1fr;gap:0}
 .prevent-v6 .txt{display:contents}
 .prevent-v6 .b1{order:1;min-height:0}.prevent-v6 .side{order:2;margin-top:44px}.prevent-v6 .b2{order:3;min-height:0;margin-top:56px}.prevent-v6 .b3{order:4;min-height:0;margin-top:56px}
 .prevent-v6 .fr{position:relative;top:auto;height:auto;aspect-ratio:3/4;max-height:78vh}
}
@media(prefers-reduced-motion:reduce){.prevent-v6 .fr img{transform:translate3d(-36%,-18%,0)}}
`+bm('prevent-v6'),
html:function(C){var P=C.prevent;return '<div class="wrap g"><div class="txt">'+
  '<div class="blk b1">'+eb(P)+h2(P)+lead(P)+btns(P)+'</div>'+
  '<div class="blk b2">'+stats(P,'st',function(s,i){return '<div data-r style="--i:'+i+'"><b>'+E(s.v)+'</b><span>'+E(s.k)+'</span></div>';})+'</div>'+
  '<div class="blk b3">'+note(P,'nc',' data-r')+'</div>'+
  '</div><div class="side"><div class="fr" data-r="fade">'+pic(P)+'</div></div></div>';},
init:function(root,A){if(A.RM)return;var g=root.querySelector('.g'),fr=root.querySelector('.fr'),im=fr.querySelector('img'),rg=A.track(g),rf=A.track(fr);
  A.frame(function(F){var e;
    if(F.m){e=U.sm(A.prog(rf),0.12,0.88);}
    else{e=U.clamp((F.y+F.vh*0.12-rg.top)/Math.max(1,rg.h-F.vh*0.9),0,1);e=U.eio(e);}
    U.sty(im,'transform','translate3d('+(-24-22*e).toFixed(3)+'%,'+(-33.3*e).toFixed(3)+'%,0)');});}
}
]);
})();
