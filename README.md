# Chengtang Yao — Academic Homepage

A minimal, zero-build academic personal homepage inspired by [Jon Barron's website](https://jonbarron.info/) and [al-folio](https://github.com/alshedivat/al-folio).

## Features

- **Zero build dependencies**: Pure HTML / CSS / JS (`data/profile.js` works both via `file://` and any static host).
- **Single-file content management**: Update bio, links, news, publications, BibTeX, experience, honors, and service in [`data/profile.js`](data/profile.js).
- **Publication filters & BibTeX**: Filter by Selected / All / topic, highlight your name automatically, expand and copy BibTeX in one click.
- **Light & dark mode**: Respects system preference and persists manual toggle in `localStorage`.
- **Print-friendly**: Clean layout when printing or exporting to PDF.

## Quick Customization

1. **Edit personal info & publications**: Open `data/profile.js` and replace items marked `[TODO: ...]`.
2. **Add your portrait**: Place your photo at `assets/img/avatar.jpg` and set `profile.avatar = "assets/img/avatar.jpg"` in `data/profile.js`.
3. **Add paper teaser images (optional)**: Put images under `assets/img/pubs/` and fill each publication's `teaser` field (e.g., `"assets/img/pubs/iccv25.jpg"`). Entries without a teaser gracefully show a clean venue card.
4. **Add CV PDF (optional)**: Put your CV at `assets/cv.pdf`, update the CV entry in `profile.socials` (`url: "assets/cv.pdf"`, `placeholder: false`).

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or double-click `index.html` directly).

## Publishing Later (When Ready to Go Public)

This repository is currently kept **private**. Whenever you decide to publish it at `https://yaochengtang.github.io/`:

1. Review and replace all `[TODO: ...]` placeholders in `data/profile.js`.
2. Open the repository on GitHub → **Settings** → **Danger Zone** → **Change repository visibility** → **Public**.
3. Open **Settings** → **Pages** → set **Source** to **Deploy from a branch** (`main` / `/ (root)`).
