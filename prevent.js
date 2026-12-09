/* Lucent Prevent: the coverage regions (from the live preventive-screening page) draw in
   when the section arrives, then the active region walks down the list. */
(function(){
  var sec=document.getElementById('scan');if(!sec)return;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]motion=1/.test(location.search),run=false;
  var rows=[].slice.call(sec.querySelectorAll('.bmap li')),ai=0;
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)sec.classList.add('pv-in');run=e.isIntersecting;});},{threshold:0.15}).observe(sec);
  else sec.classList.add('pv-in');
  if(rows.length&&!still)setInterval(function(){if(!run)return;rows.forEach(function(li,i){li.classList.toggle('on',i===ai);});ai=(ai+1)%rows.length;},1600);
})();
