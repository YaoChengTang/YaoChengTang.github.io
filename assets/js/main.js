(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const LINK_LABELS = {
    paper: "Paper",
    project: "Project",
    code: "Code",
    demo: "Demo",
    dataset: "Dataset"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isMe(authorName) {
    const target = (data.profile.authorMatchName || "").trim().toLowerCase();
    const cleaned = String(authorName || "").replace(/[*†‡⋆+]+$/g, "").trim().toLowerCase();
    return cleaned === target;
  }

  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name}'s Homepage`;
    document.getElementById("profile-name").textContent = p.name;

    const linksEl = document.getElementById("profile-links");
    linksEl.innerHTML = (p.links || [])
      .filter((l) => l && l.url)
      .map((l) => {
        const isMail = l.url.startsWith("mailto:");
        const attrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
        return `<a href="${escapeHtml(l.url)}"${attrs}>${escapeHtml(l.label)}</a>`;
      })
      .join('<span class="sep">/</span>');

    const bioEl = document.getElementById("profile-bio");
    bioEl.innerHTML = (p.bio || []).map((para) => `<p>${para}</p>`).join("");

    const photoEl = document.getElementById("profile-photo");
    if (p.photo) {
      photoEl.hidden = false;
      photoEl.innerHTML = `<img src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.name)}" />`;
    } else {
      photoEl.hidden = true;
      photoEl.innerHTML = "";
    }
  }

  function renderNews() {
    const listEl = document.getElementById("news-list");
    listEl.innerHTML = (data.news || [])
      .map(
        (item) => `
        <li>
          <span class="news-date">${escapeHtml(item.date)}</span>
          <span class="news-text">${item.html}</span>
        </li>`
      )
      .join("");
  }

  function renderExperience() {
    const listEl = document.getElementById("exp-list");
    listEl.innerHTML = (data.experience || [])
      .map((exp) => {
        const bullets =
          Array.isArray(exp.bullets) && exp.bullets.length
            ? `<ul class="exp-bullets">${exp.bullets
                .map((b) => `<li>${escapeHtml(b)}</li>`)
                .join("")}</ul>`
            : "";

        const interns =
          Array.isArray(exp.internships) && exp.internships.length
            ? `<ul class="intern-list">${exp.internships
                .map((it) => {
                  const per = it.period ? ` (${escapeHtml(it.period)})` : "";
                  const note = it.note ? `: ${escapeHtml(it.note)}` : "";
                  return `<li><strong>${escapeHtml(it.organization)}</strong>${per}${note}</li>`;
                })
                .join("")}</ul>`
            : "";

        return `
          <div class="exp-item">
            <div class="exp-period">${escapeHtml(exp.period)}</div>
            <div class="exp-content">
              <div class="exp-header">
                <span class="exp-org">${escapeHtml(exp.organization)}</span>,
                <span class="exp-role">${escapeHtml(exp.role)}</span>
              </div>
              ${exp.description ? `<p class="exp-desc">${escapeHtml(exp.description)}</p>` : ""}
              ${bullets}
              ${interns}
            </div>
          </div>`;
      })
      .join("");
  }

  function formatAuthors(authors) {
    const list = authors || [];
    const renderOne = (name) =>
      isMe(name) ? `<strong class="me">${escapeHtml(name)}</strong>` : escapeHtml(name);

    if (list.length > 10) {
      const idx = list.findIndex((a) => isMe(a));
      const head = list.slice(0, Math.max(6, idx + 1));
      return `${head.map(renderOne).join(", ")}, et al.`;
    }
    return list.map(renderOne).join(", ");
  }

  function renderThumb(pub) {
    if (pub.video) {
      const posterAttr = pub.teaser ? ` poster="${escapeHtml(pub.teaser)}"` : "";
      return `
        <div class="pub-thumb">
          <video autoplay loop muted playsinline preload="metadata"${posterAttr} aria-label="${escapeHtml(pub.title)}">
            <source src="${escapeHtml(pub.video)}" type="video/mp4" />
          </video>
        </div>`;
    }
    if (pub.teaser) {
      return `
        <div class="pub-thumb">
          <img src="${escapeHtml(pub.teaser)}" alt="${escapeHtml(pub.title)}" loading="lazy" />
        </div>`;
    }
    return "";
  }

  function renderPublications() {
    const allLink = document.getElementById("scholar-all-link");
    if (data.scholarUrl) {
      allLink.href = data.scholarUrl;
      allLink.textContent = `[${data.scholarLinkLabel || "Full list on Google Scholar"}]`;
    } else {
      allLink.hidden = true;
    }

    const container = document.getElementById("pub-groups");
    container.innerHTML = (data.publicationGroups || [])
      .map((group) => {
        const itemsHtml = (group.papers || [])
          .map((pub) => {
            const primaryUrl =
              pub.links && (pub.links.project || pub.links.paper || pub.links.code);
            const titleHtml = primaryUrl
              ? `<a href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.title)}</a>`
              : escapeHtml(pub.title);

            const hasMedia = Boolean(pub.video || pub.teaser);
            const thumbHtml = renderThumb(pub);

            const venueCls = pub.isPreprint ? "pub-venue is-preprint" : "pub-venue";
            const oralHtml = pub.highlight
              ? `<span class="pub-oral">(${escapeHtml(pub.highlight)})</span>`
              : "";

            const linksHtml = Object.entries(pub.links || {})
              .filter(([, url]) => Boolean(url))
              .map(
                ([k, url]) =>
                  `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">[${escapeHtml(LINK_LABELS[k] || k)}]</a>`
              )
              .join("");

            const bibBtn = pub.bibtex
              ? `<button type="button" class="bib-toggle" data-bib="${escapeHtml(pub.id)}">[BibTeX]</button>`
              : "";

            const bibBox = pub.bibtex
              ? `<div class="bib-box" id="bib-${escapeHtml(pub.id)}" hidden>
                   <button type="button" class="bib-copy" data-copy="${escapeHtml(pub.id)}">Copy</button>
                   <pre>${escapeHtml(pub.bibtex)}</pre>
                 </div>`
              : "";

            const noteHtml = pub.note ? `<p class="pub-note">${escapeHtml(pub.note)}</p>` : "";

            return `
              <article class="pub-item${hasMedia ? "" : " no-thumb"}">
                ${thumbHtml}
                <div class="pub-body">
                  <p class="pub-title">${titleHtml}</p>
                  <p class="pub-authors">${formatAuthors(pub.authors)}</p>
                  <p class="pub-venue-line">
                    <strong class="${venueCls}">${escapeHtml(pub.venue)}</strong>${oralHtml}
                    <span class="pub-links">${linksHtml}${bibBtn}</span>
                  </p>
                  ${noteHtml}
                  ${bibBox}
                </div>
              </article>`;
          })
          .join("");

        return `
          <div class="pub-group">
            <h3 class="pub-group-title">${escapeHtml(group.title)}</h3>
            <div class="pub-list">${itemsHtml}</div>
          </div>`;
      })
      .join("");

    // Cleanly remove thumb slot if an image fails to load
    container.querySelectorAll(".pub-thumb img").forEach((img) => {
      img.addEventListener("error", () => {
        const box = img.closest(".pub-thumb");
        const item = img.closest(".pub-item");
        if (box) box.remove();
        if (item) item.classList.add("no-thumb");
      });
    });

    // Toggle BibTeX box
    container.querySelectorAll(".bib-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(`bib-${btn.getAttribute("data-bib")}`);
        if (box) box.hidden = !box.hidden;
      });
    });

    // Copy BibTeX
    container.querySelectorAll(".bib-copy").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const box = document.getElementById(`bib-${btn.getAttribute("data-copy")}`);
        const pre = box && box.querySelector("pre");
        if (!pre) return;
        try {
          await navigator.clipboard.writeText(pre.textContent);
          btn.textContent = "Copied";
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1500);
        } catch (e) {
          btn.textContent = "Failed";
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1500);
        }
      });
    });
  }

  function renderFooter() {
    const f = data.footer || {};
    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent =
      `© ${year} ${f.owner || data.profile.name} · Last updated ${f.updated || ""}`;
  }

  renderProfile();
  renderNews();
  renderExperience();
  renderPublications();
  renderFooter();
})();
