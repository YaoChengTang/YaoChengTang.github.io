(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    scholar:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    hf:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    cv:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'
  };

  const LINK_LABELS = {
    paper: "arXiv / Paper",
    doi: "DOI",
    project: "Project Page",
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

  function renderProfile() {
    const p = data.profile;
    document.title = p.name;
    document.getElementById("nav-brand").textContent = p.name;
    document.getElementById("profile-name").textContent = p.name;

    const nativeEl = document.getElementById("profile-native-name");
    nativeEl.textContent = p.nativeName || "";
    nativeEl.hidden = !p.nativeName;

    document.getElementById("profile-subtitle").textContent = p.subtitle || "";

    const bioEl = document.getElementById("profile-bio");
    bioEl.innerHTML = (p.bio || []).map((para) => `<p>${para}</p>`).join("");

    const tagsEl = document.getElementById("research-tags");
    tagsEl.innerHTML = (p.researchTags || [])
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");

    const socialsEl = document.getElementById("social-links");
    socialsEl.innerHTML = (p.socials || [])
      .map((item) => {
        const icon = ICONS[item.icon] || "";
        if (!item.url || item.placeholder) {
          return `<span class="social-btn is-placeholder" title="Add URL in data/profile.js">${icon}<span>${escapeHtml(item.label)} (TODO)</span></span>`;
        }
        const isMail = item.url.startsWith("mailto:");
        const target = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
        return `<a class="social-btn" href="${escapeHtml(item.url)}"${target}>${icon}<span>${escapeHtml(item.label)}</span></a>`;
      })
      .join("");

    const avatarEl = document.getElementById("profile-avatar");
    avatarEl.src = p.avatar || "assets/img/avatar-placeholder.svg";
    avatarEl.alt = `Portrait of ${p.name}`;

    const captionEl = document.getElementById("avatar-caption");
    captionEl.textContent = p.avatarCaption || "";
    captionEl.hidden = !p.avatarCaption;
  }

  function renderNews() {
    const listEl = document.getElementById("news-list");
    listEl.innerHTML = (data.news || [])
      .map(
        (item) => `
        <li class="news-item">
          <span class="news-date">${escapeHtml(item.date)}</span>
          <span class="news-content">${item.html}</span>
        </li>`
      )
      .join("");
  }

  let activeFilter = "selected";

  function filterPublications(filterId) {
    const pubs = data.publications || [];
    if (filterId === "all") return pubs;
    if (filterId === "selected") return pubs.filter((p) => p.selected);
    return pubs.filter((p) => (p.categories || []).includes(filterId));
  }

  function renderAuthors(authors) {
    const target = (data.profile.authorMatchName || "").toLowerCase();
    return (authors || [])
      .map((name) => {
        const safe = escapeHtml(name);
        if (name.toLowerCase() === target) {
          return `<span class="me">${safe}</span>`;
        }
        return safe;
      })
      .join(", ");
  }

  function renderPubFilters() {
    const container = document.getElementById("pub-filters");
    container.innerHTML = (data.publicationFilters || [])
      .map((f) => {
        const count = filterPublications(f.id).length;
        const activeClass = f.id === activeFilter ? " active" : "";
        return `<button type="button" class="filter-btn${activeClass}" data-filter="${escapeHtml(f.id)}" role="tab" aria-selected="${f.id === activeFilter}">${escapeHtml(f.label)} (${count})</button>`;
      })
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        renderPubFilters();
        renderPublications();
      });
    });
  }

  function renderPublications() {
    const allCount = (data.publications || []).length;
    const shown = filterPublications(activeFilter);
    const summaryEl = document.getElementById("pub-summary");
    summaryEl.textContent = `Showing ${shown.length} of ${allCount} publications · Full list on Google Scholar`;

    const listEl = document.getElementById("pub-list");
    listEl.innerHTML = shown
      .map((pub) => {
        const primaryUrl = pub.links && (pub.links.project || pub.links.paper || pub.links.doi || pub.links.code);
        const titleHtml = primaryUrl
          ? `<a href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.title)}</a>`
          : escapeHtml(pub.title);

        const thumbHtml = pub.teaser
          ? `<div class="pub-thumb"><img src="${escapeHtml(pub.teaser)}" alt="${escapeHtml(pub.title)}" loading="lazy" /></div>`
          : `<div class="pub-thumb pub-thumb-placeholder">
               <span class="pub-thumb-venue">${escapeHtml(pub.shortVenue || pub.venue)}</span>
               <span class="pub-thumb-topic">${escapeHtml(pub.topicLabel || "Research Paper")}</span>
             </div>`;

        const venueClass = pub.isPreprint ? "venue-badge is-preprint" : "venue-badge";
        const highlightHtml = pub.highlight
          ? `<span class="highlight-badge">${escapeHtml(pub.highlight)}</span>`
          : "";

        const actionLinks = Object.entries(pub.links || {})
          .filter(([, url]) => Boolean(url))
          .map(
            ([key, url]) =>
              `<a class="pill-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(LINK_LABELS[key] || key)}</a>`
          )
          .join("");

        const bibtexBtn = pub.bibtex
          ? `<button type="button" class="pill-btn bibtex-toggle" data-bib-id="${escapeHtml(pub.id)}" aria-expanded="false">BibTeX</button>`
          : "";

        const bibtexPanel = pub.bibtex
          ? `<div class="bibtex-box" id="bib-${escapeHtml(pub.id)}" hidden>
               <div class="bibtex-toolbar">
                 <span>BibTeX Citation</span>
                 <button type="button" class="copy-btn" data-copy-id="${escapeHtml(pub.id)}">Copy</button>
               </div>
               <pre class="bibtex-pre">${escapeHtml(pub.bibtex)}</pre>
             </div>`
          : "";

        const featuredClass = pub.highlight ? " is-featured" : "";

        return `
        <article class="pub-card${featuredClass}">
          ${thumbHtml}
          <div class="pub-body">
            <div class="pub-title-row">
              <h3 class="pub-title">${titleHtml}</h3>
            </div>
            <p class="pub-authors">${renderAuthors(pub.authors)}</p>
            <div class="pub-meta">
              <span class="${venueClass}">${escapeHtml(pub.venue)}</span>
              ${highlightHtml}
            </div>
            <div class="pub-actions">
              ${actionLinks}
              ${bibtexBtn}
            </div>
            ${bibtexPanel}
          </div>
        </article>`;
      })
      .join("");

    listEl.querySelectorAll(".bibtex-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-bib-id");
        const box = document.getElementById(`bib-${id}`);
        if (!box) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        box.hidden = expanded;
      });
    });

    listEl.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-copy-id");
        const box = document.getElementById(`bib-${id}`);
        const pre = box && box.querySelector(".bibtex-pre");
        if (!pre) return;
        try {
          await navigator.clipboard.writeText(pre.textContent);
          btn.textContent = "Copied!";
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1500);
        } catch (err) {
          btn.textContent = "Copy failed";
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1500);
        }
      });
    });
  }

  function renderTimelineCard(title, items) {
    const entries = (items || [])
      .map((item) => {
        const badge = item.placeholder ? '<span class="placeholder-hint">TODO</span>' : "";
        return `
        <li>
          <div class="timeline-entry-title">${escapeHtml(item.org)}${badge}</div>
          <div class="timeline-entry-sub">${escapeHtml(item.role)}</div>
          <div class="timeline-entry-period">${escapeHtml(item.period)}</div>
        </li>`;
      })
      .join("");

    return `
      <div class="info-card">
        <h3>${escapeHtml(title)}</h3>
        <ul class="timeline-list">${entries}</ul>
      </div>`;
  }

  function renderExperience() {
    const grid = document.getElementById("experience-grid");
    const exp = data.experience || {};
    grid.innerHTML =
      renderTimelineCard("Education", exp.education) +
      renderTimelineCard("Research & Industry Experience", exp.work);
  }

  function renderBulletCard(title, items) {
    const lis = (items || [])
      .map((item) => {
        const badge = item.placeholder ? '<span class="placeholder-hint">TODO</span>' : "";
        return `<li>${escapeHtml(item.text)}${badge}</li>`;
      })
      .join("");

    return `
      <div class="info-card">
        <h3>${escapeHtml(title)}</h3>
        <ul class="bullet-list">${lis}</ul>
      </div>`;
  }

  function renderService() {
    const grid = document.getElementById("service-grid");
    const hs = data.honorsAndService || {};
    grid.innerHTML =
      renderBulletCard("Selected Honors & Awards", hs.honors) +
      renderBulletCard("Academic Service", hs.service);
  }

  function renderFooter() {
    const f = data.footer || {};
    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent =
      `© ${year} ${f.owner || data.profile.name} · Last updated ${f.lastUpdated || ""}`;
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

  renderProfile();
  renderNews();
  renderPubFilters();
  renderPublications();
  renderExperience();
  renderService();
  renderFooter();
  setupThemeToggle();
})();
