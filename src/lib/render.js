import { CONTACT_CONFIG, INDUSTRY_IMAGES } from '../data/content.js';

function renderMockup(m) {
  const nav = m.nav.map((x) => `<span>${x}</span>`).join('');
  const metrics = m.metrics
    .map(
      ([a, b]) =>
        `<div class="text-center"><strong class="block text-tab-periwinkle text-[11px] sm:text-xs font-bold">${a}</strong><span class="text-white/75 text-[10px] sm:text-[11px]">${b}</span></div>`
    )
    .join('');

  return `
    <div id="craft-mockup" class="relative rounded-2xl border border-white/15 bg-white overflow-hidden shadow-stage">
      <div class="flex items-center gap-2 px-3.5 py-2.5 bg-tab-bg border-b border-tab-ink/10">
        <span class="inline-flex gap-1.5" aria-hidden="true">
          <span class="w-2.5 h-2.5 rounded-full bg-tab-indigo"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-tab-periwinkle"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-tab-ink/15"></span>
        </span>
        <span class="mx-auto px-3 py-0.5 rounded-full bg-white border border-tab-ink/10 text-[11px] font-semibold text-tab-ink/55" dir="ltr">${m.url}</span>
      </div>
      <div class="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-white border-b border-tab-ink/10">
        <span class="inline-flex items-center gap-2 text-sm font-bold text-tab-ink">
          <span class="w-5 h-5 rounded-md bg-tab-indigo relative inline-block" aria-hidden="true">
            <span class="absolute inset-1 rounded-sm bg-white"></span>
          </span>
          ${m.brand}
        </span>
        <span class="hidden sm:inline-flex gap-4 text-xs font-semibold text-tab-ink/55">${nav}</span>
        <span class="px-3 py-1 rounded-full bg-tab-ink text-white text-[11px] font-bold whitespace-nowrap">${m.navCta}</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-[1.08fr_0.92fr] gap-4 items-center p-4 sm:p-5 bg-tab-bg">
        <div>
          <span class="inline-block px-2.5 py-1 rounded-full bg-tab-indigo/10 text-tab-indigo text-[10px] font-bold mb-2.5">${m.kicker}</span>
          <h3 class="text-base sm:text-xl font-bold text-tab-ink leading-tight mb-2">${m.title}</h3>
          <p class="text-xs text-tab-ink/65 leading-relaxed mb-3.5">${m.sub}</p>
          <div class="flex flex-wrap gap-2">
            <span class="px-3.5 py-1.5 rounded-full bg-tab-indigo text-white text-[11px] font-bold">${m.btn1}</span>
            <span class="px-3 py-1.5 rounded-full bg-white border border-tab-ink/15 text-tab-ink text-[11px] font-semibold">${m.btn2}</span>
          </div>
        </div>
        <div class="relative rounded-2xl overflow-hidden border border-tab-ink/10 bg-tab-bg aspect-[4/3]">
          <img src="./assets/images/industries/perfume.webp" alt="${m.title}" width="1040" height="780" class="w-full h-full object-cover" />
          <span class="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded-full bg-white/95 border border-tab-ink/10 text-[10px] font-bold text-tab-ink shadow-sm">${m.badge}</span>
        </div>
      </div>
      <div class="grid grid-cols-3 gap-2 px-3 sm:px-5 py-3 bg-tab-ink">${metrics}</div>
      <div id="craft-wireframe" class="wireframe-grid absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300" aria-hidden="true"></div>
    </div>
  `;
}

function renderIphone15(m) {
  return `
    <div id="craft-iphone" class="iphone15 w-[198px] lg:w-[168px] mx-auto lg:mx-0 lg:absolute lg:-bottom-6 lg:-end-3 z-20" aria-hidden="true">
      <div class="iphone15-screen">
        <div class="flex items-center justify-between px-3 pt-2 pb-1 bg-white text-[9px] font-bold text-tab-ink" dir="ltr">
          <span>9:41</span>
          <span class="dynamic-island"><i></i></span>
          <span class="inline-flex items-center gap-0.5">
            <span class="w-1 h-1 rounded-sm bg-tab-ink/70"></span>
            <span class="w-1 h-1 rounded-sm bg-tab-ink/70"></span>
            <span class="w-2.5 h-1.5 rounded-sm bg-tab-indigo"></span>
          </span>
        </div>
        <div class="flex items-center justify-between px-3 py-1.5 border-b border-tab-ink/10 text-[10px] font-bold text-tab-ink">
          <span>${m.brand}</span>
          <span class="text-tab-indigo">●</span>
        </div>
        <div class="flex-1 bg-tab-bg overflow-hidden">
          <img src="./assets/images/industries/perfume.webp" alt="" width="1040" height="780" class="w-full h-full object-cover" />
        </div>
        <div class="p-2.5 bg-white text-center space-y-2">
          <strong class="block text-[10px] leading-snug text-tab-ink">${m.phoneTitle}</strong>
          <span class="block w-full py-1.5 rounded-full bg-tab-indigo text-white text-[10px] font-bold">${m.btn1}</span>
        </div>
        <div class="w-14 h-1 rounded-full bg-tab-ink/25 mx-auto mb-1.5"></div>
      </div>
    </div>
  `;
}

export function renderApp(copy) {
  const isEn = copy.code === 'en';
  const isAr = copy.code === 'ar';
  const isTr = copy.code === 'tr';

  const navLinks = copy.nav
    .map(
      (n) =>
        `<li><a href="#${n.id}" class="nav-spy-link text-sm font-medium text-tab-ink/70 px-2.5 py-1.5 rounded-full hover:text-tab-indigo transition">${n.label}</a></li>`
    )
    .join('');

  const drawerLinks = copy.nav
    .map(
      (n) =>
        `<li><a href="#${n.id}" class="drawer-link flex items-center justify-between py-3.5 border-b border-tab-ink/10 text-lg font-semibold text-tab-ink"><span>${n.label}</span><span aria-hidden="true">→</span></a></li>`
    )
    .join('');

  const heroChips = copy.hero.chips
    .map(
      (ch) =>
        `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-tab-ink/10 text-xs font-semibold text-tab-ink/80"><span class="w-1.5 h-1.5 rounded-full bg-tab-indigo"></span>${ch}</span>`
    )
    .join('');

  const deckHtml = copy.hero.deck
    .map((d) => {
      const pos =
        d.cls === 'back-a'
          ? 'hero-deck-a top-0 start-0 -rotate-3 scale-[0.88] z-10'
          : d.cls === 'back-b'
            ? 'hero-deck-b bottom-0 end-0 rotate-3 scale-[0.9] z-20'
            : 'hero-deck-front relative z-30 -rotate-1';
      return `
        <div class="${d.cls === 'front' ? '' : 'absolute '}w-[74%] sm:w-[68%] lg:w-[64%] rounded-2xl bg-white border border-tab-ink/10 overflow-hidden shadow-lift ${pos}">
          <img src="./assets/images/industries/${d.file}" alt="${d.label}" width="1040" height="780" class="w-full aspect-[4/3] object-cover bg-tab-bg" />
          <div class="flex items-center justify-between px-3.5 py-2.5 border-t border-tab-ink/10 text-xs font-bold text-tab-ink">
            <span>${d.label}</span>
            <span class="text-[11px] font-semibold text-tab-indigo">${d.tag}</span>
          </div>
        </div>`;
    })
    .join('');

  const flowHtml = copy.flow
    .map(
      (f, i) =>
        `<span class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-tab-ink/75"><span class="text-tab-indigo font-bold">0${i + 1}</span>${f}</span>`
    )
    .join('');

  const craftStepsHtml = copy.craft.steps
    .map(
      (s, i) => `
      <article data-craft-step="${i + 1}" class="craft-step rounded-3xl border border-white/15 bg-tab-dark/90 p-5 sm:p-7 transition-all duration-300">
        <span class="text-xs font-bold text-tab-periwinkle">0${i + 1} / 04</span>
        <h3 class="text-lg sm:text-2xl font-bold text-white mt-1.5 mb-2">${s.title}</h3>
        <p class="text-sm sm:text-base text-white/75 leading-relaxed mb-3.5">${s.desc}</p>
        <div class="flex flex-wrap gap-2">
          ${s.tags.map((t) => `<span class="px-3 py-1 rounded-full bg-tab-periwinkle/15 text-tab-periwinkle text-xs font-semibold">${t}</span>`).join('')}
        </div>
      </article>`
    )
    .join('');

  const craftChipsHtml = copy.craft.chips
    .map(
      (ch, i) =>
        `<span data-chip-stage="${i + 1}" class="craft-chip px-3 py-1.5 rounded-full border border-white/15 text-white/60 bg-white/5 text-xs font-semibold transition-all duration-300">✓ ${ch}</span>`
    )
    .join('');

  const industriesHtml = copy.industries.items
    .map((item, i) => {
      const meta = INDUSTRY_IMAGES[i];
      const span =
        i === 0 || i === 3 || i === 6
          ? 'lg:col-span-7'
          : i === 4 || i === 5
            ? 'lg:col-span-6'
            : 'lg:col-span-5';
      return `
        <article data-emerge="${meta.emerge}" class="ind-card ${span} rounded-3xl bg-white border border-tab-ink/10 overflow-hidden flex flex-col hover:border-tab-indigo hover:shadow-card transition-colors duration-300">
          <div class="relative aspect-[4/3] bg-tab-bg border-b border-tab-ink/10 overflow-hidden">
            <img src="./assets/images/industries/${meta.file}" alt="${item.title}" width="1040" height="780" loading="lazy" class="w-full h-full object-cover" />
            <span class="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-tab-ink/10 text-xs font-bold text-tab-ink shadow-sm">
              <span class="text-tab-indigo">0${i + 1}</span>
              ${item.title}
            </span>
          </div>
          <div class="p-5 sm:p-6 space-y-2">
            <h3 class="text-lg sm:text-xl font-bold text-tab-ink">${item.title}</h3>
            <p class="text-sm text-tab-ink/70 leading-relaxed">${item.desc}</p>
            <div class="flex flex-wrap gap-1.5 pt-1.5">
              ${item.tags.map((t) => `<span class="px-2.5 py-1 rounded-full bg-tab-soft text-tab-ink/75 text-[11px] font-semibold">${t}</span>`).join('')}
            </div>
          </div>
        </article>`;
    })
    .join('');

  const processHtml = copy.process.steps
    .map(
      ([n, t, d]) => `
      <article class="proc-card rounded-2xl bg-white border border-tab-ink/10 p-5 space-y-2 transition-all duration-300">
        <span class="proc-badge inline-block px-2.5 py-1 rounded-full bg-tab-indigo/10 text-tab-indigo text-xs font-bold transition-colors">${n}</span>
        <h3 class="text-base font-bold text-tab-ink">${t}</h3>
        <p class="text-sm text-tab-ink/70 leading-relaxed">${d}</p>
      </article>`
    )
    .join('');

  const stackStyles = [
    'bg-tab-indigo text-white lg:top-[96px]',
    'bg-white text-tab-ink lg:top-[116px]',
    'bg-tab-periwinkle text-tab-ink lg:top-[136px]',
    'bg-tab-dark text-tab-bg border border-white/15 lg:top-[156px]'
  ];
  const whyHtml = copy.why.cards
    .map(
      ([n, t, d], i) => `
      <article class="why-card ${stackStyles[i]} lg:sticky rounded-3xl p-6 sm:p-10 shadow-lift grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4 sm:gap-8 items-center">
        <span class="text-4xl sm:text-5xl font-bold opacity-85 leading-none">${n}</span>
        <div>
          <h3 class="text-xl sm:text-2xl font-bold mb-2">${t}</h3>
          <p class="text-sm sm:text-base opacity-85 max-w-2xl leading-relaxed">${d}</p>
        </div>
      </article>`
    )
    .join('');

  const faqHtml = copy.faq.items
    .map(
      ([q, a], i) => `
      <div class="border-b border-tab-ink/15">
        <button type="button" class="faq-btn w-full py-5 flex items-center justify-between gap-4 text-start text-base sm:text-lg font-semibold text-tab-ink" aria-expanded="false" aria-controls="faq-p-${i}">
          <span>${q}</span>
          <span class="faq-ico w-8 h-8 rounded-full border border-tab-ink/20 inline-flex items-center justify-center shrink-0 text-lg transition-transform duration-200" aria-hidden="true">+</span>
        </button>
        <div id="faq-p-${i}" class="faq-panel pb-5 text-sm sm:text-base text-tab-ink/75 leading-relaxed max-w-3xl" hidden>
          <p>${a}</p>
        </div>
      </div>`
    )
    .join('');

  const contactEntries = [
    { label: copy.cta.labels.wa, href: CONTACT_CONFIG.whatsapp ? `https://wa.me/${CONTACT_CONFIG.whatsapp.replace(/\D/g, '')}` : '' },
    { label: copy.cta.labels.ph, href: CONTACT_CONFIG.phone ? `tel:${CONTACT_CONFIG.phone}` : '' },
    { label: copy.cta.labels.ig, href: CONTACT_CONFIG.instagram || '' }
  ]
    .map((e) =>
      e.href
        ? `<a href="${e.href}" target="_blank" rel="noopener" class="px-4 py-2 rounded-full bg-white text-tab-ink text-sm font-semibold">${e.label}</a>`
        : `<span class="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-white/75 text-xs sm:text-sm">${e.label} · ${copy.cta.labels.pending}</span>`
    )
    .join('');

  const footerLinks = copy.nav
    .map((n) => `<a href="#${n.id}" class="text-sm text-tab-ink/65 hover:text-tab-indigo transition">${n.label}</a>`)
    .join('');

  return `
    <header id="site-header" class="fixed top-0 inset-x-0 h-16 lg:h-[72px] z-50 bg-tab-bg/90 backdrop-blur-md border-b border-tab-ink/5 transition-all">
      <div class="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        <a href="#top" aria-label="TAB Creative Studio" class="shrink-0">
          <img src="./assets/icons/tab_logo.svg" alt="TAB Creative Studio" width="84" height="26" class="h-5 sm:h-6 w-auto" />
        </a>
        <nav class="hidden lg:block" aria-label="Primary">
          <ul class="flex items-center gap-1">${navLinks}</ul>
        </nav>
        <div class="flex items-center gap-2">
          <div class="inline-flex items-center bg-white border border-tab-ink/10 rounded-full p-0.5 gap-0.5" role="group" aria-label="Language">
            <button type="button" data-lang="en" class="px-2.5 py-1 rounded-full text-xs font-bold transition ${isEn ? 'bg-tab-ink text-white' : 'text-tab-ink/60 hover:text-tab-ink'}">EN</button>
            <button type="button" data-lang="ar" class="px-2.5 py-1 rounded-full text-xs font-bold transition ${isAr ? 'bg-tab-ink text-white' : 'text-tab-ink/60 hover:text-tab-ink'}">ع</button>
            <button type="button" data-lang="tr" class="px-2.5 py-1 rounded-full text-xs font-bold transition ${isTr ? 'bg-tab-ink text-white' : 'text-tab-ink/60 hover:text-tab-ink'}">TR</button>
          </div>
          <a href="#planner" class="hidden lg:inline-flex px-4 py-2 rounded-full bg-tab-indigo text-white text-sm font-bold hover:opacity-95 transition">${copy.ctaHeader}</a>
          <button type="button" id="menu-btn" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Menu" class="lg:hidden w-10 h-10 rounded-full bg-white border border-tab-ink/15 inline-flex items-center justify-center text-tab-ink">☰</button>
        </div>
      </div>
      <div class="absolute bottom-0 inset-x-0 h-[2.5px] bg-transparent pointer-events-none">
        <div id="header-progress" class="h-full bg-tab-indigo origin-left rtl:origin-right scale-x-0"></div>
      </div>
    </header>

    <div id="mobile-drawer" class="hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-tab-bg px-5 py-6 overflow-y-auto border-t border-tab-ink/10">
      <ul class="mb-6">${drawerLinks}</ul>
      <a href="#planner" class="flex justify-center w-full py-3.5 rounded-full bg-tab-indigo text-white text-sm font-bold">${copy.ctaHeader}</a>
    </div>

    <main>
      <section id="top" class="pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-16 items-center">
          <div class="space-y-5">
            <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-indigo">${copy.hero.eyebrow}</p>
            <h1 class="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-tab-ink">
              ${copy.hero.h1a} <span class="serif-accent font-normal">${copy.hero.h1Accent}</span> ${copy.hero.h1b}
            </h1>
            <p class="text-base sm:text-lg text-tab-ink/70 max-w-xl leading-relaxed">${copy.hero.lead}</p>
            <div class="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 pt-1">
              <a href="#planner" class="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-full bg-tab-indigo text-white text-sm font-bold hover:opacity-95 transition">${copy.hero.btn1} <span aria-hidden="true">→</span></a>
              <a href="#craft" class="inline-flex justify-center items-center px-6 py-3.5 rounded-full bg-white border border-tab-ink/15 text-tab-ink text-sm font-semibold hover:border-tab-indigo transition">${copy.hero.btn2}</a>
            </div>
            <div class="flex flex-wrap gap-2 pt-1">${heroChips}</div>
          </div>
          <div class="hero-deck relative min-h-[260px] sm:min-h-[340px] lg:min-h-[410px] max-w-md lg:max-w-none w-full mx-auto grid place-items-center py-4">
            ${deckHtml}
          </div>
        </div>
      </section>

      <div class="bg-white border-y border-tab-ink/10 py-4 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3">${flowHtml}</div>
      </div>

      <section id="craft" class="dark-sec bg-tab-ink text-tab-bg py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto">
          <div class="text-start lg:text-center max-w-3xl lg:mx-auto mb-10 lg:mb-16 space-y-3">
            <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-periwinkle">${copy.craft.eyebrow}</p>
            <h2 class="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              ${copy.craft.h2a} <span class="serif-accent font-normal">${copy.craft.h2Accent}</span> ${copy.craft.h2b}
            </h2>
            <p class="text-sm sm:text-base text-white/75 leading-relaxed">${copy.craft.lead}</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-8 lg:gap-14 items-start">
            <div id="craft-steps" class="order-2 lg:order-1 space-y-4 lg:space-y-24 lg:py-8">${craftStepsHtml}</div>
            <div id="craft-stage-pin" class="order-1 lg:order-2 space-y-4">
              <div class="flex items-center gap-3 text-xs font-semibold text-tab-periwinkle">
                <span>${copy.craft.stageLabel} <strong id="craft-stage-num">1</strong> ${copy.craft.ofLabel}</span>
                <div class="flex-1 h-1 rounded-full bg-white/15 overflow-hidden">
                  <div id="craft-stage-fill" class="h-full bg-tab-periwinkle w-1/4 transition-all duration-300"></div>
                </div>
              </div>
              <div class="relative rounded-3xl p-4 sm:p-5 border border-white/15 bg-tab-deep flex flex-col gap-6 lg:block lg:pb-8">
                ${renderMockup(copy.mockup)}
                ${renderIphone15(copy.mockup)}
              </div>
              <div class="flex flex-wrap gap-2 lg:justify-center lg:pt-4">${craftChipsHtml}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="industries" class="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 lg:mb-14">
            <div class="space-y-2">
              <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-indigo">${copy.industries.eyebrow}</p>
              <h2 class="text-2xl sm:text-4xl lg:text-5xl font-bold text-tab-ink leading-tight">
                ${copy.industries.h2a} <span class="serif-accent font-normal">${copy.industries.h2Accent}</span> ${copy.industries.h2b}
              </h2>
            </div>
            <p class="text-sm sm:text-base text-tab-ink/70 max-w-md leading-relaxed">${copy.industries.lead}</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-7">${industriesHtml}</div>
        </div>
      </section>

      <section id="process" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-tab-ink/10">
        <div class="max-w-7xl mx-auto">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div class="space-y-2">
              <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-indigo">${copy.process.eyebrow}</p>
              <h2 class="text-2xl sm:text-4xl font-bold text-tab-ink leading-tight">
                ${copy.process.h2a} <span class="serif-accent font-normal">${copy.process.h2Accent}</span> ${copy.process.h2b}
              </h2>
            </div>
            <p class="text-sm sm:text-base text-tab-ink/70 max-w-md">${copy.process.lead}</p>
          </div>
          <div class="h-1.5 w-full rounded-full bg-tab-soft overflow-hidden mb-7" aria-hidden="true">
            <div id="process-rail" class="h-full bg-tab-indigo origin-left rtl:origin-right scale-x-0"></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">${processHtml}</div>
        </div>
      </section>

      <section id="why-tab" class="dark-sec bg-tab-ink text-tab-bg py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div class="max-w-5xl mx-auto">
          <div class="text-start lg:text-center mb-10 lg:mb-14 space-y-2">
            <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-periwinkle">${copy.why.eyebrow}</p>
            <h2 class="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              ${copy.why.h2a} <span class="serif-accent font-normal">${copy.why.h2Accent}</span> ${copy.why.h2b}
            </h2>
          </div>
          <div class="flex flex-col gap-5 sm:gap-8 lg:gap-14">${whyHtml}</div>
        </div>
      </section>

      <section id="planner" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-10 space-y-2">
            <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-indigo">${copy.planner.eyebrow}</p>
            <h2 class="text-2xl sm:text-4xl font-bold text-tab-ink leading-tight">
              ${copy.planner.h2a} <span class="serif-accent font-normal">${copy.planner.h2Accent}</span> ${copy.planner.h2b}
            </h2>
            <p class="text-sm sm:text-base text-tab-ink/70">${copy.planner.lead}</p>
          </div>
          <div id="planner-shell" class="bg-white border border-tab-ink/15 rounded-3xl p-5 sm:p-8 shadow-card" aria-live="polite"></div>
        </div>
      </section>

      <section id="about" class="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div class="rounded-3xl bg-tab-ink text-tab-bg p-8 sm:p-11 space-y-6">
            <img src="./assets/icons/tab_mark_t.svg" alt="" width="52" height="52" class="brightness-0 invert" />
            <div class="space-y-2">
              <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-periwinkle">${copy.about.eyebrow}</p>
              <h3 class="text-xl sm:text-2xl font-bold leading-snug text-white">${copy.about.boxTitle}</h3>
            </div>
          </div>
          <div class="space-y-3">
            <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-indigo">${copy.about.subEyebrow}</p>
            <h2 class="text-2xl sm:text-4xl font-bold text-tab-ink leading-tight">
              ${copy.about.h2a} <span class="serif-accent font-normal">${copy.about.h2Accent}</span> ${copy.about.h2b}
            </h2>
            <p class="text-base text-tab-ink/75 leading-relaxed">${copy.about.lead}</p>
            <p class="text-sm text-tab-ink/60 leading-relaxed">${copy.about.p2}</p>
          </div>
        </div>
      </section>

      <section id="faq" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-10 space-y-2">
            <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-indigo">${copy.faq.eyebrow}</p>
            <h2 class="text-2xl sm:text-4xl font-bold text-tab-ink">${copy.faq.h2}</h2>
          </div>
          <div id="faq-list" class="border-t border-tab-ink/15">${faqHtml}</div>
        </div>
      </section>

      <section id="contact" class="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div class="max-w-6xl mx-auto rounded-3xl bg-tab-ink text-tab-bg px-6 py-12 sm:px-12 sm:py-20 text-center space-y-5">
          <p class="text-xs font-bold uppercase tracking-[0.12em] text-tab-periwinkle">${copy.cta.eyebrow}</p>
          <h2 class="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            ${copy.cta.h2a} <span class="serif-accent font-normal">${copy.cta.h2Accent}</span> ${copy.cta.h2b}
          </h2>
          <p class="text-sm sm:text-base text-white/75 max-w-xl mx-auto leading-relaxed">${copy.cta.lead}</p>
          <div class="pt-1">
            <a href="#planner" class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-tab-indigo text-white text-sm font-bold hover:opacity-95 transition">${copy.cta.btn} <span aria-hidden="true">→</span></a>
          </div>
          <div class="flex flex-wrap justify-center gap-2.5 pt-3">${contactEntries}</div>
          <p class="text-xs text-white/55 max-w-lg mx-auto">${copy.cta.note}</p>
        </div>
      </section>
    </main>

    <footer class="border-t border-tab-ink/10 py-10 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <a href="#top" aria-label="TAB Creative Studio"><img src="./assets/icons/tab_logo.svg" alt="TAB Creative Studio" width="84" height="26" class="h-6 w-auto" /></a>
          <div class="flex flex-wrap gap-5">${footerLinks}</div>
        </div>
        <div class="pt-5 border-t border-tab-ink/10 flex flex-wrap justify-between gap-2 text-xs text-tab-ink/55">
          <span>${copy.footer.left}</span>
          <span>${copy.footer.right}</span>
        </div>
      </div>
    </footer>
  `;
}
