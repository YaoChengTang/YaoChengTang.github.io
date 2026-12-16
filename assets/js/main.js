(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const LINK_LABELS = {
    project: "Project",
    paper: "Paper",
    doi: "DOI",
    code: "Code",
    demo: "Demo",
    dataset: "Dataset",
    model: "Model"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderSpatialMotif() {
    return `
      <div class="spatial-motif" aria-hidden="true">
        <svg viewBox="0 0 180 148" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 118 L90 88 L162 118 L90 144 Z" stroke="currentColor" stroke-width="0.9" opacity="0.6"/>
          <path d="M18 76 L90 46 L162 76 L90 102 Z" stroke="currentColor" stroke-width="0.9" opacity="0.85"/>
          <path d="M44 40 L90 20 L136 40 L90 58 Z" stroke="currentColor" stroke-width="0.9"/>
          <line x1="90" y1="20" x2="90" y2="144" stroke="currentColor" stroke-width="0.7" stroke-dasharray="2 3" opacity="0.6"/>
          <line x1="44" y1="40" x2="18" y2="118" stroke="currentColor" stroke-width="0.7" opacity="0.45"/>
          <line x1="136" y1="40" x2="162" y2="118" stroke="currentColor" stroke-width="0.7" opacity="0.45"/>
          <circle cx="90" cy="58" r="2.2" fill="currentColor"/>
          <circle cx="90" cy="102" r="2.2" fill="currentColor" opacity="0.6"/>
        </svg>
        <div class="spatial-motif-caption">3D Vision<br/>Spatial Intelligence<br/>Embodied AI</div>
      </div>`;
  }

  function renderHero() {
    const p = data.profile;
    document.title = `${p.name} — ${p.role}`;
    document.getElementById("nav-wordmark").textContent = p.name;
    document.getElementById("profile-role").textContent = p.role;
    document.getElementById("profile-name").textContent = p.name;
    document.getElementById("profile-thesis").innerHTML = p.thesis || "";

    const bioEl = document.getElementById("profile-bio");
    bioEl.innerHTML = (p.bio || []).map((para) => `<p>${escapeHtml(para)}</p>`).join("");

    const linksEl = document.getElementById("profile-links");
    linksEl.innerHTML = (p.links || [])
      .filter((l) => l && l.url)
      .map((l) => {
        const isMail = l.url.startsWith("mailto:");
        const attrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
        const arrow = isMail ? "" : '<span class="arrow" aria-hidden="true">&#8599;</span>';
        return `<a class="inline-link" href="${escapeHtml(l.url)}"${attrs}><span>${escapeHtml(l.label)}</span>${arrow}</a>`;
      })
      .join("");

    const asideEl = document.getElementById("hero-aside");
    if (p.portrait) {
      const cap = p.portraitCaption ? `<figcaption>${escapeHtml(p.portraitCaption)}</figcaption>` : "";
      asideEl.innerHTML = `
        <figure class="portrait-figure">
          <img src="${escapeHtml(p.portrait)}" alt="Portrait of ${escapeHtml(p.name)}" />
          ${cap}
        </figure>`;
    } else {
      asideEl.innerHTML = renderSpatialMotif();
    }
  }

  function renderExperience() {
    const ledger = document.getElementById("experience-ledger");
    ledger.innerHTML = (data.experience || [])
      .map((item) => {
        const locHtml = item.location
          ? `<span class="ledger-rail-sub">${escapeHtml(item.location)}</span>`
          : "";

        const highlightsHtml =
          Array.isArray(item.highlights) && item.highlights.length
            ? `<ul class="ledger-highlights">${item.highlights
                .map((h) => `<li>${escapeHtml(h)}</li>`)
                .join("")}</ul>`
            : "";

        const internsHtml =
          Array.isArray(item.internships) && item.internships.length
            ? `<div class="intern-grid">${item.internships
                .map((intern) => {
                  const per = intern.period
                    ? `<div class="intern-period">${escapeHtml(intern.period)}</div>`
                    : "";
                  const note = intern.note
                    ? `<p class="intern-note">${escapeHtml(intern.note)}</p>`
                    : "";
                  return `
                    <div class="intern-item">
                      <div class="intern-org">${escapeHtml(intern.organization)}</div>
                      <div class="intern-role">${escapeHtml(intern.role)}</div>
                      ${per}
                      ${note}
                    </div>`;
                })
                .join("")}</div>`
            : "";

        return `
          <article class="ledger-row">
            <div class="ledger-rail">${escapeHtml(item.period)}${locHtml}</div>
            <div class="ledger-main">
              <div class="ledger-title-line">
                <h3 class="ledger-org">${escapeHtml(item.organization)}</h3>
                <span class="ledger-role">${escapeHtml(item.role)}</span>
              </div>
              ${item.summary ? `<p class="ledger-summary">${escapeHtml(item.summary)}</p>` : ""}
              ${highlightsHtml}
              ${internsHtml}
            </div>
          </article>`;
      })
      .join("");
  }

  function formatAuthors(authors) {
    const target = (data.profile.authorMatchName || "").toLowerCase();
    const list = authors || [];
    // Keep very long multi-institution author lists readable while always showing Chengtang Yao.
    if (list.length > 10) {
      const idx = list.findIndex((a) => a.toLowerCase() === target);
      const head = list.slice(0, Math.max(6, idx + 1));
      const rendered = head
        .map((name) =>
          name.toLowerCase() === target
            ? `<span class="me">${escapeHtml(name)}</span>`
            : escapeHtml(name)
        )
        .join(", ");
      return `${rendered}, et al. (${list.length} authors)`;
    }
    return list
      .map((name) =>
        name.toLowerCase() === target
          ? `<span class="me">${escapeHtml(name)}</span>`
          : escapeHtml(name)
      )
      .join(", ");
  }

  function renderPublications() {
    const allLink = document.getElementById("scholar-all-link");
    if (data.scholarUrl) {
      allLink.href = data.scholarUrl;
      allLink.innerHTML = `${escapeHtml(data.scholarLinkLabel || "Full list on Google Scholar")} &#8599;`;
    } else {
      allLink.hidden = true;
    }

    const container = document.getElementById("pub-groups");
    const bibMap = new Map();

    container.innerHTML = (data.publicationGroups || [])
      .map((group) => {
        const papers = group.papers || [];
        const rowsHtml = papers
          .map((paper) => {
            if (paper.bibtex) bibMap.set(paper.id, paper.bibtex);

            const primaryUrl =
              paper.links &&
              (paper.links.project || paper.links.paper || paper.links.doi || paper.links.code);

            const titleHtml = primaryUrl
              ? `<a href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(paper.title)}</a>`
              : escapeHtml(paper.title);

            const venueCls = paper.isPreprint ? "pub-venue is-preprint" : "pub-venue";
            const oralHtml = paper.highlight
              ? `<span class="pub-oral">${escapeHtml(paper.highlight)}</span>`
              : "";

            const linksHtml = Object.entries(paper.links || {})
              .filter(([, url]) => Boolean(url))
              .map(
                ([key, url]) =>
                  `<a class="pub-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(LINK_LABELS[key] || key)} &#8599;</a>`
              )
              .join("");

            const bibBtn = paper.bibtex
              ? `<button type="button" class="pub-bib-btn" data-bib-id="${escapeHtml(paper.id)}">BibTeX</button>`
              : "";

            const hasTeaser = Boolean(paper.teaser);
            const teaserHtml = hasTeaser
              ? `<div class="pub-teaser"><img src="${escapeHtml(paper.teaser)}" alt="${escapeHtml(paper.title)}" loading="lazy" /></div>`
              : "";

            return `
              <article class="pub-row${hasTeaser ? " has-teaser" : ""}">
                <div class="pub-venue-rail">
                  <span class="${venueCls}">${escapeHtml(paper.venue)}</span>
                  ${oralHtml}
                </div>
                <div class="pub-main">
                  <h4 class="pub-title">${titleHtml}</h4>
                  <p class="pub-authors">${formatAuthors(paper.authors)}</p>
                  ${paper.takeaway ? `<p class="pub-takeaway">${escapeHtml(paper.takeaway)}</p>` : ""}
                  <div class="pub-links">
                    ${linksHtml}
                    ${bibBtn}
                  </div>
                </div>
                ${teaserHtml}
              </article>`;
          })
          .join("");

        return `
          <div class="pub-group">
            <div class="pub-group-head">
              <h3 class="pub-group-title">${escapeHtml(group.title)}</h3>
              <span class="pub-group-count">${papers.length} selected</span>
            </div>
            <div class="pub-list">${rowsHtml}</div>
          </div>`;
      })
      .join("");

    // Graceful teaser error fallback: collapse column cleanly if an image fails to load.
    container.querySelectorAll(".pub-teaser img").forEach((img) => {
      img.addEventListener("error", () => {
        const teaser = img.closest(".pub-teaser");
        const row = img.closest(".pub-row");
        if (teaser) teaser.remove();
        if (row) row.classList.remove("has-teaser");
      });
    });

    // Lightweight one-click BibTeX copy (no bulky modal/accordion).
    container.querySelectorAll(".pub-bib-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-bib-id");
        const bib = bibMap.get(id);
        if (!bib) return;
        try {
          await navigator.clipboard.writeText(bib);
          btn.textContent = "Copied ✓";
          btn.classList.add("is-copied");
          setTimeout(() => {
            btn.textContent = "BibTeX";
            btn.classList.remove("is-copied");
          }, 1600);
        } catch (err) {
          window.prompt("Copy BibTeX citation:", bib);
        }
      });
    });
  }

  function renderEducation() {
    const ledger = document.getElementById("education-ledger");
    ledger.innerHTML = (data.education || [])
      .map((edu) => {
        const locHtml = edu.location
          ? `<span class="ledger-rail-sub">${escapeHtml(edu.location)}</span>`
          : "";
        const degreesHtml = (edu.degrees || [])
          .map((d) => {
            const detail = d.detail ? ` &middot; ${escapeHtml(d.detail)}` : "";
            return `<li><strong>${escapeHtml(d.degree)}</strong>, ${escapeHtml(d.year)}${detail}</li>`;
          })
          .join("");

        return `
          <article class="ledger-row">
            <div class="ledger-rail">${escapeHtml(edu.period)}${locHtml}</div>
            <div class="ledger-main">
              <h3 class="ledger-org">${escapeHtml(edu.institution)}</h3>
              <ul class="degree-list">${degreesHtml}</ul>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderFooter() {
    const f = data.footer || {};
    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent =
      `© ${year} ${f.owner || data.profile.name} · Updated ${f.updated || ""}`;
  }

  function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  renderHero();
  renderExperience();
  renderPublications();
  renderEducation();
  renderFooter();
  setupThemeToggle();
})();
