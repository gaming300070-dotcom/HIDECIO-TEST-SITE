/* ===== HIDECO — ملف البيانات والإعدادات / Content & settings (edit here) ===== */
window.CONFIG={
  whatsapp:"",            // [رقم واتساب الشركة] e.g. 2010XXXXXXXX (no + or spaces)
  email:"",               // [البريد الإلكتروني]
  phone:"",               // [رقم الهاتف]
  address:{ar:"",en:""},  // [العنوان]
  social:{facebook:"",linkedin:"",instagram:"",youtube:""}, // [روابط السوشيال]
  formEndpoint:"",        // رابط خدمة استقبال النماذج (مثل Formspree) — فارغ = غير مربوط
  gaId:"",                // Google Analytics ID e.g. G-XXXXXXXXXX
  gscToken:"",            // Google Search Console verification token
  siteUrl:"",             // https://your-domain.com (for canonical/sitemap)
  foundedYear:2018
};
window.CATS=[
 {id:"dairy",img:"assets/cat1.jpg",ar:"الألبان والزبادي والأجبان",en:"Dairy, Yogurt & Cheese",
  d_ar:"منظومة متكاملة من المثبتات والمنفحة ومعدلات القوام لضمان تماسك الخثرة ومنع انفصال الشرش، مع قوام كريمي متجانس وثبات طوال فترة الصلاحية.",
  d_en:"A complete range of stabilizers, rennet and texture modifiers that keep the curd firm and prevent whey separation, for a smooth creamy texture throughout shelf life."},
 {id:"ice",img:"assets/cat2.jpg",ar:"الآيس كريم والمثلجات",en:"Ice Cream & Frozen Desserts",
  d_ar:"أنظمة تثبيت واستحلاب وتحضيرات مركزة تتحكم في نمو بلورات الثلج وتمنح الآيس كريم نعومة ومقاومة للذوبان.",
  d_en:"Stabilizing and emulsifying systems and concentrated preparations that control ice-crystal growth and give ice cream smoothness and melt resistance."},
 {id:"bakery",img:"assets/cat3.jpg",ar:"المخبوزات والحلويات",en:"Bakery & Confectionery",
  d_ar:"محسنات العجين والمستحلبات وحشوات الكريمة والـ Glaze لرفع جودة المخبوزات والكيك والحلويات الشرقية والغربية.",
  d_en:"Dough improvers, emulsifiers, cream fillings and glazes that raise the quality of breads, cakes and Eastern and Western sweets."},
 {id:"flavor",img:"assets/cat4.jpg",ar:"النكهات والألوان والمواد الحافظة",en:"Flavors, Colors & Preservatives",
  d_ar:"نكهات سائلة وبودرة وألوان طبيعية وصناعية مقاومة للحرارة والضوء لمختلف التطبيقات الغذائية.",
  d_en:"Liquid and powder flavors and natural and synthetic colors, resistant to heat and light, for a wide range of food applications."}];
window.PRODUCTS=[
 {id:"yogurt-stabilizers",c:"dairy",ar:"مثبتات الزبادي واللبن الرايب",en:"Yogurt & Laban Stabilizers",f_ar:"منع تشريش الزبادي (Syneresis)، زيادة اللزوجة، ومنح ملمس ناعم وكريمي.",f_en:"Prevent syneresis in yogurt, increase viscosity and give a smooth, creamy mouthfeel."},
 {id:"microbial-rennet",c:"dairy",ar:"المنفحة الميكروبية والبادئات",en:"Microbial Rennet & Starter Cultures",f_ar:"تجبين الحليب بكفاءة عالية لإنتاج الأجبان الطرية والنصف جافة والجافة.",f_en:"Efficient milk coagulation for soft, semi-hard and hard cheeses."},
 {id:"processed-cheese",c:"dairy",ar:"مثبتات ومستحلبات الأجبان المطبوخة",en:"Processed Cheese Stabilizers & Emulsifiers",f_ar:"تحقيق التجانس، القابلية للفرد أو التقطيع، ومنع انفصال الدهون أثناء التسخين.",f_en:"Deliver homogeneity, spreadability or sliceability and prevent fat separation during heating."},
 {id:"texture-proteins",c:"dairy",ar:"محسنات القوام وبروتينات الحليب الوظيفية",en:"Texture Improvers & Functional Milk Proteins",f_ar:"رفع القيمة البروتينية وتحسين البنية الداخلية في الزبادي اليوناني والقشدة.",f_en:"Raise protein content and improve internal structure in Greek yogurt and cream."},
 {id:"icecream-stabilizers",c:"ice",ar:"أنظمة مثبتات ومستحلبات الآيس كريم",en:"Ice Cream Stabilizer & Emulsifier Systems",f_ar:"توزيع الهواء (Overrun) بانتظام، منع التبلور الثلجي، وإبطاء سرعة الانصهار.",f_en:"Even overrun distribution, prevention of ice crystallization and slower melting."},
 {id:"fruit-pastes",c:"ice",ar:"معاجين ومركزات الفواكه والآيس كريم",en:"Fruit & Ice Cream Pastes and Concentrates",f_ar:"إعطاء طعم طبيعي مركز ولون جذاب لمختلف أصناف الجيلاتي والآيس كريم.",f_en:"Concentrated natural taste and attractive color for all gelato and ice cream varieties."},
 {id:"sorbet-stabilizers",c:"ice",ar:"مثبتات السوربيه والمثلجات المائية",en:"Sorbet & Water Ice Stabilizers",f_ar:"ربط الماء الحر ومنع تكوّن القشرة الثلجية القاسية في المثلجات الخالية من الدهن.",f_en:"Bind free water and prevent a hard icy crust in fat-free frozen desserts."},
 {id:"ripples",c:"ice",ar:"صوصات التغطية والريبل (Ripples)",en:"Toppings & Ripple Sauces",f_ar:"حشوات وتغطيات متنوعة (فواكه، كراميل، شوكولاتة) تحافظ على ليونتها تحت التجميد.",f_en:"Fruit, caramel and chocolate fillings and toppings that stay soft under freezing."},
 {id:"bread-improvers",c:"bakery",ar:"محسنات الخبز والمعجنات (Bread Improvers)",en:"Bread & Pastry Improvers",f_ar:"تقوية شبكة الجلوتين، زيادة حجم الرغيف، وتحسين ليونة اللبابة وإطالة الطزاجة.",f_en:"Strengthen the gluten network, increase loaf volume, soften the crumb and extend freshness."},
 {id:"cake-gel",c:"bakery",ar:"جل الكيك والمستحلبات (Cake Gel)",en:"Cake Gel & Emulsifiers",f_ar:"تسهيل خفق العجين، الحصول على مسام متجانسة، ومنح الكيك الإسفنجي هشاشة عالية.",f_en:"Ease batter whipping, give an even crumb structure and a very tender sponge."},
 {id:"custard-patisserie",c:"bakery",ar:"بودرة الكاسترد وكريمة الباتيسيير",en:"Custard Powder & Pastry Cream",f_ar:"تحضير حشوات ثابتة تتحمل درجات حرارة الخبز والتجميد دون تشقق أو سيلان.",f_en:"Stable fillings that withstand baking and freezing temperatures without cracking or running."},
 {id:"glaze",c:"bakery",ar:"جيلي التلميع (Glaze) ومثبتات الكريمة",en:"Glaze & Cream Stabilizers",f_ar:"حماية الفواكه والحلويات ومنحها لمعانًا ثابتًا مع الحفاظ على تماسك كريمة التزيين.",f_en:"Protect fruit and desserts and give lasting shine while keeping decorating cream firm."},
 {id:"flavors",c:"flavor",ar:"النكهات الغذائية (سائلة وبودرة)",en:"Food Flavors (Liquid & Powder)",f_ar:"نكهات الفانيليا، الفواكه، الشوكولاتة، والمكسرات المقاومة للحرارة في المخبوزات والألبان.",f_en:"Heat-resistant vanilla, fruit, chocolate and nut flavors for bakery and dairy."},
 {id:"colors",c:"flavor",ar:"الألوان الغذائية الطبيعية والصناعية",en:"Natural & Synthetic Food Colors",f_ar:"ألوان عالية النقاء والثبات (سائلة وبودرة) مناسبة للزبادي والآيس كريم والحلويات.",f_en:"High-purity, stable liquid and powder colors suited to yogurt, ice cream and desserts."},
 {id:"preservatives",c:"flavor",ar:"مضادات الأكسدة والمواد الحافظة المعتمدة",en:"Approved Antioxidants & Preservatives",f_ar:"إطالة العمر الافتراضي للمخبوزات والحلويات ومنع نمو الفطريات والخمائر بأمان.",f_en:"Extend shelf life of bakery and sweets and inhibit mold and yeast growth safely."},
 {id:"acidity-enhancers",c:"flavor",ar:"منظمات الحموضة ومحسنات الطعم",en:"Acidity Regulators & Flavor Enhancers",f_ar:"ضبط درجة الحموضة (pH) وإبراز النكهة الطبيعية في تحضيرات الفواكه والألبان.",f_en:"Adjust pH and bring out natural flavor in fruit and dairy preparations."}
].map(p=>({tds:"",...p})); // tds: put PDF path e.g. "assets/tds/yogurt.pdf"
window.PARTNERS=[
 {id:"kromplus",n:"Kromplus",ar:"تركيا — الوكيل الرسمي في مصر. شريكنا الهندسي لتوريد وتركيب أحدث خطوط إنتاج الألبان والأجبان والآيس كريم والشوكولاتة بمفهوم متكامل وخدمة ما بعد البيع على مدار الساعة.",en:"Türkiye — official agent in Egypt. Our engineering partner for supplying and installing modern dairy, cheese, ice cream and chocolate production lines, with round-the-clock after-sales service."},
 {id:"mifad",n:"MIFAD",ar:"خبرة عريقة في صناعة المثبتات الغذائية والألوان ومحسنات الخبز والألبان التي تمنح منتجاتك القوام والمظهر المثالي.",en:"Long experience in food stabilizers, colors, and bakery and dairy improvers that give your products ideal texture and appearance."},
 {id:"allagro",n:"Allagro",ar:"حلول وإضافات غذائية متطورة مصممة للارتقاء بجودة ونكهة منتجات الألبان والآيس كريم والصناعات الغذائية الحديثة.",en:"Advanced food solutions and additives designed to raise the quality and flavor of dairy, ice cream and modern food products."}];
window.WHY=[
 {ar:["خبرة منذ 2018","نواصل رسم معايير جديدة في التوريدات الغذائية والحلول الصناعية من مصر نحو الأسواق الإقليمية والعالمية."],en:["Experience since 2018","We set new standards in food supplies and industrial solutions, from Egypt to regional and global markets."]},
 {ar:["من الفكرة إلى خط الإنتاج","استشارات هندسية وتصميم خطوط وتركيب وتشغيل ودعم فني سريع وخدمات ما بعد البيع."],en:["From idea to production line","Engineering consulting, line design, installation, commissioning, fast technical support and after-sales service."]},
 {ar:["شراكات عالمية","وكالة Kromplus وتعاقدات مع ميفاد وAllagro تجمع قوة المكونات وتكنولوجيا الخطوط."],en:["Global partnerships","The Kromplus agency and agreements with MIFAD and Allagro combine strong ingredients with line technology."]},
 {ar:["دعم فني وحلول مرنة","تحدٍّ في خط الإنتاج أو تطوير تركيبة؟ نقدم بدائل فنية وحلولًا ترفع الجودة وتُحسّن التكلفة."],en:["Technical support & flexible solutions","A line challenge or a formula to develop? We offer technical alternatives that raise quality and improve cost."]},
 {ar:["توريد منتظم","نُدرك حساسية الصناعات الغذائية، لذلك نضمن توريدًا منتظمًا واستجابة سريعة تحافظ على دوران الإنتاج."],en:["Reliable supply","We understand how sensitive food industries are, so we ensure regular supply and fast response to keep your production running."]},
 {ar:["كفاءة تشغيل أعلى","مكونات ومعدات تصنع الفارق في الطعم والقوام وتحسّن كفاءة مصنعك."],en:["Higher operating efficiency","Ingredients and equipment that make the difference in taste and texture and improve plant efficiency."]}];
window.SOLUTIONS=[
 {ar:["استشارات هندسية وتصميم الخطوط","نبدأ معك من الفكرة: دراسة الاحتياج وتصميم خط الإنتاج المناسب."],en:["Engineering consulting & line design","We start with your idea: assessing your needs and designing the right production line."]},
 {ar:["خطوط الألبان والأجبان","توريد وتركيب أحدث خطوط إنتاج الألبان والأجبان عبر شريكنا Kromplus."],en:["Dairy & cheese lines","Supply and installation of modern dairy and cheese lines through our partner Kromplus."]},
 {ar:["خطوط الآيس كريم والشوكولاتة","خطوط متكاملة للآيس كريم والشوكولاتة بمفهوم متكامل."],en:["Ice cream & chocolate lines","Integrated lines for ice cream and chocolate."]},
 {ar:["التركيب والتشغيل","فريق يتولى التركيب والتشغيل حتى خروج أول إنتاج."],en:["Installation & commissioning","A team that handles installation and start-up through your first production."]},
 {ar:["خدمة ما بعد البيع","دعم فني سريع وخدمة ما بعد البيع على مدار الساعة."],en:["After-sales service","Fast technical support and round-the-clock after-sales service."]}];
window.ARTICLES=[ /* مسودات مبنية على وظائف المنتجات في الكتالوج فقط — راجعها قبل النشر */
 {id:"syneresis-yogurt",ar:["ما هو تشريش الزبادي ولماذا تُستخدم المثبتات؟","التشريش (Syneresis) هو انفصال الشرش عن الخثرة. بحسب كتالوج هيديكو، تُستخدم مثبتات الزبادي لمنعه وزيادة اللزوجة ومنح ملمس ناعم وكريمي."],en:["What is yogurt syneresis and why use stabilizers?","Syneresis is the separation of whey from the curd. According to the Hideco catalog, yogurt stabilizers are used to prevent it, increase viscosity and give a smooth, creamy texture."],link:"yogurt-stabilizers"},
 {id:"ice-crystals",ar:["التحكم في بلورات الثلج في الآيس كريم","تساعد أنظمة المثبتات والمستحلبات على توزيع الهواء (Overrun) بانتظام ومنع التبلور الثلجي وإبطاء الانصهار، وفق وصف المنتج في الكتالوج."],en:["Controlling ice crystals in ice cream","Stabilizer and emulsifier systems help distribute overrun evenly, prevent ice crystallization and slow melting, per the catalog product description."],link:"icecream-stabilizers"},
 {id:"bread-improvers",ar:["دور محسنات الخبز في حجم الرغيف وطزاجته","تقوّي محسنات الخبز والمعجنات شبكة الجلوتين وتزيد حجم الرغيف وتحسّن ليونة اللبابة وتطيل الطزاجة، كما يوضح الكتالوج."],en:["How bread improvers affect loaf volume and freshness","Bread and pastry improvers strengthen the gluten network, increase loaf volume, soften the crumb and extend freshness, as the catalog explains."],link:"bread-improvers"}];
