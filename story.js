/* Story layer for the Lucent homepage preview.
   Smooth wheel scrolling, staggered reveals, word-by-word headings, a gentle hero
   exit, image parallax and a reading-progress line.
   ?motion=1 forces motion on a computer set to reduce motion; ?smooth=0 turns off
   the wheel smoothing. */
(function(){
  var D=document,H=D.documentElement,Q=location.search;
  var force=/[?&]motion=1/.test(Q);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches&&!force)return;
  H.classList.add('st');

  function clamp(v,a,b){return v<a?a:v>b?b:v;}
  var vh=innerHeight,vw=innerWidth;
  addEventListener('resize',function(){vh=innerHeight;vw=innerWidth;measure();},{passive:true});

  /* ---------- chapters ---------- */
  var secs=[].slice.call(D.querySelectorAll('section, footer'));
  var LBL={top:'Home',about:'About',services:'Services',scan:'Lucent Prevent',technology:'Technology',how:'How It Works',providers:'Providers','visit-us':'Location',faq:'FAQs',cta:'Appointment'};
  secs.forEach(function(s){
    if(s.id)return;
    var t=s.textContent;
    if(/Costs\s*&\s*Coverage/i.test(t))s.id='costs';
    else if(/Why Lucent/i.test(t))s.id='why';
  });
  LBL.costs=LBL.quick='Costs';LBL.why='Why Lucent';

  function lum(el){var c=getComputedStyle(el).backgroundColor.match(/[\d.]+/g);if(!c||(c[3]!==undefined&&+c[3]===0))return 1;return (0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255;}
  var ch=secs.filter(function(s){return LBL[s.id];}).map(function(s){return {el:s,id:s.id,dark:lum(s)<0.4,top:0,h:0};});
  var all=secs.map(function(s){return {el:s,dark:lum(s)<0.4,top:0,h:0};});

  var bar=D.createElement('div');bar.className='sp';bar.setAttribute('aria-hidden','true');D.body.appendChild(bar);

  /* ---------- headings: word by word ---------- */
  [].forEach.call(D.querySelectorAll('section h2:not(.oh2)'),function(h){
    var w=0;
    (function walk(n){
      [].slice.call(n.childNodes).forEach(function(c){
        if(c.nodeType===3){
          if(!c.nodeValue.trim())return;
          var f=D.createDocumentFragment();
          c.nodeValue.split(/(\s+)/).forEach(function(p){
            if(!p)return;
            if(/^\s+$/.test(p)){f.appendChild(D.createTextNode(p));return;}
            var o=D.createElement('span');o.className='wd';var i=D.createElement('i');i.textContent=p;i.style.setProperty('--w',(w++*0.06).toFixed(2)+'s');o.appendChild(i);f.appendChild(o);
          });
          n.replaceChild(f,c);
        }else if(c.nodeType===1&&c.tagName!=='BR'){walk(c);}
      });
    })(h);
    h.classList.add('hw');
  });

  /* ---------- reveals, staggered per batch ---------- */
  var io=new IntersectionObserver(function(es){
    var k=0;
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var t=e.target;io.unobserve(t);
      if(t.classList.contains('hw')){t.style.setProperty('--d',(k*0.08).toFixed(2)+'s');t.classList.add('hin');}
      else{t.style.setProperty('--d',Math.min(k*0.09,0.6).toFixed(2)+'s');t.classList.add('in');
        /* cards in a sideways-scrolling row arrive together, so none waits off screen */
        var p=t.parentNode,ox=p&&getComputedStyle(p).overflowX;
        if(ox==='auto'||ox==='scroll')[].forEach.call(p.children,function(c,j){if(c.classList.contains('rv')&&!c.classList.contains('in')){io.unobserve(c);c.style.setProperty('--d',Math.min(0.1+j*0.08,0.7).toFixed(2)+'s');c.classList.add('in');}});}
      k++;
    });
  },{rootMargin:'0px 0px -12% 0px',threshold:0.01});
  [].forEach.call(D.querySelectorAll('.rv,.rvi,.hw'),function(el){io.observe(el);});

  /* ---------- scroll-linked pieces ---------- */
  var hero=D.getElementById('top'),zm=hero&&hero.querySelector('.zm'),hx=hero&&hero.querySelector('h1');
  hx=hx&&hx.parentNode;
  var bore=false,b11=H.classList.contains('b11'),bx={};
  function sm(v,a,b){var t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);}
  function op(el,v){if(el)el.style.opacity=v.toFixed(3);}
  var pxs=[].slice.call(D.querySelectorAll('.px')).map(function(el){return {el:el,box:el.parentNode,top:0,h:0};});
  /* ---------- the story: motion tied to the scroll ---------- */
  var wideQ=matchMedia('(min-width: 961px)');
  function docTop(el){var t=0;while(el){t+=el.offsetTop;el=el.offsetParent;}return t;}
  /* headings ink in, word by word, as they travel up the screen */
  var inks=[].slice.call(D.querySelectorAll('section h2.hw')).map(function(h){
    h.classList.add('ink');return {el:h,w:[].slice.call(h.querySelectorAll('.wd>i')),top:0,p:0};
  });
  /* dark chapters open like a curtain over the light one before them */
  var curtains=['bodyscan','scan','providers','cta'].map(function(id){
    var el=D.getElementById(id);if(!el)return null;
    var prev=el.previousElementSibling,bg=prev&&getComputedStyle(prev).backgroundColor,w=D.createElement('div');
    w.className='ct';w.style.background=!bg||bg==='rgba(0, 0, 0, 0)'?'#F7F5F2':bg;
    el.parentNode.insertBefore(w,el);w.appendChild(el);
    return {el:el,box:w,top:0,p:-1};
  }).filter(Boolean);
  /* depth: neighbouring cards and photos move at slightly different speeds */
  var deep=[];
  function depth(sel,amp,img){
    [].forEach.call(D.querySelectorAll(sel),function(el,i){
      deep.push({el:el,box:img?el.parentNode:el,amp:amp[i%amp.length],img:img,top:0,h:0});
    });
  }
  depth('#quick .qk-link',[16,28,40]);
  depth('#about .ab-card',[44]);
  depth('#services a.rv',[18,48,28,60]);
  depth('#why .wy-ai',[30]);depth('#why .wy-3t',[36]);depth('#why .wy-sono',[48]);depth('#why .wy-more',[24]);
  depth('#technology a.rv',[24,48]);
  depth('#why .wy-care img',[36],true);depth('#how .hw-stage img',[36],true);
  depth('#scan .pv-media img',[64],true);depth('#cta .cta-bg img',[64],true);

  function story(y){
    inks.forEach(function(h){
      if(h.p>=1)return;
      var p=clamp((y+vh*0.94-h.top)/(vh*0.4),0,1);if(p<=h.p)return;h.p=p;
      var n=h.w.length;
      h.w.forEach(function(w,i){var v=clamp(p*(n+1.5)-i,0,1);w.style.opacity=(0.12+0.88*v).toFixed(3);w.style.translate='0 '+((1-v)*0.22).toFixed(3)+'em';});
    });
    curtains.forEach(function(c){
      var p=clamp((y+vh-c.top)/(vh*0.82),0,1);if(p===c.p)return;c.p=p;
      var k=Math.pow(1-p,2),x=(k*(wideQ.matches?7:4)).toFixed(2)+'%',r=(k*64).toFixed(1)+'px';
      c.el.style.clipPath=k<0.001?'':'inset(0 '+x+' 0 '+x+' round '+r+' '+r+' 0 0)';
    });
    deep.forEach(function(d){
      if(d.top+d.h<y-200||d.top>y+vh+200)return;
      var q=clamp((y+vh-d.top)/(vh+d.h),0,1);
      d.el.style.translate=wideQ.matches?'0 '+((0.5-q)*d.amp).toFixed(1)+'px':'';
      if(d.img)d.el.style.scale=wideQ.matches?'1.12':'';
    });
  }

  var maxY=0;
  function measure(){
    var y=scrollY;
    ch.concat(all).forEach(function(c){var b=c.el.getBoundingClientRect();c.top=b.top+y;c.h=b.height;});
    pxs.forEach(function(p){var b=p.box.getBoundingClientRect();p.top=b.top+y;p.h=b.height;});
    inks.forEach(function(h){h.top=docTop(h.el);});
    curtains.forEach(function(c){c.top=docTop(c.box);c.p=-1;});
    deep.forEach(function(d){d.top=docTop(d.box);d.h=d.box.offsetHeight;});
    maxY=Math.max(1,H.scrollHeight-vh);
    last=-1;
  }
  measure();addEventListener('load',measure);setTimeout(measure,1500);
  if(window.ResizeObserver)new ResizeObserver(function(){measure();}).observe(D.body);

  var last=-1;
  function frame(){
    var y=scrollY;
    if(y!==last){
      last=y;
      bar.style.transform='scaleX('+(y/maxY).toFixed(4)+')';
      /* hero eases away: photo drifts and grows, words lift and soften; nothing goes blank */
      if(bore){
      }else if(hero&&!b11){var hp=clamp(y/Math.max(1,hero.offsetHeight),0,1);
        if(zm){zm.style.translate='0 '+(hp*10).toFixed(2)+'%';zm.style.scale=(1+hp*0.08).toFixed(4);}
        if(hx){hx.style.translate='0 '+(-hp*90).toFixed(1)+'px';hx.style.opacity=(1-hp*0.65).toFixed(3);}}
      /* photo parallax inside framed images */
      pxs.forEach(function(p){if(p.top+p.h<y-50||p.top>y+vh+50)return;var q=clamp((y+vh-p.top)/(vh+p.h),0,1);p.el.style.transform='translate3d(0,'+((q-0.5)*12).toFixed(2)+'%,0) scale(1.14)';});
      story(y);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- smooth wheel scrolling (mouse and trackpad on desktop) ---------- */
  var smooth=!/[?&]smooth=0/.test(Q)&&matchMedia('(hover: hover) and (pointer: fine)').matches;
  var cur=scrollY,tgt=scrollY,run=false,lt=0;
  function step(now){
    var dt=lt?Math.min(0.05,(now-lt)/1000):1/60;lt=now;
    cur+=(tgt-cur)*(1-Math.exp(-dt*7));
    if(Math.abs(tgt-cur)<0.5){cur=tgt;run=false;}
    scrollTo(0,cur);
    if(run)requestAnimationFrame(step);else lt=0;
  }
  function go(to){tgt=clamp(to,0,H.scrollHeight-vh);if(!run){cur=scrollY;lt=0;run=true;requestAnimationFrame(step);}}
  function scrollable(n){
    while(n&&n!==D.body&&n!==H){
      if(n.nodeType===1){var o=getComputedStyle(n).overflowY;if((o==='auto'||o==='scroll')&&n.scrollHeight>n.clientHeight+1)return true;}
      n=n.parentNode;
    }
    return false;
  }
  if(smooth){
    addEventListener('wheel',function(e){
      if(e.ctrlKey||e.defaultPrevented||H.style.overflow==='hidden'||scrollable(e.target))return;
      if(!run&&e.deltaMode===0&&Math.abs(e.deltaY)<40)return;
      e.preventDefault();
      if(!run)tgt=scrollY;
      var m=e.deltaMode===1?40:e.deltaMode===2?vh:1;
      go(tgt+e.deltaY*m);
    },{passive:false});
    addEventListener('scroll',function(){if(!run){cur=tgt=scrollY;}},{passive:true});
    ['keydown','mousedown','touchstart'].forEach(function(t){addEventListener(t,function(){if(run){run=false;cur=tgt=scrollY;}},{passive:true});});
  }

  /* in-page links glide to their chapter, below the sticky header */
  D.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
    var id=a.getAttribute('href').slice(1),t=id&&D.getElementById(id);if(!t)return;
    e.preventDefault();
    var to=t.getBoundingClientRect().top+scrollY-(id==='top'?0:68);
    if(smooth)go(to);else scrollTo({top:to,behavior:'smooth'});
    if(history.replaceState)history.replaceState(null,'','#'+id+'');
  });
})();
