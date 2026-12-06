(function(){
const C=CONFIG,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang=store.get('hd-lang','ar');const L=()=>lang==='ar';
const t=(o)=>o&&typeof o==='object'&&!Array.isArray(o)?o[lang]:o;
const pick=(a,b)=>L()?a:b;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const S={
 nav:{home:["الرئيسية","Home"],about:["نبذة عنا","About"],sectors:["مجالاتنا","Sectors"],prod:["المنتجات والحلول","Products & Solutions"],partners:["شركاؤنا","Partners"],articles:["المقالات","Articles"],contact:["اتصل بنا","Contact"]},
 skip:["تخطي إلى المحتوى","Skip to content"],
 tagline:["للتوريدات والحلول الصناعية","Industrial Supplies & Solutions"]};
const s2=a=>a[L()?0:1];
const wa=(text="")=>C.whatsapp?`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`:'#/contact';
const ph=(v,label)=>v||`<span class="badge" style="background:var(--grey)">${label}</span>`;
const catById=id=>CATS.find(c=>c.id===id),prodById=id=>PRODUCTS.find(p=>p.id===id);

/* ---------- chrome ---------- */
function nav(){
 const li=(h,k)=>`<li><a href="${h}" data-r="${h}">${s2(S.nav[k])}</a></li>`;
 const dd=(k,items)=>`<li class="dd"><button aria-expanded="false" aria-haspopup="true">${s2(S.nav[k])} ▾</button><ul class="sub">${items}</ul></li>`;
 const a=(h,txt)=>`<li><a href="${h}">${txt}</a></li>`;
 $('#nav').innerHTML=`<ul>${li('#/','home')}
 ${dd('about',a('#/about',pick('من نحن','Who we are'))+a('#/partners',pick('الشركاء والوكالات','Partners & agencies'))+a('#/events',pick('مساهماتنا وفعالياتنا','Events')))}
 ${dd('sectors',CATS.map(c=>a('#/products/'+c.id,t(c))).join(''))}
 ${dd('prod',a('#/products',pick('المنتجات والخامات','Products & materials'))+a('#/solutions',pick('حلول وخطوط الإنتاج','Production-line solutions'))+a(C.siteUrl?'assets/catalog.pdf':'assets/catalog.pdf',pick('تحميل الكتالوج','Download catalog')))}
 ${li('#/partners','partners')}${li('#/articles','articles')}${li('#/contact','contact')}</ul>
 <div class="tools"><button class="ic" id="lg" aria-label="Language">${L()?'EN':'عربي'}</button><button class="ic" id="th" aria-label="Theme">${document.documentElement.dataset.theme==='dark'?'☀':'☾'}</button></div>`;
 $('#skip').textContent=s2(S.skip);
 $$('.dd>button').forEach(b=>b.onclick=e=>{const d=b.parentElement,o=!d.classList.contains('open');$$('.dd').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
 $$('.dd').forEach(d=>d.addEventListener('keydown',e=>{if(e.key==='Escape'){d.classList.remove('open');$('button',d).focus()}}));
 $$('#nav a').forEach(x=>x.onclick=()=>{$('#nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');$$('.dd').forEach(d=>d.classList.remove('open'))});
 $('#lg').onclick=()=>{lang=L()?'en':'ar';store.set('hd-lang',lang);applyLang();nav();foot();route()};
 $('#th').onclick=()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;store.set('hd-theme',n);$('#th').textContent=n==='dark'?'☀':'☾'};
 $('#wa').textContent=pick('واتساب','WhatsApp');$('#wa').href=wa(pick('مرحبًا هيديكو، أرغب في الاستفسار','Hello Hideco, I would like to inquire'));if(C.whatsapp)$('#wa').target='_blank';$('#wa').rel='noopener';
}
$('#burger').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=L()?'rtl':'ltr'}
function foot(){
 $('#foot').innerHTML=`<div class="wrap"><div class="nl"><h3>${pick('اشترك في النشرة البريدية (اختياري)','Subscribe to our newsletter (optional)')}</h3>
 <form data-form="newsletter" novalidate><input type="email" name="email" required aria-label="Email" placeholder="${pick('البريد الإلكتروني','Email address')}"><button class="btn g">${pick('اشترك','Subscribe')}</button></form></div>
 <div class="fg" style="margin-top:40px"><div><img src="assets/name.svg" alt="HIDECO" style="background:#fff;border-radius:10px;padding:8px;max-width:260px"><p style="margin-top:12px">${pick('هيديكو انترناشونال للتوريدات والحلول الصناعية — منذ 2018','HIDECO International — Industrial Supplies & Solutions, since 2018')}</p></div>
 <div><h3>${pick('روابط سريعة','Quick links')}</h3><a href="#/">${s2(S.nav.home)}</a><a href="#/about">${s2(S.nav.about)}</a><a href="#/products">${pick('المنتجات','Products')}</a><a href="#/solutions">${pick('حلول الخطوط','Line solutions')}</a><a href="#/articles">${s2(S.nav.articles)}</a><a href="#/contact">${s2(S.nav.contact)}</a><a href="assets/catalog.pdf" download>${pick('تحميل الكتالوج (PDF)','Download catalog (PDF)')}</a></div>
 <div><h3>${s2(S.nav.contact)}</h3><p>${ph(C.address[lang],pick('[العنوان]','[Address]'))}</p><p>${ph(C.phone,pick('[رقم الهاتف]','[Phone]'))}</p><p>${ph(C.email,pick('[البريد الإلكتروني]','[Email]'))}</p></div>
 <div><h3>${pick('تابعنا','Follow us')}</h3>${['facebook','linkedin','instagram','youtube'].map(k=>C.social[k]?`<a href="${C.social[k]}" target="_blank" rel="noopener">${k}</a>`:'').join('')||`<p>${ph('',pick('[روابط السوشيال]','[Social links]'))}</p>`}</div></div>
 <div class="copy">© ${new Date().getFullYear()} HIDECO INTERNATIONAL</div></div>`;
}
/* ---------- logo animation ---------- */
let isHome=true;
const mq=matchMedia('(prefers-reduced-motion:reduce)');
function logo(){
 const b=$('#brand'),sl=$('#slot').getBoundingClientRect();
 const p=(isHome&&!mq.matches)?Math.min(scrollY/240,1):1,w=180;
 const s0=innerWidth<500?.8:1,x0=(innerWidth-w*s0)/2,y0=96,s1=sl.width/w;
 const e=p*p*(3-2*p),x=x0+(sl.left-x0)*e,y=y0+(sl.top-y0)*e,s=s0+(s1-s0)*e;
 b.style.transform=`translate(${x}px,${y}px) scale(${s})`;
 b.style.insetInlineStart='auto';b.style.left='0';
}
addEventListener('scroll',logo,{passive:true});addEventListener('resize',logo);

/* ---------- sections ---------- */
const head=(h,sub,extra='')=>`<div class="sech"><div><h2>${h}</h2>${sub?`<p style="margin:0">${sub}</p>`:''}</div>${extra}</div>`;
const prodCard=p=>`<a class="card" href="#/product/${p.id}"><span class="badge">${t(catById(p.c))}</span><h3 style="margin-top:10px">${t(p)}</h3><p>${p['f_'+lang]}</p></a>`;
const catCard=c=>`<a class="card im" href="#/products/${c.id}"><img loading="lazy" src="${c.img}" alt="${esc(t(c))}"><div><h3>${t(c)}</h3><p>${c['d_'+lang]}</p></div></a>`;
const offer=(img,h,p,href)=>`<${href?'a href="'+href+'"':'div'} class="card im"><img loading="lazy" src="${img}" alt="${esc(h)}"><div><h3>${h}</h3><p>${p}</p></div></${href?'a':'div'}>`;
const LEAF='<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 21C3 10 10 3 21 3c0 11-7 18-18 18z" fill="#fff"/></svg>';
const orbit=()=>`<div class="orb">${WHY.map((w,i)=>`<div class="circ c${i+1}"><div><h3>${w[lang][0]}</h3><p>${w[lang][1]}</p></div><span class="leaf">${LEAF}</span></div>`).join('')}<div class="core"><img src="assets/logo.svg" alt="HIDECO"><b>${pick('منذ','Since')} ${C.foundedYear}</b><small>${pick('الأداء والثقة','Performance & trust')}</small></div></div>`;
const whyCard=w=>`<div class="card"><h3>${w[lang][0]}</h3><p>${w[lang][1]}</p></div>`;
const stats=()=>{const y=new Date().getFullYear()-C.foundedYear;return [[y,pick('سنوات خبرة منذ '+C.foundedYear,'years of experience since '+C.foundedYear)],[PARTNERS.length,pick('شركاء ووكالات','partners & agencies')],[CATS.length,pick('قطاعات رئيسية','core sectors')],[PRODUCTS.length,pick('فئة خامات في الكتالوج','material groups in the catalog')]]};
const partnerCard=p=>`<div class="card"><h3>${p.n}</h3><p>${p[lang]}</p></div>`;
const benefits=()=>pick(['توريد مباشر من مصادر موثوقة','وصول إلى منتجات مميزة عبر شراكاتنا','جودة متسقة تلبي المعايير الدولية','خبرة فنية من شركائنا لدعم تطوير المنتج'],['Sourcing from trusted sources','Access to distinctive products through our partnerships','Consistent quality that meets international standards','Technical expertise from our partners to support product development']);
const eventsSec=()=>`<section class="sec"><div class="wrap">${head(pick('مساهماتنا وفعالياتنا','Our contributions & events'),pick('قسم قابل للتحديث لمشاركاتنا في المعارض والفعاليات الصناعية.','An updatable section for our participation in industrial exhibitions and events.'))}<div class="card"><p>${pick('سنعلن هنا عن مشاركاتنا عند تأكيدها. (أضف الفعاليات في ملف data.js.)','We will announce our participations here once confirmed. (Add events in data.js.)')}</p></div></div></section>`;

const pages={
home(){return `
<section class="hero"><div class="wrap"><h1>${pick('من المكونات إلى خط الإنتاج — في مكان واحد','From ingredients to the production line — in one place')}</h1>
<p>${pick('توريدات غذائية وحلول صناعية لقطاعات الألبان والزبادي والآيس كريم والمخبوزات والحلويات، مع وكالة Kromplus التركية وشراكات ميفاد وAllagro.','Food supplies and industrial solutions for dairy, yogurt, ice cream, bakery and confectionery, with the Kromplus agency and MIFAD and Allagro partnerships.')}</p>
<div class="row"><a class="btn" href="#/products">${pick('استكشف المنتجات','Explore products')}</a><a class="btn o" href="#/contact?t=quote">${pick('اطلب عرض سعر','Request a quote')}</a><a class="btn g" href="${wa()}" ${C.whatsapp?'target="_blank" rel="noopener"':''}>${pick('تواصل عبر واتساب','Chat on WhatsApp')}</a></div>
<div class="stats" id="stats">${stats().map(s=>`<div class="stat"><b data-n="${s[0]}">0</b>${s[1]}</div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap split"><div><h2>${pick('نبذة عنا','About us')}</h2><p>${pick('منذ عام 2018، تواصل هيديكو انترناشونال رسم معايير جديدة في التوريدات الغذائية والحلول الصناعية، انطلاقًا من مصر نحو الأسواق الإقليمية والعالمية. من المثبتات والنكهات والمنفحة وصولًا إلى خطوط الإنتاج والمعدات المتكاملة.','Since 2018, Hideco International has been setting new standards in food supplies and industrial solutions, from Egypt to regional and global markets — from stabilizers, flavors and rennet to complete production lines and equipment.')}</p><a class="btn" href="#/about">${pick('اقرأ المزيد','Read more')}</a></div><img loading="lazy" src="assets/cat4.jpg" alt="${pick('نكهات وألوان غذائية','Food flavors and colors')}"></div></section>
<section class="sec"><div class="wrap">${head(pick('مجالاتنا وقطاعاتنا','Our sectors'),'')}<div class="g">${CATS.map(catCard).join('')}</div></div></section>
<section class="sec alt"><div class="wrap">${head(pick('ماذا نقدم؟','What we offer'),'','<div class="arrows"><button class="ic" data-car="-1" aria-label="prev">‹</button><button class="ic" data-car="1" aria-label="next">›</button></div>')}
<div class="car" id="car">${SOLUTIONS.map((w,i)=>offer('assets/s'+(i+1)+'.svg',w[lang][0],w[lang][1])).join('')}${CATS.map(c=>offer(c.img,t(c),c['d_'+lang],'#/products/'+c.id)).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head(pick('لماذا تختارنا؟','Why choose us?'),'')}${orbit()}</div></section>
<section class="sec"><div class="wrap"><div class="kro"><h2>${pick('حلول وخطوط الإنتاج مع Kromplus','Production-line solutions with Kromplus')}</h2><p>${PARTNERS[0][lang]}</p><div class="g">${SOLUTIONS.map(w=>`<div class="card"><h3>${w[lang][0]}</h3><p>${w[lang][1]}</p></div>`).join('')}</div><p style="margin-top:20px"><a class="btn" style="background:#fff;color:#083B99;border-color:#fff" href="#/contact?t=quote">${pick('استشر فريقنا','Talk to our team')}</a></p></div></div></section>
<section class="sec alt"><div class="wrap">${head(pick('الشركاء والوكالات','Partners & agencies'),'')}<div class="g">${PARTNERS.map(partnerCard).join('')}</div>
<h3 style="margin-top:40px">${pick('ما تعنيه شراكاتنا للعملاء','What our partnerships mean for clients')}</h3><div class="g">${benefits().map(b=>`<div class="card"><p style="color:var(--tx)">${b}</p></div>`).join('')}</div></div></section>
${eventsSec()}
<section class="sec alt"><div class="wrap">${head(pick('المنتجات والخامات','Products & materials'),pick('أسماء المنتجات ووظائفها كما وردت في كتالوجنا.','Product names and functions as listed in our catalog.'),`<a class="btn g" href="assets/catalog.pdf" download>${pick('تحميل الكتالوج (PDF)','Download catalog (PDF)')}</a>`)}<div class="g">${CATS.map(catCard).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head(pick('مقالات فنية قصيرة','Short technical articles'),'')}<div class="g">${ARTICLES.map(a=>`<a class="card" href="#/article/${a.id}"><h3>${a[lang][0]}</h3><p>${a[lang][1].slice(0,110)}…</p></a>`).join('')}</div></div></section>
${(CONFIG.certs&&CONFIG.certs.length)?`<section class="sec"><div class="wrap">${head(pick('الشهادات','Certifications'),'')}</div></section>`:''}`},
about(){return `<div class="wrap pg"><h1>${pick('نبذة عنا','About us')}</h1><div class="split"><div><p>${pick('منذ عام 2018، تواصل هيديكو انترناشونال (Hideco International) رسم معايير جديدة في عالم التوريدات الغذائية والحلول الصناعية، انطلاقًا من مصر نحو الأسواق الإقليمية والعالمية.','Since 2018, Hideco International has been setting new standards in food supplies and industrial solutions, from Egypt to regional and global markets.')}</p><p>${pick('نحن لا نقدم مجرد مواد خام أو معدات، بل نصنع قيمة حقيقية لمنتجاتك في قطاعات الألبان والزبادي والآيس كريم والمخبوزات والحلويات: من المثبتات والنكهات والمنفحة وصولًا إلى أحدث خطوط الإنتاج. وبفضل وكالتنا الرسمية لشركة Kromplus التركية في مصر وتعاقداتنا مع ميفاد (MIFAD) وAllagro، نجمع لك قوة المكونات وذكاء التكنولوجيا الصناعية في مكان واحد.','We do not just supply raw materials or equipment — we create real value for your products in dairy, yogurt, ice cream, bakery and confectionery: from stabilizers, flavors and rennet to the latest production lines. With our official agency for Türkiye’s Kromplus in Egypt and our agreements with MIFAD and Allagro, we bring you the strength of ingredients and the intelligence of industrial technology in one place.')}</p></div><img src="assets/cat3.jpg" alt="${pick('مخبوزات وحلويات','Bakery and sweets')}"></div>
<h2 style="margin-top:48px">${pick('لماذا هيديكو انترناشونال شريكك الأمثل؟','Why Hideco International?')}</h2><div class="g">${WHY.map(whyCard).join('')}</div></div>`},
partners(){return `<div class="wrap pg"><h1>${pick('الشركاء والوكالات','Partners & agencies')}</h1><div class="g">${PARTNERS.map(partnerCard).join('')}</div><h2 style="margin-top:40px">${pick('ما تعنيه شراكاتنا للعملاء','What our partnerships mean for clients')}</h2><div class="g">${benefits().map(b=>`<div class="card"><p style="color:var(--tx)">${b}</p></div>`).join('')}</div></div>`},
solutions(){return `<div class="wrap pg"><h1>${pick('حلول وخطوط الإنتاج','Production-line solutions')}</h1><p>${PARTNERS[0][lang]}</p><div class="g">${SOLUTIONS.map(w=>`<div class="card"><h3>${w[lang][0]}</h3><p>${w[lang][1]}</p></div>`).join('')}</div><p style="margin-top:24px">${pick('لتفاصيل الموديلات والمواصفات، تواصل معنا وسنوافيك بها من شريكنا.','For models and specifications, contact us and we will provide them with our partner.')}</p><a class="btn" href="#/contact?t=quote">${pick('اطلب عرض سعر','Request a quote')}</a></div>`},
events(){return eventsSec()},
products(arg){const c=arg||'all';return `<div class="wrap pg"><h1>${pick('المنتجات والخامات','Products & materials')}</h1><div class="row" style="margin-bottom:20px"><a class="btn g" href="assets/catalog.pdf" download>${pick('تحميل الكتالوج (PDF)','Download catalog (PDF)')}</a></div>
<div class="tabs" role="group">${[{id:'all',ar:'الكل',en:'All'},...CATS].map(x=>`<button aria-pressed="${x.id===c}" onclick="location.hash='#/products${x.id==='all'?'':'/'+x.id}'">${t(x)}</button>`).join('')}</div>
${c!=='all'&&catById(c)?`<p>${catById(c)['d_'+lang]}</p>`:''}<div class="g">${PRODUCTS.filter(p=>c==='all'||p.c===c).map(prodCard).join('')}</div></div>`},
product(id){const p=prodById(id);if(!p)return pages.nf();const c=catById(p.c);return `<div class="wrap pg"><div class="crumb"><a href="#/products">${pick('المنتجات','Products')}</a> / <a href="#/products/${c.id}">${t(c)}</a></div><h1>${t(p)}</h1><div class="split"><div><p style="font-size:1.1rem">${p['f_'+lang]}</p>
<table class="spec"><tr><td>${pick('الفئة','Category')}</td><td>${t(c)}</td></tr><tr><td>${pick('الوظيفة الفنية','Technical function')}</td><td>${p['f_'+lang]}</td></tr><tr><td>${pick('المواصفات التفصيلية','Detailed specs')}</td><td>${pick('متاحة عند الطلب','Available on request')}</td></tr></table>
<div class="row" style="margin-top:20px">${p.tds?`<a class="btn" href="${p.tds}" download>${pick('تحميل النشرة الفنية TDS','Download TDS')}</a>`:`<a class="btn" href="#/contact?t=tech&p=${p.id}">${pick('اطلب النشرة الفنية TDS','Request the TDS')}</a>`}<a class="btn o" href="#/contact?t=quote&p=${p.id}">${pick('اطلب عرض سعر','Request a quote')}</a><a class="btn g" href="${wa((t(p)))}" ${C.whatsapp?'target="_blank" rel="noopener"':''}>${pick('واتساب','WhatsApp')}</a></div></div><img src="${c.img}" alt="${esc(t(c))}"></div></div>`},
articles(){return `<div class="wrap pg"><h1>${pick('المقالات','Articles')}</h1><div class="g">${ARTICLES.map(a=>`<a class="card" href="#/article/${a.id}"><h3>${a[lang][0]}</h3><p>${a[lang][1]}</p></a>`).join('')}</div></div>`},
article(id){const a=ARTICLES.find(x=>x.id===id);if(!a)return pages.nf();return `<div class="wrap pg" style="max-width:760px"><div class="crumb"><a href="#/articles">${pick('المقالات','Articles')}</a></div><article><h1>${a[lang][0]}</h1><p style="font-size:1.1rem">${a[lang][1]}</p><a class="btn" href="#/product/${a.link}">${pick('عرض المنتج','View product')}</a></article></div>`},
contact(_,q){const tab=q.get('t')||'quote',pid=q.get('p')||'',pr=prodById(pid);const opts=PRODUCTS.map(p=>`<option value="${esc(t(p))}" ${p.id===pid?'selected':''}>${esc(t(p))}</option>`).join('');
const fld=(n,l,ty='text',req)=>`<label>${l}${req?' *':''}<input name="${n}" type="${ty}" ${req?'required':''}></label>`;
const contact=`<div class="f2">${fld('name',pick('الاسم','Name'),'text',1)}${fld('company',pick('الشركة','Company'))}${fld('email',pick('البريد','Email'),'email',1)}${fld('phone',pick('الهاتف','Phone'),'tel',1)}</div>`;
const forms={
quote:`<form data-form="quote" novalidate>${contact}<label>${pick('المنتج أو الخدمة','Product or service')}<select name="product"><option value="">—</option>${opts}<option>${pick('حلول وخطوط الإنتاج','Production-line solutions')}</option></select></label><label>${pick('الرسالة','Message')}<textarea name="message" rows="4"></textarea></label><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="sample" style="width:auto"> ${pick('أرغب في طلب عينة (حسب التوفر)','I would like to request a sample (subject to availability)')}</label><button class="btn">${pick('أرسل الطلب','Send request')}</button></form>`,
tech:`<form data-form="technical" novalidate>${contact}<label>${pick('المنتج','Product')}<select name="product"><option value="">—</option>${opts}</select></label>${fld('application',pick('التطبيق (مثال: زبادي، آيس كريم)','Application (e.g. yogurt, ice cream)'))}<label>${pick('وصف المشكلة','Describe the problem')} *<textarea name="message" rows="4" required></textarea></label><button class="btn">${pick('أرسل الاستفسار','Send inquiry')}</button></form>`,
call:`<form data-form="callback" novalidate><div class="f2">${fld('name',pick('الاسم','Name'),'text',1)}${fld('phone',pick('رقم الهاتف','Phone'),'tel',1)}</div>${fld('time',pick('الوقت المناسب للاتصال','Best time to call'))}<button class="btn">${pick('اطلب مكالمة','Request a call')}</button></form>`};
const tabs=[['quote',pick('طلب عرض سعر','Quote')],['tech',pick('استفسار فني','Technical inquiry')],['call',pick('اطلب مكالمة','Request a call')]];
return `<div class="wrap pg"><h1>${pick('اتصل بنا','Contact us')}</h1><div class="split" style="align-items:start"><div><div class="tabs">${tabs.map(x=>`<button aria-pressed="${x[0]===tab}" onclick="location.hash='#/contact?t=${x[0]}'">${x[1]}</button>`).join('')}</div>${forms[tab]||forms.quote}<div id="res" role="status" aria-live="polite"></div></div>
<div class="card"><h3>${pick('بيانات التواصل','Contact details')}</h3><p>${ph(C.phone,pick('[رقم الهاتف]','[Phone]'))}</p><p>${ph(C.email,pick('[البريد الإلكتروني]','[Email]'))}</p><p>${ph(C.address[lang],pick('[العنوان]','[Address]'))}</p><p>${ph(C.whatsapp,pick('[رقم واتساب الشركة]','[Company WhatsApp number]'))}</p></div></div></div>`},
nf(){return `<div class="wrap pg"><h1>404</h1><a class="btn" href="#/">${s2(S.nav.home)}</a></div>`}};

/* ---------- forms ---------- */
function bindForms(){$$('form[data-form]').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();
 const out=$('#res')||f.nextElementSibling,say=(c,m)=>{out.className='msg '+c;out.innerHTML=m};
 const bad=[...f.elements].find(x=>x.name&&((x.required&&!x.value.trim())||(x.type==='email'&&x.value&&!/^\S+@\S+\.\S+$/.test(x.value))));
 if(bad){say('err',pick('يرجى مراجعة الحقول المطلوبة وصحة البريد: ','Please check the required fields and email: ')+esc(bad.name));bad.focus();return}
 const data=Object.fromEntries(new FormData(f));data.form=f.dataset.form;data.lang=lang;
 if(C.formEndpoint){try{const r=await fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});if(!r.ok)throw 0;f.reset();say('ok msg',pick('تم إرسال طلبك بنجاح. سنتواصل معك قريبًا.','Your request was sent. We will contact you soon.'));out.style.background='#e6f6dc';out.style.color='#1d4d0a'}catch(x){say('err',pick('تعذّر الإرسال. حاول مجددًا أو تواصل عبر واتساب.','Sending failed. Please retry or contact us on WhatsApp.'))}return}
 const txt=Object.entries(data).map(([k,v])=>k+': '+v).join('\n');
 say('warn',pick('<b>لم يتم إرسال الطلب.</b> النموذج غير مربوط بخدمة استقبال بعد، ولم تُحفظ أي بيانات. ','<b>Your request was NOT sent.</b> This form is not yet connected to a receiving service and no data was stored. ')+(C.whatsapp?`<a href="${wa(txt)}" target="_blank" rel="noopener">${pick('أرسل البيانات عبر واتساب','Send these details via WhatsApp')}</a>`:pick('ربط الخدمة يتم عبر formEndpoint في data.js.','Connect a service via formEndpoint in data.js.')));
}))}
/* ---------- router ---------- */
function setMeta(title,desc){document.title=(title?title+' | ':'')+'HIDECO INTERNATIONAL';let m=$('meta[name=description]');m.content=desc||pick('هيديكو انترناشونال — توريدات غذائية وحلول صناعية وخطوط إنتاج لقطاعات الألبان والآيس كريم والمخبوزات والحلويات.','HIDECO International — food supplies, industrial solutions and production lines for dairy, ice cream, bakery and confectionery.')}
function route(){
 const [path,qs]=(location.hash.slice(1)||'/').split('?'),seg=path.split('/').filter(Boolean),q=new URLSearchParams(qs||'');
 const name=seg[0]||'home',arg=seg[1];isHome=name==='home';
 const fn=pages[name]||pages.nf;$('#main').innerHTML=fn(arg,q);
 const p=name==='product'?prodById(arg):null,a=name==='article'?ARTICLES.find(x=>x.id===arg):null;
 setMeta(p?t(p):a?a[lang][0]:isHome?'':s2(S.nav[name]||['',''])||name,p?p['f_'+lang]:a?a[lang][1]:'');
 scrollTo(0,0);bindForms();counters();$$('[data-car]').forEach(b=>b.onclick=()=>$('#car').scrollBy({left:b.dataset.car*320*(L()?-1:1),behavior:'smooth'}));
 $$('#nav a[data-r]').forEach(x=>x.classList.toggle('on',x.dataset.r==='#/'+(name==='home'?'':name)));logo();
}
function counters(){const el=$$('[data-n]');if(!el.length)return;const run=e=>{const n=+e.dataset.n;if(mq.matches){e.textContent=n;return}let s=null;const st=ts=>{s=s||ts;const k=Math.min((ts-s)/1200,1);e.textContent=Math.round(n*k);k<1&&requestAnimationFrame(st)};requestAnimationFrame(st)};
 if(!('IntersectionObserver'in window)){el.forEach(run);return}const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){run(x.target);io.unobserve(x.target)}}));el.forEach(e=>io.observe(e))}
/* analytics */
if(C.gaId){const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+C.gaId;document.head.appendChild(s);window.dataLayer=[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',C.gaId)}
if(C.gscToken){const m=document.createElement('meta');m.name='google-site-verification';m.content=C.gscToken;document.head.appendChild(m)}
addEventListener('hashchange',route);applyLang();nav();foot();route();
})();
