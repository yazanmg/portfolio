/* المقارنة: لحد 4 منتجات من نفس النوع */
const KIND=p=>p.c=='laptop'?'لابتوبات':/^UPS/.test(p.t)?'UPS':p.c=='print'?'طابعات':{'راوتر':'راوترات','نقطة بث':'نقاط بث','Mesh':'أجهزة Mesh','سويتش':'سويتشات','بطارية':'بطاريات','كمبيوتر':'كمبيوترات','شاشة':'شاشات','تخزين':'تخزين','رام':'رامات','لوحة أم':'لوحات أم','معالج':'معالجات','كرت شاشة':'كروت شاشة','باور':'باورات','تبريد':'مبرّدات','علبة':'علب','ماوس وكيبورد':'ماوسات وكيبوردات','وصلات':'وصلات'}[p.t]||p.t;
let cmp=mem.get('cmp',[]).filter(by).slice(0,4);
const saveC=()=>mem.set('cmp',cmp);
const all=p=>[p.n,p.s,...p.f.flat(),...p.sp.flat()].join(' | '), spec=(p,k)=>p.sp.find(x=>x[0]==k)?.[1]||'';
const grab=(t,r)=>{const m=t.match(r);return m?+m[1]:null}, cap=t=>{let m=t.match(/(\d+)\s*TB/);if(m)return m[1]*1024;m=t.match(/(\d+)\s*GB/);return m?+m[1]:null};
const size=v=>v>=1024&&v%1024==0?`${v/1024} <small>TB</small>`:`${v} <small>GB</small>`, un=u=>v=>`${v.toLocaleString('en-US')} <small>${u}</small>`;
/* [الاسم, كيف منجيب الرقم, كيف منعرضه, شو منقول عن الأعلى, اسم السطر النصّي يلي بيغطيه] */
const wifi=['أعلى سرعة واي فاي',p=>grab(all(p),/(\d+) \+ \d+ Mbps/),un('Mbps'),'واي فاي أسرع'];
const NUMS={
 'لابتوبات':[['الرام',p=>cap(spec(p,'الرام')),size,'رام أكبر'],['التخزين',p=>cap(spec(p,'التخزين')),size,'تخزين أكبر'],['قياس الشاشة',p=>grab(spec(p,'الشاشة'),/([\d.]+) إنش/),un('إنش'),'شاشة أكبر']],
 'UPS':[['القدرة الفعلية',p=>p.w,un('واط'),'بيشغّل أجهزة أكتر']],
 'شاشات':[['حجم الشاشة',p=>grab(spec(p,'القياس'),/([\d.]+) إنش/),un('إنش'),'مساحة أكبر'],['سرعة الشاشة',p=>grab(all(p),/(\d+)Hz/),un('Hz'),'حركة أسلس']],
 'راوترات':[wifi],'نقاط بث':[wifi],'أجهزة Mesh':[wifi],
 'سويتشات':[['عدد المنافذ',p=>grab(p.n,/(\d+) مناف?ذ/)||grab(p.n,/(\d+) منفذ/)||grab(all(p),/(\d+) منافذ/),un('منفذ'),'منافذ أكتر'],['تغذية PoE',p=>/PoE/.test(all(p))?grab(all(p),/(\d+) واط/):null,un('واط'),'بيغذّي أجهزة أكتر']],
 'كمبيوترات':[['الرام',p=>cap(spec(p,'الرام')),size,'رام أكبر'],['التخزين',p=>cap(spec(p,'التخزين')),size,'تخزين أكبر']],
 'معالجات':[['أعلى سرعة',p=>grab(all(p),/([\d.]+)GHz/),un('GHz'),'أسرع'],['الكاش',p=>grab(all(p),/(\d+)MB/),un('MB'),'ذاكرة كاش أكبر']],
 'رامات':[['السعة',p=>{const m=all(p).match(/(\d) × (\d+)GB/);return m?m[1]*m[2]:cap(all(p))},size,'سعة أكبر'],['السرعة',p=>grab(spec(p,'السرعة'),/(\d+)/),un('MHz'),'أسرع']],
 'كروت شاشة':[['ذاكرة الكرت',p=>cap(spec(p,'الذاكرة')),size,'ذاكرة أكبر']],
 'تخزين':[['المساحة',p=>cap(p.n+' '+p.f.flat().join(' ')),size,'مساحة أكبر'],['سرعة القراءة',p=>grab(all(p),/(\d+) ?MB\/s/),un('MB/s'),'أسرع']],
 'باورات':[['القدرة',p=>grab(spec(p,'القدرة'),/(\d+)/),un('واط'),'قدرة أكبر']],
 'علب':[['أطول كرت شاشة',p=>grab(spec(p,'أطول كرت شاشة'),/(\d+)/),un('ملم'),'بتساع كرت أطول']]};
const HIDE={'لابتوبات':['الرام','التخزين'],'رامات':['السعة','السرعة'],'باورات':['القدرة'],'علب':['أطول كرت شاشة'],'تخزين':['القراءة'],'كروت شاشة':['الذاكرة'],'UPS':['القدرة'],'كمبيوترات':['الرام','التخزين']};
/* سطور المواصفات. قياس الشاشة طالع بالأرقام، فهون منخلّي الدقة بس */
const lines=p=>{const k=KIND(p),o={};p.sp.forEach(([a,b])=>{if((HIDE[k]||[]).includes(a))return;if((k=='لابتوبات'&&a=='الشاشة')||(k=='شاشات'&&a=='القياس')){b=b.replace(/^[\d.]+ إنش ?/,'');a='دقة الشاشة'}else if(k=='شاشات'&&a=='الدقة')a='دقة الشاشة';if(b)o[a]=b});return o};
/* الأرقام مع مين الأحسن. ما في "أحسن" إذا متعادلين، أو إذا في رقم ناقص */
function numbers(L){
  const rows=(NUMS[KIND(L[0])]||[]).map(([n,get,show,win])=>{const v=L.map(get);return{n,v,show,win}}).filter(r=>r.v.some(x=>x!=null));
  rows.forEach(r=>{const k=r.v.filter(x=>x!=null),m=Math.max(...k);r.max=m;r.best=k.length==L.length&&L.length>1&&k.filter(x=>x==m).length==1?r.v.indexOf(m):-1;r.same=k.length==L.length&&new Set(k).size==1});
  return rows;
}
const cheapest=L=>{const m=Math.min(...L.map(p=>p.u));return L.length>1&&L.filter(p=>p.u==m).length==1?L.findIndex(p=>p.u==m):-1};
const winsOf=(L,i,R=numbers(L))=>[...(cheapest(L)==i?['الأرخص']:[]),...R.filter(r=>r.best==i).map(r=>r.win)];
const say=n=>`<bdi dir="rtl">${n}</bdi>`, and=a=>a.length<2?a.join(''):a.slice(0,-1).join('، ')+' و'+a.at(-1);
function verdictC(L){
  const R=numbers(L),c=cheapest(L);
  if(L.length==2){const o=1-c,W=R.filter(r=>r.best==o).map(r=>r.win),V=R.filter(r=>r.best==c).map(r=>r.win),A=L[c],B=L[o];
    if(c<0)return'السعر نفسه بالتنين. الفرق بالتفاصيل تحت.';
    const d=money(B.u-A.u);
    if(W.length&&!V.length)return`بـ${d} زيادة، ${say(B.n)} بيعطيك ${and(W)}. إذا مو لازمك هالشي، ${say(A.n)} بيوفّر عليك.`;
    if(W.length)return`${say(A.n)} أرخص بـ${d}، وفيه ${and(V)}. و${say(B.n)} فيه ${and(W)}.`;
    if(V.length)return`${say(A.n)} أرخص بـ${d}، وكمان فيه ${and(V)}.`;
    return`${say(A.n)} أرخص بـ${d}. الفرق بينهم بالتفاصيل تحت.`}
  return(c<0?'':`الأرخص ${say(L[c].n)}. `)+L.map((p,i)=>{const w=R.filter(r=>r.best==i).map(r=>r.win);return w.length&&i!=c?`${say(p.n)} فيه ${and(w)}.`:''}).filter(Boolean).join(' ');
}
const cmpBtn=p=>`<button class="cmpb" data-cmp="${p.id}" aria-pressed="${cmp.includes(p.id)}" aria-label="قارن ${p.n}">قارن</button>`;
function tray(){
  let t=$('#tray'); if(!t){document.body.insertAdjacentHTML('beforeend','<div class="tray" id="tray" role="region" aria-label="المقارنة"></div>');t=$('#tray')}
  const L=cmp.map(by); t.classList.toggle('on',!!L.length); document.body.classList.toggle('tr',!!L.length); if(!L.length)return;
  t.innerHTML=`<ul>${L.map(p=>`<li>${pic(p)}</li>`).join('')}${L.length<2?'<li class="e"></li>':''}</ul><p>${L.length<2?'اختار منتج تاني من '+KIND(L[0]):L.length==4?'هدول أكتر شي بينقارنوا سوا':'فيك تضيف لحد 4'}</p><a class="go2${L.length<2?' dim':''}" href="compare.html?ids=${cmp.join(',')}">قارن${L.length>1?' ('+L.length+')':''}</a><button class="rm" id="trx" aria-label="سكّر المقارنة"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
  $$('[data-cmp]').forEach(b=>b.setAttribute('aria-pressed',cmp.includes(+b.dataset.cmp)));
}
function toggleC(id){
  const p=by(id); if(cmp.includes(id))cmp=cmp.filter(x=>x!=id);
  else if(cmp.length&&KIND(by(cmp[0]))!=KIND(p)){toast(`بدأنا مقارنة جديدة لل${KIND(p)}، لأن ${KIND(by(cmp[0]))} و${KIND(p)} ما بينقارنوا سوا.`);cmp=[id]}
  else if(cmp.length==4)return toast('هدول 4 منتجات. شيل واحد لتضيف غيره.');
  else cmp=[...cmp,id];
  saveC();
}
/* مقارنة صغيرة للرئيسية */
const DUELS=[[661,629],[4,8],[433,440],[597,596],[649,650],[391,393]];
