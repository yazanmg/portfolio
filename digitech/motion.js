/* حركة اللوغو والسلك. إذا الجهاز طالب "حركة أقل"، كل شي بيطلع جاهز بدون حركة. */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, sign=$('#sign'), big=sign.querySelector('.logo'), head=$('header .logo');

/* نبضة ضو بتمشي على قوس اللوغو من الضو الأول للتاني */
function pulse(logo){
  const m=logo.querySelector('.mid'), a=m.getBoundingClientRect(), b=m.querySelector('svg').getBoundingClientRect(); if(calm||!b.width||m.querySelector('.sig'))return;
  const s=document.createElement('i'), k=[]; s.className='sig';
  for(let i=0;i<=14;i++){const t=i/14,x=3+94*t,y=26*(1-t)**2-40*t*(1-t)+26*t*t;k.push({transform:`translate(${b.left-a.left+x/100*b.width}px,${b.top-a.top+y/30*b.height}px)`})}
  m.append(s); hit(logo,0);
  s.animate(k,{duration:620,easing:'cubic-bezier(.45,.05,.4,1)'}).onfinish=()=>{s.remove();hit(logo,1)};
}
function hit(logo,i){const d=logo.querySelectorAll('.i')[i];d.classList.remove('hit');void d.offsetWidth;d.classList.add('hit')}
/* القوس متل الوتر: بتلمسه بيرجّ وبيهدا */
function pluck(logo,amp){
  const p=logo.querySelector('svg path'); if(calm)return; cancelAnimationFrame(p.raf); const t0=performance.now();
  (function go(t){const s=(t-t0)/1000,e=amp*Math.exp(-4.2*s);p.setAttribute('d',`M3 26Q50 ${(-20+e*Math.cos(s*34)).toFixed(2)} 97 26`);if(Math.abs(e)>.25)p.raf=requestAnimationFrame(go);else p.setAttribute('d','M3 26Q50 -20 97 26')})(t0);
}
const play=(l,a)=>()=>{if(l==big&&sign.classList.contains('wait'))return;pluck(l,a);pulse(l)};
head.addEventListener('pointerenter',play(head,9)); big.addEventListener('pointerenter',play(big,12)); big.addEventListener('pointerdown',play(big,18));
hooks.add.push(()=>{pulse(head);if(live&&seen)beat()});
try{if(!calm&&!sessionStorage.getItem('dgt-boot')){sessionStorage.setItem('dgt-boot',1);root.classList.add('boot');setTimeout(()=>root.classList.remove('boot'),1900)}}catch{}

/* السلك: من الموبايل للبرايز للوغو. ببقية الصفحات بينزل من أول الفوتر */
const phone=$('.hold'), li=[...document.querySelectorAll('.agency li')], NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg');
svg.setAttribute('class','wire'); svg.setAttribute('aria-hidden','true'); svg.innerHTML='<path class="off"/><path class="live"/><path class="spark"/>'; document.body.append(svg);
const [off,on,spark]=svg.children; let L=0, at=0, stops=[], ys=[], live=calm, seen=false, raf=0, prev=0, timer=0;
if(!calm)sign.classList.add('wait'); else li.forEach(x=>x.classList.add('on'));
function build(){
  const y0=scrollY, dot=big.querySelectorAll('.i')[0].getBoundingClientRect(), fs=parseFloat(getComputedStyle(big).fontSize), end=[dot.left+dot.width/2,dot.top+y0+fs*.0975], pts=[];
  if(phone){const r=phone.getBoundingClientRect();pts.push([r.left+r.width/2,r.bottom+y0-2]);li.forEach(x=>{const p=x.querySelector('.plate').getBoundingClientRect();pts.push([p.left+p.width/2,p.top+y0+p.height/2])})}
  else{const r=$('footer').getBoundingClientRect(),w=Math.min(innerWidth,1440);pts.push([end[0]-w*.05,r.top+y0+2+Math.max(0,.02*w)])}
  pts.push(end);
  const top=pts[0][1]; let d=`M${pts[0][0].toFixed(1)} 0`; const cut=[];
  for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i],h=by-ay,s=Math.abs(ax-bx)<60?Math.min(70,h*.3)*(i%2?1:-1):0;d+=`C${(ax+s).toFixed(1)} ${(ay-top+h*.55).toFixed(1)} ${(bx-s).toFixed(1)} ${(by-top-h*.5).toFixed(1)} ${bx.toFixed(1)} ${(by-top).toFixed(1)}`;off.setAttribute('d',d);cut.push(off.getTotalLength())}
  svg.style.top=top+'px'; svg.setAttribute('width',document.documentElement.clientWidth); svg.setAttribute('height',Math.ceil(end[1]-top));
  const f=L?at/L:0; L=off.getTotalLength(); at=live?L:f*L; stops=cut; ys=[]; let m=0; for(let i=0;i<=160;i++){m=Math.max(m,off.getPointAtLength(L*i/160).y+top);ys.push(m)}
  on.setAttribute('d',d); spark.setAttribute('d',d); on.style.strokeDasharray=L+' '+(L+20); spark.style.strokeDasharray='26 '+(L+60); draw();
}
function draw(){
  on.style.strokeDashoffset=L-at; on.style.visibility=at>1?'':'hidden';
  li.forEach((x,i)=>{if(at>=stops[i]-50)x.classList.add('on')});
  if(!live&&at>=L-1){live=true;sign.classList.remove('wait');sign.classList.add('lit');setTimeout(()=>{sign.classList.remove('lit');pulse(big)},1100);wait()}
}
function goal(){
  const line=scrollY+innerHeight*.74; if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)return L;
  let i=ys.length-1; while(i>0&&ys[i]>line)i--; return ys[0]>line?0:L*i/160;
}
function run(t){
  const dt=Math.min(.05,(t-prev)/1000||.016), g=goal(); prev=t; if(g>at){at=Math.min(g,at+Math.min(1700,Math.max(160,(g-at)*4.5))*dt);draw()}
  raf=!live&&g>at?requestAnimationFrame(run):0;
}
const wake=()=>{if(!live&&!raf){prev=performance.now();raf=requestAnimationFrame(run)}};
/* لما كل شي شغّال: كل شوي بتمشي رسالة عالسلك وبتوصل للوغو */
function beat(){
  if(calm||spark.getAnimations().length)return;
  spark.animate([{strokeDashoffset:26,opacity:1},{strokeDashoffset:-L*.97,opacity:1,offset:.97},{strokeDashoffset:-L,opacity:0}],{duration:Math.max(700,Math.min(2400,L*1.35)),easing:'cubic-bezier(.4,.1,.5,1)'}).onfinish=()=>{pulse(big);wait()};
}
function wait(){clearTimeout(timer);if(live&&seen&&!calm)timer=setTimeout(()=>{if(!document.hidden)beat();else wait()},5200)}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wait();else clearTimeout(timer)}).observe(sign);
build(); new ResizeObserver(build).observe(document.body); document.fonts?.ready.then(build);
addEventListener('scroll',wake,{passive:true}); addEventListener('resize',()=>{build();wake()}); wake();
})();
