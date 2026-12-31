/* التركيب: قطع الجهاز وفحص التوافق. المعلومة اللي مو مكتوبة بتطلع "المحل بيتأكد"، وما منقول عنها متوافقة. */
const SLOTS=[['case','العلبة','بتضم كل القطع'],['board','اللوحة الأم','القطع بتركب عليها'],['gpu','كرت الشاشة','للألعاب والمونتاج'],['cpu','المعالج','عقل الجهاز'],['ram','الرام','لتفتح برامج أكتر سوا'],['cool','المبرّد','بيبرّد المعالج'],['ssd','التخزين','لملفاتك وألعابك'],['psu','الباور','بيغذّي كل القطع']];
const partsOf=k=>P.filter(p=>p.k==k&&!(k=='ssd'&&p.F.ex)&&p.id!=2754);
const SETS=[['مكتب ودراسة',{cpu:924,board:904,ram:2395,ssd:1184,cool:1044,psu:769,case:1006}],['ألعاب',{cpu:925,board:906,ram:2395,x2:1,gpu:961,ssd:1778,cool:984,psu:1348,case:742}],['مونتاج وتصميم',{cpu:929,board:895,ram:2457,gpu:959,ssd:1893,cool:2694,psu:1936,case:742}]];
const watts=b=>{const c=by(b.cpu)?.F.w||0,g=by(b.gpu)?.F.w||0;return c+g+(c||g?100:0)};
function checks(b){
  const F=k=>by(b[k])?.F,c=F('cpu'),m=F('board'),r=F('ram'),g=F('gpu'),s=F('ssd'),k=F('cool'),p=F('psu'),z=F('case'),o=[],add=(st,ks,t)=>o.push({st,ks,t}),w=watts(b),mn=by(b.board)?.n||'';
  if(c&&m)c.so!=m.so?add('bad',['cpu','board'],`المعالج سوكيت ${c.so}، واللوحة ${m.so}`):(c.so=='LGA1700'&&(c.gen==14||c.gen==13&&/H610/.test(mn)))||(c.gen==9&&/B650|A620/.test(mn))||/B450/.test(mn)?add('warn',['cpu','board'],'المعالج بيركب، بس اللوحة ممكن بدها تحديث. المحل بيعمله إلك'):add('ok',['cpu','board'],'المعالج بيركب على اللوحة');
  if(r&&m){const n=r.st*(b.x2?2:1);r.dd!=m.dd?add('bad',['ram','board'],`اللوحة بدها رام DDR${m.dd}، وهي DDR${r.dd}`):n>m.sl?add('bad',['ram','board'],`اللوحة فيها ${m.sl==2?'محلين':m.sl+' محلات'} للرام، وهدول ${n} قطع`):add('ok',['ram','board'],'الرام من نوع اللوحة')}
  if(m&&z)z.ff=='mATX'&&m.ff=='ATX'?add('bad',['board','case'],'اللوحة قياسها ATX، والعلبة بتساع لحد mATX'):add('ok',['board','case'],'اللوحة بتفوت بالعلبة');
  if(s&&m)add('ok',['ssd','board'],'التخزين بيتوصّل على اللوحة');
  if(k&&c)(k.aio>=360||(k.aio||k.big?c.w<=200:c.w<=150))?add('ok',['cool','cpu'],'المبرّد بيكفي المعالج'):add('warn',['cool','cpu'],'المعالج قوي على هالمبرّد. الأحسن مبرّد أكبر');
  if(k?.aio&&z&&z.rad)z.rad>=k.need?add('ok',['cool','case'],'العلبة بتساع المبرّد المائي'):add('bad',['cool','case'],`المبرّد بده علبة بتساع ${k.need}mm، وهي بتساع ${z.rad}mm`);
  if(k&&z&&!(k.aio&&z.rad))add('ask',['cool','case'],'قياس المبرّد مع العلبة مو مكتوب. المحل بيقيسه قبل التركيب');
  if(g&&z)add('ask',['gpu','case'],'طول كرت الشاشة مع العلبة مو مكتوب. المحل بيقيسه قبل التركيب');
  if(c&&!c.ig&&!b.gpu)add('need',['gpu','cpu'],'هالمعالج ما بيطلّع صورة لحاله. ضيف كرت شاشة');
  if(p&&w){const min=by(b.gpu)?.id==3472?850:by(b.gpu)?.id==2614?550:0;p.w<w?add('bad',['psu'],`الباور ضعيف. الجهاز بياخد لحد ${w} واط`):p.w<w*1.25||p.w<min?add('warn',['psu'],'الباور بيشغّله، بس بهامش قليل. الأحسن درجة أعلى'):add('ok',['psu'],'الباور بيكفي وبيضل هامش أمان')}
  return o}
const left=b=>SLOTS.filter(([k])=>!b[k]&&!(k=='gpu'&&(!b.cpu||by(b.cpu).F.ig)));
const qOf=(b,k)=>k=='ram'&&b.x2?2:1,costB=b=>SLOTS.reduce((a,[k])=>a+(b[k]?by(b[k]).u*qOf(b,k):0),0);
const packB=b=>SLOTS.filter(([k])=>b[k]).map(([k])=>b[k]+(k=='ram'&&b.x2?'x2':'')).join('-');
const openB=t=>{const b={};(t||'').split('-').forEach(x=>{const[i,q]=x.split('x'),p=by(i);if(p&&SLOTS.some(s=>s[0]==p.k)&&partsOf(p.k).includes(p)){b[p.k]=p.id;if(p.k=='ram'&&q==2)b.x2=1}});return b};
