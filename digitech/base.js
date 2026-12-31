/* مشترك بين كل صفحات النموذج. ما في سيرفر ولا نظام: السلة محفوظة بالمتصفح بس. */
const RATE=145, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], root=document.documentElement;
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('dgt-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('dgt-'+k,JSON.stringify(v))}catch{}}};
const by=id=>P.find(p=>p.id==id), catOf=k=>CATS.find(c=>c.k==k), art=a=>`<svg viewBox="0 0 140 120" aria-hidden="true"><use href="#${a}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const WA=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.6z"/></svg>`, LOGO=`<span>D</span><span class="mid"><span class="i">ı</span><span>g</span><span class="i">ı</span><svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="M3 26Q50 -20 97 26" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg></span><span class="t">Tech</span>`;
const page=document.body.dataset.page;
let cur=mem.get('cur','syp'), cart=new Map(mem.get('cart',[]).filter(([id,q])=>by(id)&&by(id).ok&&q>0)), last=null;
const syp=u=>Math.round(u*RATE/50)*50, f=n=>n.toLocaleString('en-US',Number.isInteger(n)?{}:{minimumFractionDigits:2,maximumFractionDigits:2});
const inS=n=>`${f(n)}\u00A0ل.س`, inD=n=>`<span class="ltr">$${f(Math.round(n*100)/100)}</span>`;
const money=(u,q=1)=>cur=='syp'?inS(syp(u)*q):inD(u*q), other=(u,q=1)=>cur=='syp'?inD(u*q):inS(syp(u)*q);
const price=(u,q=1)=>`<div class="price">${money(u,q)}<small>${other(u,q)}</small></div>`;
const total=(c=cart)=>{let n=0,s=0,d=0;c.forEach((q,id)=>{n+=q;s+=syp(by(id).u)*q;d+=by(id).u*q});return{n,s,d,main:cur=='syp'?inS(s):inD(d),alt:cur=='syp'?inD(d):inS(s)}};
const ctl=id=>{const p=by(id),q=cart.get(id)||0;return `<span data-ctl="${id}">${!p.ok?`<button class="askb" data-demo="ask" aria-label="اسأل عن ${p.n}">اسأل عنه</button>`:q?`<span class="qty"><button data-d="1" data-id="${id}" aria-label="زيد ${p.n}">+</button><span>${q}</span><button data-d="-1" data-id="${id}" aria-label="نقّص ${p.n}">−</button></span>`:`<button class="add" data-d="1" data-id="${id}" aria-label="ضيف ${p.n} للطلب">ضيف للطلب</button>`}</span>`};
const url=p=>`product.html?id=${p.id}`, led=p=>`<span class="st${p.ok?'':' ask'}">${p.ok?'متوفر':'مو متوفر هلق'}</span>`;
const pic=(p,k=0)=>`<img src="${p.im[k]}" alt="${p.n}" loading="lazy" decoding="async">`;
const card=(p,x='')=>`<article class="p${x}"><a class="stage" href="${url(p)}" tabindex="-1" aria-hidden="true">${pic(p)}</a><div class="info"><div class="top">${led(p)}${p.d3?'<span class="has3">3D</span>':''}</div><h3><a href="${url(p)}">${p.n}</a></h3>${mod(p)}<p>${p.s}</p><div class="buy">${price(p.u)}${ctl(p.id)}</div></div>${page=='cat'?cmpBtn(p):''}</article>`;
const lat=s=>/[\u0600-\u06FF]/.test(s)?s:`<span class="ltr">${s}</span>`;
const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652\u200E\u200F]/g,'');
const sq=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const code=m=>`<bdi dir="ltr">${m.split(' ').map(x=>`<span>${x}</span>`).join(' ')}</bdi>`; /* الرقم ما بينكسر بنصّه */
const mod=p=>`<span class="mod">${p.m?'الموديل':'رقم المنتج'} ${code(p.m||p.no)}</span>`;
const find=q=>{const w=norm(q).split(/\s+/).filter(Boolean);return P.filter(p=>{const h=norm([p.n,p.s,p.t,p.b,p.m,p.no,catOf(p.c).n,...p.sp.flat()].join(' ')),z=sq(p.m+' '+p.no+' '+p.n);return w.every(x=>h.includes(x))||(sq(q).length>3&&z.includes(sq(q)))}).sort((a,b)=>norm(b.n+b.t).includes(w[0])-norm(a.n+a.t).includes(w[0])||b.ok-a.ok)};
const orderHTML=(c=cart)=>{const t=total(c);return t.n?`مرحبا، بدي اطلب:<ul>${[...c].map(([id,q])=>`<li class="${id==last?'new':''}"><span>${q>1?q+' × ':''}${by(id).n.replace(/\u00a0/g,' ')}<small>${mod(by(id))}</small></span><span>${money(by(id).u,q)}</span></li>`).join('')}</ul><div class="sum"><span>المجموع</span><span>${t.main}</span></div>`:'مرحبا، بدي اطلب…'};

/* header, drawings */
document.currentScript.insertAdjacentHTML('afterend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="router" viewBox="0 0 140 120"><g class="f-blk"><rect x="20" y="22" width="7" height="66" rx="3.5"/><rect x="50" y="12" width="7" height="76" rx="3.5"/><rect x="83" y="12" width="7" height="76" rx="3.5"/><rect x="113" y="22" width="7" height="66" rx="3.5"/></g><path class="f-dev2" d="M18 80h104l12 14H6z"/><rect class="f-dev" x="6" y="92" width="128" height="24" rx="6"/><rect class="f-blk2" x="14" y="116" width="16" height="4"/><rect class="f-blk2" x="110" y="116" width="16" height="4"/><g class="led"><circle cx="54" cy="104" r="3"/><circle cx="65" cy="104" r="3"/><circle cx="76" cy="104" r="3"/><circle cx="87" cy="104" r="3"/></g></symbol>
<symbol id="switch" viewBox="0 0 140 120"><path class="f-dev3" d="M12 70h116l10 12H2z"/><rect class="f-blk" x="2" y="80" width="136" height="36" rx="4"/><rect class="f-blk2" x="12" y="116" width="14" height="4"/><rect class="f-blk2" x="114" y="116" width="14" height="4"/><g class="f-dev2"><path d="M12 94h13v14H12zM28 94h13v14H28zM44 94h13v14H44zM60 94h13v14H60zM76 94h13v14H76zM92 94h13v14H92z"/></g><path class="f-blk2" d="M15 98h7v10h-7zM31 98h7v10h-7zM47 98h7v10h-7zM63 98h7v10h-7zM79 98h7v10h-7zM95 98h7v10h-7z"/><g class="led"><circle cx="18" cy="88" r="2"/><circle cx="34" cy="88" r="2"/><circle cx="50" cy="88" r="2"/><circle cx="66" cy="88" r="2"/><circle cx="125" cy="100" r="3.4"/></g></symbol>
<symbol id="ap" viewBox="0 0 140 120"><circle class="f-dev2" cx="70" cy="66" r="54"/><circle class="f-dev" cx="70" cy="63" r="51"/><circle class="f-dev2" cx="70" cy="63" r="25"/><circle class="f-dev" cx="70" cy="63" r="22"/><circle class="led" cx="70" cy="63" r="5"/></symbol>
<symbol id="ups" viewBox="0 0 140 120"><path class="f-blk2" d="M98 12l10 6v98l-10 4z"/><rect class="f-blk" x="40" y="8" width="60" height="112" rx="7"/><rect class="lcdbg" x="49" y="19" width="42" height="26" rx="3"/><path class="f-blk2" d="M55 38V29h5v9zM63 38V27h5v11zM71 38V25h5v13zM79 38V23h5v15z"/><circle class="f-glass" cx="70" cy="60" r="8"/><circle class="led" cx="70" cy="60" r="3"/><path class="f-blk2" d="M50 80h40v4H50zM50 89h40v4H50zM50 98h40v4H50z"/></symbol>
<symbol id="minibat" viewBox="0 0 140 120"><path d="M34 88C6 88 8 46 40 46" fill="none" class="cable" style="stroke:var(--glass);stroke-width:5"/><rect class="f-blk2" x="36" y="41" width="16" height="10" rx="2"/><path class="f-dev2" d="M42 62h82l8 12H34z"/><rect class="f-dev" x="34" y="72" width="98" height="48" rx="8"/><path class="f-blk" d="M46 98h16v9H46zM68 98h16v9H68z"/><circle class="f-blk" cx="97" cy="102" r="5"/><circle class="f-blk" cx="113" cy="102" r="5"/><g class="led"><circle cx="50" cy="84" r="2.6"/><circle cx="59" cy="84" r="2.6"/><circle cx="68" cy="84" r="2.6"/><circle cx="77" cy="84" r="2.6"/></g></symbol>
<symbol id="laptop" viewBox="0 0 140 120"><rect class="f-blk" x="20" y="28" width="100" height="78" rx="5"/><rect class="f-screen" x="25" y="33" width="90" height="66" rx="2"/><path d="M25 99V80c24-22 42 6 90-32v51z" fill="#F28A2E"/><path d="M25 99V90c34-14 54 4 90-18v27z" fill="#33363E"/><circle cx="46" cy="50" r="5" fill="#8CC63E"/><circle cx="80" cy="50" r="5" fill="#8CC63E"/><path d="M46 45q17-14 34 0" fill="none" stroke="#5D5F65" stroke-width="2"/><path class="f-dev2" d="M6 106h128v6q0 8-10 8H16q-10 0-10-8z"/><path class="f-dev3" d="M56 106h28v3q0 3-4 3H60q-4 0-4-3z"/></symbol>
<symbol id="tower" viewBox="0 0 140 120"><path class="f-blk2" d="M40 6l-10 6v104l10 4z"/><rect class="f-blk" x="38" y="4" width="70" height="114" rx="5"/><rect class="f-blk2" x="45" y="11" width="56" height="86" rx="3"/><g fill="none" stroke-width="4"><circle cx="73" cy="34" r="17" stroke="#F28A2E"/><circle cx="73" cy="75" r="17" stroke="#F28A2E"/></g><g class="f-glass"><path d="M73 22q9 5 0 12-9-7 0-12zM85 34q-5 9-12 0 7-9 12 0zM73 46q-9-5 0-12 9 7 0 12zM61 34q5-9 12 0-7 9-12 0zM73 63q9 5 0 12-9-7 0-12zM85 75q-5 9-12 0 7-9 12 0zM73 87q-9-5 0-12 9 7 0 12zM61 75q5-9 12 0-7 9-12 0z"/></g><circle class="led" cx="50" cy="107" r="3"/><path class="f-glass" d="M60 105h16v4H60z"/><path class="f-blk2" d="M44 118h12v2H44zM90 118h12v2H90z"/></symbol>
<symbol id="printer" viewBox="0 0 140 120"><path class="f-dev" d="M42 22h56v34H42z"/><path class="f-dev3" d="M50 31h40v3H50zM50 39h30v3H50z"/><path class="f-dev2" d="M20 52h100l12 12H8z"/><rect class="f-dev" x="8" y="62" width="124" height="52" rx="7"/><rect class="f-blk" x="30" y="84" width="80" height="12" rx="3"/><path class="f-dev2" d="M36 92h68l6 18H30z"/><circle class="led" cx="119" cy="74" r="3.5"/><rect class="f-blk" x="92" y="71" width="19" height="7" rx="2"/><path class="f-blk2" d="M18 114h16v6H18zM106 114h16v6h-16z"/></symbol>
<symbol id="ssd" viewBox="0 0 140 120"><path class="f-blk2" d="M106 28l8 5v82l-8 5z"/><rect class="f-blk" x="36" y="24" width="72" height="96" rx="6"/><rect x="36" y="78" width="72" height="22" fill="#F28A2E"/><path class="f-dev" d="M46 36h34v7H46zM46 48h22v4H46z"/><circle class="led" cx="97" cy="39" r="3.5"/></symbol>
<symbol id="ram" viewBox="0 0 140 120"><path class="f-blk" d="M4 60q0-6 6-6h22l6-8h64l6 8h22q6 0 6 6v48H4z"/><path d="M30 62h80l-8 14H38z" fill="#F28A2E"/><path class="f-glass" d="M14 82h112v5H14zM14 92h112v5H14z"/><path d="M8 108h58v12H8zM74 108h58v12H74z" fill="#E1B552"/><path class="f-blk2" d="M17 108h2v12h-2zM27 108h2v12h-2zM37 108h2v12h-2zM47 108h2v12h-2zM57 108h2v12h-2zM83 108h2v12h-2zM93 108h2v12h-2zM103 108h2v12h-2zM113 108h2v12h-2zM123 108h2v12h-2z"/></symbol>
<symbol id="kbd" viewBox="0 0 140 120"><path class="f-blk2" d="M2 112h136v3q0 5-6 5H8q-6 0-6-5z"/><path class="f-blk" d="M14 68h112l12 44H2z"/><g class="f-dev2"><path d="M20 73h11l-1 7H18zM34 73h11v7H33zM48 73h11v7H48zM62 73h11v7H62zM76 73h11v7H76zM90 73h11l1 7H91zM104 73h11l2 7h-12z"/><path d="M16 84h13l-1 8H14zM32 84h12v8H31zM47 84h12v8H46zM62 84h12v8H62zM77 84h12l1 8H77zM92 84h12l1 8H93z"/><path d="M12 96h14l-1 9H10zM30 96h70l1 9H29zM104 96h16l3 9h-18z"/></g><path d="M107 84h12l2 8h-13z" fill="#F28A2E"/></symbol>
<symbol id="bank" viewBox="0 0 140 120"><path class="f-dev3" d="M96 18l8 6v88l-8 8z"/><rect class="f-dev" x="42" y="14" width="56" height="106" rx="11"/><path class="f-blk" d="M52 14h14v5H52zM74 14h14v5H74z"/><g class="led"><circle cx="58" cy="36" r="3"/><circle cx="66" cy="36" r="3"/><circle cx="74" cy="36" r="3"/><circle cx="82" cy="36" r="3" opacity=".3"/></g><path d="M73 58L58 82h11l-3 18 16-25H70z" fill="#F28A2E"/></symbol>
<symbol id="screen" viewBox="0 0 140 120"><rect class="f-blk" x="6" y="18" width="128" height="80" rx="5"/><rect class="f-screen" x="11" y="23" width="118" height="68" rx="2"/><path d="M11 91V74c34-24 60 6 118-34v51z" fill="#F28A2E"/><path class="f-blk" d="M62 98h16v16H62z"/><path class="f-blk2" d="M42 114h56v6H42z"/></symbol>
</defs></svg>
<p class="note">تصميم مقترح من أعمالنا، مو الموقع الرسمي للشركة. المنتجات والأسعار للتجربة.</p>
<header><div class="wrap bar">
  <a class="logo" href="index.html" aria-label="Digitech، الصفحة الرئيسية">${LOGO}</a>
  <form class="search" role="search" action="category.html"><label class="sr" for="s">ابحث عن منتج</label><input id="s" name="q" type="search" placeholder="دوّر على راوتر، UPS، لابتوب" autocomplete="off"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="9.5" cy="9.5" r="6.5"/><path d="M14.5 14.5L20 20"/></svg><div class="sug" id="sug" hidden></div></form>
  <div class="cur" role="group" aria-label="عملة الأسعار"><button data-cur="syp">ل.س</button><button data-cur="usd">$</button></div>
  ${page=='home'?'':'<button class="mode" id="power" role="switch" aria-label="الوضع النهاري" title="نهاري أو ليلي"><svg class="sun" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3L7 7M17 17l1.7 1.7M5.3 18.7L7 17M17 7l1.7-1.7"/></svg><svg class="moon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z"/></svg></button>'}
  <a class="mine" href="checkout.html">طلبي <span class="count" data-count>0</span></a>
</div></header>`);
function foot(){
  document.currentScript.insertAdjacentHTML('beforebegin',`<footer class="end"><div class="wrap">
  <div class="sign" id="sign"><span class="logo" aria-hidden="true">${LOGO}</span></div>
  <p class="slogan">التكنولوجيا الرقمية، خيارك الذكي.</p>
  <div class="ft">
    <div><h3>احكي معنا</h3><button class="num ltr" data-demo="call">+963 953 224 042</button><p>العنوان وساعات الدوام: بينضافوا من المحل</p></div>
    <div><h3>الأقسام</h3><ul class="two">${CATS.map(c=>`<li><a href="category.html?c=${c.k}">${c.n}</a></li>`).join('')}<li><a href="build.html">جمّع كمبيوترك</a></li><li><a href="compare.html">قارن منتجين</a></li></ul></div>
    <div><h3>تابعنا</h3><ul><li><a href="https://www.facebook.com/DigiTech.Store" rel="noopener">فيسبوك</a></li><li><a href="https://www.instagram.com/digitech.syr/" rel="noopener">إنستغرام</a></li><li><a href="https://whatsapp.com/channel/0029VbBXXgTEFeXuRv7g5p1y" rel="noopener">قناة واتساب</a></li></ul></div>
  </div>
  <a class="by" href="tel:+963991146677" aria-label="تصميم وبرمجة المهندس يزن عرفه، 0991146677"><span class="who"><small>تصميم وبرمجة</small><b>المهندس يزن عرفه</b></span><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="w" pathLength="1" d="M100 86C82 -14 18 -14 0 86"/><path class="m" pathLength="1" d="M100 50C35 50 0 62 0 110"/></svg><b class="tel ltr">0991146677</b></a>
</div></footer>
<nav class="tabs" aria-label="التنقل">
  <a href="index.html"${page=='home'?' aria-current="page"':''}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>الرئيسية</a>
  <a href="index.html#cats"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 20h18M6 16V8M11 16V4M16 16v-6M20 16v-9"/></svg>الأقسام</a>
  <a href="category.html"${page=='cat'||page=='prod'?' aria-current="page"':''}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.5" r="1"/></svg>المنتجات</a>
  <a href="build.html"${page=='build'?' aria-current="page"':''}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="14" r="3.2"/><path d="M9 7h6"/></svg>جمّع</a>
  <a href="checkout.html"${page=='out'?' aria-current="page"':''}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.6z"/></svg><span class="count" data-count>0</span>طلبي</a>
</nav><div class="toast" id="toast" role="status"></div>`);
  const by=$('.by');if('IntersectionObserver' in window){by.classList.add('off');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){by.classList.remove('off');o.disconnect()}},{threshold:.6}).observe(by)}
}
let tt;const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),4200)};
const hooks={paint:[],cart:[],add:[],power:[]}, run=k=>hooks[k].forEach(h=>h());
function count(){const {n}=total();$$('[data-count]').forEach(e=>{e.hidden=!n;if(e.textContent!=n){e.textContent=n;e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}})}
function change(id,d){
  const q=(cart.get(id)||0)+d; q>0?cart.set(id,q):cart.delete(id); if(d>0)last=id; mem.set('cart',[...cart]);
  const back=document.activeElement?.closest('[data-ctl]')?.dataset.ctl==id;
  $$(`[data-ctl="${id}"]`).forEach(e=>e.outerHTML=ctl(id)); count(); run('cart'); if(d>0)run('add'); last=null;
  if(back)[...$$(`[data-ctl="${id}"] button`)].find(b=>b.offsetParent&&(b.dataset.d==d||!cart.get(id)))?.focus({preventScroll:true});
}
function power(on){root.dataset.power=on?'on':'off';mem.set('power',on);$('#power')?.setAttribute('aria-checked',on);run('power')}
function paint(){$$('[data-cur]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.cur==cur));count();run('paint')}
document.addEventListener('click',e=>{
  const l=e.target.closest('a[href^="product.html"]'); if(l){const i=l.closest('.p,li,.sug')?.querySelector('img');if(i&&!$('.track'))i.style.viewTransitionName='photo'}
  if(!e.target.closest('.search'))$('#sug').hidden=true;
  const b=e.target.closest('button'); if(!b)return; const d=b.dataset;
  if(b.id=='power')power(root.dataset.power=='off');
  else if(d.id)change(+d.id,+d.d);
  else if(d.cur){cur=d.cur;mem.set('cur',cur);paint()}
  else if(d.demo)toast({call:'بالموقع الحقيقي هون بيتصل مباشرة. هاد نموذج للشكل بس.',ask:'بالموقع الحقيقي هون بيفتح واتساب ومكتوب اسم المنتج. هاد نموذج للشكل بس.'}[d.demo]);
});
$('#s').addEventListener('input',e=>{
  const q=e.target.value.trim(),g=$('#sug'); if(q.length<2){g.hidden=true;return}
  const r=find(q); g.hidden=false;
  g.innerHTML=r.length?r.slice(0,5).map(p=>`<a href="${url(p)}">${pic(p)}<b>${p.n}${mod(p)}</b>${price(p.u)}</a>`).join('')+(r.length>5?`<a class="more" href="category.html?q=${encodeURIComponent(q)}">شوف كل النتائج (${r.length})</a>`:''):`<p>ما لقينا "${esc(q)}". جرّب كلمة أقصر.</p>`;
});
document.addEventListener('keydown',e=>{if(e.key=='Escape')$('#sug').hidden=true});
document.addEventListener('focusin',e=>{if(!e.target.closest('.search'))$('#sug').hidden=true});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

/* what will the UPS keep on */
const DEV=[['راوتر',12],['لابتوب',65],['شاشة',30],['كمبيوتر مكتب',200],['كمبيوتر ألعاب',450],['كاميرات مع مسجّل',60]];
let devs=new Set([0,2,3]);
function load(el,ups){
  const w=[...devs].reduce((s,i)=>s+DEV[i][1],0), list=P.filter(p=>p.w&&p.ok).sort((a,b)=>a.u-b.u), best=ups||list.find(p=>p.w>=w*1.25), cap=best?.w, pc=cap?Math.round(w/cap*100):0, over=!best||pc>80;
  el.innerHTML=`<div class="wrap"><div><h2>شو بدك يضل شغّال؟</h2><p class="lede">${ups?'اختار أجهزتك، ومنقلّك إذا هالـUPS بيكفيها.':'اختار أجهزتك، ومنقلّك أنسب UPS إلها.'}</p><div class="devs">${DEV.map(([n,x],i)=>`<button data-dev="${i}" aria-pressed="${devs.has(i)}">${n} <span class="ltr">${x}W</span></button>`).join('')}</div><p class="hint">الأرقام تقريبية. طابعة الليزر ما بتنوصل على الـUPS لأنها بتسحب كهربا كتير لما تحمي.</p></div>
  <div class="meter${over&&w?' over':''}" aria-live="polite"><div class="lcd2"><span>${w}${best?` / ${cap}`:''} W</span><small>${best?pc+'%':'---'}</small></div><div class="barl"><i style="transform:scaleX(${Math.min(1,best?w/cap:1)})"></i></div><p>${!w?'اختار جهاز واحد على الأقل.':ups?(pc>100?`أجهزتك أكبر من قدرته. ${alt(w)}`:pc>80?`بيشغّلهم، بس بدون هامش. ${alt(w)}`:'بيكفيهم وبيضل فيه هامش أمان.'):best?`الأنسب: <a href="${url(best)}">${best.n}</a> بسعر ${money(best.u)}`:'بدك UPS أكبر. اسألنا على واتساب ومنحسبها سوا.'}</p></div></div>`;
  function alt(w){const b=list.find(p=>p.w>=w*1.25);return b?`الأنسب: <a href="${url(b)}">${b.n}</a>`:'اسألنا على واتساب ومنحسبها سوا.'}
}
function loadOn(el,ups){load(el,ups);hooks.paint.push(()=>load(el,ups));el.addEventListener('click',e=>{const b=e.target.closest('[data-dev]');if(!b)return;const i=+b.dataset.dev;devs.has(i)?devs.delete(i):devs.add(i);load(el,ups);el.querySelector(`[data-dev="${i}"]`).focus({preventScroll:true})})}

/* لوحة اختيار: بتطلع من تحت عالموبايل، ومن الجنب عالكمبيوتر */
function sheet(title,html){
  let d=$('#sheet'); if(!d){document.body.insertAdjacentHTML('beforeend','<dialog class="sheet" id="sheet" aria-labelledby="sheett"><div class="sh-top"><h2 id="sheett"></h2><button data-sheet="x">سكّر</button></div><div class="sh-body" id="sheetb"></div></dialog>');d=$('#sheet');
    d.addEventListener('click',e=>{if(e.target==d||e.target.closest('[data-sheet=x]'))d.close()})}
  $('#sheett').textContent=title; $('#sheetb').innerHTML=html; if(!d.open)d.showModal(); $('#sheetb').scrollTop=0; return d;
}
