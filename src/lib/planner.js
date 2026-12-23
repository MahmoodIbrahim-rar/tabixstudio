export function mountPlanner(container, copy) {
  if (!container) return;
  const p = copy.planner;
  let step = 0;
  const answers = new Array(p.steps.length).fill(null);

  const render = () => {
    if (step >= p.steps.length) {
      const rows = p.steps
        .map(
          (s, i) => `
          <div class="flex flex-col sm:flex-row sm:justify-between gap-1 pb-3 border-b border-tab-ink/10 last:border-b-0 last:pb-0 text-sm">
            <span class="text-tab-ink/60">${s.q}</span>
            <strong class="text-tab-ink">${answers[i] ?? '—'}</strong>
          </div>`
        )
        .join('');

      container.innerHTML = `
        <div class="space-y-5">
          <div class="flex items-center justify-between gap-3">
            <h3 class="text-lg sm:text-xl font-bold text-tab-ink">${p.summaryTitle}</h3>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-tab-indigo/10 text-tab-indigo">6 / 6</span>
          </div>
          <div class="rounded-2xl bg-tab-bg border border-tab-ink/10 p-5 space-y-3">${rows}</div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button type="button" id="pl-restart" class="px-5 py-3 rounded-full border border-tab-ink/15 text-sm font-semibold hover:border-tab-indigo transition">${p.restart}</button>
            <button type="button" id="pl-copy" class="px-6 py-3 rounded-full bg-tab-indigo text-white text-sm font-bold hover:opacity-95 transition">${p.copy}</button>
          </div>
        </div>
      `;

      container.querySelector('#pl-restart')?.addEventListener('click', () => {
        step = 0;
        answers.fill(null);
        render();
      });
      container.querySelector('#pl-copy')?.addEventListener('click', (e) => {
        const text = p.steps.map((s, i) => `${s.q}: ${answers[i] ?? '-'}`).join('\n');
        navigator.clipboard?.writeText(text).catch(() => {});
        e.currentTarget.textContent = p.copied;
      });
      return;
    }

    const cur = p.steps[step];
    const pct = Math.round(((step + 1) / p.steps.length) * 100);
    const optsHtml = cur.opts
      .map((opt) => {
        const sel = answers[step] === opt;
        return `<button type="button" data-opt="${opt.replace(/"/g, '&quot;')}" class="min-h-[50px] text-start px-4 py-3 rounded-2xl border text-sm font-medium transition flex items-center justify-between gap-3 ${
          sel
            ? 'bg-tab-indigo/10 border-tab-indigo text-tab-ink font-semibold'
            : 'bg-tab-bg border-tab-ink/10 text-tab-ink/85 hover:border-tab-indigo/50'
        }">
          <span>${opt}</span>
          <span class="w-4 h-4 rounded-full border ${sel ? 'bg-tab-indigo border-tab-indigo' : 'border-tab-ink/25'} shrink-0"></span>
        </button>`;
      })
      .join('');

    container.innerHTML = `
      <div>
        <div class="flex items-center justify-between text-xs font-bold text-tab-ink/60 mb-2">
          <span>${step + 1} / ${p.steps.length}</span>
          <span>${pct}%</span>
        </div>
        <div class="w-full h-1.5 rounded-full bg-tab-soft overflow-hidden mb-6">
          <div class="h-full bg-tab-indigo transition-all duration-300" style="width:${pct}%"></div>
        </div>
        <h3 class="text-lg sm:text-xl font-bold text-tab-ink mb-4">${cur.q}</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">${optsHtml}</div>
        <div class="flex items-center justify-between gap-3 pt-4 border-t border-tab-ink/10">
          <button type="button" id="pl-back" class="px-5 py-3 rounded-full border border-tab-ink/15 text-sm font-semibold disabled:opacity-35" ${step === 0 ? 'disabled' : ''}>${p.back}</button>
          <button type="button" id="pl-next" class="px-6 py-3 rounded-full bg-tab-ink text-white text-sm font-bold disabled:opacity-35" ${answers[step] === null ? 'disabled' : ''}>${step === p.steps.length - 1 ? p.finish : p.next}</button>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        answers[step] = btn.getAttribute('data-opt');
        render();
      });
    });
    container.querySelector('#pl-back')?.addEventListener('click', () => {
      if (step > 0) {
        step -= 1;
        render();
      }
    });
    container.querySelector('#pl-next')?.addEventListener('click', () => {
      if (answers[step] !== null) {
        step += 1;
        render();
      }
    });
  };

  render();
}
