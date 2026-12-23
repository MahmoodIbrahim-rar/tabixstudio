import './styles/main.css';
import { CONTENT } from './data/content.js';
import { renderApp } from './lib/render.js';
import { mountPlanner } from './lib/planner.js';
import { initScrollMotion } from './lib/scroll.js';

const STORAGE_KEY = 'tab_v3_lang';
const saved = localStorage.getItem(STORAGE_KEY);
let currentLang = saved && CONTENT[saved] ? saved : 'ar';

function bindUI() {
  // Instant language switching (updates page direction, mockup, iPhone 15 & all 8 industry labels!)
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang');
      if (!next || next === currentLang || !CONTENT[next]) return;
      currentLang = next;
      localStorage.setItem(STORAGE_KEY, currentLang);
      boot();
    });
  });

  // Mobile drawer
  const menuBtn = document.getElementById('menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    const toggle = (open) => {
      drawer.classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuBtn.addEventListener('click', () => toggle(drawer.classList.contains('hidden')));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
  }

  // FAQ accordion
  const faq = document.getElementById('faq-list');
  faq?.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-btn');
    if (!btn) return;
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    btn.querySelector('.faq-ico')?.classList.toggle('rotate-45', !expanded);
    if (panel) panel.hidden = expanded;
  });
}

function boot() {
  const copy = CONTENT[currentLang];
  document.documentElement.lang = copy.code;
  document.documentElement.dir = copy.dir;
  document.title = copy.title;

  const root = document.getElementById('app');
  if (!root) return;
  root.innerHTML = renderApp(copy);

  mountPlanner(document.getElementById('planner-shell'), copy);
  bindUI();
  initScrollMotion();
}

boot();
