/* المحرّك المشترك لكل المتاجر. الشكل كله بملفات المتجر، وهون المنطق بس.
   قبله: data.js (const P) و site.js (const SITE و const UI). ما في سيرفر: كل شي محفوظ بالمتصفح. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,page=document.body.dataset.page;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem={get(k,d){try{return JSON.parse(localStorage.getItem(SITE.key+'-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem(SITE.key+'-'+k,JSON.stringify(v))}catch{}}};
const say=e=>document.dispatchEvent(new Event(e)),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),Qs=new URLSearchParams(location.search);

/* اللغة: T('عربي','English') بالجافاسكربت، و data-en="..." بالـHTML. التبديل بيعيد تحميل الصفحة. */
const lang=mem.get('lang','ar'),en=lang=='en',T=(a,e)=>en?e:a;root.lang=lang;root.dir=en?'ltr':'rtl';
if(en)$$('[data-en],[data-en-label],[data-en-ph]').forEach(e=>{const d=e.dataset;if(d.en)e.innerHTML=d.en;if(d.enLabel)e.setAttribute('aria-label',d.enLabel);if(d.enPh)e.placeholder=d.enPh});

/* الأقسام والأسعار. u = دولار، أو null إذا السعر بالاتصال. سعر المحل الأصلي بالليرة فيه ينحط بـ l وبيطلع متل ما هو. */
const by=id=>P.find(p=>String(p.id)==String(id)),kind=k=>SITE.kinds.find(x=>x.k==k),kn=(k,one)=>{const c=kind(k);return en?(one?c.eo||c.e:c.e):one?c.o||c.n:c.n};
const nm=p=>en&&p.ne?p.ne:p.n,su=p=>en&&p.se!=null?p.se:p.s||'';
const f=n=>n.toLocaleString('en-US',{maximumFractionDigits:0}),fd=n=>n.toLocaleString('en-US',{maximumFractionDigits:n<100?2:0}),syp=u=>Math.round(u*SITE.rate/10)*10;
let cur=document.body.dataset.page=='out'?'syp':mem.get('cur',SITE.cur||'syp');
const inS=n=>`<span class="nb"><bdi>${f(n)}</bdi> ${T('ل.س','SYP')}</span>`,inD=u=>`<bdi>$${fd(u)}</bdi>`;
const money=(u,l)=>u==null?`<span class="nb askp">${T('السعر بالاتصال','Call for price')}</span>`:cur=='usd'?inD(u):inS(l??syp(u)),other=(u,l)=>u==null?'':cur=='usd'?inS(l??syp(u)):inD(u);
const cost=p=>money(p.u,p.l),alt=p=>other(p.u,p.l),cut=p=>p.o&&p.u?Math.round((1-p.u/p.o)*100):0; /* o = السعر القديم */
/* كل كلمة لاتيني بين bdi، حتى ما تنقلب جوا العربي */
const lt=s=>en?String(s??''):String(s??'').replace(/[A-Za-z0-9$][A-Za-z0-9 .,+\-\/&!%×"$]*[A-Za-z0-9+"%]|[A-Za-z0-9]/g,x=>`<bdi>${x}</bdi>`);
const gbs=g=>!g?'':g>=1024?g/1024+'TB':g+'GB',url=p=>`product.html?id=${encodeURIComponent(p.id)}`;
const src=(p,i=0)=>`img/${(p.im||[p.id])[i]}.webp`,img=(p,x='',i=0)=>`<img src="${src(p,i)}" alt="${esc(nm(p))}" ${x||'loading="lazy"'} decoding="async">`;
const num=p=>p.m?`${T('الموديل','Model')} <bdi>${esc(p.m)}</bdi>`:`${T('رقم المنتج','Item no.')} <bdi>${esc(p.id)}</bdi>`,code=p=>String(p.m||p.id);
const tagOf=p=>p.soon?T('قريباً','Coming soon'):p.used?T('مستعمل','Used'):cut(p)?`−${cut(p)}%`:p.nw?T('وصل جديد','New in'):'',tagK=p=>p.soon?'soon':p.used?'used':cut(p)?'off':p.nw?'nw':'';

/* الطلب */
let cart=new Map(mem.get('cart',[]).filter(([i,q])=>by(i)&&q>0));
const tot=()=>{let u=0,l=0,n=0,ask=0;cart.forEach((q,i)=>{const p=by(i);n+=q;if(p.u==null)ask+=q;else{u+=p.u*q;l+=(p.l??syp(p.u))*q}});return{u,l,n,ask}}; /* ask = قطع سعرها بالاتصال */
const setQ=(id,q)=>{id=by(id).id;q>0?cart.set(id,Math.min(q,99)):cart.delete(id);mem.set('cart',[...cart]);say('cart');sync()};
/* المفضلة */
let wish=mem.get('wish',[]).filter(by);const setW=id=>{id=by(id).id;const on=wish.includes(id);wish=on?wish.filter(x=>x!=id):[...wish,id];mem.set('wish',wish);say('wish');sync();toast(on?T('شلناه من المفضلة.','Removed from your list.'):T('حفظناه بالمفضلة.','Saved to your list.'))};
/* المقارنة: لحد 4 من نفس النوع */
const grp=p=>kind(p.k).g||p.k;let picks=mem.get('cmp',[]).filter(by);const setP=a=>{picks=a;mem.set('cmp',a);say('picks');sync()};
const pick=id=>{const p=by(id);id=p.id;if(picks.includes(id))return setP(picks.filter(x=>x!=id));if(picks.length&&grp(by(picks[0]))!=grp(p)){toast(T('بديت مقارنة جديدة: ','New comparison: ')+kn(p.k));return setP([id])}if(picks.length>3){toast(T('فيك تقارن لحد 4 سوا. شيل واحد بالأول.','Up to 4 at a time. Remove one first.'));return sync()}setP([...picks,id])};

/* البحث: عربي، إنكليزي، موديل، رقم */
const norm=s=>String(s??'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,''),sq=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]/g,'');
const SYN={'كيس':'علبه','كيسه':'علبه','صندوق':'علبه','كارت':'كرت','مازر':'لوحه','ماذر':'لوحه','بورد':'لوحه','بروسيسور':'معالج','هارد':'تخزين','هاردات':'تخزين','لعب':'العاب','جيمنج':'العاب','جيمينغ':'العاب','جيمنغ':'العاب','كيبورد':'لوحه مفاتيح','ديل':'dell','لينوفو':'lenovo','اسوس':'asus','ايسوس':'asus','ريزن':'ryzen','انتل':'intel','فانتك':'fantech','ريدراغون':'redragon','ريدراجون':'redragon','لوجيتك':'logitech','جيجابايت':'gigabyte','سماعه':'سماع','سماعات':'سماع',...SITE.syn};
const hay=p=>p._h??=norm([p.n,p.ne,p.b,p.m,p.id,kind(p.k).n,kind(p.k).o,kind(p.k).e,p.s,p.se,tagOf(p),p.kw,...(p.sp||[]).flat()].join(' '));
const find=q=>{const w=norm(q).split(/\s+/).filter(Boolean).flatMap(x=>hayHas(x)?[x]:norm(SYN[x]||x).split(' ')),z=sq(q);if(!w.length)return[];return P.filter(p=>String(p.id)==q.trim()||w.every(x=>hay(p).includes(x))||(z.length>3&&sq(hay(p)).includes(z))).map(p=>[p,(String(p.id)==q.trim()||sq(p.m)==z&&z?99:0)+w.filter(x=>norm([p.n,p.ne,kind(p.k).o,kind(p.k).n].join(' ')).includes(x)).length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
const _hh={},hayHas=x=>_hh[x]??=P.some(p=>hay(p).includes(x));

/* التركيب. F: cpu{so,ig,w,gen} board{so,dd,ff,sl} gpu{w,len} ram{dd,st,gb,lap} ssd{ex,hd} case{ff,rad,len} cool{aio,big,need} psu{w}
   المعلومة اللي مو مكتوبة بتطلع st:'ask'، وما منقول عنها متوافقة. */
const SLOTS=[['case',['العلبة','Case'],['بتضم كل القطع','Holds everything']],['board',['اللوحة الأم','Motherboard'],['القطع بتركب عليها','Everything plugs in here']],['cpu',['المعالج','Processor'],['عقل الجهاز','The brain']],['gpu',['كرت الشاشة','Graphics card'],['للألعاب والمونتاج','For games and editing']],['ram',['الرام','Memory'],['لتفتح برامج أكتر سوا','More apps at once']],['cool',['المبرّد','Cooler'],['بيبرّد المعالج','Cools the processor']],['ssd',['التخزين','Storage'],['لملفاتك وألعابك','For files and games']],['psu',['الباور','Power supply'],['بيغذّي كل القطع','Feeds every part']]].map(([k,n,d])=>({k,n:T(...n),d:T(...d)}));
const partsOf=k=>P.filter(p=>p.k==k&&p.F&&!p.F.ex&&!p.F.lap&&!p.soon);
const qOf=(b,k)=>k=='ram'&&b.x2?2:1,watts=b=>{const c=by(b.cpu)?.F.w||0,g=by(b.gpu)?.F.w||0;return c+g+(c||g?100:0)};
function checks(b){
  const F=k=>b[k]==null?0:by(b[k])?.F,c=F('cpu'),m=F('board'),r=F('ram'),g=F('gpu'),s=F('ssd'),k=F('cool'),p=F('psu'),z=F('case'),o=[],add=(st,ks,a,e)=>o.push({st,ks,t:T(a,e)}),w=watts(b),mn=by(b.board)?.n||'';
  if(c&&m){if(!c.so||!m.so)add('ask',['cpu','board'],'سوكيت المعالج أو اللوحة مو مكتوب. المحل بيتأكد','Socket not listed. The shop will check');else if(c.so!=m.so)add('bad',['cpu','board'],`المعالج سوكيت ${c.so}، واللوحة ${m.so}`,`Processor is ${c.so}, board is ${m.so}`);else (c.so=='LGA1700'&&(c.gen==14||c.gen==13&&/H610|B660|Z690/.test(mn)))||(c.gen==9&&/B650|A620|X670/.test(mn))||(/B450|A320|X470/.test(mn)&&c.gen>=5)?add('warn',['cpu','board'],'المعالج بيركب، بس اللوحة ممكن بدها تحديث. المحل بيعمله إلك','It fits, but the board may need a BIOS update'):add('ok',['cpu','board'],'المعالج بيركب على اللوحة','Processor fits the board')}
  if(r&&m){const n=(r.st||1)*(b.x2?2:1);!r.dd||!m.dd?add('ask',['ram','board'],'نوع الرام مو مكتوب. المحل بيتأكد','Memory type not listed. The shop will check'):r.dd!=m.dd?add('bad',['ram','board'],`اللوحة بدها رام DDR${m.dd}، وهي DDR${r.dd}`,`Board needs DDR${m.dd}, this is DDR${r.dd}`):m.sl&&n>m.sl?add('bad',['ram','board'],`اللوحة فيها ${m.sl==2?'محلين':m.sl+' محلات'} للرام، وهدول ${n} قطع`,`Board has ${m.sl} memory slots, these are ${n} sticks`):add('ok',['ram','board'],'الرام من نوع اللوحة','Memory matches the board')}
  if(m&&z){const R={ITX:0,mATX:1,ATX:2,EATX:3};!m.ff||!z.ff?add('ask',['board','case'],'قياس اللوحة أو العلبة مو مكتوب. المحل بيقيسه','Board or case size not listed. The shop will measure'):R[m.ff]>R[z.ff]?add('bad',['board','case'],`اللوحة قياسها ${m.ff}، والعلبة بتساع لحد ${z.ff}`,`Board is ${m.ff}, case takes up to ${z.ff}`):add('ok',['board','case'],'اللوحة بتفوت بالعلبة','Board fits the case')}
  if(s&&m)add('ok',['ssd','board'],'التخزين بيتوصّل على اللوحة','Storage connects to the board');
  if(k&&c)!c.w?add('ask',['cool','cpu'],'استهلاك المعالج مو مكتوب. المحل بيتأكد من المبرّد','Processor power not listed. The shop will check'):(k.aio>=360||(k.aio||k.big?c.w<=200:c.w<=150))?add('ok',['cool','cpu'],'المبرّد بيكفي المعالج','Cooler is enough'):add('warn',['cool','cpu'],'المعالج قوي على هالمبرّد. الأحسن مبرّد أكبر','Hot processor for this cooler. A bigger one is safer');
  if(k?.aio&&z?.rad)z.rad>=(k.need||k.aio)?add('ok',['cool','case'],'العلبة بتساع المبرّد المائي','Case takes this radiator'):add('bad',['cool','case'],`المبرّد بده علبة بتساع ${k.need||k.aio}mm، وهي بتساع ${z.rad}mm`,`Radiator needs ${k.need||k.aio}mm, case takes ${z.rad}mm`);
  else if(k&&z)add('ask',['cool','case'],'قياس المبرّد مع العلبة مو مكتوب. المحل بيقيسه قبل التركيب','Cooler clearance not listed. The shop will measure');
  if(g&&z)g.len&&z.len?g.len<=z.len?add('ok',['gpu','case'],'كرت الشاشة بيفوت بالعلبة','Graphics card fits the case'):add('bad',['gpu','case'],'كرت الشاشة أطول من العلبة','Graphics card is too long for the case'):add('ask',['gpu','case'],'طول كرت الشاشة مع العلبة مو مكتوب. المحل بيقيسه قبل التركيب','Card length not listed. The shop will measure');
  if(c&&c.ig===0&&b.gpu==null)add('need',['gpu','cpu'],'هالمعالج ما بيطلّع صورة لحاله. ضيف كرت شاشة','This processor has no graphics. Add a card');
  if(p&&w)!p.w?add('ask',['psu'],'قدرة الباور مو مكتوبة','Power supply wattage not listed'):p.w<w?add('bad',['psu'],`الباور ضعيف. الجهاز بياخد لحد ${w} واط`,`Too weak. This PC can draw ${w}W`):p.w<w*1.25?add('warn',['psu'],'الباور بيشغّله، بس بهامش قليل. الأحسن درجة أعلى','It runs, with little headroom. One size up is better'):add('ok',['psu'],'الباور بيكفي وبيضل هامش أمان','Enough power, with headroom');
  return o}
const left=b=>SLOTS.filter(({k})=>b[k]==null&&!(k=='gpu'&&(b.cpu==null||by(b.cpu).F.ig)));
const costB=b=>SLOTS.reduce((a,{k})=>a+(b[k]!=null?(by(b[k]).u||0)*qOf(b,k):0),0),askB=b=>SLOTS.filter(({k})=>b[k]!=null&&by(b[k]).u==null).length;
const packB=b=>SLOTS.filter(({k})=>b[k]!=null).map(({k})=>b[k]+(k=='ram'&&b.x2?'~2':'')).join('.'),openB=t=>{const b={};(t||'').split('.').forEach(x=>{const[i,q]=x.split('~'),p=by(i);if(p&&partsOf(p.k).includes(p)){b[p.k]=p.id;if(p.k=='ram'&&q==2)b.x2=1}});return b};
const buyB=b=>{SLOTS.forEach(({k})=>b[k]!=null&&cart.set(b[k],qOf(b,k)));mem.set('cart',[...cart]);say('cart');sync()};

/* 3D من صور المنتج نفسها: p.d3={b:[w,h,d],c:لون,f:'lft'} و img/3d/{id}{face}.webp */
function view3d(el,p){const{b:[w,h,d],c,f:fs}=p.d3,L=fs.includes('l'),b0={rx:-13,ry:L?37:-37};let{rx,ry}=b0,raf,at;el.innerHTML='<div class="sc"></div>';el.tabIndex=0;el.setAttribute('role','img');el.setAttribute('aria-label',nm(p)+T('، عرض ثلاثي الأبعاد. لفّه بالسحب أو بالأسهم.',', 3D view. Drag or use the arrow keys.'));
  const sc=el.firstChild,s=Math.min(el.clientWidth*.8/Math.hypot(w,d),el.clientHeight*.74/(h+d*.22)),W=w*s,H=h*s,D=d*s,F=[],face=(a,b,t,k,n)=>{const i=document.createElement('i');i.style.cssText=`width:${a}px;height:${b}px;margin:${-b/2}px 0 0 ${-a/2}px;transform:${t};background:${c}${fs.includes(k)?` url(img/3d/${p.id}${k}.webp) center/100% 100%`:''}`;sc.append(i);F.push([i,n])};
  face(W,H,`translateZ(${D/2}px)`,'f',[0,0,1]);face(W,H,`rotateY(180deg) translateZ(${D/2}px)`,'k',[0,0,-1]);face(D,H,`rotateY(-90deg) translateZ(${W/2}px)`,'l',[-1,0,0]);face(D,H,`rotateY(90deg) translateZ(${W/2}px)`,'r',[1,0,0]);face(W,D,`rotateX(90deg) translateZ(${H/2}px)`,'t',[0,-1,0]);face(W,D,`rotateX(-90deg) translateZ(${H/2}px)`,'b',[0,1,0]);
  const draw=()=>{sc.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;const a=ry*Math.PI/180;F.forEach(([i,[x,y,z]])=>{const X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a);i.style.filter=`brightness(${(y?1.02:.74+.36*Math.max(0,Z*.9+X*.25)).toFixed(3)})`})},go=(from,to,ms)=>{cancelAnimationFrame(raf);if(calm){ry=to;return draw()}const t0=performance.now(),g=t=>{const k=Math.min(1,(t-t0)/ms);ry=from+(to-from)*(1-(1-k)**4);draw();if(k<1)raf=requestAnimationFrame(g)};raf=requestAnimationFrame(g)},mv=(x,y)=>{cancelAnimationFrame(raf);ry+=x*.5;rx=Math.max(-60,Math.min(20,rx-y*.35));draw()};
  el.onpointerdown=e=>{at=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(at){mv(e.clientX-at[0],e.pointerType=='mouse'?e.clientY-at[1]:0);at=[e.clientX,e.clientY]}};el.onpointerup=el.onpointercancel=()=>at=null;el.onkeydown=e=>{const k={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(k){e.preventDefault();mv(...k)}};draw();go(b0.ry-(L?-200:200),b0.ry,1500)}

/* رسائل وحركة */
const toast=t=>{let e=$('.toast')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'toast'}));e.setAttribute('role','status');e.innerHTML=UI.toast?UI.toast(t):`<span>${t}</span>`;const d=$('dialog[open]');(d||document.body).append(e);requestAnimationFrame(()=>e.classList.add('on'));clearTimeout(e._h);e._h=setTimeout(()=>e.classList.remove('on'),3400)};
const demo=()=>toast(T('هاد تصميم للعرض، فما بيتصل ولا بيبعت لحدا.','This is a design demo. Nothing is sent or called.'));
function fly(from,id){if(calm)return;const im=from.closest('[data-item]')?.querySelector('img')||$('[data-main] img'),to=$$('[data-cart]').find(e=>{const r=e.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight});if(!im||!to)return;if(UI.fly)return UI.fly(im,to);const a=im.getBoundingClientRect(),b=to.getBoundingClientRect(),c=Object.assign(new Image(),{src:im.currentSrc||im.src,alt:'',className:'fly'});c.style.cssText=`position:fixed;z-index:99;pointer-events:none;object-fit:contain;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;document.body.append(c);const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2;c.animate([{transform:'none'},{transform:`translate(${x*.45}px,${Math.min(y*.5,0)-60}px) scale(.55)`,offset:.45},{transform:`translate(${x}px,${y}px) scale(.05)`,opacity:.7}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>{c.remove();to.classList.remove('hit');void to.offsetWidth;to.classList.add('hit')}}
const night=(on,from)=>{const go=()=>{root.toggleAttribute('data-night',on);mem.set('night',on);say('night');sync()};if(!from||calm||!document.startViewTransition)return go();const r=from.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;root.classList.add('nv');const v=document.startViewTransition(go);v.finished.finally(()=>root.classList.remove('nv'));v.ready.then(()=>root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))}px at ${x}px ${y}px)`]},{duration:650,easing:'cubic-bezier(.6,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})};
document.head.insertAdjacentHTML('beforeend','<style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}::view-transition-group(*){animation-duration:.38s}::view-transition-old(root),::view-transition-new(root){animation-duration:.22s}.nv,.nv *{view-transition-name:none!important}.nv{view-transition-name:root!important}.nv::view-transition-old(root),.nv::view-transition-new(root){animation:none;mix-blend-mode:normal}.nb{white-space:nowrap}bdi{unicode-bidi:isolate}[data-main] img{view-transition-name:pi}</style>');
const copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t);toast(ok)}catch{toast(T('ما قدرنا ننسخه: ','Could not copy: ')+`<bdi>${esc(t)}</bdi>`)}};

/* بيحدّث كل الأزرار والعدّادات. الأزرار بتاخد حالتها من aria-pressed، والنص من data-on / data-off إذا موجودين */
const lab=(b,on)=>{b.setAttribute('aria-pressed',on);const t=on?b.dataset.on:b.dataset.off;if(t)b.textContent=t};
function sync(){const t=tot(),c=(s,n)=>$$(s).forEach(e=>{e.textContent=n;e.hidden=!n});c('[data-n=cart]',t.n);c('[data-n=wish]',wish.length);c('[data-n=cmp]',picks.length);
  $$('[data-add]').forEach(b=>{const p=by(b.dataset.add);if(p){lab(b,cart.has(p.id));if(b.dataset.icon!=null)b.setAttribute('aria-label',(cart.has(p.id)?T('شيل من الطلب: ','Remove from order: '):T('ضيف للطلب: ','Add to order: '))+nm(p))}});
  $$('[data-wish]').forEach(b=>{const p=by(b.dataset.wish);lab(b,wish.includes(p.id));b.setAttribute('aria-label',T('المفضلة: ','Save: ')+nm(p))});$$('[data-pick]').forEach(b=>{const on=picks.includes(by(b.dataset.pick).id);b.type=='checkbox'?b.checked=on:lab(b,on)});
  $$('[data-night-btn]').forEach(b=>b.setAttribute('aria-label',root.hasAttribute('data-night')?T('الوضع النهاري','Light mode'):T('الوضع الليلي','Dark mode')));$$('[data-cur-btn]').forEach(b=>{b.textContent=cur=='usd'?T('ل.س','SYP'):'$';b.setAttribute('aria-label',cur=='usd'?T('اعرض الأسعار بالليرة','Show prices in SYP'):T('اعرض الأسعار بالدولار','Show prices in USD'))});$$('[data-lang-btn]').forEach(b=>{b.textContent=en?'ع':'EN';b.setAttribute('aria-label',en?'العربية':'English')});
  UI.sync?.()}
document.addEventListener('click',e=>{if(e.target.matches('dialog'))return e.target.close();const t=e.target.closest('[data-add],[data-q],[data-wish],button[data-pick],[data-open],[data-close],[data-demo],[data-copy],[data-night-btn],[data-cur-btn],[data-lang-btn]');if(!t)return;const d=t.dataset;
  if(d.add){const p=by(d.add),on=cart.has(p.id);if(on&&d.icon==null)return $('#cart')?.showModal();setQ(p.id,on?0:+(d.qty||1));if(!on){fly(t,p.id);if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(12)}}
  else if(d.q)setQ(d.q,+d.to);else if(d.wish)setW(d.wish);else if(d.pick)pick(d.pick);
  else if(d.open){const g=$('#'+d.open);g.showModal();g.dispatchEvent(new Event('opened'));$('input[type=search]',g)?.select()}else if('close' in d)t.closest('dialog').close();
  else if('demo' in d)demo();else if(d.copy)copy(d.copy,T('نسخناه.','Copied.'));
  else if('nightBtn' in d)night(!root.hasAttribute('data-night'),t);else if('curBtn' in d){cur=cur=='usd'?'syp':'usd';mem.set('cur',cur);say('cur');sync()}else if('langBtn' in d){mem.set('lang',en?'ar':'en');location.reload()}});
document.addEventListener('change',e=>{const c=e.target.closest('input[data-pick]');if(c)pick(c.dataset.pick)});
addEventListener('click',e=>{const a=e.target.closest('a[href*="product.html"]');if(!a)return;const im=a.closest('[data-item]')?.querySelector('img')||$('img',a);if(im){$$('[style*="view-transition-name"]').forEach(x=>x.style.viewTransitionName='');im.style.viewTransitionName='pi'}},true);
if(HTMLScriptElement.supports?.('speculationrules'))document.head.append(Object.assign(document.createElement('script'),{type:'speculationrules',textContent:'{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}'}));
/* الواجهة بتنادي boot() بعد ما تحط الراس والختام */
const boot=()=>{root.toggleAttribute('data-night',mem.get('night',SITE.night??false));sync()};
