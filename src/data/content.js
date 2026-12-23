export const CONTACT_CONFIG = {
  whatsapp: '',
  phone: '',
  instagram: ''
};

export const INDUSTRY_IMAGES = [
  { key: 'perfume', file: 'perfume.webp', emerge: 'left' },
  { key: 'restaurant', file: 'restaurant.webp', emerge: 'right' },
  { key: 'fashion', file: 'fashion.webp', emerge: 'diag-left' },
  { key: 'coffee', file: 'coffee.webp', emerge: 'diag-right' },
  { key: 'clinic', file: 'clinic.webp', emerge: 'left' },
  { key: 'skincare', file: 'skincare.webp', emerge: 'up' },
  { key: 'realestate', file: 'realestate.webp', emerge: 'right' },
  { key: 'bakery', file: 'bakery.webp', emerge: 'up' }
];

export const CONTENT = {
  en: {
    code: 'en',
    dir: 'ltr',
    title: 'TAB Creative Studio — Websites, Industry Visuals & Ad Graphics',
    nav: [
      { id: 'top', label: 'Start' },
      { id: 'craft', label: 'Craft' },
      { id: 'industries', label: 'Visuals' },
      { id: 'process', label: 'Process' },
      { id: 'why-tab', label: 'Why TAB' },
      { id: 'planner', label: 'Planner' },
      { id: 'faq', label: 'FAQ' }
    ],
    ctaHeader: 'Plan project',
    hero: {
      eyebrow: 'Website Design · Industry Visuals · Ad Graphics',
      h1a: 'Websites & visuals built to',
      h1Accent: 'explain',
      h1b: 'your business clearly.',
      lead: 'One cohesive visual system — responsive websites, tailored flat vector illustrations, and crisp promotional ad visuals built around your field.',
      btn1: 'Start a brief',
      btn2: 'Scroll the story',
      chips: ['Website Design & Dev', 'Custom Ad Visuals', 'EN / ع RTL / TR', 'Mobile-First'],
      deck: [
        { cls: 'back-a', file: 'fashion.webp', label: 'Fashion', tag: 'Ad visual' },
        { cls: 'back-b', file: 'restaurant.webp', label: 'Dining', tag: 'Ad visual' },
        { cls: 'front', file: 'coffee.webp', label: 'Specialty Coffee', tag: 'Custom art' }
      ]
    },
    flow: ['Understand', 'Structure', 'Custom visuals', 'Ad graphics', 'Launch'],
    mockup: {
      url: 'yourbrand.com',
      brand: 'Your Brand',
      nav: ['Home', 'Collection', 'Story'],
      navCta: 'Order now',
      kicker: 'Websites & ad visuals',
      title: 'Crafted visuals that fit your business.',
      sub: 'Every headline, button, and visual label updates instantly with the selected language.',
      btn1: 'Explore now',
      btn2: 'Our story',
      badge: 'Custom vector art',
      phoneTitle: 'Clean mobile view in every language.',
      metrics: [
        ['Desktop & Mobile', 'Responsive layout'],
        ['3 Languages', 'EN · ع · TR'],
        ['Web + Ads', 'One visual system']
      ]
    },
    craft: {
      eyebrow: 'Chapter 01 · Scroll Transformation',
      h2a: 'One website,',
      h2Accent: 'shaped',
      h2b: 'as you scroll.',
      lead: 'On desktop, the stage pins while each layer unlocks. On mobile, everything reads cleanly with zero clutter.',
      stageLabel: 'Step',
      ofLabel: 'of 4',
      steps: [
        {
          title: 'Custom Ad Visuals',
          desc: 'Promotional campaign graphics designed to highlight offers and products in your exact palette.',
          tags: ['Campaign art', 'Offer clarity']
        },
        {
          title: 'Custom Industry Illustrations',
          desc: 'Original flat vector scenes tailored to your business field — zero baked-in text, zero stock clichés.',
          tags: ['Flat vector', 'Multi-language']
        },
        {
          title: 'Website Design & Structure',
          desc: 'Clean hierarchy, calm spacing, and direct messaging that guides every visitor toward the next step.',
          tags: ['Clear grid', 'Readable flow']
        },
        {
          title: 'Responsive & iPhone 15 Ready',
          desc: 'Consistent visual polish across desktop, tablet, and phone in English, Arabic (RTL), and Turkish.',
          tags: ['Desktop & mobile', 'EN / ع / TR']
        }
      ],
      chips: ['Ad visuals', 'Vector illustrations', 'Clean structure', 'Mobile & 3 languages']
    },
    industries: {
      eyebrow: 'Chapter 02 · Eight Industry Worlds',
      h2a: 'Custom illustrations for',
      h2Accent: 'everyday',
      h2b: 'businesses.',
      lead: 'All eight flat vector artworks share one studio art direction — ready for websites and promotional ad campaigns, with localized labels.',
      items: [
        { title: 'Perfumes & Fragrance', desc: 'Sculpted glass geometry and soft mist accents for banners and fragrance ads.', tags: ['Ad visual', 'Luxury retail'] },
        { title: 'Restaurants & Dining', desc: 'Clean table setting with pendant lighting for menus, bookings, and daily offers.', tags: ['Menus & ads', 'Warm clarity'] },
        { title: 'Fashion & Apparel', desc: 'Minimal garment rack and accessories designed for lookbooks and seasonal ads.', tags: ['Lookbooks', 'Ad ready'] },
        { title: 'Specialty Coffee & Cafés', desc: 'Pour-over carafe and ceramic cup composition built for roasteries and promos.', tags: ['Roasteries', 'Story-first'] },
        { title: 'Clinics & Healthcare', desc: 'Calm medical silhouettes focused on patient comfort and visual trust.', tags: ['Appointments', 'Clear trust'] },
        { title: 'Skincare & Cosmetics', desc: 'Dropper serum and cream jar on gentle ripples for clean product launches.', tags: ['Product pages', 'Calm finish'] },
        { title: 'Real Estate & Architecture', desc: 'Modern villa lines and arched doorway tailored for residential showcases.', tags: ['Developments', 'Structured grid'] },
        { title: 'Bakery & Patisserie', desc: 'Artisan croissant, sourdough loaf, and wheat stalks for fresh menu highlights.', tags: ['Daily menus', 'Fresh appeal'] }
      ]
    },
    process: {
      eyebrow: 'Chapter 03 · How It Works',
      h2a: 'Five clear steps from',
      h2Accent: 'idea',
      h2b: 'to launch.',
      lead: 'Watch the progress rail fill as you scroll through each stage.',
      steps: [
        ['01', 'Understand', 'Clarify your business, audience, offers, and goals.'],
        ['02', 'Structure', 'Plan the page flow, sections, and core messaging.'],
        ['03', 'Visuals & Ads', 'Craft cohesive flat vector art and promotional ad graphics.'],
        ['04', 'Build', 'Develop responsive Vite, Tailwind, and GSAP motion code.'],
        ['05', 'Launch', 'Refine spacing, contrast, and EN / ع / TR alignment.']
      ]
    },
    why: {
      eyebrow: 'Chapter 04 · Why TAB',
      h2a: 'Designed for',
      h2Accent: 'clarity',
      h2b: 'and craft.',
      cards: [
        ['01', 'Websites + Ad Visuals Together', 'Your site layout, industry illustrations, and campaign graphics follow one visual standard instead of clashing styles.'],
        ['02', 'True EN, ع (RTL), and TR Support', 'Flipping language updates the page direction, website mockup, iPhone 15 preview, and all eight visual labels at once.'],
        ['03', 'Mobile-First Scroll Discipline', 'Desktop gets full pinned GSAP storytelling; phones get a clean, spacious vertical flow with zero cramped overlays.'],
        ['04', 'Lightweight Modern Stack', 'Clean Vite + Tailwind CSS + GSAP ScrollTrigger architecture that compiles to fast static assets.']
      ]
    },
    planner: {
      eyebrow: 'Chapter 05 · Interactive Brief',
      h2a: 'Plan your',
      h2Accent: 'project',
      h2b: 'in 6 quick steps.',
      lead: 'Organize your website and custom visual needs in under a minute.',
      back: 'Back',
      next: 'Next',
      finish: 'View brief',
      restart: 'Start over',
      copy: 'Copy brief',
      copied: 'Copied',
      summaryTitle: 'Your project brief summary',
      steps: [
        { q: 'What are we building?', opts: ['Business website', 'Landing page', 'Product showcase', 'Website + Ad visuals'] },
        { q: 'What is your industry?', opts: ['Perfume / Skincare', 'Food / Café / Bakery', 'Fashion / Retail', 'Clinic / Real estate / Other'] },
        { q: 'Which languages do you need?', opts: ['English only', 'Arabic (RTL) only', 'Turkish only', 'Multi-language (EN / ع / TR)'] },
        { q: 'Visual style direction?', opts: ['Flat vector illustrations', 'Clean editorial layout', 'Custom ad campaign visuals', 'Not sure yet — suggest one'] },
        { q: 'Key pages needed?', opts: ['Single scroll story page', 'Home + 3–5 sections', 'Visual gallery + FAQ', 'Full custom structure'] },
        { q: 'Current readiness?', opts: ['Ready with copy & logo', 'Have idea, need structure', 'Starting from scratch', 'Refreshing existing site'] }
      ]
    },
    about: {
      eyebrow: 'Studio Focus',
      boxTitle: 'Websites, custom industry illustrations, and promotional ad visuals — nothing diluted.',
      subEyebrow: 'About TAB',
      h2a: 'One coherent',
      h2Accent: 'visual',
      h2b: 'standard.',
      lead: 'TAB Creative Studio designs and develops distinctive, responsive websites paired with custom flat vector illustrations and ad visuals tailored to each business.',
      p2: 'Every headline, device mockup, and industry illustration adapts smoothly across English, Arabic (RTL), and Turkish.'
    },
    faq: {
      eyebrow: 'FAQ',
      h2: 'Common questions',
      items: [
        ['What does TAB Creative Studio do?', 'TAB Creative Studio specializes in website design and development, custom industry illustrations, and promotional ad visuals shaped around each business and its audience.'],
        ['How does a website project with TAB work?', 'We begin by understanding your business, audience, and goals. Then we define the structure and visual direction before creating custom visuals, building the website, and preparing it for launch.'],
        ['How much does a website cost, and how long does it take?', 'Every project has a different scope, so there is no single fixed price or timeline. Cost and timing depend on size, structure, required visuals, and content. Once requirements are clear, we share a realistic estimate.'],
        ['Are the visuals shown on this page real client projects?', 'No. The single illustrated website preview and the eight industry illustrations are custom flat vector demonstrations showing how layout, ad visuals, and tailored art adapt across industries.'],
        ['Can you design a website and ad visuals around my brand?', 'Yes. We shape the website structure, flat vector illustrations, and promotional ad visuals around your identity, target audience, and goals.'],
        ['What should I prepare before starting a project?', 'A short overview of your business, target audience, website goals, main products or offers, and any existing brand assets or content is a great starting point.']
      ]
    },
    cta: {
      eyebrow: 'Final Chapter',
      h2a: 'Ready to shape your',
      h2Accent: 'website',
      h2b: '?',
      lead: 'Use the interactive brief planner to organize your goals, or reach out once direct studio channels are configured.',
      btn: 'Open project planner',
      note: 'Direct channels (WhatsApp, Phone, Instagram) live in src/data/content.js CONTACT_CONFIG and are left blank until verified links are added.',
      labels: { wa: 'WhatsApp', ph: 'Phone', ig: 'Instagram', pending: 'Not yet configured' }
    },
    footer: {
      left: '© 2026 TAB Creative Studio. Websites, Industry Visuals & Ad Graphics.',
      right: 'Built with Vite, Tailwind CSS & GSAP ScrollTrigger — no invented metrics or reviews.'
    }
  },

  ar: {
    code: 'ar',
    dir: 'rtl',
    title: 'TAB Creative Studio — مواقع إلكترونية، رسوم مجالات وصور إعلانات',
    nav: [
      { id: 'top', label: 'البداية' },
      { id: 'craft', label: 'القصة' },
      { id: 'industries', label: 'الصور' },
      { id: 'process', label: 'الخطوات' },
      { id: 'why-tab', label: 'لماذا TAB' },
      { id: 'planner', label: 'المخطط' },
      { id: 'faq', label: 'الأسئلة' }
    ],
    ctaHeader: 'خطّط لمشروعك',
    hero: {
      eyebrow: 'تصميم مواقع · رسوم مجالات · صور إعلانات',
      h1a: 'مواقع وصور مصممة',
      h1Accent: 'لتشرح',
      h1b: 'نشاطك بوضوح تام.',
      lead: 'نظام بصري واحد متماسك — مواقع متجاوبة، ورسوم Flat Vector مخصصة لمجالك، وصور إعلانات احترافية تتغير لغتها تلقائياً مع الموقع.',
      btn1: 'ابدأ ملخص موقعك',
      btn2: 'شاهد قصة السكرول',
      chips: ['تصميم وتطوير مواقع', 'صور إعلانات احترافية', 'EN / ع RTL / TR', 'مصمم للموبايل أولاً'],
      deck: [
        { cls: 'back-a', file: 'fashion.webp', label: 'الأزياء والملابس', tag: 'صورة إعلان' },
        { cls: 'back-b', file: 'restaurant.webp', label: 'المطاعم', tag: 'صورة إعلان' },
        { cls: 'front', file: 'coffee.webp', label: 'القهوة المختصة', tag: 'رسم مخصص' }
      ]
    },
    flow: ['الفهم', 'الهيكلة', 'رسوم مخصصة', 'صور إعلانات', 'الإطلاق'],
    mockup: {
      url: 'yourbrand.com',
      brand: 'علامتك',
      nav: ['الرئيسية', 'المجموعة', 'قصتنا'],
      navCta: 'اطلب الآن',
      kicker: 'مواقع وصور إعلانات',
      title: 'صور مصممة خصيصاً لتعبر عن مجالك.',
      sub: 'كل عنوان وزر وتسمية جوه التصميم بتتغير فوراً مع اللغة المختارة.',
      btn1: 'استكشف الآن',
      btn2: 'تعرّف علينا',
      badge: 'رسم فيكتور أصلي',
      phoneTitle: 'نسخة جوال متناسقة بكل اللغات.',
      metrics: [
        ['كمبيوتر وجوال', 'تصميم متجاوب'],
        ['3 لغات', 'EN · ع · TR'],
        ['موقع + إعلانات', 'هوية واحدة']
      ]
    },
    craft: {
      eyebrow: 'الفصل الأول · التحول بالسكرول',
      h2a: 'موقع واحد،',
      h2Accent: 'يتشكل',
      h2b: 'مع نزولك.',
      lead: 'على الديسكتوب العرض بيتثبت وكل طبقة بتظهر بتدرج. وعلى الموبايل كل عنصر واضح ومريح بدون زحمة أو تداخل.',
      stageLabel: 'المرحلة',
      ofLabel: 'من 4',
      steps: [
        {
          title: 'صور إعلانات مخصصة',
          desc: 'تصاميم إعلانية واضحة لإبراز عروضك ومنتجاتك بنفس ألوان وهوية موقعك.',
          tags: ['صور إعلانات', 'وضوح العروض']
        },
        {
          title: 'رسوم Flat Vector لمجالك',
          desc: 'رسوم أصلية مصممة لطبيعة شغلك بدون أي نص محفور جواها علشان تناسب كل اللغات.',
          tags: ['فيكتور أصلي', 'متعدد اللغات']
        },
        {
          title: 'تصميم وهيكل الموقع',
          desc: 'تسلسل بصري واضح ومساحات مريحة بتوجّه الزائر للخطوة التالية بسلاسة.',
          tags: ['شبكة واضحة', 'قراءة مريحة']
        },
        {
          title: 'متجاوب وبإطار iPhone 15',
          desc: 'نفس الجودة والوضوح على الديسكتوب والتابلت والتلفون بالعربي (RTL) والإنجليزي والتركي.',
          tags: ['كمبيوتر وجوال', 'EN / ع / TR']
        }
      ],
      chips: ['صور إعلانات', 'رسوم فيكتور', 'هيكل نظيف', 'موبايل و3 لغات']
    },
    industries: {
      eyebrow: 'الفصل الثاني · ثمانية مجالات',
      h2a: 'رسوم فريدة لأشهر',
      h2Accent: 'مجالات',
      h2b: 'الأعمال.',
      lead: 'الثمانية رسوم الجديدة مرسومة بأسلوب استوديو واحد متناسق — جاهزة للمواقع ولصور الإعلانات، وتسمياتها بتتغير فوراً مع اللغة.',
      items: [
        { title: 'العطور والعود', desc: 'زجاجة عطر هندسية مع رذاذ خفيف للبانر الرئيسي وإعلانات العطور.', tags: ['صورة إعلان', 'متاجر فاخرة'] },
        { title: 'المطاعم والضيافة', desc: 'تكوين طاولة أنيق مع إضاءة علوية لقوائم الطعام والعروض اليومية.', tags: ['قوائم وإعلانات', 'وضوح دافئ'] },
        { title: 'الملابس والأزياء', desc: 'حامل ملابس عصري وإكسسوارات لعرض المجموعات وإعلانات المواسم.', tags: ['عرض مجموعات', 'جاهز للإعلان'] },
        { title: 'القهوة والمقاهي', desc: 'إبريق تحضير وفنجان سيراميك لمواقع المحامص وإعلانات الكافيهات.', tags: ['محامص ومقاهٍ', 'هوية دافئة'] },
        { title: 'العيادات والرعاية', desc: 'أشكال طبية هادئة تمنح الزائر راحة وثقة واضحة في الموقع والإعلانات.', tags: ['حجز مواعيد', 'ثقة عالية'] },
        { title: 'العناية بالبشرة', desc: 'سيروم وعبوة كريم على دوائر ماء هادئة لإطلاق المنتجات والإعلانات.', tags: ['صفحات منتجات', 'نعومة بصرية'] },
        { title: 'العقارات والمعمار', desc: 'واجهة فيلا عصرية بقوس أنيق لعرض المشاريع السكنية وإعلاناتها.', tags: ['مشاريع سكنية', 'شبكة منظمة'] },
        { title: 'المخابز والحلويات', desc: 'كرواسون وخبز طازج وسنابل قمح لإبراز القوائم اليومية والطلبات.', tags: ['قوائم يومية', 'جاذبية بصرية'] }
      ]
    },
    process: {
      eyebrow: 'الفصل الثالث · خطوات الشغل',
      h2a: 'خمس خطوات واضحة من',
      h2Accent: 'الفكرة',
      h2b: 'للإطلاق.',
      lead: 'شريط التقدم بيمتلي والخطوات بتنور بالترتيب وانت بتنزل.',
      steps: [
        ['01', 'الفهم', 'بنفهم نشاطك وجمهورك وعروضك وأهداف الموقع.'],
        ['02', 'الهيكلة', 'بنرتب مسار الصفحة والأقسام والرسالة الأساسية.'],
        ['03', 'الرسوم والإعلانات', 'بنصمم رسوم Flat Vector متناسقة وصور إعلاناتك.'],
        ['04', 'التطوير', 'بنبني كود نظيف بـ Vite وTailwind وGSAP ScrollTrigger.'],
        ['05', 'الإطلاق', 'بنراجع المسافات والتباين وتوافق EN / ع / TR.']
      ]
    },
    why: {
      eyebrow: 'الفصل الرابع · لماذا TAB',
      h2a: 'مصمم',
      h2Accent: 'للوضوح',
      h2b: 'وتناسق الهوية.',
      cards: [
        ['01', 'الموقع وصور الإعلانات معاً', 'الموقع ورسوم المجالات وصور الحملات كلها ماشية بأسلوب بصري واحد بدل ما تتعارض.'],
        ['02', 'تبديل فوري بين EN و ع و TR', 'تغيير اللغة بيقلب الاتجاه (RTL) والموقع المرسوم وآيفون 15 والثمانية بطاقات في نفس اللحظة.'],
        ['03', 'موبايل نظيف ومريح فعلاً', 'الديسكتوب بياخد العرض المثبت الكامل؛ والموبايل بياخد ترتيب عمودي نضيف ومريح بدون أي ضغط.'],
        ['04', 'بنية حديثة وخفيفة', 'مبني بـ Vite وTailwind CSS وGSAP ScrollTrigger وبيطلع ملفات static سريعة جداً.']
      ]
    },
    planner: {
      eyebrow: 'الفصل الخامس · ملخص المشروع',
      h2a: 'نظّم',
      h2Accent: 'مشروعك',
      h2b: 'في 6 خطوات سريعة.',
      lead: 'حدد احتياجاتك للموقع والصور في أقل من دقيقة.',
      back: 'السابق',
      next: 'التالي',
      finish: 'اعرض الملخص',
      restart: 'ابدأ من جديد',
      copy: 'نسخ الملخص',
      copied: 'تم النسخ',
      summaryTitle: 'ملخص متطلبات مشروعك',
      steps: [
        { q: 'إيه اللي حابب نصممه؟', opts: ['موقع نشاط تجاري', 'صفحة هبوط', 'عرض منتجات/خدمات', 'موقع + صور إعلانات'] },
        { q: 'ما هو مجال عملك؟', opts: ['عطور / عناية بالبشرة', 'مطاعم / قهوة / مخابز', 'ملابس / أزياء', 'عيادة / عقارات / غيره'] },
        { q: 'ما اللغات المطلوبة؟', opts: ['إنجليزي فقط', 'عربي (RTL) فقط', 'تركي فقط', 'متعدد اللغات (EN / ع / TR)'] },
        { q: 'التوجه البصري المفضل؟', opts: ['رسوم Flat Vector', 'تصميم تحريري هادئ', 'صور إعلانات مخصصة', 'غير متأكد — اقترح لي'] },
        { q: 'حجم الصفحات المطلوب؟', opts: ['صفحة قصة سكرول واحدة', 'رئيسية + 3–5 أقسام', 'معرض صور + أسئلة', 'هيكل مخصص بالكامل'] },
        { q: 'جاهزية المحتوى الآن؟', opts: ['المحتوى والشعار جاهزين', 'عندي الفكرة ومحتاج هيكلة', 'بداية من الصفر', 'تطوير موقع موجود'] }
      ]
    },
    about: {
      eyebrow: 'تركيز الاستوديو',
      boxTitle: 'مواقع إلكترونية، رسوم مخصصة للمجالات، وصور إعلانات احترافية — بدون تشتت.',
      subEyebrow: 'عن TAB',
      h2a: 'معيار بصري',
      h2Accent: 'واحد',
      h2b: 'متماسك.',
      lead: 'يصمم ويطور استوديو TAB Creative Studio مواقع مميزة ومتجاوبة مع رسوم Flat Vector مخصصة وصور إعلانات تليق بكل نشاط.',
      p2: 'كل عنوان ومعاينة جهاز ورسم مجال بيتكيف بسهولة مع الإنجليزية والعربية (RTL) والتركية.'
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      h2: 'إجابات واضحة',
      items: [
        ['ما الذي يقدمه استوديو TAB Creative Studio؟', 'يتخصص TAB Creative Studio في تصميم وتطوير المواقع الإلكترونية، وتصميم رسوم مخصصة لكل مجال، وتصميم صور إعلانات ترويجية مناسبة لهوية نشاطك.'],
        ['كيف تسير مراحل تنفيذ المشروع مع TAB؟', 'نبدأ بفهم نشاطك وجمهورك وأهدافك، ثم نحدد الهيكل والتوجه البصري قبل تنفيذ الرسوم وصور الإعلانات وبناء الموقع وتجهيزه للإطلاق.'],
        ['كم تبلغ تكلفة الموقع وكم يستغرق تنفيذه؟', 'لكل مشروع نطاق مختلف، لذلك لا يوجد سعر أو جدول زمني ثابت واحد لكل المواقع. تعتمد التكلفة والمدة على حجم الموقع والمحتوى والصور المطلوبة. بعد وضوح المتطلبات نقدم تقديراً واقعياً.'],
        ['هل الرسوم الموجودة في الصفحة لمشاريع عملاء فعلية؟', 'لا. معاينة الموقع الواحد والرسوم الثمانية للمجالات هي أمثلة توضيحية بأسلوب Flat Vector صُممت لتُظهر كيف يتكيف الهيكل وصور الإعلانات والرسوم المخصصة مع مختلف مجالات الأعمال.'],
        ['هل يمكنكم تصميم موقع وصور إعلانات حسب هويتي؟', 'نعم. نبني هيكل الموقع والرسوم المخصصة وصور الإعلانات حول هويتك التجارية وجمهورك المستهدف وأهدافك.'],
        ['ما الذي أحتاج لتجهيزه قبل بدء المشروع؟', 'ملخص قصير عن نشاطك وجمهورك المستهدف وأهداف الموقع وأهم المنتجات أو العروض وأي أصول بصرية جاهزة هي بداية ممتازة.']
      ]
    },
    cta: {
      eyebrow: 'الفصل الأخير',
      h2a: 'جاهز تبدأ',
      h2Accent: 'موقعك',
      h2b: '؟',
      lead: 'استخدم مخطط المشروع التفاعلي لتنظيم متطلباتك، أو تواصل معنا فور تفعيل قنوات التواصل المباشرة.',
      btn: 'افتح مخطط المشروع',
      note: 'قنوات التواصل المباشرة (واتساب، الهاتف، إنستغرام) موجودة في src/data/content.js داخل CONTACT_CONFIG وتُركت فارغة لحين إضافة البيانات المعتمدة.',
      labels: { wa: 'واتساب', ph: 'الهاتف', ig: 'إنستغرام', pending: 'غير مُعدّ بعد' }
    },
    footer: {
      left: '© 2026 TAB Creative Studio. مواقع، رسوم مجالات وصور إعلانات.',
      right: 'مبني بـ Vite وTailwind CSS وGSAP ScrollTrigger — بدون أرقام أو تقييمات وهمية.'
    }
  },

  tr: {
    code: 'tr',
    dir: 'ltr',
    title: 'TAB Creative Studio — Web Siteleri, Sektör Görselleri ve Reklam Tasarımları',
    nav: [
      { id: 'top', label: 'Başlangıç' },
      { id: 'craft', label: 'Hikaye' },
      { id: 'industries', label: 'Görseller' },
      { id: 'process', label: 'Süreç' },
      { id: 'why-tab', label: 'Neden TAB' },
      { id: 'planner', label: 'Planlayıcı' },
      { id: 'faq', label: 'SSS' }
    ],
    ctaHeader: 'Projeni planla',
    hero: {
      eyebrow: 'Web Tasarım · Sektör Çizimleri · Reklam Görselleri',
      h1a: 'İşinizi net',
      h1Accent: 'anlatan',
      h1b: 'web siteleri ve özel görseller.',
      lead: 'Tek bir uyumlu görsel sistem — duyarlı web siteleri, sektöre özel flat vector çizimler ve kampanya reklam görselleri.',
      btn1: 'Özet oluştur',
      btn2: 'Hikayeyi kaydır',
      chips: ['Web Tasarım & Geliştirme', 'Reklam Görselleri', 'EN / ع RTL / TR', 'Mobil Öncelikli'],
      deck: [
        { cls: 'back-a', file: 'fashion.webp', label: 'Moda', tag: 'Reklam görseli' },
        { cls: 'back-b', file: 'restaurant.webp', label: 'Restoran', tag: 'Reklam görseli' },
        { cls: 'front', file: 'coffee.webp', label: 'Nitelikli Kahve', tag: 'Özel çizim' }
      ]
    },
    flow: ['Anlama', 'Yapı', 'Özel çizimler', 'Reklam görselleri', 'Yayın'],
    mockup: {
      url: 'markaniz.com',
      brand: 'Markanız',
      nav: ['Ana Sayfa', 'Koleksiyon', 'Hikaye'],
      navCta: 'Sipariş ver',
      kicker: 'Web ve reklam görselleri',
      title: 'İşinize özel tasarlanmış görsel dünya.',
      sub: 'Her başlık, buton ve görsel etiket seçilen dille anında güncellenir.',
      btn1: 'Şimdi keşfet',
      btn2: 'Hikayemiz',
      badge: 'Özgün vektör sanat',
      phoneTitle: 'Her dilde temiz mobil görünüm.',
      metrics: [
        ['Masaüstü & Mobil', 'Duyarlı düzen'],
        ['3 Dil', 'EN · ع · TR'],
        ['Web + Reklam', 'Tek görsel dil']
      ]
    },
    craft: {
      eyebrow: 'Bölüm 01 · Kaydırmalı Dönüşüm',
      h2a: 'Tek web sitesi,',
      h2Accent: 'kaydırdıkça',
      h2b: 'şekillenir.',
      lead: 'Masaüstünde sahne sabitlenip katmanlar sırayla açılır. Mobilde karmaşa olmadan temiz ve ferah okunur.',
      stageLabel: 'Aşama',
      ofLabel: '/ 4',
      steps: [
        {
          title: 'Özel Reklam Görselleri',
          desc: 'Kampanya ve ürünlerinizi markanızın renkleriyle öne çıkaran temiz tanıtım görselleri.',
          tags: ['Reklam görseli', 'Kampanya netliği']
        },
        {
          title: 'Sektöre Özel Çizimler',
          desc: 'Metinsiz, her dile uyumlu özgün flat vector sahneler — stok fotoğraf tekrarı yok.',
          tags: ['Flat vector', 'Çok dilli']
        },
        {
          title: 'Web Tasarım ve Yapı',
          desc: 'Ziyaretçiyi rahatça sonraki adıma yönlendiren net başlıklar ve düzenli bölümler.',
          tags: ['Net ızgara', 'Akıcı okuma']
        },
        {
          title: 'Duyarlı ve iPhone 15 Uyumlu',
          desc: 'Masaüstü, tablet ve telefonda İngilizce, Arapça (RTL) ve Türkçede aynı özen.',
          tags: ['Masaüstü & mobil', 'EN / ع / TR']
        }
      ],
      chips: ['Reklam görselleri', 'Vektör çizim', 'Net yapı', 'Mobil & 3 dil']
    },
    industries: {
      eyebrow: 'Bölüm 02 · Sekiz Sektör',
      h2a: 'Yaygın işletmeler için',
      h2Accent: 'sekiz',
      h2b: 'özgün çizim.',
      lead: 'Sekiz yeni flat vector illüstrasyon tek bir stüdyo çizgi dilinde — web siteleri ve reklam kampanyaları için hazır.',
      items: [
        { title: 'Parfüm ve Koku', desc: 'Banner ve parfüm reklamları için yontulmuş cam şişe geometrisi.', tags: ['Reklam görseli', 'Lüks perakende'] },
        { title: 'Restoran ve Gastronomi', desc: 'Menü, rezervasyon ve günlük teklifler için temiz masa düzeni.', tags: ['Menü & reklam', 'Sıcak netlik'] },
        { title: 'Moda ve Giyim', desc: 'Koleksiyon ve sezon reklamları için modern butik düzeni.', tags: ['Koleksiyon', 'Reklama hazır'] },
        { title: 'Nitelikli Kahve ve Kafe', desc: 'Kavurmacı siteleri ve promosyonlar için pour-over ve fincan çizimi.', tags: ['Kavurmacı', 'Hikaye odaklı'] },
        { title: 'Klinik ve Sağlık', desc: 'Hasta güveni ve sadelik için yumuşak medikal formlar.', tags: ['Randevu', 'Güven odaklı'] },
        { title: 'Cilt Bakımı ve Kozmetik', desc: 'Ürün lansmanları ve reklamlar için serum ve krem kavanozu.', tags: ['Ürün sayfası', 'Sakin estetik'] },
        { title: 'Emlak ve Mimari', desc: 'Konut projeleri için modern villa cephesi ve kemerli giriş.', tags: ['Projeler', 'Düzenli yapı'] },
        { title: 'Fırın ve Pastane', desc: 'Günlük menü vurguları için kruvasan, ekmek ve buğday başağı.', tags: ['Günlük menü', 'Taze görünüm'] }
      ]
    },
    process: {
      eyebrow: 'Bölüm 03 · Çalışma Süreci',
      h2a: 'Fikirden',
      h2Accent: 'yayına',
      h2b: 'beş net adım.',
      lead: 'Kaydırdıkça ilerleme çubuğu dolar ve adımlar sırayla öne çıkar.',
      steps: [
        ['01', 'Anlama', 'İşletmenizi, kitlenizi, kampanyalarınızı ve hedeflerinizi netleştiririz.'],
        ['02', 'Yapılandırma', 'Sayfa akışını, bölümleri ve ana mesajı planlarız.'],
        ['03', 'Görsel & Reklam', 'Uyumlu flat vector çizimler ve reklam görselleri üretiriz.'],
        ['04', 'Geliştirme', 'Vite, Tailwind ve GSAP ScrollTrigger ile duyarlı kod yazarız.'],
        ['05', 'Yayın', 'Boşlukları, kontrastı ve EN / ع / TR uyumunu kontrol ederiz.']
      ]
    },
    why: {
      eyebrow: 'Bölüm 04 · Neden TAB',
      h2a: 'Netlik',
      h2Accent: 've görsel',
      h2b: 'bütünlük için.',
      cards: [
        ['01', 'Web ve Reklam Görselleri Birlikte', 'Site düzeni, sektör çizimleri ve kampanya görselleri tek bir standartta hazırlanır.'],
        ['02', 'Anında EN, ع (RTL) ve TR Geçişi', 'Dil değiştiğinde yön, site önizlemesi, iPhone 15 ekranı ve sekiz kart etiketi anında güncellenir.'],
        ['03', 'Mobil Öncelikli Akış', 'Masaüstünde sabit GSAP anlatımı; mobilde ferah, çakışmasız dikey akış.'],
        ['04', 'Hafif Modern Mimari', 'Hızlı statik çıktı üreten temiz Vite + Tailwind CSS + GSAP ScrollTrigger yapısı.']
      ]
    },
    planner: {
      eyebrow: 'Bölüm 05 · Proje Özeti',
      h2a: 'Projeni',
      h2Accent: '6 adımda',
      h2b: 'planla.',
      lead: 'Web sitesi ve özel görsel ihtiyaçlarını bir dakikadan kısa sürede düzenle.',
      back: 'Geri',
      next: 'İleri',
      finish: 'Özeti gör',
      restart: 'Baştan başla',
      copy: 'Özeti kopyala',
      copied: 'Kopyalandı',
      summaryTitle: 'Proje özeti',
      steps: [
        { q: 'Ne inşa ediyoruz?', opts: ['İşletme web sitesi', 'Açılış sayfası', 'Ürün vitrini', 'Web sitesi + Reklam görselleri'] },
        { q: 'Sektörünüz nedir?', opts: ['Parfüm / Cilt bakımı', 'Yeme-içme / Kafe / Fırın', 'Moda / Perakende', 'Klinik / Emlak / Diğer'] },
        { q: 'Hangi diller gerekiyor?', opts: ['Sadece İngilizce', 'Sadece Arapça (RTL)', 'Sadece Türkçe', 'Çok dilli (EN / ع / TR)'] },
        { q: 'Görsel stil tercihi?', opts: ['Flat vector illüstrasyon', 'Sade editoryal düzen', 'Özel reklam görselleri', 'Emin değilim — öner'] },
        { q: 'Sayfa yapısı?', opts: ['Tek kaydırmalı hikaye', 'Ana sayfa + 3–5 bölüm', 'Görsel galeri + SSS', 'Tam özel yapı'] },
        { q: 'İçerik durumu?', opts: ['Metin ve logo hazır', 'Fikir var, yapı lazım', 'Sıfırdan başlıyoruz', 'Mevcut siteyi yenileme'] }
      ]
    },
    about: {
      eyebrow: 'Stüdyo Odağı',
      boxTitle: 'Web siteleri, özel sektör çizimleri ve reklam görselleri — dağınıklık yok.',
      subEyebrow: 'TAB Hakkında',
      h2a: 'Tek bir uyumlu',
      h2Accent: 'görsel',
      h2b: 'standart.',
      lead: 'TAB Creative Studio, her işletmeye özel flat vector çizimler ve reklam görselleriyle desteklenen özgün ve duyarlı web siteleri tasarlar.',
      p2: 'Tüm başlıklar, cihaz önizlemeleri ve sektör çizimleri İngilizce, Arapça (RTL) ve Türkçeye sorunsuz uyum sağlar.'
    },
    faq: {
      eyebrow: 'SSS',
      h2: 'Sık sorulan sorular',
      items: [
        ['TAB Creative Studio ne yapar?', 'TAB Creative Studio web tasarım ve geliştirme, sektöre özel illüstrasyonlar ve işletmenize uygun tanıtım reklam görselleri hazırlar.'],
        ['TAB ile bir proje nasıl ilerler?', 'İşletmenizi, kitlenizi ve hedeflerinizi anlayarak başlarız. Yapıyı ve görsel yönü belirledikten sonra özel çizimleri, reklam görsellerini ve siteyi oluştururuz.'],
        ['Maliyet ve süre nedir?', 'Her projenin kapsamı farklıdır; sabit bir fiyat veya süre yoktur. Maliyet ve süre sitenin büyüklüğüne, içeriğine ve istenen görsellere göre belirlenir.'],
        ['Bu sayfadaki çizimler gerçek müşteri projeleri mi?', 'Hayır. Tek web sitesi önizlemesi ve sekiz sektör illüstrasyonu, yapının ve reklam görsellerinin farklı sektörlere nasıl uyarlandığını gösteren flat vector örneklerdir.'],
        ['Markama göre web sitesi ve reklam görseli tasarlar mısınız?', 'Evet. Site yapısını, özel çizimleri ve reklam görsellerini marka kimliğinize ve hedeflerinize göre şekillendiririz.'],
        ['Başlamadan önce neler hazırlamalıyım?', 'İşletmeniz, hedef kitleniz, site hedefleriniz, öne çıkan ürün veya kampanyalarınız hakkında kısa bir özet iyi bir başlangıçtır.']
      ]
    },
    cta: {
      eyebrow: 'Son Bölüm',
      h2a: 'Web sitenizi',
      h2Accent: 'şekillendirmeye',
      h2b: 'hazır mısınız?',
      lead: 'Hedeflerinizi düzenlemek için etkileşimli planlayıcıyı kullanın veya doğrudan kanallar eklendiğinde TAB ile iletişime geçin.',
      btn: 'Proje planlayıcıyı aç',
      note: 'Doğrudan kanallar (WhatsApp, Telefon, Instagram) src/data/content.js CONTACT_CONFIG içinde yönetilir ve onaylı bağlantılar eklenene kadar boş bırakılır.',
      labels: { wa: 'WhatsApp', ph: 'Telefon', ig: 'Instagram', pending: 'Henüz yapılandırılmadı' }
    },
    footer: {
      left: '© 2026 TAB Creative Studio. Web Siteleri, Sektör ve Reklam Görselleri.',
      right: 'Vite, Tailwind CSS ve GSAP ScrollTrigger ile oluşturuldu — sahte metrik veya yorum yok.'
    }
  }
};
