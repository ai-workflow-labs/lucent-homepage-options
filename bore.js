/* Through the bore.
   The hero becomes the scanner. Scrolling flies into the bore, the scan streams out of it as a
   3D signal cloud (01), AI reconstruction resolves it into the real image (02), then a
   radiologist's loupe reads it (03). One fixed canvas carries the hero and the MRI section,
   so they never cut. Off on reduce-motion unless ?motion=1. */
(function(){
  var D=document,Hd=D.documentElement;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]motion=1/.test(location.search))return;
  var hero=D.getElementById('top'),sec=D.getElementById('mri');
  if(!hero||!sec||!window.CanvasRenderingContext2D)return;
  Hd.classList.add('b11');

  function clamp(v,a,b){return v<a?a:v>b?b:v;}
  function sm(x,a,b){x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);}
  function lerp(a,b,t){return a+(b-a)*t;}
  function eo(x){return 1-Math.pow(1-x,3);}
  function bump(x,a,b,cc){return x<a||x>cc?0:x<b?sm(x,a,b):1-sm(x,b,cc);}
  function mob(){return innerWidth<861;}
  function sty(el,k,v){var c=el.__s||(el.__s={});if(c[k]!==v){c[k]=v;el.style[k]=v;}}
  function fade(el,v,dy){sty(el,'opacity',v.toFixed(3));sty(el,'transform','translate3d(0,'+((1-v)*dy).toFixed(1)+'px,0)');}
  function words(el){var ws=el.textContent.trim().split(/\s+/);el.innerHTML=ws.map(function(w){return '<span class="w"><span>'+w.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span></span>';}).join(' ');return [].slice.call(el.querySelectorAll('.w>span'));}
  function reveal(ws,k){var n=ws.length;ws.forEach(function(s,i){var v=sm(k,i/(n+2),(i+3)/(n+2));sty(s,'transform','translate3d(0,'+((1-v)*110).toFixed(1)+'%,0)');});}

  /* the hero pieces that move */
  var zimg=hero.querySelector('.zm img'),h1=hero.querySelector('h1'),hUp=h1&&h1.parentNode&&h1.parentNode.parentNode,
      chip=hero.querySelector(':scope > .nv.pop'),cue=hero.querySelector(':scope > a[href="#quick"]'),strip=hero.lastElementChild;
  var stk=sec.querySelector('.ostk'),eb=sec.querySelector('.oeb'),hd=sec.querySelector('.oh2'),stp=sec.querySelector('.steps'),
      sts=[].slice.call(sec.querySelectorAll('.st')),bars=sts.map(function(s){return s.querySelector('.bar');}),cr=sec.querySelector('.ocredit'),on=-1;

  /* the trust strip leaves the hero and becomes a solid band after the scene, so it never floats over the bore */
  if(strip&&strip!==cue&&strip!==h1){strip.classList.add('tstrip');sec.parentNode.insertBefore(strip,sec.nextSibling);}
  var pills=h1&&h1.parentNode.parentNode.querySelector(':scope > .nv');
  var card=D.createElement('a');card.className='rcard';card.href='https://www.lucentscan.com/about/radiologists';
  card.innerHTML='<span class="av"><img src="img/radiologist-1.jpg" alt=""><img src="img/radiologist-2.jpg" alt=""><img src="img/radiologist-3.jpg" alt=""></span><span class="rt"><b>Meet our radiologists</b><i>Board-certified &middot; Fellowship-trained &middot; Reading every scan</i></span>';
  sec.querySelector('.tx').appendChild(card);
  /* steps jump to their part of the scene */
  var TG=[0.27,0.52,0.8];
  sts.forEach(function(el,i){el.setAttribute('role','button');el.tabIndex=0;function go(){var span=sec.offsetHeight-innerHeight;scrollTo({top:sec.offsetTop+span*TG[i],behavior:'smooth'});}
    el.addEventListener('click',go);el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
  var cv=D.createElement('canvas');cv.id='scn';cv.setAttribute('aria-hidden','true');D.body.insertBefore(cv,D.body.firstChild);
  var c=cv.getContext('2d');
  var bore=new Image(),soft=null;bore.onload=function(){soft=feather(bore);};bore.src=zimg?zimg.getAttribute('src'):'img/tech-3t-mri.jpg';var BX=0.5,BY=0.536;
  /* the photo's edges melt into the navy, so it can sit smaller than the screen */
  function feather(img){var w=img.naturalWidth,h=img.naturalHeight,o=D.createElement('canvas');o.width=w;o.height=h;var g=o.getContext('2d');g.drawImage(img,0,0);
    g.globalCompositeOperation='destination-out';
    [[0,0,w*0.22,0,0,0,w*0.22,h],[w,0,w*0.9,0,w*0.9,0,w*0.1,h],[0,0,0,h*0.11,0,0,w,h*0.11],[0,h,0,h*0.88,0,h*0.88,w,h*0.12]].forEach(function(e){
      var gr=g.createLinearGradient(e[0],e[1],e[2],e[3]);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(0.5,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(e[4],e[5],e[6],e[7]);});
    return o;}
  /* the brain image becomes a point cloud, brighter tissue gets more points */
  var mri=new Image(),P=[],BK=[],ready=false;
  mri.onload=function(){var N=360,o=D.createElement('canvas');o.width=o.height=N;var g=o.getContext('2d');g.drawImage(mri,0,0,N,N);
    var d=g.getImageData(0,0,N,N).data,cand=[],M=mob()?3600:6500;
    for(var y=0;y<N;y+=2)for(var x=0;x<N;x+=2){var l=d[(y*N+x)*4]/255;if(l>0.1&&Math.random()<l*l*1.25)cand.push([x,y,l]);}
    for(var i=cand.length-1;i>0;i--){var j=Math.random()*(i+1)|0,tm=cand[i];cand[i]=cand[j];cand[j]=tm;}
    cand=cand.slice(0,M);
    P=cand.map(function(a){var l=a[2];return{u:(a[0]+Math.random()*2)/N-0.5,v:(a[1]+Math.random()*2)/N-0.5,l:l,z:(Math.random()-0.5)*(0.25+0.55*l),
      d:Math.random(),ph:Math.random()*6.283,b:Math.min(3,Math.floor(l*l*4.2))};});
    tint();
    P.sort(function(a,b){return a.b-b.b;});BK=[0,0,0,0,0];P.forEach(function(q){BK[q.b+1]++;});for(var k=1;k<5;k++)BK[k]+=BK[k-1];ready=true;};
  mri.src='img/mri-brain.jpg';
  var TI=null;
  function tint(){var w=mri.naturalWidth,h=mri.naturalHeight,o=D.createElement('canvas');o.width=w;o.height=h;var g=o.getContext('2d');g.drawImage(mri,0,0);
    var id=g.getImageData(0,0,w,h),d=id.data,ST=[[0,0,0,0],[0.1,4,10,22],[0.35,38,66,112],[0.62,118,160,214],[0.85,214,228,246],[1,255,240,226]],LUT=[];
    for(var v=0;v<256;v++){var x=v/255,i=1;while(i<ST.length-1&&x>ST[i][0])i++;var A=ST[i-1],B=ST[i],f=(x-A[0])/(B[0]-A[0]);LUT.push([lerp(A[1],B[1],f)|0,lerp(A[2],B[2],f)|0,lerp(A[3],B[3],f)|0]);}
    for(var j=0;j<d.length;j+=4){var q=LUT[d[j]];d[j]=q[0];d[j+1]=q[1];d[j+2]=q[2];}
    g.putImageData(id,0,0);TI=o;}
  var MO=[];for(var i=0;i<70;i++)MO.push({a:Math.random()*6.283,s:0.04+Math.random()*0.08,o:Math.random(),r:0.6+Math.random()*1.4});
  var mx=0,my=0,tmx=0,tmy=0;addEventListener('pointermove',function(e){tmx=e.clientX/innerWidth-0.5;tmy=e.clientY/innerHeight-0.5;},{passive:true});
  var BA=[0.25,0.48,0.72,0.95],COL=['205,222,255','214,228,255','228,238,255','244,248,255'];

  function draw(p,en,g,g0,t,sr,stTop){
    var W=innerWidth,Hh=innerHeight,m=mob();
    if(sr.bottom<0){sty(cv,'visibility','hidden');return;}sty(cv,'visibility','visible');
    var off=Math.min(0,stTop);sty(cv,'transform','translate3d(0,'+off.toFixed(1)+'px,0)');
    var dpr=Math.min(devicePixelRatio||1,1.5),cw=Math.round(W*dpr),ch=Math.round(Hh*dpr);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;}
    c.setTransform(dpr,0,0,dpr,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
    mx+=(tmx-mx)*0.05;my+=(tmy-my)*0.05;
    var cx=m?W*0.5:W*0.66,cy=m?Hh*0.71:68+(Hh-68)*0.53,S=m?Math.min(W*0.7,Hh*0.225):Math.min(W*0.4,(Hh-68)*0.74);
    var hy=m?Hh*0.6:cy;
    var ey=lerp(hy,cy,sm(en,0.4,1)),ex=lerp(m?W*0.5:W*0.69,cx,sm(en,0.4,1)),hx=m?W*0.5:W*0.69;
    /* 1 · the bore: the hero photograph, flown into */
    /* g is one clock in scroll pixels: g0 at the top of the page, 0 when the section pins, then p.
       The dolly into the bore runs the whole way at one pace, so nothing speeds up at the pin. */
    var k1=Math.pow(clamp((g-g0)/(0.06-g0),0,1),1.35),zoom=(1+0.012*Math.sin(t*0.45))*Math.exp(Math.log(1.75)*k1);
    var nav=sm(g,-0.085,0.035),gr;
    c.fillStyle='#0A1628';c.fillRect(0,0,W,Hh);
    if(bore.complete&&bore.naturalWidth){var iw=bore.naturalWidth,ih=bore.naturalHeight,
        /* near is the close crop the flight ends from; s0 is the opening view with the whole scanner in it */
        near=1.05*Math.max(2*cx/iw,2*(W-cx)/iw,hy/(BY*ih),(Hh-hy)/((1-BY)*ih)),
        s0=m?W*1.2/900:1.03*Math.max((W-hx)/((1-BX)*iw),(Hh-hy)/((1-BY)*ih),(hy-68)/(BY*ih)),
        s=s0*(1+0.012*Math.sin(t*0.45))*Math.pow(near*1.75/s0,k1),px=-mx*16*(1-k1),py=-my*10*(1-k1);
      c.drawImage(soft||bore,ex+px-BX*iw*s,ey+py-BY*ih*s,iw*s,ih*s);
      /* legibility veil for the hero copy, lifting as we scroll */
      var vl=1;
      if(vl>0){c.globalAlpha=vl;if(m){gr=c.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'rgba(10,22,40,.9)');gr.addColorStop(0.55,'rgba(10,22,40,.72)');gr.addColorStop(1,'rgba(10,22,40,.35)');}
        else{gr=c.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(10,22,40,.95)');gr.addColorStop(0.28,'rgba(10,22,40,.84)');gr.addColorStop(0.44,'rgba(10,22,40,.3)');gr.addColorStop(0.56,'rgba(10,22,40,0)');}
        c.fillStyle=gr;c.fillRect(0,0,W,Hh);c.globalAlpha=1;}
      gr=c.createRadialGradient(W/2,Hh/2,Math.min(W,Hh)*0.35,W/2,Hh/2,Math.max(W,Hh)*0.8);gr.addColorStop(0,'rgba(5,12,26,0)');gr.addColorStop(1,'rgba(5,12,26,'+(0.55*(1-k1)).toFixed(3)+')');c.fillStyle=gr;c.fillRect(0,0,W,Hh);
      /* breathing glow, and light passing through the bore */
      var gl=0.16+0.06*Math.sin(t*1.3)+0.22*bump(g,-0.03,0.01,0.05);c.globalCompositeOperation='lighter';
      gr=c.createRadialGradient(ex,ey,0,ex,ey,S*(0.34+3.16*k1));gr.addColorStop(0,'rgba(255,150,100,'+gl.toFixed(3)+')');gr.addColorStop(1,'rgba(255,150,100,0)');c.fillStyle=gr;c.fillRect(0,0,W,Hh);
      /* signal motes drifting out of the bore */
      var mv=1-sm(g,-0.02,0.06);if(mv>0){c.fillStyle='rgb(255,200,170)';MO.forEach(function(q){var f=(t*q.s+q.o)%1,rr=S*(0.08+f*0.9)*(1+zoom*0.15);c.globalAlpha=mv*Math.sin(f*Math.PI)*0.55;c.fillRect(ex+Math.cos(q.a)*rr,ey+Math.sin(q.a)*rr*0.9,q.r,q.r);});}
      c.globalCompositeOperation='source-over';c.globalAlpha=1;
      if(nav>0){c.fillStyle='rgba(10,22,40,'+(0.8*nav).toFixed(3)+')';c.fillRect(0,0,W,Hh);
        /* a soft veil behind the section copy, the same shape as the hero's */
        if(m){gr=c.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'rgba(10,22,40,.92)');gr.addColorStop(0.5,'rgba(10,22,40,.55)');gr.addColorStop(0.75,'rgba(10,22,40,0)');}
        else{gr=c.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(10,22,40,.9)');gr.addColorStop(0.36,'rgba(10,22,40,.6)');gr.addColorStop(0.5,'rgba(10,22,40,0)');}
        c.globalAlpha=nav;c.fillStyle=gr;c.fillRect(0,0,W,Hh);c.globalAlpha=1;}}
    /* 2 · inside the scan room: echo rings of the bore, ambient light */
    if(nav>0){c.globalAlpha=nav;var gr2=c.createRadialGradient(cx,cy,0,cx,cy,S*1.1);gr2.addColorStop(0,'rgba(70,120,210,.16)');gr2.addColorStop(1,'rgba(70,120,210,0)');c.fillStyle=gr2;c.fillRect(0,0,W,Hh);
      c.lineWidth=1;for(var ri=0;ri<4;ri++){var f=(t*0.05+ri/4)%1;c.strokeStyle='rgba(160,190,240,'+(0.07*Math.sin(f*Math.PI)*nav).toFixed(3)+')';c.beginPath();c.arc(cx,cy,S*(0.62+f*1.1),0,6.283);c.stroke();}
      c.globalAlpha=1;}
    var x0=cx-S/2,y0=cy-S/2;
    /* 3 · the signal cloud: streams out of the bore, turns in 3D, is scanned */
    var w=sm(g,-0.05,0.18),fl=sm(p,0.42,0.56),pv=1-sm(p,0.56,0.64),rec=sm(p,0.46,0.6),fy=y0+S*rec;
    if(ready&&w>0&&pv>0){
      var a=(lerp(-0.55,0.55,sm(p,0.14,0.42))+0.07*Math.sin(t*0.4)+mx*0.35)*(1-fl),ca=Math.cos(a),sa=Math.sin(a),dz=1-fl,fx=(1-fl)*S*0.008*Math.sin(t*0.35),fy0=(1-fl)*S*0.006*Math.cos(t*0.28),
          scan=((t*0.32)%1.3)-0.65,sc=sm(p,0.16,0.22)*(1-sm(p,0.36,0.42)),hl=[];
      c.globalCompositeOperation='lighter';
      for(var b=0;b<4;b++){var dots=new Path2D();
        for(var i=BK[b];i<BK[b+1];i++){var q=P[i],li=clamp((w-q.d*0.55)/0.45,0,1);if(li<=0)continue;
          var z=q.z*dz,xr=q.u*ca+z*sa,zr=-q.u*sa+z*ca,f2=2.4/(2.4-zr),tx=cx+xr*S*f2+fx,ty=cy+q.v*S*f2+fy0;
          if(rec>0&&ty<fy-2)continue;
          var e=eo(li),sp=0.82+0.18*e,X=cx+(tx-cx)*sp,Y=cy+(ty-cy)*sp,sz=(0.5+q.l*1.1)*e;
          if(sz>0.15)dots.rect(X,Y,sz,sz);
          if(sc>0&&Math.abs(q.v-scan)<0.018)hl.push(X,Y,sz);}
        c.globalAlpha=BA[b]*pv*sm(w,0,0.6);c.fillStyle='rgb('+COL[b]+')';c.fill(dots);}
      if(hl.length){c.globalAlpha=sc*pv;c.fillStyle='rgb(255,168,110)';for(var h2=0;h2<hl.length;h2+=3)c.fillRect(hl[h2]-0.5,hl[h2+1]-0.5,hl[h2+2]+1.2,hl[h2+2]+1.2);
        var sy2=cy+scan*S,g3=c.createLinearGradient(x0-S*0.2,0,x0+S*1.2,0);g3.addColorStop(0,'rgba(255,150,90,0)');g3.addColorStop(0.5,'rgba(255,150,90,.5)');g3.addColorStop(1,'rgba(255,150,90,0)');
        c.globalAlpha=sc*0.6;c.fillStyle=g3;c.fillRect(x0-S*0.2,sy2-0.5,S*1.4,1);}
      c.globalCompositeOperation='source-over';c.globalAlpha=1;}
    /* 4 · AI reconstruction: a resolving front sweeps down, leaving the real image */
    if(rec>0&&mri.complete){c.save();c.beginPath();c.rect(x0,y0,S,fy-y0);c.clip();c.globalCompositeOperation='screen';c.globalAlpha=sm(p,0.46,0.5);c.drawImage(TI||mri,x0,y0,S,S);c.restore();
      if(rec<1){var fa=Math.sin(rec*Math.PI),g4=c.createLinearGradient(0,fy-26,0,fy);g4.addColorStop(0,'rgba(255,170,110,0)');g4.addColorStop(1,'rgba(255,170,110,'+(0.28*fa).toFixed(3)+')');
        c.globalCompositeOperation='lighter';c.fillStyle=g4;c.fillRect(x0+S*0.04,fy-26,S*0.92,26);c.fillStyle='rgba(255,214,180,'+(0.85*fa).toFixed(3)+')';c.fillRect(x0+S*0.04,fy-0.6,S*0.92,1.2);c.globalCompositeOperation='source-over';
        if(!m){var la=Math.min(1,fa*2.2),tx2=x0+S+14;c.globalAlpha=la;c.fillStyle='rgba(12,24,46,.85)';c.strokeStyle='rgba(255,176,112,.55)';c.lineWidth=1;c.beginPath();if(c.roundRect)c.roundRect(tx2,fy-12,158,24,12);else c.rect(tx2,fy-12,158,24);c.fill();c.stroke();
          c.fillStyle='#FFB070';c.beginPath();c.arc(tx2+13,fy,3,0,6.283);c.fill();c.font='600 10px Inter,sans-serif';if('letterSpacing' in c)c.letterSpacing='1.8px';c.fillStyle='rgba(255,236,220,.95)';c.textBaseline='middle';c.fillText('AI RECONSTRUCTION',tx2+24,fy+0.5);c.textBaseline='alphabetic';if('letterSpacing' in c)c.letterSpacing='0px';c.globalAlpha=1;}}}
    /* 5 · the read: framing, hairlines and a radiologist's loupe */
    var rd=sm(p,0.62,0.7);
    if(rd>0&&mri.complete){var k=sm(p,0.64,0.98),u=0.16*Math.sin(k*4.2+0.3)+0.02*Math.sin(t*0.7),v=-0.16+0.3*k+0.015*Math.cos(t*0.6),lx=cx+u*S,ly=cy+v*S,RL=S*0.16*eo(rd),L=S*0.07*rd;
      c.strokeStyle='rgba(255,176,112,.9)';c.lineWidth=1.25;c.beginPath();
      [[x0,y0,1,1],[x0+S,y0,-1,1],[x0,y0+S,1,-1],[x0+S,y0+S,-1,-1]].forEach(function(k2){c.moveTo(k2[0],k2[1]+k2[3]*L);c.lineTo(k2[0],k2[1]);c.lineTo(k2[0]+k2[2]*L,k2[1]);});c.stroke();
      c.strokeStyle='rgba(200,215,240,'+(0.22*rd).toFixed(3)+')';c.lineWidth=1;c.setLineDash([2,5]);c.beginPath();c.moveTo(x0,ly);c.lineTo(lx-RL-6,ly);c.moveTo(lx+RL+6,ly);c.lineTo(x0+S,ly);c.moveTo(lx,y0);c.lineTo(lx,ly-RL-6);c.moveTo(lx,ly+RL+6);c.lineTo(lx,y0+S);c.stroke();c.setLineDash([]);
      if(RL>2){c.imageSmoothingQuality='high';var Z=1.45,src=mri.naturalWidth/S,sw=2*RL/Z*src,ix=(lx-x0)*src,iy=(ly-y0)*src;c.save();c.beginPath();c.arc(lx,ly,RL,0,6.283);c.clip();c.fillStyle='#0A1628';c.fillRect(lx-RL,ly-RL,2*RL,2*RL);
        c.globalCompositeOperation='screen';c.globalAlpha=rd;c.drawImage(TI||mri,ix-sw/2,iy-sw/2,sw,sw,lx-RL,ly-RL,2*RL,2*RL);c.globalCompositeOperation='source-over';c.strokeStyle='rgba(255,176,112,.5)';c.lineWidth=1;c.beginPath();c.moveTo(lx-RL*0.22,ly);c.lineTo(lx+RL*0.22,ly);c.moveTo(lx,ly-RL*0.22);c.lineTo(lx,ly+RL*0.22);c.stroke();c.restore();c.globalAlpha=1;
        c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.25;c.beginPath();c.arc(lx,ly,RL,0,6.283);c.stroke();
        c.strokeStyle='rgba(255,176,112,.55)';c.lineWidth=1;c.beginPath();c.arc(lx,ly,RL+6,-1.2,0.4);c.stroke();
        for(var tk=0;tk<12;tk++){var an=tk/12*6.283,r1=RL+(tk%3?3:6);c.beginPath();c.moveTo(lx+Math.cos(an)*(RL+1),ly+Math.sin(an)*(RL+1));c.lineTo(lx+Math.cos(an)*r1,ly+Math.sin(an)*r1);c.stroke();}}}
    /* labels over the visual */
    var hv=sm(p,0.08,0.14);if(hv>0){var st3=p<0.42?'01  SIGNAL':p<0.62?'02  RECONSTRUCTION':'03  READ';c.font='500 10px Inter,sans-serif';if('letterSpacing' in c)c.letterSpacing='2.5px';
      c.fillStyle='rgba(255,176,112,'+(0.9*hv).toFixed(3)+')';c.fillText(st3,x0,y0-14);c.textAlign='right';c.fillStyle='rgba(200,215,240,'+(0.5*hv).toFixed(3)+')';if(!m)c.fillText(p<0.42?'FIELD  ·  3.0 T':'SAG  ·  T1',x0+S,y0-14);c.textAlign='left';if('letterSpacing' in c)c.letterSpacing='0px';}
    /* copy */
    /* once scrolling starts, their entrance animations stop holding the opacity */
    if(en>0.002){if(chip)sty(chip,'animation','none');if(pills)sty(pills,'animation','none');}
    if(chip)sty(chip,'opacity',(1-sm(en,0,0.1)).toFixed(3));if(pills)sty(pills,'opacity',(1-sm(en,0.02,0.18)).toFixed(3));if(cue)sty(cue,'opacity',(1-sm(en,0,0.08)).toFixed(3));
    fade(eb,sm(g,-0.36,-0.2),14);fade(hd,sm(g,-0.35,-0.17),22);fade(stp,sm(g,-0.3,-0.1),20);
    var ca2=sm(p,0.7,0.78)*(m?0:1);sty(card,'opacity',ca2.toFixed(3));sty(card,'visibility',ca2>0.01?'visible':'hidden');
    sty(card,'transform','translate3d(0,'+((1-ca2)*12).toFixed(1)+'px,0)');
    var n=p<0.42?0:p<0.62?1:2;if(n!==on){on=n;sts.forEach(function(s,i){s.classList.toggle('on',i===n);});}
    var R=[[0.14,0.42],[0.42,0.62],[0.62,0.94]];bars.forEach(function(bb,i){sty(bb,'transform','scaleX('+sm(p,R[i][0],R[i][1]).toFixed(3)+')');});
    if(cr)sty(cr,'opacity',sm(p,0.5,0.6).toFixed(3));
  }

  /* loop: p is progress through the pinned section, en is how far the hero has left */
  var P0=0,EN=0,G=0,first=true,LT=0;
  function raw(){var r=sec.getBoundingClientRect(),span=Math.max(1,r.height-innerHeight);return [clamp(-r.top/span,0,1),clamp(1-r.top/innerHeight,0,1),r,clamp(-r.top/span,-innerHeight/span,1),-innerHeight/span];}
  function heroFx(en){if(!hUp)return;sty(hUp,'opacity',(1-sm(en,0.3,0.8)).toFixed(3));sty(hUp,'transform','translate3d(0,'+(-en*60).toFixed(1)+'px,0)');}
  function tick(now){var t=now/1000,dt=LT?Math.min(0.1,Math.max(0.001,t-LT)):1/60;LT=t;var rw=raw(),k=first?1:1-Math.exp(-dt*5.5);first=false;
    P0+=(rw[0]-P0)*k;EN+=(rw[1]-EN)*k;G+=(rw[3]-G)*k;if(Math.abs(rw[0]-P0)<1e-4)P0=rw[0];if(Math.abs(rw[1]-EN)<1e-4)EN=rw[1];if(Math.abs(rw[3]-G)<1e-5)G=rw[3];
    if(rw[2].top<innerHeight*1.2)heroFx(EN);
    draw(P0,EN,G,rw[4],t,rw[2],stk.getBoundingClientRect().top);
    requestAnimationFrame(tick);}
  requestAnimationFrame(tick);
})();
