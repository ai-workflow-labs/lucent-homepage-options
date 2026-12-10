/* Whole-body figure: a scan ring travels head to toe and each region label connects as it passes. */
(function(){
  var sec=document.getElementById('bodyscan');if(!sec)return;
  var lit=sec.querySelector('.bs-lit'),ring=sec.querySelector('.bs-ring'),frame=sec.querySelector('.bs-frame'),labs=[].slice.call(sec.querySelectorAll('.bs-regions li'));
  if(!lit||!ring||!frame)return;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]motion=1/.test(location.search);
  var SWEEP=6500,HOLD=1800,FADE=900,on=false,raf=0,t0=0,cur=-2;
  /* [height %, ring width %] so the ring follows the outline of the body */
  var SHAPE=[[0,34],[8,38],[15,32],[19,38],[23,66],[30,76],[40,86],[50,94],[57,98],[63,66],[74,56],[88,52],[95,60],[100,62]];

  function width(p){
    for(var i=1;i<SHAPE.length;i++){
      var a=SHAPE[i-1],b=SHAPE[i];
      if(p<=b[0])return a[1]+(b[1]-a[1])*(p-a[0])/(b[0]-a[0]);
    }
    return SHAPE[SHAPE.length-1][1];
  }
  function mark(p){
    var n=-1;labs.forEach(function(l,i){if(p>=+l.getAttribute('data-y')-1.5)n=i;});
    if(n!==cur){cur=n;labs.forEach(function(l,i){l.className=i===n?'on':(i<n?'done':'');});}
  }
  function show(p,alpha,ringAlpha){
    lit.style.clipPath='inset(0 0 '+(100-p).toFixed(2)+'% 0)';
    lit.style.opacity=alpha.toFixed(3);
    ring.style.top=p.toFixed(2)+'%';
    ring.style.width=width(p).toFixed(2)+'%';
    ring.style.opacity=ringAlpha.toFixed(3);
  }
  function tick(now){
    if(!on){raf=0;return;}
    if(!t0)t0=now+500;
    var t=Math.max(0,now-t0)%(SWEEP+HOLD+FADE);
    var full=t>=SWEEP&&t<SWEEP+HOLD;
    sec.classList.toggle('bs-full',full);
    if(t<SWEEP){
      var q=t/SWEEP,p=(q*q*(3-2*q)*0.4+q*0.6)*100;
      show(p,1,Math.min(1,q*12,(1-q)*14));mark(p);
    }else if(full){show(100,1,0);mark(100);}
    else{show(100,1-(t-SWEEP-HOLD)/FADE,0);mark(-1);}
    raf=requestAnimationFrame(tick);
  }

  if(still){show(100,1,0);labs.forEach(function(l){l.className='done';});return;}
  sec.classList.add('bs-anim');
  show(0,1,0);
  function set(v){
    sec.classList.toggle('bs-run',v);
    if(v){sec.classList.add('bs-in');if(!on){on=true;t0=0;if(!raf)raf=requestAnimationFrame(tick);}}
    else on=false;
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){set(es[es.length-1].isIntersecting);},{threshold:0.15}).observe(frame);
  else set(true);
})();
