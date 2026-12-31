/* الواجهة: لمسة لوميس. الضوّ بيمشي مع الإصبع، وين ما بيوصل بيرجع اللون */
const SCN={lap:[[928,40,5,57,1.4],[1013,1,27,47,.7]],game:[[454,2,7,38,.8],[712,37,17,60,1.3],[840,33,54,15,1.8]],part:[[545,-3,40,64,1.4],[815,53,35,45,.8],[985,48,63,55,1.8]],more:[[373,3,30,50,1],[508,56,44,16,1.6],[770,73,54,25,1.3]]};
const hw=$('.hw'),scn=(d,c)=>`<span class="sc ${c}">${SCN[d].map(([i,l,t,w,z])=>`<img src="img/s/${i}.webp" alt="" style="left:${l}%;top:${t}%;width:${w}%;--d:${z*9}" ${c=='rs'?'fetchpriority="high"':''}>`).join('')}</span>`;
const lbl=d=>{const a=ofD(d),m=low(a);return`<b>${dn(d)}</b><span>${T(`${a.length} منتج، من`,`${a.length} products from`)} <i style="font-style:normal" data-pr="${m.id}">${cost(m)}</i></span>`};
hw.innerHTML=['lap','game','part','more'].map(d=>`<a class="pa ${d}" data-d="${d}" href="category.html?g=${d}">${scn(d,'rs')}${scn(d,'li')}<span class="lb">${lbl(d)}</span></a>`).join('');
const pa=$$('.pa',hw);
if(!calm&&!sessionStorage.getItem('mi')){sessionStorage.setItem('mi',1);LG.p.forEach(([k,d],i)=>hw.insertAdjacentHTML('beforeend',`<svg class="so4 ${i%2?'rr':'l'}" style="--i:${i}" viewBox="0 5.06 77.01 78.34" preserveAspectRatio="none" aria-hidden="true"><path fill-rule="evenodd" d="${d}" fill="var(${k?'--lk':'--lc'})"/></svg>`));setTimeout(()=>$$('.so4').forEach(e=>e.remove()),2200)}
{let W,H,bx,x=.72,y=.24,tx=x,ty=y,hot=0,vis=1,t0=performance.now();
const size=()=>{W=hw.clientWidth;H=hw.clientHeight;bx=pa.map(e=>[e.offsetLeft,e.offsetTop]);hw.style.setProperty('--lr',Math.round(Math.max(W*.24,H*.24))+'px')},
put=()=>pa.forEach((e,i)=>{e.style.setProperty('--x',Math.round(x*W-bx[i][0])+'px');e.style.setProperty('--y',Math.round(y*H-bx[i][1])+'px');e.style.setProperty('--px',((x-.5)*-1).toFixed(3));e.style.setProperty('--py',((y-.5)*-1).toFixed(3))}),
/* لحالو: بيمرق عالألواح الأربعة بالدور */
ST=[[.76,.24],[.27,.25],[.24,.76],[.7,.77]],auto=t=>{const s=(t-t0)/2600,i=Math.floor(s)%4,k=Math.min(1,(s%1)*1.9),e=k<.5?4*k**3:1-(-2*k+2)**3/2,a=ST[i],b=ST[(i+1)%4];return[b[0]*e+a[0]*(1-e),b[1]*e+a[1]*(1-e)]},
loop=t=>{if(!vis)return;if(t>hot){[tx,ty]=auto(t);if(innerWidth<821)ty=Math.min(1,ty+scrollY/H*.5)}const k=t>hot?.09:.2;x+=(tx-x)*k;y+=(ty-y)*k;put();requestAnimationFrame(loop)},
at=e=>{const b=hw.getBoundingClientRect();tx=(e.clientX-b.left)/b.width;ty=(e.clientY-b.top)/b.height;hot=performance.now()+(e.pointerType=='touch'?2600:1600)};
size();put();addEventListener('resize',()=>{size();put()});hw.addEventListener('pointermove',at);hw.addEventListener('pointerdown',at);
hw.addEventListener('focusin',e=>{const i=pa.indexOf(e.target.closest('.pa'));if(i>=0&&e.target.matches(':focus-visible')){[tx,ty]=ST[i];hot=performance.now()+9e5;if(calm){x=tx;y=ty;put()}}});hw.addEventListener('focusout',()=>hot=0);
if(calm){hw.addEventListener('pointermove',()=>{x=tx;y=ty;put()})}else new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&(!vis||!hw._r)){vis=1;hw._r=1;requestAnimationFrame(loop)}vis=v}).observe(hw)}
hw.addEventListener('click',e=>{const a=e.target.closest('.pa');if(!a||calm||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();a.style.viewTransitionName='room';a.classList.add('go');setTimeout(()=>location.href=a.href,430)});
addEventListener('pageshow',()=>$$('.pa.go').forEach(a=>{a.classList.remove('go');a.style.viewTransitionName=''}));

/* وصل جديد */
$('#ar').innerHTML=[948,1091,982,1066].map(by).map(p=>`<a href="${url(p)}" data-item><img src="${src(p)}" alt="" loading="lazy" decoding="async"><div><h3>${L_(nm(p))}</h3>${price(p)}</div></a>`).join('');

/* تجميعات */
const BD=P.filter(p=>p.k=='pc').sort((a,b)=>a.u-b.u);let bi=4;const bdS=()=>{const p=BD[bi];$('#bl').innerHTML=BD.map((q,i)=>`<button data-i="${i}" aria-pressed="${i==bi}"><span>${L_(nm(q))}</span><span>${price(q)}</span></button>`).join('');$('#bp').innerHTML=`<img class="lz" src="${src(p)}" alt="${esc(p.cs?T('علبة التجميعة','The case of this build'):nm(p))}" loading="lazy">${p.cs?`<small>${T('الصورة للعلبة','Photo shows the case')}</small>`:''}`;
$('#bs').innerHTML=`<dl>${p.sp.filter(([l])=>l!='النظام').map(([l,v])=>`<div><dt>${lab_(l)}</dt><dd>${sv(v)}</dd></div>`).join('')}</dl>`;$('#bc').innerHTML=`<p>${L_(nm(p))}</p><span class="dp">${price(p)}</span><div><button class="b1" data-add="${p.id}" data-on="${T('بطلبك','In your order')}" data-off="${T('ضيفها للطلب','Add to order')}"></button><a class="b2" href="${url(p)}">${T('كل المواصفات','Full specs')}</a></div>`;sync()};
$('#bl').onclick=e=>{const b=e.target.closest('button');if(b){bi=+b.dataset.i;bdS();$(`#bl [data-i="${bi}"]`).focus()}};

/* مثال تجميع: قطع حقيقية بتركب مع بعض */
const EX={case:976,board:14,cpu:26,gpu:739,ram:740,cool:985,ssd:864,psu:988},bt=$('#bt');bt.insertAdjacentHTML('beforeend',SLOTS.map(s=>`<a class="sl" href="build.html#${s.k}">${sm(by(EX[s.k]))}<span>${s.n}</span></a>`).join(''));
const bo=$('#bo');let bn=0;const boS=()=>bo.innerHTML=money(SLOTS.slice(0,bn).reduce((a,s)=>a+by(EX[s.k]).u,0));const btS=n=>{if(n==bn)return;bn=n;$$('.sl',bt).forEach((e,i)=>e.classList.toggle('on',i<n));boS()};
if(calm)btS(8);else{const go=()=>{const b=bt.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;btS(Math.max(bn,Math.min(8,Math.floor((innerHeight*.92-b.top)/(Math.min(b.height,innerHeight*.8)*.86)*8))))};addEventListener('scroll',go,{passive:true});go()}boS();

/* أي لابتوب بيناسبك */
const LP=P.filter(p=>p.k=='laptop').sort((a,b)=>a.u-b.u),kg=p=>parseFloat(p.sp.find(s=>s[0]=='الوزن')?.[1]),mx=$('#mx'),PR=[500,700,900,1200,1500,2000,2500,5500];mx.max=PR.length-1;mx.value=PR.length-1;
$('#wl').innerHTML=LP.map((p,i)=>`<a href="${url(p)}" style="--i:${i}" data-id="${p.id}" data-item>${sm(p)}</a>`).join('');
const chS=()=>{const u=$('[name=use]:checked').value,z=$('[name=sz]:checked').value,b=PR[mx.value],ok=LP.filter(p=>{const g=p.x.gpu!='Integrated';return p.u<=b&&(u=='a'||u=='s'&&!g||u=='g'&&g||u=='d'&&g&&p.x.ram>=16)&&(z=='a'||(z=='l'?kg(p)<=1.8:p.x.size>=16))});
$$('#wl a').forEach(a=>{const on=ok.some(p=>p.id==a.dataset.id),p=by(a.dataset.id);a.classList.toggle('on',on);a.tabIndex=on?0:-1;a.setAttribute('aria-label',nm(p)+T('، ',', ')+a_(p));a.setAttribute('aria-hidden',!on)});
$('#mo').innerHTML=mx.value==PR.length-1?T('بلا حد','No limit'):money(b);const p=ok[0];
$('#wr').innerHTML=p?`<div class="kk"><span class="dp">${ok.length==1?T('ضل لابتوب واحد','One laptop left'):ok.length==2?T('ضل لابتوبين','Two laptops left'):T(`ضل ${ok.length} ${ok.length<11?'لابتوبات':'لابتوب'}`,`${ok.length} laptops left`)}</span></div><div class="pn"><span>${T('أرخص واحد فيهم','The cheapest of them')}</span><b>${L_(nm(p))}</b>${price(p)}</div><a class="b1" href="${url(p)}">${T('شوفه','See it')}</a>`:`<div class="kk"><span class="dp">${T('ما ضل ولا واحد','None left')}</span></div><div class="pn">${T('ارفع الميزانية شوي، أو غيّر الحجم.','Raise the budget a little, or change the size.')}</div>`},a_=p=>cost(p).replace(/<[^>]+>/g,'');
$('#ch').addEventListener('input',chS);document.addEventListener('cur',()=>{chS();boS()});

/* الوكالات والماركات */
const lf=(b,ids,c,a,e)=>`<a class="${c}" href="category.html?b=${b}"><h3><bdi>${b}</bdi></h3><p>${T(a,e)}</p><div class="tr">${ids.map(i=>`<span>${sm(by(i))}</span>`).join('')}</div></a>`,ag=$('#ag');
ag.innerHTML=lf('Fantech',[342,956,346],'cy','ماركة ألعاب','Gaming brand')+lf('Redragon',[687,662,634],'kk','كيبوردات وماوسات','Keyboards and mice');
const BC={};P.forEach(p=>BC[p.b]=(BC[p.b]||0)+1);$('#bn').innerHTML=Object.entries(BC).filter(([b])=>!['Fantech','Redragon','Lumis'].includes(b)).sort((a,b)=>b[1]-a[1]).map(([b])=>`<a href="category.html?b=${encodeURIComponent(b)}"><bdi>${b}</bdi></a>`).join('');
if(!calm){ag.classList.add('wait');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){ag.classList.remove('wait');o.disconnect()}},{threshold:.35}).observe(ag)}
start();bdS();chS();
