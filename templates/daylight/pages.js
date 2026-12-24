module.exports = ({ site, projects, groups, escape: e }) => {
  const nav = [['projects.html', 'Projects'], ['services.html', 'Services'], ['about.html', 'About'], ['contact.html', 'Contact']];
  const cat = p => site.categories[p.category];
  const hours = ['dawn', 'morning', 'noon', 'afternoon', 'evening', 'dusk', 'night'];
  const logo = `<svg class="mark" viewBox="0 0 34 32" aria-hidden="true"><path d="M4 4h12v20H4z"/><path class="sh" d="M16 4l14 20-8 4H4v-4h12z"/></svg>`;

  // "hour" sets the colour of the page and the width of its headings (see style.css)
  const layout = ({ title, description, current, body, hour = 'noon' }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(description || site.tagline)}">
<link rel="stylesheet" href="assets/style.css">
</head>
<body class="${hour}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
<a class="logo" href="index.html">${logo}<span>${e(site.name)}</span></a>
<nav aria-label="Main">${nav.map(([u, t]) => `<a href="${u}"${current === u ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot night">
<p class="ask"><a href="contact.html">Ask for a consultation</a></p>
<address>${site.address.map(e).join('<br>')}<br>${e(site.hours)}</address>
<p><a href="mailto:${e(site.email)}">${e(site.email)}</a><br>${e(site.phone)}</p>
${site.sampleNotice ? `<p class="note">${e(site.sampleNotice)}</p>` : ''}
</footer>
<script src="assets/main.js"></script>
${current === 'index.html' ? '<script src="assets/sun.js"></script>' : ''}
</body>
</html>`;

  const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([t, u]) => `<li>${u ? `<a href="${u}">${e(t)}</a>` : `<span aria-current="page">${e(t)}</span>`}</li>`).join('')}</ol></nav>`;

  const stages = p => `<div class="stages" style="--s:2">
<div class="frame"><img src="${p.img.model}" alt="Study model of ${e(p.title)}" width="1200" height="800"><img src="${p.img.simulation}" alt="Simulation of ${e(p.title)}" width="1200" height="800"><img src="${p.img.built}" alt="Finished building: ${e(p.title)}" width="1200" height="800"></div>
<div class="dial"><input type="range" min="0" max="2" step="0.01" value="2" aria-label="Move from model to simulation to finished building">
<div class="stops"><button type="button" data-stage="0">Model</button><button type="button" data-stage="1">Simulation</button><button type="button" data-stage="2">Finished</button></div></div></div>`;

  const row = p => `<li class="row" data-type="${p.category}" data-material="${p.materials.join(' ')}" data-technology="${p.technologies.join(' ')}"><a href="${p.url}">
<b>${e(p.title)}</b><span class="meta">${e(cat(p).one)}<br>${e(p.place)}, ${p.year}</span>
<span class="louvre"><img src="${p.img.built}" alt="" width="1200" height="800" loading="lazy"></span></a></li>`;

  const pages = {};
  const feature = projects.find(p => p.slug === 'foundry-offices') || projects[0];

  pages['index.html'] = layout({
    title: `${site.name}, ${site.tagline.toLowerCase()}`, current: 'index.html', hour: 'afternoon', description: 'Architects and engineers. Houses, apartments, commercial buildings and interiors, from consultation to construction.',
    body: `<section class="hero">
<canvas id="sun" role="img" aria-label="White architectural model with shadows that follow the time of day"></canvas>
<img class="poster" src="assets/hero.jpg" alt="White architectural model with long shadows" hidden>
<div class="say"><h1><span>From first sketch</span> <span>to finished</span> <span>building</span></h1>
<p>We are architects and engineers. We test every design in simulated daylight before we build it.</p>
<p><a class="btn" href="projects.html">See the projects</a></p></div>
<div class="sky"><svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 112Q500-92 1000 112"/></svg><i class="disc" aria-hidden="true"></i>
<input id="hour" type="range" min="5.5" max="20.5" step="0.05" value="16.5" aria-label="Time of day"><output for="hour">Drag the sun</output></div>
</section>

<section class="evening show"><div class="words"><h2>See the test beside the result</h2><p>${e(feature.title)}: ${e(feature.summary.charAt(0).toLowerCase() + feature.summary.slice(1))} Slide from the first model, through the daylight simulation, to the completed building.</p><p><a href="${feature.url}">Read about this project</a></p></div>${stages(feature)}</section>

<section class="dusk cats"><h2>What we have built</h2><ul>${Object.entries(site.categories).map(([k, c]) => {
      const list = projects.filter(p => p.category === k); const p = list[list.length > 1 ? 1 : 0];
      return `<li><a href="projects-${k}.html"><span class="patch"><img src="${p.img.built}" alt="${e(p.title)}" width="1200" height="800" loading="lazy"></span><b>${e(c.many)}</b><span>${e(c.intro)}</span></a></li>`;
    }).join('')}</ul></section>

<section class="night offer"><h2>Come in at any stage</h2><ol>${site.services.map(s => `<li><a href="services.html">${e(s.title)}</a></li>`).join('')}</ol></section>`,
  });

  // Project index with combined filters
  pages['projects.html'] = layout({
    title: `Projects, ${site.name}`, current: 'projects.html', hour: 'noon',
    body: `<div class="head">${crumbs([['Home', 'index.html'], ['Projects']])}<h1>Projects</h1></div>
<form class="filters" data-filters>${Object.entries(groups).map(([k, g]) => `<fieldset><legend>${e(g.label)}</legend>${Object.entries(g.terms).map(([t, l]) => `<label class="tick"><input type="checkbox" id="${k}-${t}" name="${k}" value="${t}"><span>${e(l)}</span></label>`).join('')}</fieldset>`).join('')}
<p class="count"><span role="status">${projects.length} projects</span> <button type="reset" hidden>Clear filters</button></p></form>
<ul class="rows">${projects.map(row).join('')}</ul>
<p class="empty" hidden>No project matches all of these. Clear one filter to see more.</p>`,
  });

  for (const [k, g] of Object.entries(groups)) Object.entries(g.terms).forEach(([t, label], i) => {
    const list = g.projects(t), isType = k === 'type';
    pages[g.url(t)] = layout({
      title: `${label} projects, ${site.name}`, current: 'projects.html', hour: isType ? hours[[1, 0, 3, 4][i % 4]] : hours[i % 4],
      body: `<div class="head">${crumbs([['Home', 'index.html'], ['Projects', 'projects.html'], [label]])}<h1>${e(label)}</h1>
<p>${isType ? e(site.categories[t].intro) : `${list.length} completed ${list.length === 1 ? 'project' : 'projects'}, listed by ${e(g.label.toLowerCase())}.`}</p></div>
<ul class="rows">${list.map(row).join('')}</ul>
<nav class="others" aria-label="${e(g.label)}">${Object.entries(g.terms).filter(([x]) => x !== t).map(([x, l]) => `<a href="${g.url(x)}">${e(l)}</a>`).join('')}</nav>`,
    });
  });

  projects.forEach((p, i) => {
    const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
    const tags = (g, keys) => keys.map(t => `<a href="${groups[g].url(t)}">${e(groups[g].terms[t])}</a>`).join('');
    pages[p.url] = layout({
      title: `${p.title}, ${site.name}`, current: 'projects.html', hour: hours[[1, 0, 3, 4, 2, 0, 5, 1, 4, 0, 2, 3][i % 12]], description: p.summary,
      body: `<article><div class="head">${crumbs([['Home', 'index.html'], ['Projects', 'projects.html'], [cat(p).many, `projects-${p.category}.html`], [p.title]])}<h1>${e(p.title)}</h1></div>
${stages(p)}
<div class="detail"><p class="lead">${e(p.summary)}</p>
<dl class="facts"><div><dt>Place</dt><dd>${e(p.place)}</dd></div><div><dt>Year</dt><dd>${p.year}</dd></div><div><dt>Size</dt><dd>${e(p.area)}</dd></div><div><dt>Status</dt><dd>${e(p.status)}</dd></div>
<div><dt>Our work</dt><dd>${p.services.map(e).join('<br>')}</dd></div><div><dt>Materials</dt><dd class="tags">${tags('material', p.materials)}</dd></div><div><dt>Technology</dt><dd class="tags">${tags('technology', p.technologies)}</dd></div></dl></div>
<figure class="wide"><img src="${p.img.view}" alt="${e(p.title)}, closer view" width="1200" height="800" loading="lazy"></figure>
<div class="story"><section><h2>What the client asked for</h2><p>${e(p.brief)}</p></section><section><h2>What made it hard</h2><p>${e(p.constraint)}</p></section><section><h2>What we did</h2><p>${e(p.response)}</p></section><section><h2>How it turned out</h2><p>${e(p.outcome)}</p></section></div>
<nav class="pair" aria-label="More projects"><a href="${prev.url}"><small>Previous</small><b>${e(prev.title)}</b></a><a href="${next.url}"><small>Next</small><b>${e(next.title)}</b></a></nav></article>`,
    });
  });

  pages['services.html'] = layout({
    title: `Services, ${site.name}`, current: 'services.html', hour: 'dawn',
    body: `<div class="head">${crumbs([['Home', 'index.html'], ['Services']])}<h1>A project is like a day</h1><p>It starts with a conversation and ends with the lights on. Join us for all of it, or for one part.</p></div>
<ol class="day">${site.services.map((s, i) => `<li class="${hours[i + 1] || 'night'}"><h2>${e(s.title)}</h2><div><p>${e(s.text)}</p><ul>${s.get.map(g => `<li>${e(g)}</li>`).join('')}</ul></div></li>`).join('')}</ol>`,
  });

  pages['about.html'] = layout({
    title: `About, ${site.name}`, current: 'about.html', hour: 'morning',
    body: `<div class="head">${crumbs([['Home', 'index.html'], ['About']])}<h1>One desk, one model</h1><p class="lead">${e(site.about.lead)}</p></div>
<figure class="wide"><img src="${(projects.find(p => p.slug === 'reading-room') || projects[0]).img.view}" alt="Placeholder for a photo of the studio" width="1200" height="800"></figure>
<div class="story two"><section>${site.about.paragraphs.map(t => `<p>${e(t)}</p>`).join('')}</section>${site.about.principles.map(x => `<section><h2>${e(x.title)}</h2><p>${e(x.text)}</p></section>`).join('')}</div>
<section class="evening team"><h2>The team</h2><ul>${site.about.team.map(t => `<li><svg viewBox="0 0 160 200" role="img" aria-label="Photo placeholder"><path class="shade" d="M80 62l80 60v78H40z"/><path d="M80 40a28 28 0 1 1 0 56 28 28 0 0 1 0-56zM22 200q0-88 58-88t58 88z"/></svg><b>${e(t.name)}</b><span>${e(t.role)}</span></li>`).join('')}</ul></section>`,
  });

  const field = (id, label, type, extra = '') => `<p class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" ${extra}></p>`;
  pages['contact.html'] = layout({
    title: `Contact, ${site.name}`, current: 'contact.html', hour: 'dawn',
    body: `<div class="head">${crumbs([['Home', 'index.html'], ['Contact']])}<h1>Start a project</h1><p>Tell us what you have in mind. An architect or an engineer will answer.</p></div>
<div class="contact"><form method="post" action="${e(site.formEndpoint)}" data-form>
<fieldset><legend>I need</legend>${site.services.map((s, i) => `<label class="tick"><input type="checkbox" id="need-${i}" name="need" value="${e(s.title)}"><span>${e(s.title)}</span></label>`).join('')}</fieldset>
<fieldset><legend>For</legend>${Object.entries(site.categories).map(([k, c]) => `<label class="tick"><input type="radio" id="kind-${k}" name="kind" value="${e(c.one)}"><span>${e(c.one)}</span></label>`).join('')}</fieldset>
<p class="field"><label for="message">About the project</label><textarea id="message" name="message" rows="5" required></textarea></p>
${field('name', 'Your name', 'text', 'required autocomplete="name"')}${field('email', 'Email', 'email', 'required autocomplete="email"')}${field('phone', 'Phone (optional)', 'tel', 'autocomplete="tel"')}
<button class="btn">Send request</button><p class="status" role="status"></p></form>
<div class="where"><h2>Visit or call</h2><p>${site.address.map(e).join('<br>')}</p><p>${e(site.hours)}</p><p><a href="mailto:${e(site.email)}">${e(site.email)}</a><br>${e(site.phone)}</p></div></div>`,
  });
  return pages;
};
