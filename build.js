// Builds the site from the files in /content. Needs Node 18+, no packages.
//   node build.js
const fs = require('fs');
const path = require('path');

const root = __dirname;
const read = f => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));
const site = read('site.json');
const projects = read('projects.json').map(p => ({
  ...p,
  url: `project-${p.slug}.html`,
  img: Object.fromEntries(Object.entries(p.images).map(([k, v]) => [k, `images/${v}`])),
}));

const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]); // Persian digits
const escape = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const groups = {
  type: { label: 'نوع ساختمان', field: 'category', prefix: 'projects', terms: Object.fromEntries(Object.entries(site.categories).map(([k, v]) => [k, v.many])) },
  material: { label: 'متریال', field: 'materials', prefix: 'material', terms: site.materials },
  technology: { label: 'فناوری', field: 'technologies', prefix: 'technology', terms: site.technologies },
};
for (const g of Object.values(groups)) {
  g.url = k => `${g.prefix}-${k}.html`;
  g.projects = k => projects.filter(p => [].concat(p[g.field]).includes(k));
}

const wanted = ['daylight'];
for (const name of wanted) {
  const src = path.join(root, 'templates', name);
  const out = path.join(root, 'dist', name);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  fs.cpSync(path.join(src, 'assets'), path.join(out, 'assets'), { recursive: true });
  fs.cpSync(path.join(root, 'content', 'images'), path.join(out, 'images'), { recursive: true });
  const pages = require(path.join(src, 'pages.js'))({ site, projects, groups, escape, fa });
  for (const [file, html] of Object.entries(pages)) fs.writeFileSync(path.join(out, file), html.trim() + '\n');
  console.log(`${name}: ${Object.keys(pages).length} pages in dist/${name}`);
}
