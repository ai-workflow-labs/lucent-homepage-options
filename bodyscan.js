/* Whole-body illustration with a head to toe scan sweep. Drawn in code, not a patient scan. */
(function(){
  var cv=document.getElementById('bscv');if(!cv)return;
  var sec=document.getElementById('bodyscan'),labs=[].slice.call(sec.querySelectorAll('.bs-regions li'));
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]motion=1/.test(location.search);
  var W=400,H=910,c=cv.getContext('2d'),dim,lit,k=1,on=false,raf=0,t0=0;

  /* right half of the outline, centre at x=0; mirrored for the left half */
  var HALF='M0,100 L16,102 C18,118 18,126 20,132 C40,146 78,146 92,168 C104,186 106,210 108,236 C112,280 118,310 122,340 C130,380 138,420 142,458 C150,476 156,498 148,512 C142,522 132,512 130,500 C126,492 124,478 124,464 C114,430 102,392 96,356 C90,330 84,300 80,270 C78,250 74,232 70,222 C68,260 60,300 54,336 C52,366 66,396 72,434 C78,470 76,540 62,610 C56,640 56,660 58,690 C64,730 52,790 40,840 C38,852 48,866 52,878 C54,890 20,892 16,882 C14,870 18,856 18,842 C16,800 8,740 14,692 C16,660 14,640 12,610 C8,560 4,500 0,462 Z';
  var half=new Path2D(HALF),body=new Path2D();
  body.addPath(half);body.addPath(half,new DOMMatrix([-1,0,0,1,0,0]));
  var head=new Path2D();head.ellipse(0,58,36,48,0,0,7);

  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}

  function layer(){var o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;
    var g=o.getContext('2d');g.setTransform(k,0,0,k,W/2*k,4*k);g.lineCap='round';g.lineJoin='round';return g;}

  function dots(g,n,color){
    var probe=document.createElement('canvas').getContext('2d');
    g.fillStyle=color;
    for(var i=0,got=0;got<n&&i<n*8;i++){
      var x=rnd()*320-160,y=rnd()*892;
      if(!probe.isPointInPath(half,Math.abs(x),y)&&!probe.isPointInPath(head,x,y))continue;
      var s=0.5+rnd()*1.3;g.fillRect(x,y,s,s);got++;
    }
  }
  function outline(g,stroke,fill,w){
    g.fillStyle=fill;g.strokeStyle=stroke;g.lineWidth=w;
    g.fill(body);g.fill(head);
    g.save();g.beginPath();g.rect(-200,99,400,820);g.clip();
    g.stroke(half);g.scale(-1,1);g.stroke(half);g.restore();
    g.fillStyle='#0A1628';g.fillRect(-0.9,102,1.8,358);g.fillStyle=fill;g.fillRect(-0.9,102,1.8,358);
    g.stroke(head);
  }
  function line(g,pts,w,a){g.lineWidth=w;g.strokeStyle='rgba(196,226,255,'+a+')';g.beginPath();g.moveTo(pts[0],pts[1]);
    if(pts.length===4)g.lineTo(pts[2],pts[3]);else g.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);g.stroke();}
  function blob(g,x,y,rx,ry,rot,rgb,a){g.beginPath();g.ellipse(x,y,rx,ry,rot,0,7);g.fillStyle='rgba('+rgb+','+a+')';g.fill();
    g.lineWidth=1;g.strokeStyle='rgba('+rgb+','+Math.min(1,a*2.6)+')';g.stroke();}

  function anatomy(g){
    var i,s;
    /* brain */
    blob(g,0,46,27,24,0,'255,176,112',0.22);
    line(g,[0,23,0,69],1,0.5);
    for(s=-1;s<=1;s+=2)for(i=0;i<4;i++)line(g,[s*4,30+i*11,s*20,26+i*12,s*22,38+i*9],1,0.45);
    /* spine */
    for(i=0;i<27;i++){var y=100+i*12.6,w=9+i*0.38;g.fillStyle='rgba(206,232,255,.78)';g.fillRect(-w/2,y,w,8.4);}
    /* clavicles, ribs */
    for(s=-1;s<=1;s+=2){
      line(g,[s*6,150,s*34,160,s*74,156],3,0.7);
      for(i=0;i<8;i++)line(g,[s*7,168+i*15,s*(52+Math.sin(i/7*3.14)*8),160+i*15,s*(44-i*1.4),196+i*15],1.6,0.4);
      blob(g,s*28,220,19,46,s*0.12,'140,196,255',0.12);
      blob(g,s*25,338,10,17,s*0.3,'255,150,110',0.3);
      /* pelvis */
      line(g,[s*8,412,s*70,388,s*46,444],4,0.65);line(g,[s*46,444,s*30,462,s*6,458],3,0.6);
      /* arms */
      line(g,[s*86,178,s*105,328],5,0.55);line(g,[s*106,346,s*128,458],3,0.55);line(g,[s*113,346,s*136,456],2,0.4);
      for(i=0;i<4;i++)line(g,[s*(131+i*3),472,s*(134+i*4),502],1.4,0.5);
      /* legs */
      blob(g,s*40,447,8,8,0,'206,232,255',0.35);
      line(g,[s*44,454,s*35,624],7,0.55);
      blob(g,s*35,645,11,12,0,'206,232,255',0.3);
      line(g,[s*34,664,s*29,838],5,0.55);line(g,[s*45,672,s*37,834],2,0.4);
      for(i=0;i<4;i++)line(g,[s*(26+i*3),852,s*(22+i*8),878],1.6,0.5);
    }
    blob(g,11,236,17,21,-0.5,'255,122,69',0.34);
    blob(g,-22,298,34,19,-0.18,'255,150,110',0.2);
    blob(g,24,306,17,20,0.4,'255,176,112',0.16);
    blob(g,0,372,32,28,0,'140,196,255',0.08);
  }

  function build(){
    var box=cv.getBoundingClientRect();if(!box.width)return;
    var d=Math.min(2,devicePixelRatio||1);
    cv.width=Math.round(box.width*d);cv.height=Math.round(box.width*H/W*d);k=cv.width/W;
    seed=7;
    var g=layer();outline(g,'rgba(150,190,235,.34)','rgba(120,165,220,.07)',1.3);dots(g,1700,'rgba(170,205,245,.3)');dim=g.canvas;
    g=layer();outline(g,'rgba(190,225,255,.95)','rgba(70,140,220,.17)',1.8);dots(g,3400,'rgba(205,232,255,.55)');anatomy(g);lit=g.canvas;
  }

  /* where the scan line is: sweep down, hold, fade, start again */
  var SWEEP=6000,HOLD=1400,FADE=800;
  function draw(y,alpha,beam){
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);
    c.drawImage(dim,0,0);
    var py=Math.max(1,Math.min(cv.height,y*k));
    c.globalAlpha=alpha;c.drawImage(lit,0,0,cv.width,py,0,0,cv.width,py);c.globalAlpha=1;
    if(beam){
      var gr=c.createLinearGradient(0,py-70*k,0,py);
      gr.addColorStop(0,'rgba(255,150,90,0)');gr.addColorStop(1,'rgba(255,150,90,.22)');
      c.fillStyle=gr;c.fillRect(30*k,py-70*k,cv.width-60*k,70*k);
      var lg=c.createLinearGradient(20*k,0,cv.width-20*k,0);
      lg.addColorStop(0,'rgba(255,160,100,0)');lg.addColorStop(0.5,'rgba(255,196,150,1)');lg.addColorStop(1,'rgba(255,160,100,0)');
      c.fillStyle=lg;c.fillRect(20*k,py-1.2*k,cv.width-40*k,2.4*k);
    }
  }
  var cur=-1;
  function mark(y){
    var n=-1;labs.forEach(function(l,i){if(y>=+l.getAttribute('data-y'))n=i;});
    if(n!==cur){cur=n;labs.forEach(function(l,i){l.className=i===n?'on':(i<n?'done':'');});}
  }
  function tick(now){
    if(!on){raf=0;return;}
    if(!t0)t0=now;
    var t=(now-t0)%(SWEEP+HOLD+FADE),y,a=1,beam=false;
    if(t<SWEEP){var q=t/SWEEP;y=q*q*(3-2*q)*0.4*H+q*0.6*H;beam=true;}
    else{y=H;if(t>SWEEP+HOLD)a=1-(t-SWEEP-HOLD)/FADE;}
    if(dim){draw(y,a,beam);mark(t>SWEEP+HOLD?-1:y);}
    raf=requestAnimationFrame(tick);
  }
  function stillFrame(){if(dim){draw(H,1,false);labs.forEach(function(l){l.className='done';});}}

  function refresh(){build();if(still)stillFrame();}
  refresh();
  addEventListener('load',refresh);
  if(window.ResizeObserver){var lastW=0;new ResizeObserver(function(){var w=cv.getBoundingClientRect().width;if(Math.abs(w-lastW)>1){lastW=w;refresh();}}).observe(cv);}
  if(!still){
    if(window.IntersectionObserver)new IntersectionObserver(function(es){
      var v=es[es.length-1].isIntersecting;
      if(v&&!on){on=true;t0=0;if(!raf)raf=requestAnimationFrame(tick);}else if(!v){on=false;}
    },{threshold:0.15}).observe(cv);
    else{on=true;raf=requestAnimationFrame(tick);}
  }
})();
