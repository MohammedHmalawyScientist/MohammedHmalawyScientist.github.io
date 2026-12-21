# Mohamed Fawzy: Personal Portfolio Website

A static, dependency-free portfolio site (HTML, CSS, vanilla JavaScript). Nothing is published; it runs locally until you choose a host.

## Run locally

From this folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly also works, but a local server is closer to real hosting.

## Structure

```
Personal_Portfolio/
├── index.html                 # all sections, SEO and Open Graph tags, inline SVG icon sprite (incl. LinkedIn/GitHub)
├── css/styles.css             # design tokens at the top (colors, spacing, radii)
├── js/data.js                 # ALL project content: edit projects here
├── js/main.js                 # navigation, scroll reveal, project cards, filters, dialog
├── js/config.js               # public settings: WhatsApp number, contact channel
├── js/contact.js              # contact form: validation, WhatsApp link, copy email
├── assets/
│   ├── cv/Mohamed_Fawzy_Senior_BI_Engineer_CV.pdf   # copy of the approved CV (unchanged)
│   └── img/
│       ├── favicon.svg, apple-touch-icon.png, og-image.png
│       ├── profile.jpg                               # hero photo
│       └── projects/healthcare|tableau|figma/        # project screenshots (card covers + dialog galleries)
└── README.md
```

## Common updates

| Task | Where |
|---|---|
| Add or edit a project | `js/data.js`: copy an existing object; the fields are documented at the top of the file |
| Add a demo video or GitHub link to a project | `links: [{ label: 'Watch demo', url: '…', type: 'video' }]` (`type: 'code'` shows an external-link icon) |
| Add screenshots to a project dialog | Put images in `assets/img/projects/<project>/` and add `images: [{ src, alt, caption }]`; optionally set `cover` to show one on the card (see Healthcare in `data.js`) |
| Replace your photo | Overwrite `assets/img/profile.jpg` with a square image (600×600 or larger) |
| Replace the CV | Overwrite `assets/cv/Mohamed_Fawzy_Senior_BI_Engineer_CV.pdf` (keep the file name) |
| Change colors | CSS variables at the top of `css/styles.css` |
| Experience, skills, education text | Directly in `index.html` (each section is commented) |

## Hosting

Published with **GitHub Pages** from the repository `MohammedHmalawyScientist.github.io` (branch `main`, root folder).
Live address: <https://mohammedhmalawyscientist.github.io/>

To update the live site, commit and push changes to `main`; GitHub Pages redeploys automatically within a minute or two.

- `og:url`, `og:image` and the canonical link in `index.html` already use the live address.
- `.nojekyll` tells GitHub Pages to serve the files exactly as they are (no Jekyll processing).
- `Information_Gap_Report.md` is internal and excluded from the repository by `.gitignore`.

## Content sources

All text comes from the approved Master CV and `CV_Master/Professional_Experience_Inventory.docx`. Studied-only topics appear only under "Working knowledge". No certification is claimed. The Tableau POC and the Figma prototype are described at the scope you provided: a proof of concept and a prototype, not production systems.

## Behavior notes

- **Contact form:** checks that Name and Message are filled in, then opens WhatsApp (`wa.me`) with the message ready. The visitor presses Send in WhatsApp; the site itself sends nothing. Change the number in `js/config.js` (digits only, no `+`). To add a real website form later, add a channel to `CHANNELS` in `js/contact.js` and select it in `js/config.js`; keep any secret keys on a server.
- **Accessibility:** skip link, semantic landmarks, keyboard-operable menu, native `<dialog>` with focus return, `aria-pressed` filters, and `prefers-reduced-motion` support (animations are off when the visitor’s system asks for reduced motion).
- **Deep links:** `#project-<id>` opens a project dialog directly, for example `#project-healthcare-analytics`.
- **Card illustrations:** the graphics on project cards are decorative SVGs, not screenshots.
