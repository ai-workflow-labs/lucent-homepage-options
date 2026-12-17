/* Whole-body figure: scrolling drives the scan ring head to toe and each region label connects as it passes.
   On a large screen the section holds still while the scan runs. */
(function(){
  var sec=document.getElementById('bodyscan');if(!sec)return;
  var lit=sec.querySelector('.bs-lit'),ring=sec.querySelector('.bs-ring'),frame=sec.querySelector('.bs-frame'),labs=[].slice.call(sec.querySelectorAll('.bs-regions li'));
  if(!lit||!ring||!frame)return;
  var cur=-2,still=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]motion=1/.test(location.search);
  /* [height %, ring width %] so the ring follows the outline of the body */
  var SHAPE=[[0,34],[8,38],[15,32],[19,38],[23,66],[30,76],[40,86],[50,94],[57,98],[63,66],[74,56],[88,52],[95,60],[100,62]];

  function width(p){
    for(var i=1;i<SHAPE.length;i++){
      var a=SHAPE[i-1],b=SHAPE[i];
      if(p<=b[0])return a[1]+(b[1]-a[1])*(p-a[0])/(b[0]-a[0]);
    }
    return SHAPE[SHAPE.length-1][1];
  }
  function mark(p,full){
    var n=-1;
    if(full)n=labs.length;
    else labs.forEach(function(l,i){if(p>=+l.getAttribute('data-y')-1.5)n=i;});
    if(n!==cur){cur=n;labs.forEach(function(l,i){l.className=i===n?'on':(i<n?'done':'');});}
  }
  function show(p,alpha,ringAlpha){
    lit.style.clipPath='inset(0 0 '+(100-p).toFixed(2)+'% 0)';
    lit.style.opacity=alpha.toFixed(3);
    ring.style.top=p.toFixed(2)+'%';
    ring.style.width=width(p).toFixed(2)+'%';
    ring.style.opacity=ringAlpha.toFixed(3);
  }
  if(still){show(100,1,0);labs.forEach(function(l){l.className='done';});return;}

  var wrap=sec.querySelector('.bs-wrap'),cta=sec.querySelector('.bs-cta'),
      pin=matchMedia('(min-width: 961px) and (min-height: 600px)'),
      canPin=!!(window.CSS&&CSS.supports&&CSS.supports('overflow','clip'));
  var meter=document.createElement('div');meter.className='bs-meter';meter.setAttribute('aria-hidden','true');
  meter.innerHTML='<p>Scroll to scan</p><i><b></b></i>';
  cta.parentNode.insertBefore(meter,cta);
  var said=meter.firstChild,fill=meter.querySelector('b'),on=false,raf=0,at=0,lt=0;
  sec.classList.add('bs-anim');
  if(canPin)sec.classList.add('bs-scrub');
  show(0,1,0);

  function clamp(v){return v<0?0:v>1?1:v;}
  function goal(){
    if(canPin&&pin.matches){var r=sec.getBoundingClientRect(),span=Math.max(1,r.height-wrap.offsetHeight);return clamp(((68-r.top)/span-0.04)/0.84);}
    var f=frame.getBoundingClientRect();return clamp((innerHeight*0.75-f.top)/(f.height*0.95));
  }
  function tick(now){
    if(!on){raf=0;lt=0;return;}
    var dt=lt?Math.min(0.05,(now-lt)/1000):1/60;lt=now;
    var g=goal();at+=(g-at)*(1-Math.exp(-dt*9));if(Math.abs(g-at)<0.001)at=g;
    var full=at>0.985,p=at*100;
    sec.classList.toggle('bs-full',full);
    show(p,1,full?0:Math.min(1,at*14,(1-at)*18));
    mark(at<0.005?-1:p,full);
    var text=full?'Head to toe':cur<0||at<0.005?'Scroll to scan':labs[Math.min(cur,labs.length-1)].textContent;
    if(said.textContent!==text)said.textContent=text;
    fill.style.transform='scaleX('+at.toFixed(3)+')';
    raf=requestAnimationFrame(tick);
  }
  function set(v){
    sec.classList.toggle('bs-run',v);
    if(v){sec.classList.add('bs-in');if(!on){on=true;if(!raf)raf=requestAnimationFrame(tick);}}
    else on=false;
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){set(es[es.length-1].isIntersecting);},{threshold:0.01}).observe(sec);
  else set(true);
})();
