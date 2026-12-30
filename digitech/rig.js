/* العلبة المفتوحة: القطع بتركب بقياسها الحقيقي (بالميلي)، وفحص التوافق.
   المصدر: صفحات الشركات المصنّعة. أي قيمة null يعني مو مؤكدة، وبتطلع "معلومة ناقصة" ومنها ما منقول "متوافق". */
const SLOTS=[
 {k:'cpu',t:'معالج',n:'المعالج',d:'عقل الجهاز'},
 {k:'board',t:'لوحة أم',n:'اللوحة الأم',d:'كل القطع بتركب عليها'},
 {k:'ram',t:'رام',n:'الرام',d:'لتفتح برامج أكتر سوا'},
 {k:'gpu',t:'كرت شاشة',n:'كرت الشاشة',d:'للألعاب والمونتاج'},
 {k:'ssd',t:'تخزين',n:'التخزين',d:'لملفاتك وسرعة الفتح'},
 {k:'cool',t:'تبريد',n:'التبريد',d:'بيبرّد المعالج'},
 {k:'psu',t:'باور',n:'الباور',d:'بيغذّي كل القطع'},
 {k:'case',t:'علبة',n:'العلبة',d:'بتضب كل شي'}];
const FIT={
 411:{gen:14,base:60,w:110,igp:1},412:{gen:12,base:65,w:117,igp:1},413:{gen:12,base:65,w:117,igp:0},414:{gen:13,base:65,w:148,igp:0},415:{gen:14,base:65,w:219,igp:1},416:{gen:14,base:125,w:253,igp:0},
 /* s: السوكيت بالنسبة للصورة، r: أول محل رام، y: سطر كرت الشاشة */
 419:{ddr:4,dimm:2,form:'mATX',m2:3,out:12,box:[203,226],s:[.557,.34],r:[.79,.07],y:.68},
 421:{ddr:5,dimm:2,form:'mATX',m2:3,out:12,box:[203,226],s:[.554,.34],r:[.79,.07],y:.68},
 423:{ddr:5,dimm:2,form:'mATX',m2:4,out:13,box:[210,226],s:[.556,.32],r:[.78,.07],y:.67},
 472:{ddr:5,dimm:4,form:'mATX',m2:4,out:14,box:[255,244],s:[.51,.35],r:[.705,.06],y:.665},
 475:{ddr:5,dimm:4,form:'ATX',m2:4,out:14,box:[250,305],s:[.535,.315],r:[.735,.08],y:.61},
 390:{ddr:4,st:1,gb:8,h:31},391:{ddr:4,st:1,gb:16,h:31},399:{ddr:5,st:1,gb:16,h:31},393:{ddr:4,st:2,gb:16,h:44},401:{ddr:5,st:2,gb:32,h:44},
 467:{len:304,w:250,pin:2,min:750,im:'img/467-1.webp',box:[318,139]},464:{len:228,w:145,pin:1,min:550,im:'img/464-1.webp',box:[243,137]},569:{len:281,w:145,pin:1,min:550,im:'img/569-7.webp',box:[294,129]},
 494:{pci:4,mb:3600,im:'img/494-2.webp'},673:{pci:4,mb:5100,im:'img/673-0.webp'},495:{pci:5,mb:14000,im:'img/495-1.webp'},645:{sata:1,im:'img/3d/ssdh-f.webp'},493:{sata:1,im:'img/3d/ssdg-f.webp'},
 428:{air:1,h:null,max:150},489:{rad:240,c:'#17181C'},490:{rad:360,c:'#E9EDF2'},
 477:{w:650,pin:2},478:{w:750,pin:2},479:{w:850,pin:4},
 480:{forms:['mATX'],gpu:410,air:165,rad:360,box:[462,453],o:[30,52],rx:372,ry:210,psu:[34,336]},
 484:{forms:['mATX','ATX'],gpu:410,air:176,rad:360,box:[443,501],o:[36,66],rx:364,ry:257,psu:[40,388],fan:130},
 485:{forms:['mATX','ATX'],gpu:400,air:170,rad:360,box:[456,469],o:[34,40],rx:372,ry:212,psu:[38,352]}};
const inKit=(k,p)=>p.t==SLOTS.find(s=>s.k==k).t&&!!FIT[p.id];
const partsOf=k=>P.filter(p=>inKit(k,p));
/* التجميعة: {cpu:id,…,x2:true} */
const SETS=[
 {k:'work',n:'مكتب ودراسة',d:'تصفّح وبرامج مكتب',b:{cpu:412,board:421,ram:399,ssd:494,cool:428,psu:477,case:480}},
 {k:'game',n:'ألعاب',d:'ألعاب حديثة بدقة عالية',b:{cpu:412,board:423,ram:399,x2:1,gpu:467,ssd:673,cool:489,psu:478,case:484}},
 {k:'edit',n:'مونتاج وتصميم',d:'فيديو وملفات كبيرة',b:{cpu:415,board:475,ram:401,gpu:467,ssd:673,cool:490,psu:478,case:485}}];
const watts=b=>{const c=FIT[b.cpu],g=FIT[b.gpu];return (c?c.w:0)+(g?g.w:0)+(c||g?100:0)};
/* كل فحص: [الحالة, القطع, الجملة]. ok تمام، warn انتبه، bad ما بتركب، ask معلومة ناقصة */
function checks(b){
  const F=k=>FIT[b[k]],c=F('cpu'),m=F('board'),r=F('ram'),g=F('gpu'),s=F('ssd'),k=F('cool'),p=F('psu'),z=F('case'),o=[],add=(st,ks,t)=>o.push({st,ks,t}),w=watts(b);
  if(c&&m){m.out>=c.gen||c.gen==12?add('ok',['cpu','board'],'المعالج بيركب على اللوحة'):add('warn',['cpu','board'],'المعالج بيركب، بس اللوحة ممكن بدها تحديث. الفني بيعمله إلك')}
  if(r&&m){const n=r.st*(b.x2?2:1);r.ddr!=m.ddr?add('bad',['ram','board'],`اللوحة بدها رام DDR${m.ddr}، وهي DDR${r.ddr}`):n>m.dimm?add('bad',['ram','board'],`اللوحة فيها محلين رام بس، وهدول ${n} قطع`):add('ok',['ram','board'],'الرام من نوع اللوحة نفسه')}
  if(s&&m){s.sata?add('ok',['ssd','board'],'التخزين بيتوصّل على اللوحة'):s.pci>m.m2&&s.mb>4000?add('warn',['ssd','board'],'التخزين بيشتغل، بس أبطأ من سرعته الكاملة على هاللوحة'):add('ok',['ssd','board'],'التخزين بيركب على اللوحة')}
  if(m&&z)z.forms.includes(m.form)?add('ok',['board','case'],'اللوحة بتفوت بالعلبة'):add('bad',['board','case'],`اللوحة قياسها ${m.form}، وأكبر من هالعلبة`);
  if(g&&z)g.len<=z.gpu?add('ok',['gpu','case'],`كرت الشاشة طوله ${g.len/10} سم، والعلبة بتساع ${z.gpu/10} سم`):add('bad',['gpu','case'],'كرت الشاشة أطول من العلبة');
  if(k&&z)k.rad?k.rad<=z.rad?add('ok',['cool','case'],'المبرّد بيركب بالعلبة'):add('bad',['cool','case'],'المبرّد أكبر من العلبة'):k.h==null?add('ask',['cool','case'],'ارتفاع المبرّد مو مكتوب عنا. الفني بيتأكد إنه بيفوت'):k.h<=z.air?add('ok',['cool','case'],'المبرّد بيفوت بالعلبة'):add('bad',['cool','case'],'المبرّد أعلى من العلبة');
  if(k&&c)k.air&&c.w>k.max?add('warn',['cool','cpu'],'المعالج قوي على هالمبرّد. الأحسن مبرّد أكبر'):add('ok',['cool','cpu'],'المبرّد بيركب على المعالج وبيكفيه');
  if(c&&!c.igp&&!g)add('need',['gpu','cpu'],'هالمعالج ما فيه كرت مدمج. بدون كرت شاشة ما بتطلع صورة');
  if(p&&g)g.pin>p.pin?add('bad',['psu','gpu'],'الباور ناقصه وصلات لكرت الشاشة'):add('ok',['psu','gpu'],'الباور فيه وصلات كرت الشاشة');
  if(p&&w)p.w<w?add('bad',['psu'],`الباور ضعيف. الجهاز بياخد لحد ${w} واط`):p.w<w*1.3||(g&&p.w<g.min)?add('warn',['psu'],`الباور بيشغّله، بس بهامش قليل. الأحسن ${[650,750,850].find(x=>x>=w*1.3&&x>=(g?g.min:0))||'أكبر'}${w*1.3>850?'':' واط'}`):add('ok',['psu'],'الباور بيكفي وبيضل هامش أمان');
  return o;
}
const WORST=['bad','need','ask','warn','ok'];
const needs2=b=>SLOTS.filter(s=>!b[s.k]&&!(s.k=='gpu'&&!(b.cpu&&!FIT[b.cpu].igp)));
const cost=b=>{let u=0,l=0;SLOTS.forEach(s=>{const p=by(b[s.k]);if(p){const q=s.k=='ram'&&b.x2?2:1;u+=p.u*q;l+=syp(p.u)*q}});return{u,l,main:cur=='syp'?inS(l):inD(u),alt:cur=='syp'?inD(u):inS(l)}};
const packB=b=>SLOTS.filter(s=>b[s.k]).map(s=>b[s.k]+(s.k=='ram'&&b.x2?'x2':'')).join('-');
const openB=t=>{const b={};(t||'').split('-').forEach(x=>{const [i,q]=x.split('x'),p=by(i),s=p&&SLOTS.find(s=>inKit(s.k,p));if(s){b[s.k]=p.id;if(s.k=='ram'&&q==2)b.x2=1}});return b};
/* الرسم. كل قطعة <img> مكانها محسوب من مليمترات العلبة */
function rigHTML(b,o={}){
  const Z=FIT[b.case]||{...FIT[484],ghost:1},[W,H]=Z.box,M=FIT[b.board]||FIT[423],[bw,bh]=M.box,[ox,oy]=Z.o,L=[];
  const put=(k,src,x,y,w,h,z,c='')=>L.push(`<img class="pt ${c}" data-k="${k}" src="${src}" alt="" style="left:${x/W*100}%;top:${y/H*100}%;width:${w/W*100}%;height:${h/H*100}%;z-index:${z}">`);
  const gap=(k,x,y,w,h,z=2)=>L.push(`<span class="gap" data-k="${k}"${o.names===false?'':` data-n="${SLOTS.find(s=>s.k==k).n}"`} style="left:${x/W*100}%;top:${y/H*100}%;width:${w/W*100}%;height:${h/H*100}%;z-index:${z}"></span>`);
  const sx=ox+M.s[0]*bw,sy=oy+M.s[1]*bh,rx=ox+M.r[0]*bw,ry=oy+M.r[1]*bh,gy=oy+M.y*bh,K=FIT[b.cool],G=FIT[b.gpu],S=FIT[b.ssd],R=FIT[b.ram],[px,py]=Z.psu;
  b.board?put('board',`img/rig/b${b.board}.webp`,ox,oy,bw,bh,2):gap('board',ox,oy,bw,bh);
  b.cpu?put('cpu',`img/${b.cpu}-0.webp`,sx-19,sy-23,38,46,3):gap('cpu',sx-19,sy-23,38,46,3);
  if(b.ram){const n=R.st*(b.x2?2:1),st=n>2?11:15;for(let i=0;i<n;i++)put('ram',`img/rig/r${b.ram}.webp`,rx+i*st,ry,R.h*.62,133,3)}else gap('ram',rx,ry,22,133,3);
  if(b.ssd)S.sata?put('ssd',S.im,px+162,py+14,88,62,6):put('ssd',S.im,sx-36,gy-26,80,22,3); else gap('ssd',sx-36,gy-26,80,22,3);
  b.gpu?put('gpu',G.im,ox-12,gy-6,G.box[0],G.box[1],7,'deep'):gap('gpu',ox-12,gy-2,250,104,5);
  b.psu?put('psu',`img/rig/p${b.psu}.webp`,px,py,150,86,6,'deep'):gap('psu',px,py,150,86);
  if(b.cool){if(K.rad){const l=K.rad==360?394:277,x=Z.rx-60,y=Z.fan?Z.fan-(l==394?81:90):Z.ry-l/2;put('cool',`img/rig/d${b.cool}.webp`,x,y,120,l,2,'deep');put('cool',`img/rig/k${b.cool}.webp`,sx-37,sy-37,74,74,5,'deep');
      L.push(`<svg class="tube" data-k="cool" viewBox="0 0 ${W} ${H}" style="z-index:4" aria-hidden="true">${[0,1].map(i=>`<path d="M${sx+30} ${sy-14+i*28}C${sx+85} ${sy-22+i*30} ${x-50} ${y+28+i*30} ${x+6} ${y+14+i*26}" stroke="${K.c}"/>`).join('')}</svg>`)}
    else put('cool','img/428-1.webp',sx-45,sy-48,90,96,5,'deep')}
  else gap('cool',sx-37,sy-37,74,74,4);
  return `<div class="rig${Z.ghost?' nocase':''}" style="aspect-ratio:${W}/${H};--r:${(W/H).toFixed(3)}">${Z.ghost?'<span class="gap shell" data-k="case"></span>':`<img class="shell" data-k="case" src="img/rig/c${b.case}.webp" alt="">`}<i class="glow"></i>${L.join('')}</div>`;
}
