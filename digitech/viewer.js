/* عارض 3D خفيف بدون مكتبات. بالموقع الحقيقي بيتبدّل بملف GLB من الشركة المصنّعة أو بتصوير 360. */
function view3d(el,p){
  const o=p.d3, calm=matchMedia('(prefers-reduced-motion:reduce)').matches; let ry=o.ry||0, rx=o.rx||0, raf;
  el.tabIndex=0; el.setAttribute('role','img'); el.setAttribute('aria-label',`${p.n}، عرض 3D. لفّه بالأسهم أو بالسحب.`);
  if(o.spin){
    el.innerHTML=o.spin.map((s,i)=>`<img src="${s}" alt="" draggable="false"${i?' hidden':''}>`).join('');
    const im=[...el.children], n=im.length; let a=7;
    const show=()=>im.forEach((x,i)=>x.hidden=i!=((Math.round(a)%n)+n)%n); show();
    let t; const auto=()=>{let k=0;clearInterval(t);if(!calm)t=setInterval(()=>{a++;show();if(++k>=n)clearInterval(t)},110)}; auto();
    return drag(dx=>{clearInterval(t);a+=dx/46;show()},auto);
  }
  const parts=[]; /* كل وجه مع اتجاهه، لنحسب الضو عليه */
  const face=(box,dim,rot,z,src,c,flip,norm)=>{const d=document.createElement('i');d.className='fc';d.style.cssText=`width:${dim[0]}px;height:${dim[1]}px;margin:${-dim[1]/2}px 0 0 ${-dim[0]/2}px;transform:${rot} translateZ(${z}px)${flip?' scaleX(-1)':''};background:${c}${src?` url(img/3d/${src}.webp) 0 0/100% 100%`:''}`;box.append(d);parts.push([d,norm])};
  const cube=(w,h,d,t,c,tilt=0)=>{const b=document.createElement('div');b.className='cb';const T=tilt*Math.PI/180,N=(x,y,z)=>[x,y*Math.cos(T)-z*Math.sin(T),y*Math.sin(T)+z*Math.cos(T)];
    face(b,[w,h],'',d/2,t.f,t.fc||c,0,N(0,0,1));face(b,[w,h],'rotateY(180deg)',d/2,t.k,c,0,N(0,0,-1));
    face(b,[d,h],'rotateY(-90deg)',w/2,t.l,c,0,N(-1,0,0));face(b,[d,h],'rotateY(90deg)',w/2,t.r,c,!!t.r,N(1,0,0));
    face(b,[w,d],'rotateX(90deg)',h/2,t.t,c,0,N(0,-1,0));face(b,[w,d],'rotateX(-90deg)',h/2,t.b,c,0,N(0,1,0));return b};
  el.innerHTML='<div class="sc"></div>'; const sc=el.firstChild, W=el.clientWidth||600, H=el.clientHeight||420;
  let w,h,d; if(o.lap){w=o.lap[0];d=o.lap[1]+60;h=o.lap[2]+o.lap[3]}else [w,h,d]=o.box;
  const s=Math.min(W*.84/Math.hypot(w,d*.8),H*.8/(h+d*.34));
  const sh=document.createElement('i');sh.className='sh';const sw=w*s*1.35,sd=(o.lap?o.lap[1]:d)*s*1.35+30;sh.style.cssText=`width:${sw}px;height:${sd}px;margin:${-sd/2}px 0 0 ${-sw/2}px;transform:translateY(${h*s/2+1}px) rotateX(90deg)`;sc.append(sh);
  if(o.lap){
    const [lw,ld,lt,lh]=o.lap.map(x=>x*s), A=13;
    const base=cube(lw,lt,ld,{t:o.n+'-t'},o.c); base.style.transform=`translateY(${h*s/2-lt/2}px)`;
    const lid=cube(lw,lh,5*s,{f:o.n+'-f'},o.c,A); lid.style.cssText=`transform-origin:0 ${lh/2}px;transform:translate3d(0,${h*s/2-lt-lh/2}px,${-ld/2+10*s}px) rotateX(${A}deg)`;
    sc.append(base,lid);
  }else sc.append(cube(w*s,h*s,d*s,o,o.c));
  const L=[-.38,-.62,.69];
  const draw=()=>{sc.style.transform=`translateZ(${-d*s/2}px) rotateX(${rx}deg) rotateY(${ry}deg)`;const a=ry*Math.PI/180,b=rx*Math.PI/180;
    for(const [e,[x,y,z]] of parts){const x1=x*Math.cos(a)+z*Math.sin(a),z1=-x*Math.sin(a)+z*Math.cos(a),y2=y*Math.cos(b)-z1*Math.sin(b),z2=y*Math.sin(b)+z1*Math.cos(b);e.style.filter=`brightness(${(.66+.5*Math.max(0,x1*L[0]+y2*L[1]+z2*L[2])).toFixed(3)})`}};
  const intro=()=>{cancelAnimationFrame(raf);const to=o.ry,from=to-150;if(calm){ry=to;return draw()}const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1300);ry=from+(to-from)*(1-Math.pow(1-k,4));draw();if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  ry=o.ry; draw(); intro();
  return drag((dx,dy)=>{cancelAnimationFrame(raf);ry+=dx*.45;rx=Math.max(-65,Math.min(25,rx-dy*.35));draw()},()=>{rx=o.rx;intro()});

  function drag(move,again){
    let at=null;
    el.onpointerdown=e=>{at=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId);el.classList.add('held')};
    el.onpointermove=e=>{if(!at)return;move(e.clientX-at[0],e.pointerType=='mouse'?e.clientY-at[1]:0);at=[e.clientX,e.clientY]};
    el.onpointerup=el.onpointercancel=()=>{at=null;el.classList.remove('held')};
    el.onkeydown=e=>{const k={ArrowLeft:[-46,0],ArrowRight:[46,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(k){e.preventDefault();move(...k)}};
    return {again};
  }
}
