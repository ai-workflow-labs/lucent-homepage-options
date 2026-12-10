/* Small motion for How It Works (steps open in turn, photo follows) and Lucent Prevent (count up). */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]motion=1/.test(location.search);

  var how=document.getElementById('how');
  if(how){
    var lists=[].slice.call(how.querySelectorAll('ol[data-path]')),shots=[].slice.call(how.querySelectorAll('.hw-stage img')),
        now=how.querySelector('.hw-now b'),i=0;
    var paint=function(){
      lists.forEach(function(ol){
        [].forEach.call(ol.children,function(li,n){
          li.className=n===i?'on':'';
          li.querySelector('button').setAttribute('aria-expanded',still||n===i);
          if(n===i&&!ol.hidden)now.textContent=li.querySelector('.hw-t').textContent;
        });
      });
      shots.forEach(function(im,n){im.className=n===i?'on':'';});
    };
    lists.forEach(function(ol){
      [].forEach.call(ol.children,function(li,n){
        var wait=0,pick=function(){if(i!==n){i=n;paint();}};
        li.querySelector('button').addEventListener('click',pick);
        /* a mouse resting on a step opens it; the short delay ignores a quick sweep past */
        li.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')wait=setTimeout(pick,70);});
        li.addEventListener('pointerleave',function(){clearTimeout(wait);});
      });
    });
    how.addEventListener('click',function(e){if(e.target.closest('[data-pick]')){i=0;paint();}});
    /* the filling line is the clock: when it finishes, the next step opens */
    how.addEventListener('animationend',function(e){if(e.target.classList.contains('hw-bar')){i=(i+1)%shots.length;paint();}});
    if(still)how.classList.add('hw-still');
    paint();
    if(window.IntersectionObserver)new IntersectionObserver(function(es){how.classList.toggle('hw-play',es[es.length-1].isIntersecting);},{threshold:0.25}).observe(how.querySelector('.hw-wrap'));
    else how.classList.add('hw-play');
  }

  var visit=document.getElementById('visit-us');
  if(visit){
    /* ring today's day, by the clock in Glendale */
    try{
      var day=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',weekday:'short'}).format(new Date());
      [].forEach.call(visit.querySelectorAll('.vs-week span'),function(d){if(d.textContent===day)d.classList.add('today');});
    }catch(e){}
    /* the map takes the mouse only after a click, so scrolling the page never zooms it by accident */
    var map=visit.querySelector('.vs-map');
    map.querySelector('.vs-unlock').addEventListener('click',function(){map.classList.add('live');});
    map.addEventListener('mouseleave',function(){map.classList.remove('live');});
  }

  var num=document.querySelector('#scan [data-count]');
  if(num&&!still&&window.IntersectionObserver){
    var to=+num.getAttribute('data-count'),tail=num.getAttribute('data-tail')||'';
    var io=new IntersectionObserver(function(es){
      if(!es[es.length-1].isIntersecting)return;
      io.disconnect();
      var t0=0;
      var step=function(now){
        if(!t0)t0=now;
        var q=Math.min(1,(now-t0)/1400);
        num.textContent=Math.round(to*(1-Math.pow(1-q,3)))+tail;
        if(q<1)requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },{threshold:0.6});
    io.observe(num);
  }
})();
