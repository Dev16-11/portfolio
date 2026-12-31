(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const state = {
    skillFilter: "All",
    projectFilter: "All",
    activeBridgeId: data.qaToDaBridge[0] ? data.qaToDaBridge[0].id : null,
    lastFocusedElement: null
  };

  let toastTimer = null;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const raw = String(url ?? "").trim();
    if (!raw) return "";
    if (/^(https?:|mailto:|#)/i.test(raw)) return raw;
    if (/^[a-zA-Z0-9._/-]+$/.test(raw) && !raw.startsWith("//")) return raw;
    return "";
  }

  function isExternal(url) {
    return /^https?:/i.test(url);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast("Could not copy automatically");
    }
    ta.remove();
  }

  function socialIconSvg(type) {
    switch (type) {
      case "github":
        return '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.02c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.33-1.76-1.33-1.76-1.08-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.58A12 12 0 0 0 12 .5z"/></svg>';
      case "linkedin":
        return '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.64c0-1.35-.02-3.08-1.88-3.08-1.88 0-2.17 1.47-2.17 2.98V21H9z"/></svg>';
      default:
        return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 14l4-4 4 3 5-6"/></svg>';
    }
  }

  /* ------------------------------------------------------------------------
     Banner, Profile, Hero & Snapshot
     ------------------------------------------------------------------------ */
  function renderHeaderAndHero() {
    const p = data.profile;
    const banner = document.getElementById("template-banner");
    const bannerText = document.getElementById("template-banner-text");

    if (data.isTemplatePreview && banner && bannerText) {
      let dismissed = false;
      try {
        dismissed = sessionStorage.getItem("portfolio-banner-dismissed") === "1";
      } catch (e) {}
      if (!dismissed) {
        bannerText.textContent = data.templateBannerText;
        banner.hidden = false;
      }
    }

    document.title = `${p.name} · ${p.roleLine}`;
    setText("brand-initials", p.initials);
    setText("brand-name", p.name);
    setText("hero-availability", p.availabilityBadge);
    setText("hero-headline", p.headline);
    setText("hero-bio", p.shortBio);
    setText("snapshot-name", p.name);
    setText("snapshot-role", p.roleLine);

    const locEl = document.getElementById("hero-location");
    if (locEl) {
      locEl.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>${escapeHtml(p.location)}</span>`;
    }

    const avatarEl = document.getElementById("avatar-frame");
    const safeAvatar = safeUrl(p.avatarUrl);
    if (avatarEl) {
      if (safeAvatar) {
        avatarEl.innerHTML = `<img src="${escapeHtml(safeAvatar)}" alt="${escapeHtml(p.name)}" />`;
      } else {
        avatarEl.textContent = p.initials;
      }
    }

    const resumeBtn = document.getElementById("nav-resume-btn");
    const heroSecondary = document.getElementById("hero-secondary-cta");
    const safeResume = safeUrl(p.resumeUrl);
    if (resumeBtn) {
      if (safeResume) {
        resumeBtn.href = safeResume;
        resumeBtn.setAttribute("download", "");
        resumeBtn.textContent = "Download CV";
      } else {
        resumeBtn.href = "#contact";
        resumeBtn.textContent = "Resume Soon";
      }
    }
    if (heroSecondary && safeResume) {
      heroSecondary.href = safeResume;
      heroSecondary.setAttribute("download", "");
      heroSecondary.textContent = "Download Resume";
    }

    const socialContainer = document.getElementById("hero-socials");
    if (socialContainer) {
      socialContainer.innerHTML = p.socials
        .map((s) => {
          const href = safeUrl(s.url);
          if (!href) return "";
          const attrs = isExternal(href) ? 'target="_blank" rel="noopener noreferrer"' : "";
          return `<a class="social-pill" href="${escapeHtml(href)}" ${attrs}>${socialIconSvg(s.icon)}<span>${escapeHtml(s.label)}</span></a>`;
        })
        .join("");
    }

    // Snapshot card
    setText("snapshot-status", data.snapshot.statusLabel);
    setText("snapshot-assertion", data.snapshot.assertionLine);

    const statsEl = document.getElementById("snapshot-stats");
    if (statsEl) {
      statsEl.innerHTML = data.snapshot.stats
        .map(
          (st) => `
          <div class="stat-tile">
            <div class="stat-tile__value">${escapeHtml(st.value)}</div>
            <div class="stat-tile__label">${escapeHtml(st.label)}</div>
          </div>`
        )
        .join("");
    }

    const barsEl = document.getElementById("snapshot-bars-list");
    if (barsEl) {
      barsEl.innerHTML = data.snapshot.readinessBars
        .map(
          (b) => `
          <div class="bar-row">
            <div class="bar-row__meta">
              <span class="bar-row__label">${escapeHtml(b.label)}</span>
              <span class="bar-row__tag">${escapeHtml(b.tag)}</span>
            </div>
            <div class="bar-track" aria-hidden="true">
              <div class="bar-fill" style="width: ${Math.max(10, Math.min(100, Number(b.level) || 0))}%"></div>
            </div>
          </div>`
        )
        .join("");
    }

    setText(
      "footer-copy",
      `© ${new Date().getFullYear()} ${p.name} · Built for free static hosting (GitHub Pages ready)`
    );
  }

  /* ------------------------------------------------------------------------
     About & QA -> DA Translation Matrix
     ------------------------------------------------------------------------ */
  function renderAboutAndBridge() {
    const aboutEl = document.getElementById("about-paragraphs");
    if (aboutEl) {
      const paras = data.profile.aboutParagraphs
        .map((txt) => `<p>${escapeHtml(txt)}</p>`)
        .join("");
      aboutEl.innerHTML = `${paras}
        <div class="about-highlights">
          <div class="about-mini">
            <strong>Verify First</strong>
            <span>Validate schemas, nulls, and duplicates before charting.</span>
          </div>
          <div class="about-mini">
            <strong>Explain Clearly</strong>
            <span>Frame numbers in plain language tied to business decisions.</span>
          </div>
        </div>`;
    }

    renderBridge();
  }

  function renderBridge() {
    const listEl = document.getElementById("bridge-list");
    const detailEl = document.getElementById("bridge-detail");
    if (!listEl || !detailEl) return;

    listEl.innerHTML = data.qaToDaBridge
      .map((item) => {
        const active = item.id === state.activeBridgeId;
        return `
          <button
            type="button"
            class="bridge-row ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-bridge-id="${escapeHtml(item.id)}"
          >
            <span class="bridge-row__qa">${escapeHtml(item.qaSkill)}</span>
            <span class="bridge-row__arrow" aria-hidden="true">→</span>
            <span class="bridge-row__da">${escapeHtml(item.daSkill)}</span>
            <span class="bridge-row__badge">${escapeHtml(item.badge)}</span>
          </button>`;
      })
      .join("");

    const selected =
      data.qaToDaBridge.find((x) => x.id === state.activeBridgeId) || data.qaToDaBridge[0];
    if (selected) {
      detailEl.innerHTML = `
        <p class="bridge-detail__title">${escapeHtml(selected.qaSkill)} → ${escapeHtml(selected.daSkill)}</p>
        <p class="bridge-detail__summary">${escapeHtml(selected.summary)}</p>
        <div class="bridge-detail__example">
          <strong>In Practice</strong>${escapeHtml(selected.example)}
        </div>`;
    }

    listEl.querySelectorAll("[data-bridge-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeBridgeId = btn.getAttribute("data-bridge-id");
        renderBridge();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Skills & Pure-SVG Horizontal Bar Chart
     ------------------------------------------------------------------------ */
  function renderSkillFilters() {
    const container = document.getElementById("skill-filters");
    if (!container) return;

    container.innerHTML = data.skillCategories
      .map((cat) => {
        const active = cat === state.skillFilter;
        return `<button type="button" class="filter-pill ${active ? "is-active" : ""}" role="tab" aria-selected="${active}" data-skill-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`;
      })
      .join("");

    container.querySelectorAll("[data-skill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.skillFilter = btn.getAttribute("data-skill-cat");
        renderSkillFilters();
        renderSkills();
      });
    });
  }

  function levelClass(level) {
    const key = String(level || "").toLowerCase();
    if (key === "core") return "core";
    if (key === "proficient") return "proficient";
    return "working";
  }

  function levelColor(level) {
    const cls = levelClass(level);
    if (cls === "core") return "var(--accent-bright)";
    if (cls === "proficient") return "#3b82f6";
    return "#d97706";
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    const countEl = document.getElementById("skill-chart-count");
    if (!grid) return;

    const list =
      state.skillFilter === "All"
        ? data.skills
        : data.skills.filter((s) => s.category === state.skillFilter);

    if (countEl) {
      countEl.textContent = `${list.length} ${list.length === 1 ? "skill" : "skills"}`;
    }

    grid.innerHTML = list
      .map((s) => {
        const cls = levelClass(s.level);
        return `
          <article class="card skill-card">
            <div class="skill-card__top">
              <div>
                <h3 class="skill-card__name">${escapeHtml(s.name)}</h3>
                <p class="skill-card__cat">${escapeHtml(s.category)}</p>
              </div>
              <span class="level-badge level-badge--${cls}">${escapeHtml(s.level)}</span>
            </div>
            <p class="skill-card__desc">${escapeHtml(s.description)}</p>
          </article>`;
      })
      .join("");

    renderSkillsSvgChart(list);
  }

  function renderSkillsSvgChart(list) {
    const wrap = document.getElementById("skill-svg-chart");
    if (!wrap) return;
    if (!list.length) {
      wrap.innerHTML = "";
      return;
    }

    const rowH = 34;
    const padTop = 10;
    const width = 340;
    const labelW = 128;
    const barMaxW = width - labelW - 38;
    const height = padTop + list.length * rowH + 8;

    const rows = list
      .map((s, idx) => {
        const y = padTop + idx * rowH;
        const pct = Math.max(10, Math.min(100, Number(s.score) || 60));
        const bw = (barMaxW * pct) / 100;
        const shortName = s.name.length > 18 ? `${s.name.slice(0, 17)}…` : s.name;
        return `
          <g>
            <title>${escapeHtml(s.name)}: ${escapeHtml(s.level)}</title>
            <text x="0" y="${y + 15}" font-size="11.5" font-weight="500" fill="var(--text-secondary)" font-family="Inter, sans-serif">${escapeHtml(shortName)}</text>
            <rect x="${labelW}" y="${y + 5}" width="${barMaxW}" height="12" rx="6" fill="var(--surface-subtle)"/>
            <rect x="${labelW}" y="${y + 5}" width="${bw.toFixed(1)}" height="12" rx="6" fill="${levelColor(s.level)}"/>
            <text x="${labelW + barMaxW + 8}" y="${y + 15}" font-size="10.5" fill="var(--text-muted)" font-family="JetBrains Mono, monospace">${escapeHtml(pct)}%</text>
          </g>`;
      })
      .join("");

    wrap.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart showing relative skill levels">${rows}</svg>`;
  }

  /* ------------------------------------------------------------------------
     Projects Grid & Pure-SVG Charts
     ------------------------------------------------------------------------ */
  function buildChartSvg(chart, compact) {
    if (!chart || !Array.isArray(chart.labels) || !chart.values || !chart.values.length) {
      return "";
    }

    const w = compact ? 360 : 620;
    const h = compact ? 92 : 210;
    const padL = compact ? 12 : 42;
    const padR = compact ? 12 : 20;
    const padT = compact ? 12 : 20;
    const padB = compact ? 22 : 36;
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;
    const unit = chart.unit || "";
    const rawMax = Math.max(...chart.values);
    const rawMin = Math.min(...chart.values);
    const maxVal = unit === "%" && rawMax <= 100 ? 100 : rawMax * 1.15 || 1;
    const minVal =
      chart.type === "line"
        ? Math.max(0, rawMin > 80 ? Math.floor(rawMin - 3) : rawMin - (maxVal - rawMin) * 0.2)
        : 0;
    const span = maxVal - minVal || 1;

    if (chart.type === "line") {
      const pts = chart.values.map((v, i) => {
        const x = padL + (chart.values.length === 1 ? innerW / 2 : (innerW * i) / (chart.values.length - 1));
        const y = padT + innerH - ((v - minVal) / span) * innerH;
        return { x, y, v, label: chart.labels[i] };
      });
      const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
      const area = `${padL},${padT + innerH} ${poly} ${pts[pts.length - 1].x.toFixed(1)},${padT + innerH}`;
      const gridLines = compact
        ? ""
        : [0, 0.5, 1]
            .map((t) => {
              const gy = padT + innerH * (1 - t);
              const val = Math.round((minVal + span * t) * 10) / 10;
              return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 4"/>
                      <text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--text-muted)" font-family="JetBrains Mono, monospace">${escapeHtml(val)}${escapeHtml(unit)}</text>`;
            })
            .join("");

      const labels = pts
        .map(
          (p) =>
            `<text x="${p.x.toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="${compact ? 10 : 11}" fill="var(--text-muted)" font-family="JetBrains Mono, monospace">${escapeHtml(p.label)}</text>`
        )
        .join("");

      const dots = pts
        .map(
          (p) =>
            `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${compact ? 3.2 : 4.6}" fill="var(--surface)" stroke="var(--accent-bright)" stroke-width="2.2">
              <title>${escapeHtml(p.label)}: ${escapeHtml(p.v)}${escapeHtml(unit)}</title>
            </circle>${
              compact
                ? ""
                : `<text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text)" font-family="JetBrains Mono, monospace">${escapeHtml(p.v)}${escapeHtml(unit)}</text>`
            }`
        )
        .join("");

      return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeHtml(chart.title)}">
        ${gridLines}
        <polygon points="${area}" fill="var(--accent-tint)"/>
        <polyline points="${poly}" fill="none" stroke="var(--accent-bright)" stroke-width="${compact ? 2.2 : 2.8}" stroke-linecap="round" stroke-linejoin="round"/>
        ${dots}
        ${labels}
      </svg>`;
    }

    // Bar chart
    const count = chart.values.length;
    const gap = compact ? 10 : 20;
    const barW = Math.max(12, (innerW - gap * (count - 1)) / count);
    const gridLines = compact
      ? ""
      : [0, 0.5, 1]
          .map((t) => {
            const gy = padT + innerH * (1 - t);
            const val = Math.round(maxVal * t);
            return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 4"/>
                    <text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--text-muted)" font-family="JetBrains Mono, monospace">${escapeHtml(val)}${escapeHtml(unit)}</text>`;
          })
          .join("");

    const bars = chart.values
      .map((v, i) => {
        const bh = Math.max(3, (v / maxVal) * innerH);
        const x = padL + i * (barW + gap);
        const y = padT + innerH - bh;
        const lbl = chart.labels[i];
        return `<g>
          <title>${escapeHtml(lbl)}: ${escapeHtml(v)}${escapeHtml(unit)}</title>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="${compact ? 4 : 6}" fill="${i === count - 1 || v === Math.max(...chart.values) ? "var(--accent-bright)" : "var(--indigo)"}" opacity="${i === count - 1 || v === Math.max(...chart.values) ? "1" : "0.72"}"/>
          ${
            compact
              ? ""
              : `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)" font-family="JetBrains Mono, monospace">${escapeHtml(v)}${escapeHtml(unit)}</text>`
          }
          <text x="${(x + barW / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="${compact ? 9.5 : 11}" fill="var(--text-muted)" font-family="JetBrains Mono, monospace">${escapeHtml(lbl)}</text>
        </g>`;
      })
      .join("");

    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeHtml(chart.title)}">${gridLines}${bars}</svg>`;
  }

  function renderProjectFilters() {
    const container = document.getElementById("project-filters");
    if (!container) return;

    container.innerHTML = data.projectFilters
      .map((tag) => {
        const active = tag === state.projectFilter;
        return `<button type="button" class="filter-pill ${active ? "is-active" : ""}" role="tab" aria-selected="${active}" data-project-filter="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`;
      })
      .join("");

    container.querySelectorAll("[data-project-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projectFilter = btn.getAttribute("data-project-filter");
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      state.projectFilter === "All"
        ? data.projects
        : data.projects.filter((p) => p.tags.includes(state.projectFilter));

    grid.innerHTML = list
      .map(
        (proj) => `
        <button type="button" class="card project-card" data-open-project="${escapeHtml(proj.id)}">
          <div class="project-card__head">
            <span class="badge-chip">${escapeHtml(proj.badge)}</span>
            <span class="project-card__metric">${escapeHtml(proj.highlightMetric)}</span>
          </div>
          <h3 class="project-card__title">${escapeHtml(proj.title)}</h3>
          <p class="project-card__subtitle">${escapeHtml(proj.subtitle)}</p>
          <div class="project-card__mini-chart">
            <div class="mini-chart-label">${escapeHtml(proj.chart.title)}</div>
            <div class="svg-chart-wrap">${buildChartSvg(proj.chart, true)}</div>
          </div>
          <div class="project-card__footer">
            <div class="tag-row">
              ${proj.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <span class="project-card__cta">Read case study →</span>
          </div>
        </button>`
      )
      .join("");

    grid.querySelectorAll("[data-open-project]").forEach((card) => {
      card.addEventListener("click", () => {
        openProjectModal(card.getAttribute("data-open-project"), card);
      });
    });
  }

  function openProjectModal(projectId, triggerEl) {
    const proj = data.projects.find((p) => p.id === projectId);
    const modal = document.getElementById("project-modal");
    const body = document.getElementById("modal-body");
    if (!proj || !modal || !body) return;

    state.lastFocusedElement = triggerEl || document.activeElement;
    setText("modal-badge", proj.badge);
    setText("modal-title", proj.title);
    setText("modal-subtitle", proj.subtitle);

    const ghUrl = safeUrl(proj.githubUrl);
    const liveUrl = safeUrl(proj.liveUrl);

    body.innerHTML = `
      <div class="modal-meta-row">
        <span class="mono-chip">${escapeHtml(proj.role)}</span>
        <span class="mono-chip">${escapeHtml(proj.duration)}</span>
        ${proj.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>

      <div class="modal-section">
        <h3>Problem Statement</h3>
        <p>${escapeHtml(proj.problem)}</p>
      </div>

      <div class="modal-chart-card">
        <p class="modal-chart-card__title">${escapeHtml(proj.chart.title)}</p>
        <p class="modal-chart-card__caption">${escapeHtml(proj.chart.caption)}</p>
        <div class="svg-chart-wrap">${buildChartSvg(proj.chart, false)}</div>
      </div>

      <div class="modal-two-col">
        <div class="modal-section">
          <h3>Analytical Approach</h3>
          <ul>${proj.approach.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
        </div>
        <div class="modal-section modal-qa-box">
          <h3>QA &amp; Data-Quality Checks</h3>
          <ul>${proj.qaChecks.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="code-panel">
        <div class="code-panel__bar">
          <span>${escapeHtml(proj.codeLabel)}</span>
          <button type="button" class="copy-code-btn" id="copy-modal-code">Copy snippet</button>
        </div>
        <pre><code>${escapeHtml(proj.codeSnippet)}</code></pre>
      </div>

      <div class="modal-section">
        <h3>Key Findings &amp; Outcomes</h3>
        <ul>${proj.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul>
      </div>

      <div class="modal-actions">
        ${ghUrl ? `<a class="btn btn--primary" href="${escapeHtml(ghUrl)}" target="_blank" rel="noopener noreferrer">View on GitHub</a>` : ""}
        ${liveUrl ? `<a class="btn btn--secondary" href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer">Open Dashboard</a>` : ""}
        <button type="button" class="btn btn--outline" data-close-modal="true">Close</button>
      </div>
    `;

    const copyBtn = document.getElementById("copy-modal-code");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(proj.codeSnippet, "Code snippet copied");
      });
    }

    body.querySelectorAll("[data-close-modal='true']").forEach((el) => {
      el.addEventListener("click", closeProjectModal);
    });

    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modal-close-btn").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Experience, Certifications & Education
     ------------------------------------------------------------------------ */
  function renderBackground() {
    const expEl = document.getElementById("experience-timeline");
    if (expEl) {
      expEl.innerHTML = data.experience
        .map(
          (item) => `
          <article class="card timeline-item">
            <div class="timeline-item__meta">
              <span class="timeline-item__period">${escapeHtml(item.period)}</span>
              <span class="mono-chip">${escapeHtml(item.type)}</span>
            </div>
            <h3>${escapeHtml(item.role)}</h3>
            <p class="timeline-item__org">${escapeHtml(item.organization)}</p>
            <p class="timeline-item__summary">${escapeHtml(item.summary)}</p>
            <ul class="timeline-item__list">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    const certEl = document.getElementById("certifications-list");
    if (certEl) {
      certEl.innerHTML = data.certifications
        .map(
          (c) => `
          <article class="card info-tile">
            <div class="info-tile__top">
              <p class="info-tile__title">${escapeHtml(c.title)}</p>
              <span class="mono-chip">${escapeHtml(c.year)}</span>
            </div>
            <p class="info-tile__sub">${escapeHtml(c.issuer)}</p>
          </article>`
        )
        .join("");
    }

    const eduEl = document.getElementById("education-list");
    if (eduEl) {
      eduEl.innerHTML = data.education
        .map(
          (e) => `
          <article class="card info-tile">
            <div class="info-tile__top">
              <p class="info-tile__title">${escapeHtml(e.degree)}</p>
              <span class="mono-chip">${escapeHtml(e.period)}</span>
            </div>
            <p class="info-tile__sub">${escapeHtml(e.school)}</p>
            ${e.note ? `<p class="info-tile__note">${escapeHtml(e.note)}</p>` : ""}
          </article>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Contact
     ------------------------------------------------------------------------ */
  function renderContact() {
    const email = data.profile.email;
    const emailLink = document.getElementById("contact-email-link");
    if (emailLink) {
      emailLink.href = `mailto:${email}`;
      emailLink.textContent = email;
    }

    const phone = String(data.profile.phone || "").trim();
    const phoneBox = document.getElementById("contact-phone-box");
    const phoneLink = document.getElementById("contact-phone-link");
    if (phoneBox && phoneLink) {
      if (phone) {
        const dial = phone.replace(/[^\d+]/g, "");
        phoneLink.href = `tel:${dial}`;
        phoneLink.textContent = phone;
        phoneBox.hidden = false;
      } else {
        phoneBox.hidden = true;
      }
    }

    const linksEl = document.getElementById("contact-links");
    if (linksEl) {
      linksEl.innerHTML = data.profile.socials
        .map((s) => {
          const href = safeUrl(s.url);
          if (!href) return "";
          const attrs = isExternal(href) ? 'target="_blank" rel="noopener noreferrer"' : "";
          return `
            <a class="contact-link-item" href="${escapeHtml(href)}" ${attrs}>
              <span class="contact-link-item__left">${socialIconSvg(s.icon)}<span>${escapeHtml(s.label)}</span></span>
              <span class="contact-link-item__handle">${escapeHtml(s.handle || s.label)}</span>
            </a>`;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Events: Theme, Mobile Nav, Banner, Modal, Email Copy, Form, Scroll Reveal
     ------------------------------------------------------------------------ */
  function wireInteractions() {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("portfolio-theme", next);
        } catch (e) {}
      });
    }

    const dismissBtn = document.getElementById("dismiss-banner");
    if (dismissBtn) {
      dismissBtn.addEventListener("click", () => {
        const banner = document.getElementById("template-banner");
        if (banner) banner.hidden = true;
        try {
          sessionStorage.setItem("portfolio-banner-dismissed", "1");
        } catch (e) {}
      });
    }

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", () => {
        const open = navLinks.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", () => {
        copyText(data.profile.email, "Email copied to clipboard");
      });
    }

    const copyPhoneBtn = document.getElementById("copy-phone-btn");
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener("click", () => {
        copyText(data.profile.phone || "", "Phone number copied to clipboard");
      });
    }

    const modalClose = document.getElementById("modal-close-btn");
    if (modalClose) modalClose.addEventListener("click", closeProjectModal);

    const modalBackdrop = document.querySelector("#project-modal .modal__backdrop");
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeProjectModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });

    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (form && feedback) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.elements.namedItem("name").value.trim();
        const email = form.elements.namedItem("email").value.trim();
        const message = form.elements.namedItem("message").value.trim();

        if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          feedback.textContent = "Please enter your name, a valid email address, and a brief message.";
          return;
        }

        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Hi ${data.profile.name},\n\n${message}\n\nBest,\n${name}\n${email}`);
        window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
        feedback.textContent = "Opening your email client with the draft message…";
        form.reset();
      });
    }

    // Scroll progress bar
    const progressEl = document.createElement("div");
    progressEl.className = "scroll-progress";
    progressEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressEl);

    const updateProgress = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      progressEl.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    // Subtle cursor-follow spotlight + 3D tilt on cards
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".card, .snapshot-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      if (card.classList.contains("project-card") || card.classList.contains("snapshot-card")) {
        const rx = ((y / rect.height) - 0.5) * -5;
        const ry = ((x / rect.width) - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      }
    });

    document.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".project-card, .snapshot-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
      }
    });

    // Live typing cycle on hero availability badge
    const availEl = document.getElementById("hero-availability");
    if (availEl) {
      const phrases = [
        "Open to Data Analyst Roles",
        "QA Rigor × Data Analytics",
        "SQL · Python · Power BI · RAG"
      ];
      let pIdx = 0;
      let cIdx = phrases[0].length;
      let deleting = false;
      const tick = () => {
        const current = phrases[pIdx];
        if (!deleting) {
          cIdx++;
          availEl.innerHTML = `${escapeHtml(current.slice(0, cIdx))}<span class="typing-cursor" aria-hidden="true"></span>`;
          if (cIdx >= current.length) {
            deleting = true;
            setTimeout(tick, 2200);
            return;
          }
          setTimeout(tick, 48);
        } else {
          cIdx--;
          availEl.innerHTML = `${escapeHtml(current.slice(0, cIdx))}<span class="typing-cursor" aria-hidden="true"></span>`;
          if (cIdx <= 0) {
            deleting = false;
            pIdx = (pIdx + 1) % phrases.length;
            setTimeout(tick, 350);
            return;
          }
          setTimeout(tick, 28);
        }
      };
      setTimeout(() => {
        deleting = true;
        tick();
      }, 2400);
    }

    // Count-up animation for numeric snapshot tiles
    document.querySelectorAll(".stat-tile__value").forEach((el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^(\d+(?:\.\d+)?)(%?)$/);
      if (!match) return;
      const target = parseFloat(match[1]);
      const suffix = match[2];
      const decimals = (match[1].split(".")[1] || "").length;
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });

    // Active nav tracking & scroll reveal
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

      const sections = Array.from(document.querySelectorAll("main section[id]"));
      const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  renderHeaderAndHero();
  renderAboutAndBridge();
  renderSkillFilters();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderBackground();
  renderContact();
  wireInteractions();
})();
