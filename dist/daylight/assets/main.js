// Model, simulation, finished: one slider fades between the three pictures
document.querySelectorAll('.stages').forEach(el => {
  const range = el.querySelector('input'), stops = el.querySelectorAll('[data-stage]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame;
  const set = v => {
    range.value = v;
    el.style.setProperty('--s', v);
    stops.forEach(b => b.setAttribute('aria-pressed', Math.round(v) === +b.dataset.stage));
  };
  range.addEventListener('input', () => { cancelAnimationFrame(frame); set(+range.value); });
  stops.forEach(b => b.addEventListener('click', () => {
    cancelAnimationFrame(frame);
    const from = +range.value, to = +b.dataset.stage, t0 = performance.now();
    if (still) return set(to);
    const step = now => { const t = Math.min(1, (now - t0) / 500); set(from + (to - from) * t * (2 - t)); if (t < 1) frame = requestAnimationFrame(step); };
    frame = requestAnimationFrame(step);
  }));
  set(+range.value);
});

// Projects page: choices inside one group widen the list, choices across groups narrow it
const filters = document.querySelector('[data-filters]');
if (filters) {
  const rows = [...document.querySelectorAll('.row')], status = filters.querySelector('[role=status]');
  const reset = filters.querySelector('[type=reset]'), empty = document.querySelector('.empty');
  const apply = () => {
    const picked = {};
    filters.querySelectorAll('input:checked').forEach(i => (picked[i.name] = picked[i.name] || []).push(i.value));
    let n = 0;
    rows.forEach(r => {
      const ok = Object.entries(picked).every(([k, v]) => v.some(x => r.dataset[k].split(' ').includes(x)));
      r.hidden = !ok; n += ok;
    });
    status.textContent = n === 1 ? '1 project' : n + ' projects';
    reset.hidden = !Object.keys(picked).length;
    empty.hidden = n > 0;
  };
  filters.addEventListener('change', apply);
  filters.addEventListener('reset', () => setTimeout(apply));
  filters.addEventListener('submit', ev => ev.preventDefault());
  apply();
}

// Contact form: sends to "formEndpoint" in content/site.json once you set it
const form = document.querySelector('[data-form]');
if (form) form.addEventListener('submit', async ev => {
  ev.preventDefault();
  const status = form.querySelector('.status'), url = form.getAttribute('action');
  if (!url) { status.textContent = 'This form is not connected yet. Set "formEndpoint" in content/site.json to receive requests.'; return; }
  status.textContent = 'Sending your request';
  try {
    const res = await fetch(url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(res.status);
    form.reset(); status.textContent = 'Request sent. We will reply by email.';
  } catch (err) { status.textContent = 'The request was not sent. Check your connection and try again, or email us.'; }
});
