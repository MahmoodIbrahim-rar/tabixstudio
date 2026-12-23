import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeCtx = null;

export function destroyScrollMotion() {
  if (activeCtx) {
    activeCtx.revert();
    activeCtx = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

export function initScrollMotion() {
  destroyScrollMotion();

  const mm = gsap.matchMedia();
  const isRTL = document.documentElement.dir === 'rtl';
  const dirSign = isRTL ? -1 : 1;

  // Global navbar progress bar & scroll-spy
  const progressBar = document.getElementById('header-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-spy-link, .drawer-link'));
  const ids = [...new Set(navLinks.map((a) => a.getAttribute('href')))];
  const sections = ids.map((id) => document.querySelector(id)).filter(Boolean);

  activeCtx = gsap.context(() => {
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15
        }
      });
    }

    sections.forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 38%',
        end: 'bottom 38%',
        onToggle: (self) => {
          if (!self.isActive) return;
          const id = `#${sec.id}`;
          navLinks.forEach((a) => {
            const on = a.getAttribute('href') === id;
            a.classList.toggle('bg-tab-indigo/10', on && a.classList.contains('nav-spy-link'));
            a.classList.toggle('text-tab-indigo', on);
            a.classList.toggle('font-bold', on);
            a.setAttribute('aria-current', on ? 'true' : 'false');
          });
        }
      });
    });

    // Process rail scrubbing on all screen sizes
    const rail = document.getElementById('process-rail');
    const procCards = gsap.utils.toArray('.proc-card');
    if (rail) {
      gsap.to(rail, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#process',
          start: 'top 78%',
          end: 'bottom 70%',
          scrub: 0.25,
          onUpdate: (self) => {
            const lit = Math.ceil(self.progress * procCards.length);
            procCards.forEach((card, i) => {
              card.classList.toggle('border-tab-indigo', i < lit);
              card.classList.toggle('shadow-card', i < lit);
              const badge = card.querySelector('.proc-badge');
              if (badge) {
                badge.classList.toggle('bg-tab-indigo', i < lit);
                badge.classList.toggle('text-white', i < lit);
              }
            });
          }
        }
      });
    }

    // Separate tuned choreography for DESKTOP vs MOBILE
    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      // Hero layered deck fan
      gsap.to('.hero-deck-a', {
        x: -36 * dirSign,
        y: -22,
        rotation: -9,
        ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.4 }
      });
      gsap.to('.hero-deck-b', {
        x: 36 * dirSign,
        y: 22,
        rotation: 9,
        ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.4 }
      });
      gsap.to('.hero-deck-front', {
        y: -20,
        rotation: 0.5,
        ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.4 }
      });

      // Signature Desktop Pinned Craft Stage
      const stagePin = document.getElementById('craft-stage-pin');
      const steps = gsap.utils.toArray('.craft-step');
      const chips = gsap.utils.toArray('.craft-chip');
      const numEl = document.getElementById('craft-stage-num');
      const fillEl = document.getElementById('craft-stage-fill');
      const wireEl = document.getElementById('craft-wireframe');
      const iphoneEl = document.getElementById('craft-iphone');
      const mockupEl = document.getElementById('craft-mockup');

      if (iphoneEl) gsap.set(iphoneEl, { opacity: 0, y: 36, scale: 0.85 });

      if (stagePin && steps.length) {
        ScrollTrigger.create({
          trigger: '#craft-steps',
          start: 'top 110px',
          end: 'bottom bottom',
          pin: stagePin,
          pinSpacing: false
        });

        steps.forEach((step, idx) => {
          const stage = idx + 1;
          ScrollTrigger.create({
            trigger: step,
            start: 'top 56%',
            end: 'bottom 44%',
            onEnter: () => setCraftStage(stage),
            onEnterBack: () => setCraftStage(stage)
          });
        });

        function setCraftStage(stage) {
          if (numEl) numEl.textContent = String(stage);
          if (fillEl) fillEl.style.width = `${(stage / 4) * 100}%`;
          steps.forEach((s, i) => {
            const active = i + 1 === stage;
            s.classList.toggle('opacity-45', !active);
            s.classList.toggle('border-tab-periwinkle', active);
          });
          chips.forEach((c, i) => {
            const on = i + 1 <= stage;
            c.classList.toggle('bg-tab-indigo/30', on);
            c.classList.toggle('border-tab-periwinkle', on);
            c.classList.toggle('text-white', on);
          });
          if (wireEl) wireEl.style.opacity = stage === 1 ? '0.8' : '0';
          if (mockupEl) {
            gsap.to(mockupEl, {
              filter: stage === 1 ? 'grayscale(0.6) opacity(0.85)' : 'none',
              scale: stage === 1 ? 0.98 : 1,
              duration: 0.45,
              ease: 'power2.out'
            });
          }
          if (iphoneEl) {
            gsap.to(iphoneEl, {
              opacity: stage >= 4 ? 1 : 0,
              y: stage >= 4 ? 0 : 36,
              scale: stage >= 4 ? 1 : 0.85,
              duration: 0.55,
              ease: 'power3.out'
            });
          }
        }
        setCraftStage(1);
      }

      // 8 Industry Cards directional emergence
      gsap.utils.toArray('.ind-card').forEach((card) => {
        const dir = card.dataset.emerge || 'up';
        const from =
          dir === 'left'
            ? { x: -48 * dirSign, y: 20 }
            : dir === 'right'
              ? { x: 48 * dirSign, y: 20 }
              : dir === 'diag-left'
                ? { x: -34 * dirSign, y: 40 }
                : dir === 'diag-right'
                  ? { x: 34 * dirSign, y: 40 }
                  : { x: 0, y: 44 };
        gsap.from(card, {
          ...from,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 86%', once: true }
        });
      });
    });

    // Clean, uncrowded MOBILE & TABLET motion (zero pinned overlaps!)
    mm.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from('.craft-step', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#craft-steps', start: 'top 86%', once: true }
      });

      gsap.utils.toArray('.ind-card').forEach((card, i) => {
        gsap.from(card, {
          x: (i % 2 === 0 ? -18 : 18) * dirSign,
          y: 20,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 88%', once: true }
        });
      });
    });
  });

  ScrollTrigger.refresh();
}
