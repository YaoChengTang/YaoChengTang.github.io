# Chengtang Yao — Personal Academic Homepage

An editorial, zero-build personal research homepage built with pure HTML, CSS, and vanilla JavaScript.

## Design Highlights

- **Researcher-first narrative**: Leads with research focus and MSRA + Ph.D. industry research internships (NIO, DeepRoute.ai, Horizon Robotics), followed by curated **Selected Publications** and concise Education.
- **Editorial monograph aesthetics**: Warm alabaster light mode (`#FAF9F6`) and obsidian dark mode (`#101214`), `Newsreader` + `Inter` + `JetBrains Mono` typography, hairline ledger layout, and zero visual placeholders.
- **Single-file maintenance**: Edit [`data/profile.js`](data/profile.js) to add portrait imagery, expand per-company internship details (`period` / `note`), or add paper teaser images (`teaser`). Empty optional fields omit cleanly without leaving gaps.

## Local Preview

```bash
python3 -m http.server 8000
```

Or open `index.html` directly in any browser.

## Publishing Later

This repository is currently kept **private**. When ready to publish at `https://yaochengtang.github.io/`:

1. Change repository visibility to **Public** on GitHub.
2. Enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
