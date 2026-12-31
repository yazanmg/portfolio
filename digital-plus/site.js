/* كل شي خاص بـDigital Plus. الأسعار بموقعهم بالليرة، وسعر الدولار تقريبي لأنو موقعهم ما بيذكره. */
const SITE={key:'dps',rate:145,cur:'syp',night:false,kinds:[
{k:'nb',w:0,n:'لابتوبات',o:'لابتوب',e:'Laptops',eo:'Laptop'},
{k:'pc',w:0,n:'كمبيوترات مكتبية',o:'كمبيوتر مكتبي',e:'Desktops',eo:'Desktop'},
{k:'mon',w:0,n:'شاشات',o:'شاشة',e:'Monitors',eo:'Monitor'},
{k:'hand',w:0,n:'أجهزة ألعاب محمولة',o:'جهاز ألعاب محمول',e:'Gaming handhelds',eo:'Gaming handheld'},
{k:'proj',w:0,n:'أجهزة إسقاط',o:'جهاز إسقاط',e:'Projectors',eo:'Projector'},
{k:'gpu',w:1,n:'كروت شاشة',o:'كرت شاشة',e:'Graphics cards',eo:'Graphics card'},
{k:'cpu',w:1,n:'معالجات',o:'معالج',e:'Processors',eo:'Processor'},
{k:'board',w:1,n:'لوحات أم',o:'لوحة أم',e:'Motherboards',eo:'Motherboard'},
{k:'ram',w:1,n:'رامات',o:'رام',e:'Memory',eo:'Memory'},
{k:'ssd',w:1,n:'تخزين SSD',o:'تخزين SSD',e:'SSD storage',eo:'SSD'},
{k:'psu',w:1,n:'باورات',o:'باور',e:'Power supplies',eo:'Power supply'},
{k:'cool',w:1,n:'تبريد',o:'مبرّد',e:'Cooling',eo:'Cooler'},
{k:'case',w:1,n:'علب كمبيوتر',o:'علبة',e:'Cases',eo:'Case'},
{k:'mouse',w:2,n:'ماوسات',o:'ماوس',e:'Mice',eo:'Mouse'},
{k:'kb',w:2,n:'لوحات مفاتيح',o:'لوحة مفاتيح',e:'Keyboards',eo:'Keyboard'},
{k:'head',w:2,n:'سماعات ومايكات',o:'سماعة',e:'Headsets and mics',eo:'Headset'},
{k:'gear',w:2,n:'كراسي وباد',o:'اكسسوار',e:'Chairs and mats',eo:'Accessory'},
{k:'net',w:3,n:'شبكات وراوترات',o:'راوتر',e:'Networking',eo:'Router'},
{k:'nas',w:3,n:'تخزين شبكي ASUSTOR',o:'تخزين شبكي',e:'ASUSTOR NAS',eo:'NAS'},
{k:'hdd',w:3,n:'هاردات EXOS',o:'هارد',e:'EXOS hard drives',eo:'Hard drive'},
{k:'power',w:4,n:'شحن وباور بانك',o:'شاحن',e:'Charging and power banks',eo:'Charger'},
{k:'hub',w:4,n:'وصلات وكابلات',o:'وصلة',e:'Hubs and cables',eo:'Hub'},
{k:'audio',w:4,n:'صوت وساعات',o:'سماعة',e:'Audio and watches',eo:'Audio'},
{k:'bag',w:4,n:'حقائب وحوامل',o:'حقيبة',e:'Bags and stands',eo:'Bag'}],
syn:{'شاحن':'شاحن','بنك':'power bank','باوربانك':'power bank','ماوس':'ماوس','فاره':'ماوس','راوتر':'راوتر','بروجكتر':'اسقاط','بروجيكتور':'اسقاط','روغ':'rog','توف':'tuf','زينبوك':'zenbook','فيفوبوك':'vivobook','برومايت':'promate','برو':'pro','شنطه':'حقيبه','شنتايه':'حقيبه','حامل':'حامل'}};
const WORLDS=[['أجهزة','Devices'],['قطع الكمبيوتر','PC parts'],['على طاولتك','On your desk'],['شبكة وتخزين','Network and storage'],['Promate','Promate']];
/* عيلات ASUS: الكلمة اللي منعرفها فيها من الاسم */
const LINES=[['ROG','ROG','للألعاب، بأعلى أداء','Gaming, top performance'],['TUF','TUF Gaming','للألعاب، ومتين','Gaming, built tough'],['ProArt','ProArt','للتصميم والألوان','Design and colour work'],['ZenBook','ZenBook','خفيف للتنقّل','Light, for moving around'],['VivoBook','VivoBook','للدراسة وكل يوم','Study and every day'],['ExpertBook','ExpertBook','للشغل والمكاتب','Work and offices']];
const SHOP={since:1991,tel:'+963 930 334 001',wa:'0930334001',br:[{k:'dam',n:'دمشق',e:'Damascus',a:'ساحة النجمة، أمام مدرسة دار السلام',ae:'Al-Najmeh Square, opposite Dar Al-Salam School',t:'011 2252736',m:'0930334015'},{k:'alp',n:'حلب',e:'Aleppo',a:'المحافظة، جانب سوق الإنتاج',ae:'Al-Mohafaza, beside Souq Al-Intaj',t:'021 2236001',m:'0930334034'}]};
const UI={fly:(a,b)=>flyR(a,b),sync:()=>uiSync(),toast:t=>`<span>${t}</span>`};
