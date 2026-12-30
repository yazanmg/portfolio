/* 3D بدون مكتبات: صندوق بقياس الجهاز، وأوجهه من صورة المنتج نفسها. بالموقع الحقيقي فينا نحط ملف GLB من الشركة. */
function view3d(el,p){
  const {b:[w,h,d],c,f}=p.d3,left=f.includes('l'),base={rx:-13,ry:left?37:-37};let ry=base.ry,rx=base.rx,raf,at;
  el.innerHTML='<div class="sc"></div>';el.tabIndex=0;el.setAttribute('role','img');el.setAttribute('aria-label',`${p.n}، عرض ثلاثي الأبعاد. لفّه بالسحب أو بالأسهم.`);
  const sc=el.firstChild,s=Math.min(el.clientWidth*.8/Math.hypot(w,d),el.clientHeight*.74/(h+d*.22)),W=w*s,H=h*s,D=d*s,F=[];
  const face=(a,b,t,k,n)=>{const i=document.createElement('i');i.style.cssText=`width:${a}px;height:${b}px;margin:${-b/2}px 0 0 ${-a/2}px;transform:${t};background:${c}${f.includes(k)?` url(img/3d/${p.id}${k}.webp) center/100% 100%`:''}`;sc.append(i);F.push([i,n])};
  face(W,H,`translateZ(${D/2}px)`,'f',[0,0,1]);face(W,H,`rotateY(180deg) translateZ(${D/2}px)`,'k',[0,0,-1]);
  face(D,H,`rotateY(-90deg) translateZ(${W/2}px)`,'l',[-1,0,0]);face(D,H,`rotateY(90deg) translateZ(${W/2}px)`,'r',[1,0,0]);
  face(W,D,`rotateX(90deg) translateZ(${H/2}px)`,'t',[0,-1,0]);face(W,D,`rotateX(-90deg) translateZ(${H/2}px)`,'b',[0,1,0]);
  const draw=()=>{sc.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;const a=ry*Math.PI/180;F.forEach(([i,[x,y,z]])=>{const X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a);i.style.filter=`brightness(${(y?1.02:.74+.36*Math.max(0,Z*.9+X*.25)).toFixed(3)})`})};
  const go=(from,to,ms)=>{cancelAnimationFrame(raf);if(calm){ry=to;return draw()}const t0=performance.now();const g=t=>{const k=Math.min(1,(t-t0)/ms);ry=from+(to-from)*(1-(1-k)**4);draw();if(k<1)raf=requestAnimationFrame(g)};raf=requestAnimationFrame(g)};
  const mv=(x,y)=>{cancelAnimationFrame(raf);ry+=x*.5;rx=Math.max(-60,Math.min(20,rx-y*.35));draw()};
  el.onpointerdown=e=>{at=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(at){mv(e.clientX-at[0],e.pointerType=='mouse'?e.clientY-at[1]:0);at=[e.clientX,e.clientY]}};el.onpointerup=el.onpointercancel=()=>at=null;
  el.onkeydown=e=>{const k={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(k){e.preventDefault();mv(...k)}};
  draw();go(base.ry-(left?-200:200),base.ry,1500);
}
