/* مشترك بين كل الصفحات. ما في سيرفر: الطلب والمقارنة محفوظين بالمتصفح بس. */
const RATE=145,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,page=document.body.dataset.page;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('mst-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('mst-'+k,JSON.stringify(v))}catch{}}};
const KINDS=[
 {k:'pc',n:'كمبيوترات جاهزة',o:'كمبيوتر جاهز',im:3459},{k:'mini',n:'كمبيوترات صغيرة',o:'كمبيوتر صغير',im:3280},{k:'mon',n:'شاشات',o:'شاشة',im:1735},
 {k:'gpu',n:'كروت شاشة',o:'كرت شاشة',im:2758},{k:'cpu',n:'معالجات',o:'معالج',im:940},{k:'board',n:'لوحات أم',o:'لوحة أم',im:898},{k:'ram',n:'رامات',o:'رام',im:2457},{k:'ssd',n:'تخزين',o:'تخزين',im:1893},{k:'cool',n:'مبرّدات',o:'مبرّد',im:984},{k:'psu',n:'باورات',o:'باور',im:2700},{k:'case',n:'علب',o:'علبة',im:2690},
 {k:'chair',n:'كراسي',o:'كرسي',im:2873},{k:'table',n:'طاولات',o:'طاولة',im:426},{k:'acc',n:'إكسسوارات',o:'إكسسوار',im:2745},{k:'nas',n:'سيرفرات وتخزين شبكي',o:'سيرفر تخزين',im:2882}];
const USE=['نت ودراسة وبرامج مكتب','ألعاب خفيفة ومتوسطة','ألعاب حديثة على شاشة Full HD','ألعاب حديثة على شاشة 2K، ومونتاج','ألعاب 4K ومونتاج تقيل'];
const FOR=['للنت والدراسة وبرامج المكتب','للألعاب الخفيفة والمتوسطة','للألعاب الحديثة على شاشة Full HD','للألعاب الحديثة على شاشة 2K، وللمونتاج','لألعاب 4K والمونتاج التقيل'];
const by=id=>P.find(p=>p.id==id),kind=k=>KINDS.find(x=>x.k==k),isPC=p=>p.k=='pc'||p.k=='mini';
const EDGE=[150,500,1500,3000],band=u=>1+EDGE.filter(x=>u>=x).length;
const f=n=>n.toLocaleString('en-US',{maximumFractionDigits:0}),fd=n=>n.toLocaleString('en-US',{maximumFractionDigits:n<100?2:0}),syp=u=>Math.round(u*RATE/100)*100;
let cur=document.body.dataset.page=='ck'?'syp':mem.get('cur','syp');
const inS=n=>`<span class="nb">${f(n)} ل.س</span>`,inD=u=>`<bdi>$${fd(u)}</bdi>`,money=u=>cur=='usd'?inD(u):inS(syp(u)),other=u=>cur=='usd'?inS(syp(u)):inD(u);
const price=u=>`<div class="pr">${money(u)}<small>${other(u)}</small></div>`;
const lt=s=>String(s).replace(/[A-Za-z0-9$][A-Za-z0-9 .,+\-\/&!%×"$]*[A-Za-z0-9+"%]|[A-Za-z0-9]/g,x=>`<bdi>${x}</bdi>`);
const gbs=g=>!g?'':g>=1024?g/1024+'TB':g+'GB';
const sum=p=>isPC(p)?[p.c,p.r&&`رام ${p.r}GB`,p.d&&`تخزين ${gbs(p.d)}`].filter(Boolean).join('، '):p.s;
const url=p=>`product.html?id=${p.id}`,img=(p,x='')=>`<img src="img/${p.id}.webp" alt="${p.n}" ${x||'loading="lazy"'} decoding="async">`;
const num=p=>p.m?`الموديل <bdi>${p.m}</bdi>`:`رقم المنتج <bdi>${p.id}</bdi>`;
const tagOf=p=>p.soon?'قريباً':p.used?'مستعمل':p.off?'عرض':p.nw?'وصل جديد':'';
const I={s:'<path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5 21 21"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',sun:'<path d="M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',bag:'<path d="M5 8h14l1 12H4zM9 8V6.500a3 3 0 0 1 6 0V8"/>',home:'<path d="M4 11 12 4l8 7v9h-5v-5H9v5H4z"/>',grid:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',fix:'<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3"/>',plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="m5 12.500 4.500 4.500L19 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const tip=(el=$('.logo'))=>{if(!el)return;el.classList.remove('tip');void el.offsetWidth;el.classList.add('tip');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('tip'),900)};
const toast=t=>{let e=$('.toast')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'toast'}));e.setAttribute('role','status');e.innerHTML=FACE()+`<span>${t}</span>`;requestAnimationFrame(()=>{e.classList.add('on');setTimeout(()=>tip(e),250)});clearTimeout(e._h);e._h=setTimeout(()=>e.classList.remove('on'),3400)};
const demo=()=>toast('هاد تصميم للعرض، فما بيتصل ولا بيبعت لحدا.');

/* الطلب */
let cart=new Map(mem.get('cart',[]).filter(([i,q])=>by(i)&&q>0));
const tot=()=>{let u=0,n=0;cart.forEach((q,i)=>{u+=by(i).u*q;n+=q});return{u,n}};
const setQ=(id,q)=>{id=+id;q>0?cart.set(id,Math.min(q,20)):cart.delete(id);mem.set('cart',[...cart]);sync()};
const addBtn=p=>`<button class="add" data-add="${p.id}" aria-pressed="${cart.has(p.id)}" aria-label="${cart.has(p.id)?'شيل':'ضيف'} ${p.n} ${cart.has(p.id)?'من':'لـ'}الطلب">${ico(cart.has(p.id)?'ok':'plus')}</button>`;
const tile=(p,o={})=>`<article class="tile t${band(p.u)}">${tagOf(p)&&!o.notag?`<span class="tag${p.off&&tagOf(p)=='عرض'?' of':''}">${tagOf(p)}</span>`:''}<div class="ph">${img(p)}</div><h3><a href="${url(p)}">${lt(p.n)}</a></h3><p class="sm">${lt(sum(p))}</p><p class="no">${num(p)}</p>${o.cmp?`<label class="cb"><input type="checkbox" data-cmp="${p.id}" ${picks.includes(p.id)?'checked':''}>قارنه</label>`:''}<div class="end">${price(p.u)}${addBtn(p)}</div></article>`;
const line=(p,q)=>`<div class="li t${band(p.u)}"><a class="pi" href="${url(p)}" tabindex="-1" aria-hidden="true">${img(p)}</a><div><h3><a href="${url(p)}">${lt(p.n)}</a></h3><p>${q?'':lt(sum(p))+'<br>'}${num(p)}</p>${q?`<span class="q"><button data-q="${p.id}" data-n="${q+1}" aria-label="زيد">+</button><b>${q}</b><button data-q="${p.id}" data-n="${q-1}" aria-label="${q>1?'نقّص':'شيل من الطلب'}">−</button></span>`:''}</div><div class="pr">${money(p.u*(q||1))}</div></div>`;
const sync=()=>{const t=tot();$$('.cnt').forEach(e=>{e.textContent=t.n;e.hidden=!t.n});$$('[data-add]').forEach(b=>{const p=by(b.dataset.add),on=cart.has(p.id);b.setAttribute('aria-pressed',on);if(b.classList.contains('add')){b.innerHTML=ico(on?'ok':'plus');b.setAttribute('aria-label',`${on?'شيل':'ضيف'} ${p.n} ${on?'من':'لـ'}الطلب`)}else b.textContent=on?'صار بطلبك، شوفه':'ضيفه للطلب'});
  const c=$('#cart .bd');if(c)c.innerHTML=t.n?[...cart].map(([i,q])=>line(by(i),q)).join('')+`<div class="sumr"><span>المجموع</span><div class="pr">${money(t.u)}<small>${other(t.u)}</small></div></div><a class="b1" style="width:100%" href="checkout.html">كمّل الطلب</a>`:`<p class="lead" style="margin:20px 0 26px">طلبك فاضي. قول معك كم، وبنفرجيك شو بيطلعلك.</p><a class="b1" href="index.html">حدّد ميزانيتك</a>`;
  document.dispatchEvent(new Event('cart'))};

/* المقارنة: لحد 4 من نفس النوع */
const grp=p=>p.k=='mini'?'pc':p.k;
let picks=mem.get('cmp',[]).filter(by);
const setP=a=>{picks=a;mem.set('cmp',a);tray()};
const pick=id=>{id=+id;const p=by(id);if(picks.includes(id))return setP(picks.filter(x=>x!=id));if(picks.length&&grp(by(picks[0]))!=grp(p)){toast(`بديت مقارنة جديدة لـ${kind(p.k).n}.`);return setP([id])}if(picks.length>3){toast('فيك تقارن لحد 4 سوا. شيل واحد بالأول.');return tray()}setP([...picks,id])};
function tray(){$$('[data-cmp]').forEach(c=>c.checked=picks.includes(+c.dataset.cmp));$$('[data-cmpb]').forEach(b=>{const on=picks.includes(+b.dataset.cmpb);b.textContent=on?'صار بالمقارنة':'ضيفه للمقارنة'});const t=$('.tray');if(!t)return;t.classList.toggle('on',picks.length>0&&page!='cmp');t.innerHTML=picks.map(i=>`<span class="mi t${band(by(i).u)}">${img(by(i))}<button data-un="${i}">شيل ${by(i).n} من المقارنة</button></span>`).join('')+`<p>${picks.length<2?'اختار واحد كمان لتقارن':`${picks.length} جاهزين للمقارنة`}</p>${picks.length>1?`<a class="b1" href="compare.html?ids=${picks.join('-')}">قارن بينهم</a>`:`<button class="b1" data-un="${picks[0]}">إلغاء</button>`}`;document.dispatchEvent(new Event('picks'))}

/* البحث: بيفهم العربي والموديل ورقم المنتج */
const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,''),sq=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const SYN={'كيس':'علبه','كيسه':'علبه','صندوق':'علبه','كارت':'كرت','مازر':'لوحه','ماذر':'لوحه','بورد':'لوحه','بروسيسور':'معالج','هارد':'تخزين','مبرد':'مبرّد','لعب':'العاب','جيمنج':'العاب','جيمينغ':'العاب','تجميعه':'كمبيوتر','ماك':'mac','ديل':'dell','لينوفو':'lenovo','اسوس':'asus','ريزن':'ryzen','انتل':'intel','دراسه':'دراسه'};
const hay=p=>p._h??=norm([p.n,p.b,p.m,p.id,kind(p.k).n,kind(p.k).o,sum(p),isPC(p)?USE[p.t]:'',tagOf(p),...p.sp.flat()].join(' '));
const find=q=>{const w=norm(q).split(/\s+/).filter(Boolean).map(x=>norm(SYN[x]||x)),z=sq(q);if(!w.length)return[];return P.filter(p=>p.id==q.trim()||w.every(x=>hay(p).includes(x))||(z.length>3&&sq(hay(p)).includes(z))).map(p=>[p,(p.id==q.trim()?99:0)+w.filter(x=>norm(p.n+' '+kind(p.k).o+' '+kind(p.k).n).includes(x)).length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};

/* الوضع الليلي: الدايرة بتفتح من الزر */
const night=(on,from)=>{const go=()=>{root.toggleAttribute('data-night',on);mem.set('night',on);$$('.nt').forEach(b=>{b.innerHTML=ico(on?'sun':'moon');b.setAttribute('aria-label',on?'الوضع النهاري':'الوضع الليلي')});document.dispatchEvent(new Event('night'))};
  if(!from||calm||!document.startViewTransition)return go();const r=from.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;root.classList.add('nv');const vt=document.startViewTransition(go);vt.finished.finally(()=>root.classList.remove('nv'));vt.ready.then(()=>root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))}px at ${x}px ${y}px)`]},{duration:650,easing:'cubic-bezier(.6,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})};

/* الراس والختام والنوافذ */
const NAV=[['category.html?k=pc','كمبيوترات جاهزة','pc'],['category.html?k=parts','قطع','parts'],['category.html?k=mon','شاشات','mon'],['category.html?k=desk','كراسي وطاولات','desk'],['build.html','ركّب جهازك','build'],['compare.html','قارن','cmp']];
const qk=new URLSearchParams(location.search).get('k'),here=x=>page=='cat'?(qk==x||(!qk&&x=='pc')):page==x;
$('#hd').outerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="lgg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1932" y2="0"><stop stop-color="#38A0C0"/><stop offset=".25" stop-color="#328EB5"/><stop offset=".5" stop-color="#2F7CAB"/><stop offset=".75" stop-color="#286DA1"/><stop offset="1" stop-color="#235996"/></linearGradient></svg><p class="strip">متجر تجريبي من أعمالنا، والاسم وهمي</p><header class="top"><a class="logo" href="index.html" aria-label="Mister Technology، الرئيسية">${FACE()}${WORD()}</a><nav aria-label="الأقسام">${NAV.map(([h,n,k])=>`<a href="${h}"${here(k)?' aria-current="page"':''}>${n}</a>`).join('')}</nav><div class="acts"><button class="ic" data-open="srch" aria-label="بحث">${ico('s')}</button><button class="ic cur" aria-label="بدّل العملة"></button><button class="ic nt"></button><button class="ic cartb" data-open="cart" aria-label="طلبي">${ico('bag')}<span class="cnt" hidden></span></button></div></header>`;
$('#ft').outerHTML=`<footer class="fin"><div class="in"><div><h2>شرّفت</h2><p class="say" role="status">المحل مفتوح 6 أيام بالأسبوع، من 10 الصبح لـ8 المسا.</p></div><div class="adr"><div><h3>احكي معنا</h3><button data-demo style="font:800 26px/1.4 var(--h);direction:ltr;min-height:44px">0991146677</button><p>اتصال أو واتساب، نفس الرقم.</p></div><div><h3>دمشق</h3><p>توصيل لكل المحافظات، والدفع بالليرة السورية حصراً.</p></div><div><h3>بالموقع</h3><a href="category.html?k=pc">كمبيوترات جاهزة</a><a href="build.html">ركّب جهازك</a><a href="compare.html">المقارنة</a></div><div><h3>خدمتك</h3><a href="index.html#qist">التقسيط</a><a href="index.html#talk">الصيانة والكفالة</a><a href="index.html#talk">حلول الشركات</a></div></div></div><button class="boss" aria-label="شعار Mister Technology">${LOGO()}</button></footer><p class="note">متجر تجريبي من أعمالنا. الاسم وهمي، والمنتجات والأسعار للعرض بس.</p><a class="by" href="tel:+963991146677" aria-label="تصميم وبرمجة المهندس يزن عرفه، 0991146677"><span class="r1"><i></i><span><small>تصميم وبرمجة</small><b>المهندس يزن عرفه</b></span></span><span class="r2"><b class="tel">0991146677</b><i></i></span></a>`;
document.body.insertAdjacentHTML('beforeend',`<nav class="foot-nav" aria-label="تنقّل سريع"><a href="index.html"${page=='home'?' aria-current="page"':''}>${ico('home')}الرئيسية</a><a href="category.html?k=all"${page=='cat'?' aria-current="page"':''}>${ico('grid')}المنتجات</a><a href="build.html"${page=='build'?' aria-current="page"':''}>${ico('fix')}ركّب</a><button data-open="cart">${ico('bag')}<span class="cnt" hidden></span>طلبي</button></nav><div class="tray" role="region" aria-label="المقارنة"></div>
<dialog class="side" id="cart" aria-label="طلبي"><header><h2>طلبي</h2><button class="ic" data-close aria-label="سكّر">${ico('x')}</button></header><div class="bd"></div></dialog>
<dialog class="srch" id="srch" aria-label="بحث"><header><label for="qq">دوّر باسم القطعة أو الموديل أو رقم المنتج</label><button class="ic" data-close aria-label="سكّر">${ico('x')}</button></header><input id="qq" type="search" autocomplete="off" enterkeyhint="search" placeholder="كرت شاشة 5060"><div class="res" aria-live="polite"></div></dialog>`);
const showRes=()=>{const q=$('#qq').value,r=find(q);$('.res').innerHTML=!q.trim()?'':r.length?r.slice(0,7).map(p=>line(p)).join('')+`<a class="tx" href="category.html?k=all&q=${encodeURIComponent(q)}">شوف كل النتائج (${r.length})</a>`:`<p class="lead" style="margin-top:20px">ما لقينا شي بهالاسم. جرّب كلمة أقصر، متل «شاشة» أو «5060».</p>`};
$('#qq').oninput=showRes;$('#qq').onkeydown=e=>{if(e.key=='Enter'&&find(e.target.value).length)location.href=`category.html?k=all&q=${encodeURIComponent(e.target.value)}`};
const setCur=c=>{cur=c;mem.set('cur',c);$$('.cur').forEach(b=>{b.textContent=c=='usd'?'ل.س':'$';b.setAttribute('aria-label',c=='usd'?'اعرض الأسعار بالليرة':'اعرض الأسعار بالدولار')})};
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-q],[data-open],[data-close],[data-un],[data-cmpb],[data-demo],.nt,.cur,.boss');
  if(e.target.matches('dialog'))return e.target.close();if(!t)return;const d=t.dataset;
  if(d.add){const id=+d.add,on=cart.has(id);if(on&&!t.classList.contains('add')){$('#cart').showModal();return}setQ(id,on?0:1);if(!on){tip();fly(t,id);if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(12)}}
  else if(d.q)setQ(d.q,+d.n);
  else if(d.open){$('#'+d.open).showModal();if(d.open=='srch')$('#qq').select()}
  else if('close' in d)t.closest('dialog').close();
  else if(d.un)pick(d.un);else if(d.cmpb)pick(d.cmpb);
  else if('demo' in d)demo();
  else if(t.matches('.nt'))night(!root.hasAttribute('data-night'),t);
  else if(t.matches('.cur')){setCur(cur=='usd'?'syp':'usd');document.dispatchEvent(new Event('cur'));sync()}
  else if(t.matches('.boss')){tip(t);const L=['أهلا وسهلا، المحل محلك.','إذا محتار، قول معك كم وبنمشي سوا.','جهازك بيوصل على كل المحافظات.','الكفالة سنة هاردوير، و3 سنين سوفتوير على أغلب الأجهزة.'];t._i=((t._i??-1)+1)%L.length;$('.fin .say').textContent=L[t._i]}
});
document.addEventListener('change',e=>{const c=e.target.closest('[data-cmp]');if(c)pick(c.dataset.cmp)});
/* الحركة */
/* القطعة بتطير لسلة الطلب، فبتعرف وين راحت */
function fly(from,id){if(calm)return;const im=from.closest('.tile')?.querySelector('img')||$('#pc img')||$('#st img'),to=$$('.cnt').map(e=>e.parentElement).find(e=>e.offsetParent||e.getBoundingClientRect().width);if(!im||!to)return;const a=im.getBoundingClientRect(),b=to.getBoundingClientRect(),c=Object.assign(new Image(),{src:`img/${id}.webp`,alt:'',className:'fly'});c.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;document.body.append(c);
  const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2;c.animate([{transform:'none'},{transform:`translate(${x*.45}px,${Math.min(y*.5,0)-60}px) scale(.55)`,offset:.45},{transform:`translate(${x}px,${y}px) scale(.05)`,opacity:.7}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>{c.remove();const n=$('.cnt',to);n.classList.remove('hit');void n.offsetWidth;n.classList.add('hit')}}
/* شعار الختام بيتجمّع لما توصله */
if(!calm&&'IntersectionObserver' in window){const y=$('.by');y.classList.add('off');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){y.classList.remove('off');o.disconnect()}},{threshold:.6}).observe(y)}
{const b=$('.fin .boss');if(!calm&&'IntersectionObserver' in window){b.classList.add('pre');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){b.classList.remove('pre');setTimeout(()=>b.classList.add('set'),2100);o.disconnect()}},{threshold:.35}).observe(b)}}
$$('.want h2,.duo h2,.talk h2,.near h2').forEach(h=>{h.classList.add('hw');h.innerHTML=`<span>${h.innerHTML}</span><i class="wire" aria-hidden="true"></i>`});
/* الصفحة الجاية بتتحمّل أول ما تقرّب عليها، فبتفتح فوراً */
if(window.HTMLScriptElement?.supports?.('speculationrules'))document.head.append(Object.assign(document.createElement('script'),{type:'speculationrules',textContent:'{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}'}));
addEventListener('click',e=>{const a=e.target.closest('.tile a,.li a,.pc,#see');if(!a?.href?.includes('product.html'))return;const im=a.closest('.tile,.li')?.querySelector('img')||$('#pc img');if(im){$$('[style*="view-transition-name"]').forEach(x=>x.style.viewTransitionName='');im.style.viewTransitionName='pi'}},true);
setCur(cur);night(mem.get('night',false));sync();tray();
