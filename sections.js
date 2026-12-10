/* Small motion for How It Works (steps light up in turn) and Lucent Prevent (count up). */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]motion=1/.test(location.search);

  var how=document.getElementById('how');
  if(how){
    var lists=[].slice.call(how.querySelectorAll('ol[data-path]')),i=0,timer=0,seen=false,held=false;
    var paint=function(){
      lists.forEach(function(ol){
        [].forEach.call(ol.children,function(li,n){li.className=still?'done':(n===i?'on':(n<i?'done':''));});
      });
    };
    var stop=function(){clearInterval(timer);timer=0;};
    var play=function(){
      stop();
      if(still||!seen||held)return;
      timer=setInterval(function(){i=(i+1)%lists[0].children.length;paint();},2200);
    };
    lists.forEach(function(ol){
      [].forEach.call(ol.children,function(li,n){
        li.addEventListener('mouseenter',function(){if(still)return;held=true;stop();i=n;paint();});
      });
      ol.addEventListener('mouseleave',function(){held=false;play();});
    });
    how.addEventListener('click',function(e){if(e.target.closest('[data-pick]')){i=0;paint();play();}});
    paint();
    if(window.IntersectionObserver)new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;if(seen){how.classList.add('hw-in');play();}else stop();},{threshold:0.3}).observe(how.querySelector('.hw-panel'));
    else{seen=true;play();}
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
