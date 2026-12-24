module.exports = ({ site, projects, groups, escape: e, fa }) => {
  const nav = [['projects.html', 'پروژه‌ها'], ['services.html', 'خدمات'], ['about.html', 'درباره'], ['contact.html', 'تماس']];
  const cat = p => site.categories[p.category];
  const hours = ['dawn', 'morning', 'noon', 'afternoon', 'evening', 'dusk', 'night'];
  const logo = `<svg class="mark" viewBox="0 0 34 32" aria-hidden="true"><path d="M4 4h12v20H4z"/><path class="sh" d="M16 4l14 20-8 4H4v-4h12z"/></svg>`;

  // "hour" sets the colour of the page and the width of its headings (see style.css)
  const layout = ({ title, description, current, body, hour = 'noon' }) => `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(description || site.tagline)}">
<link rel="stylesheet" href="assets/style.css">
</head>
<body class="${hour}">
<a class="skip" href="#main">رفتن به محتوا</a>
<header class="top">
<a class="logo" href="index.html">${logo}<span>${e(site.name)}</span></a>
<nav aria-label="منوی اصلی">${nav.map(([u, t]) => `<a href="${u}"${current === u ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot night">
<p class="ask"><a href="contact.html">درخواست مشاوره</a></p>
<address>${site.address.map(e).join('<br>')}<br>${e(site.hours)}</address>
<p><a href="mailto:${e(site.email)}">${e(site.email)}</a><br><bdi dir="ltr">${e(site.phone)}</bdi></p>
${site.sampleNotice ? `<p class="note">${e(site.sampleNotice)}</p>` : ''}
</footer>
<script src="assets/main.js"></script>
${current === 'index.html' ? '<script src="assets/sun.js"></script>' : ''}
</body>
</html>`;

  // Kashida: Persian letters can be drawn out. Headings are longer when the sun of the page is low.
  const reach = { dawn: 2, morning: 1, noon: 0, afternoon: 1, evening: 2, dusk: 3, night: 3 };
  const kashida = (text, hour) => {
    const spots = [...text.matchAll(/[بپتثسشصضفقکگمنهیخحجچ](?=[آ-ی])/g)].map(m => m.index + 1);
    if (!reach[hour] || !spots.length) return e(text);
    const at = spots[spots.length - 1];
    return e(text.slice(0, at) + 'ـ'.repeat(reach[hour]) + text.slice(at));
  };
  const head = (tag, text, hour) => `<${tag}${reach[hour] ? ` aria-label="${e(text)}"` : ''}>${kashida(text, hour)}</${tag}>`;

  const crumbs = items => `<nav class="crumbs" aria-label="مسیر صفحه"><ol>${items.map(([t, u]) => `<li>${u ? `<a href="${u}">${e(t)}</a>` : `<span aria-current="page">${e(t)}</span>`}</li>`).join('')}</ol></nav>`;

  const stages = p => `<div class="stages" style="--s:2">
<div class="frame"><img src="${p.img.model}" alt="ماکت ${e(p.title)}" width="1200" height="800"><img src="${p.img.simulation}" alt="شبیه‌سازی ${e(p.title)}" width="1200" height="800"><img src="${p.img.built}" alt="نتیجه‌ی نهایی: ${e(p.title)}" width="1200" height="800"></div>
<div class="dial"><input type="range" min="0" max="2" step="0.01" value="2" aria-label="رفتن از ماکت به شبیه‌سازی و نتیجه">
<div class="stops"><button type="button" data-stage="0">ماکت</button><button type="button" data-stage="1">شبیه‌سازی</button><button type="button" data-stage="2">نتیجه</button></div></div></div>`;

  const row = p => `<li class="row" data-type="${p.category}" data-material="${p.materials.join(' ')}" data-technology="${p.technologies.join(' ')}"><a href="${p.url}">
<b>${e(p.title)}</b><span class="meta">${e(cat(p).one)}<br>${e(p.place)}، ${p.year}</span>
<span class="louvre"><img src="${p.img.built}" alt="" width="1200" height="800" loading="lazy"></span></a></li>`;

  const pages = {};
  const feature = projects.find(p => p.slug === 'foundry-offices') || projects[0];

  pages['index.html'] = layout({
    title: `${site.name}، ${site.tagline}`, current: 'index.html', hour: 'afternoon', description: 'معمار و مهندس. خانه، آپارتمان، ساختمان تجاری و فضای داخلی؛ از مشاوره تا اجرا.',
    body: `<section class="hero">
<canvas id="sun" role="img" aria-label="ماکت سفید معماری با سایه‌هایی که با ساعت روز تغییر می‌کنند"></canvas>
<img class="poster" src="assets/hero.jpg" alt="ماکت سفید معماری با سایه‌های بلند" hidden>
<div class="say"><h1 aria-label="از نخستین طرح تا پایان ساخت"><span data-k="از نخست|ین طرح">از نخستین طرح</span> <span data-k="تا پایان س|اخت">تا پایان ساخت</span></h1>
<p>ما معمار و مهندسیم. هر طرح را پیش از ساخت، زیر نور شبیه‌سازی‌شده‌ی روز می‌آزماییم.</p>
<p><a class="btn" href="projects.html">دیدن پروژه‌ها</a></p></div>
<div class="sky"><svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 112Q500-92 1000 112"/></svg><i class="disc" aria-hidden="true"></i>
<input id="hour" type="range" min="5.5" max="20.5" step="0.05" value="16.5" aria-label="ساعت روز"><output for="hour">خورشید را بکشید</output></div>
</section>

<section class="evening show"><div class="words">${head('h2', 'آزمون در کنار نتیجه', 'evening')}<p>${e(feature.title)}: ${e(feature.summary)} از ماکت اولیه شروع کنید، از شبیه‌سازی نور روز بگذرید و به ساختمان نهایی برسید.</p><p><a href="${feature.url}">بیشتر درباره‌ی این پروژه</a></p></div>${stages(feature)}</section>

<section class="dusk cats">${head('h2', 'آنچه ساخته‌ایم', 'dusk')}<ul>${Object.entries(site.categories).map(([k, c]) => {
      const list = projects.filter(p => p.category === k); const p = list[list.length > 1 ? 1 : 0];
      return `<li><a href="projects-${k}.html"><span class="patch"><img src="${p.img.built}" alt="${e(p.title)}" width="1200" height="800" loading="lazy"></span><b>${e(c.many)}</b><span>${e(c.intro)}</span></a></li>`;
    }).join('')}</ul></section>

<section class="night offer">${head('h2', 'از هر مرحله‌ای همراه شوید', 'night')}<ol>${site.services.map(s => `<li><a href="services.html">${e(s.title)}</a></li>`).join('')}</ol></section>`,
  });

  // Project index with combined filters
  pages['projects.html'] = layout({
    title: `پروژه‌ها، ${site.name}`, current: 'projects.html', hour: 'noon',
    body: `<div class="head">${crumbs([['خانه', 'index.html'], ['پروژه‌ها']])}<h1>پروژه‌ها</h1></div>
<form class="filters" data-filters>${Object.entries(groups).map(([k, g]) => `<fieldset><legend>${e(g.label)}</legend>${Object.entries(g.terms).map(([t, l]) => `<label class="tick"><input type="checkbox" id="${k}-${t}" name="${k}" value="${t}"><span>${e(l)}</span></label>`).join('')}</fieldset>`).join('')}
<p class="count"><span role="status">${fa(projects.length)} پروژه</span> <button type="reset" hidden>پاک کردن انتخاب‌ها</button></p></form>
<ul class="rows">${projects.map(row).join('')}</ul>
<p class="empty" hidden>پروژه‌ای با همه‌ی این ویژگی‌ها نیست. یکی از انتخاب‌ها را بردارید.</p>`,
  });

  for (const [k, g] of Object.entries(groups)) Object.entries(g.terms).forEach(([t, label], i) => {
    const list = g.projects(t), isType = k === 'type';
    pages[g.url(t)] = layout({
      title: `${label}، ${site.name}`, current: 'projects.html', hour: isType ? hours[[1, 0, 3, 4][i % 4]] : hours[i % 4],
      body: `<div class="head">${crumbs([['خانه', 'index.html'], ['پروژه‌ها', 'projects.html'], [label]])}${head('h1', label, isType ? hours[[1, 0, 3, 4][i % 4]] : hours[i % 4])}
<p>${isType ? e(site.categories[t].intro) : `${fa(list.length)} پروژه‌ی ساخته‌شده با ${e(label)}`}</p></div>
<ul class="rows">${list.map(row).join('')}</ul>
<nav class="others" aria-label="${e(g.label)}">${Object.entries(g.terms).filter(([x]) => x !== t).map(([x, l]) => `<a href="${g.url(x)}">${e(l)}</a>`).join('')}</nav>`,
    });
  });

  projects.forEach((p, i) => {
    const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
    const tags = (g, keys) => keys.map(t => `<a href="${groups[g].url(t)}">${e(groups[g].terms[t])}</a>`).join('');
    pages[p.url] = layout({
      title: `${p.title}، ${site.name}`, current: 'projects.html', hour: hours[[1, 0, 3, 4, 2, 0, 5, 1, 4, 0, 2, 3][i % 12]], description: p.summary,
      body: `<article><div class="head">${crumbs([['خانه', 'index.html'], ['پروژه‌ها', 'projects.html'], [cat(p).many, `projects-${p.category}.html`], [p.title]])}${head('h1', p.title, hours[[1, 0, 3, 4, 2, 0, 5, 1, 4, 0, 2, 3][i % 12]])}</div>
${stages(p)}
<div class="detail"><p class="lead">${e(p.summary)}</p>
<dl class="facts"><div><dt>مکان</dt><dd>${e(p.place)}</dd></div><div><dt>سال</dt><dd>${p.year}</dd></div><div><dt>مساحت</dt><dd>${e(p.area)}</dd></div><div><dt>وضعیت</dt><dd>${e(p.status)}</dd></div>
<div><dt>کار ما</dt><dd>${p.services.map(e).join('<br>')}</dd></div><div><dt>متریال</dt><dd class="tags">${tags('material', p.materials)}</dd></div><div><dt>فناوری</dt><dd class="tags">${tags('technology', p.technologies)}</dd></div></dl></div>
<figure class="wide"><img src="${p.img.view}" alt="${e(p.title)}، نمای نزدیک" width="1200" height="800" loading="lazy"></figure>
<div class="story"><section><h2>خواسته‌ی کارفرما</h2><p>${e(p.brief)}</p></section><section><h2>دشواری کار</h2><p>${e(p.constraint)}</p></section><section><h2>کاری که کردیم</h2><p>${e(p.response)}</p></section><section><h2>نتیجه</h2><p>${e(p.outcome)}</p></section></div>
<nav class="pair" aria-label="پروژه‌های دیگر"><a href="${prev.url}"><small>قبلی</small><b>${e(prev.title)}</b></a><a href="${next.url}"><small>بعدی</small><b>${e(next.title)}</b></a></nav></article>`,
    });
  });

  pages['services.html'] = layout({
    title: `خدمات، ${site.name}`, current: 'services.html', hour: 'dawn',
    body: `<div class="head">${crumbs([['خانه', 'index.html'], ['خدمات']])}${head('h1', 'هر پروژه مثل یک روز است', 'dawn')}<p>با یک گفت‌وگو آغاز می‌شود و با روشن شدن چراغ‌ها به پایان می‌رسد. همه‌ی روز را با ما باشید یا بخشی از آن را.</p></div>
<ol class="day">${site.services.map((s, i) => `<li class="${hours[i + 1] || 'night'}">${head('h2', s.title, hours[i + 1] || 'night')}<div><p>${e(s.text)}</p><ul>${s.get.map(g => `<li>${e(g)}</li>`).join('')}</ul></div></li>`).join('')}</ol>`,
  });

  pages['about.html'] = layout({
    title: `درباره، ${site.name}`, current: 'about.html', hour: 'morning',
    body: `<div class="head">${crumbs([['خانه', 'index.html'], ['درباره']])}${head('h1', 'یک میز، یک مدل', 'morning')}<p class="lead">${e(site.about.lead)}</p></div>
<figure class="wide"><img src="${(projects.find(p => p.slug === 'reading-room') || projects[0]).img.view}" alt="جای عکس استودیو" width="1200" height="800"></figure>
<div class="story two"><section>${site.about.paragraphs.map(t => `<p>${e(t)}</p>`).join('')}</section>${site.about.principles.map(x => `<section><h2>${e(x.title)}</h2><p>${e(x.text)}</p></section>`).join('')}</div>
<section class="evening team"><h2>گروه ما</h2><ul>${site.about.team.map(t => `<li><svg viewBox="0 0 160 200" role="img" aria-label="جای عکس"><path class="shade" d="M80 62l80 60v78H40z"/><path d="M80 40a28 28 0 1 1 0 56 28 28 0 0 1 0-56zM22 200q0-88 58-88t58 88z"/></svg><b>${e(t.name)}</b><span>${e(t.role)}</span></li>`).join('')}</ul></section>`,
  });

  const field = (id, label, type, extra = '') => `<p class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" ${extra}></p>`;
  pages['contact.html'] = layout({
    title: `تماس، ${site.name}`, current: 'contact.html', hour: 'dawn',
    body: `<div class="head">${crumbs([['خانه', 'index.html'], ['تماس']])}${head('h1', 'شروع یک پروژه', 'dawn')}<p>بگویید چه در سر دارید. یک معمار یا مهندس پاسخ می‌دهد.</p></div>
<div class="contact"><form method="post" action="${e(site.formEndpoint)}" data-form>
<fieldset><legend>نیاز دارم به</legend>${site.services.map((s, i) => `<label class="tick"><input type="checkbox" id="need-${i}" name="need" value="${e(s.title)}"><span>${e(s.title)}</span></label>`).join('')}</fieldset>
<fieldset><legend>برای</legend>${Object.entries(site.categories).map(([k, c]) => `<label class="tick"><input type="radio" id="kind-${k}" name="kind" value="${e(c.one)}"><span>${e(c.one)}</span></label>`).join('')}</fieldset>
<p class="field"><label for="message">درباره‌ی پروژه</label><textarea id="message" name="message" rows="5" required></textarea></p>
${field('name', 'نام شما', 'text', 'required autocomplete="name"')}${field('email', 'ایمیل', 'email', 'required autocomplete="email"')}${field('phone', 'تلفن (اختیاری)', 'tel', 'autocomplete="tel"')}
<button class="btn">ارسال درخواست</button><p class="status" role="status"></p></form>
<div class="where"><h2>دیدار یا تماس</h2><p>${site.address.map(e).join('<br>')}</p><p>${e(site.hours)}</p><p><a href="mailto:${e(site.email)}">${e(site.email)}</a><br><bdi dir="ltr">${e(site.phone)}</bdi></p></div></div>`,
  });
  return pages;
};
