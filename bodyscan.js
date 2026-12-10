/* Whole-body figure with a head to toe scan sweep over it. */
(function(){
  var sec=document.getElementById('bodyscan');if(!sec)return;
  var lit=sec.querySelector('.bs-lit'),beam=sec.querySelector('.bs-beam'),labs=[].slice.call(sec.querySelectorAll('.bs-regions li'));
  if(!lit||!beam)return;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]motion=1/.test(location.search);
  var SWEEP=6000,HOLD=1600,FADE=800,on=false,raf=0,t0=0,cur=-2;

  function mark(p){
    var n=-1;labs.forEach(function(l,i){if(p>=+l.getAttribute('data-y'))n=i;});
    if(n!==cur){cur=n;labs.forEach(function(l,i){l.className=i===n?'on':(i<n?'done':'');});}
  }
  function show(p,alpha,line){
    lit.style.clipPath='inset(0 0 '+(100-p).toFixed(2)+'% 0)';
    lit.style.opacity=alpha.toFixed(3);
    beam.style.top=p.toFixed(2)+'%';
    beam.style.opacity=line?'1':'0';
  }
  function tick(now){
    if(!on){raf=0;return;}
    if(!t0)t0=now;
    var t=(now-t0)%(SWEEP+HOLD+FADE);
    if(t<SWEEP){var q=t/SWEEP,p=(q*q*(3-2*q)*0.4+q*0.6)*100;show(p,1,true);mark(p);}
    else if(t<SWEEP+HOLD){show(100,1,false);mark(100);}
    else{show(100,1-(t-SWEEP-HOLD)/FADE,false);mark(-1);}
    raf=requestAnimationFrame(tick);
  }
  if(still){show(100,1,false);labs.forEach(function(l){l.className='done';});return;}
  show(0,1,false);
  if(window.IntersectionObserver)new IntersectionObserver(function(es){
    var v=es[es.length-1].isIntersecting;
    if(v&&!on){on=true;t0=0;if(!raf)raf=requestAnimationFrame(tick);}else if(!v){on=false;}
  },{threshold:0.15}).observe(sec.querySelector('.bs-frame'));
  else{on=true;raf=requestAnimationFrame(tick);}
})();
