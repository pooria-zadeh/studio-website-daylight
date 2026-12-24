# Daylight: studio website

The site has a time of day. Drag the sun on the home page and the shadows and colours follow, and the Persian headings are drawn out with kashida. Visitors combine filters for type, material and technology, and slide from model to simulation to finished building.

## See it

Open `dist/daylight/index.html` in a browser. No installation is needed.

To run a local server instead (needs [Node.js](https://nodejs.org) 18 or newer):

    npm start

Then open http://localhost:4000.

## Language

The site is in Persian and reads right to left. Project text, contact details and services are in `content/`. Menu labels, buttons and page headings are in `templates/daylight/pages.js`. Years follow the Solar Hijri calendar.

The English version is the first commit of this repository.

## Replace the sample content

| What | Where |
|---|---|
| Studio name, contact details, services, about text, team | `content/site.json` |
| Projects | `content/projects.json` |
| Project pictures | `content/images/<project>/` |
| Logo | `const logo` near the top of `templates/daylight/pages.js` |
| Colours and type | Top of `templates/daylight/assets/style.css` |

After any change, run:

    npm run build

This rewrites `dist/`. Do not edit files in `dist/` by hand.

### Pictures

Each project has four: `model.jpg`, `simulation.jpg`, `built.jpg` and `view.jpg`. Use a 3:2 shape, for example 1800 by 1200 pixels. For the comparison to line up, take `simulation` and `built` from the same viewpoint.

### Add a project

Copy a block in `content/projects.json`, give it a new `slug` and change the fields. Its page, breadcrumb, category pages and links are made for you.

### Add a category, material or technology

Add it to the matching list in `content/site.json`, then use its key in a project.

### Contact form

The form does not send anything until you set `formEndpoint` in `content/site.json` to a form service or your own server address that accepts a POST request.

### Remove the sample note

Set `sampleNotice` to `""` in `content/site.json`.

## Publish

Upload the contents of `dist/daylight` to any static host.

## Credits

The fonts are included and open source (SIL Open Font License): Lalezar for headings and Vazirmatn for text. Sample pictures and text were made for this repository. Sources of ideas are in `INSPIRATION.md`.
