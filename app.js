(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const state = {
    skillFilter: "All",
    projectFilter: "All",
    recruiterMode: false,
    cmdHistory: [],
    historyIdx: -1,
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
    if (/^(https?:|mailto:|tel:|#)/i.test(raw)) return raw;
    if (/^[a-zA-Z0-9._/-]+$/.test(raw) && !raw.startsWith("//")) return raw;
    return "";
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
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
        () => showToast("Copy failed — please copy manually")
      );
    }
  }

  function socialIconSvg(type) {
    if (type === "github") {
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.02c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.33-1.76-1.33-1.76-1.08-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.58A12 12 0 0 0 12 .5z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.64c0-1.35-.02-3.08-1.88-3.08-1.88 0-2.17 1.47-2.17 2.98V21H9z"/></svg>';
  }

  function skillIconSvg(icon) {
    const map = {
      database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>',
      terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
      chart: '<path d="M3 3v18h18"/><path d="M7 14l4-4 4 3 5-6"/>',
      server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/>',
      git: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 9v6a3 3 0 0 0 3 3h6"/>',
      code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'
    };
    const inner = map[icon] || '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>';
    return `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  /* ------------------------------------------------------------------------
     Hero & Profile
     ------------------------------------------------------------------------ */
  function renderHero() {
    const p = data.profile;
    setText("brand-initials", p.initials);
    setText("brand-name", p.name);
    setText("hero-name", p.name);
    setText("hero-availability", p.availabilityBadge);
    setText("hero-headline", p.headline);
    setText("hero-bio", p.shortBio);
    setText("snapshot-name", p.name);
    setText("snapshot-role", p.roleLine);
    setText("footer-copy", `© ${new Date().getFullYear()} ${p.name} · Built for Vercel`);

    const locEl = document.getElementById("hero-location");
    if (locEl) {
      locEl.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>${escapeHtml(p.location)}</span>`;
    }

    const avatarEl = document.getElementById("avatar-frame");
    if (avatarEl) {
      avatarEl.innerHTML = p.avatarUrl
        ? `<img src="${escapeHtml(p.avatarUrl)}" alt="${escapeHtml(p.name)}" loading="lazy" />`
        : escapeHtml(p.initials);
    }

    const socialContainer = document.getElementById("hero-socials");
    if (socialContainer) {
      socialContainer.innerHTML = p.socials
        .map((s) => `<a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${socialIconSvg(s.icon)}<span>${escapeHtml(s.label)}</span></a>`)
        .join("");
    }

    const statsEl = document.getElementById("snapshot-stats");
    if (statsEl) {
      statsEl.innerHTML = data.verifiedStats
        .map((st) => `<div class="stat-tile"><div class="stat-tile__value">${escapeHtml(st.value)}</div><div class="stat-tile__label">${escapeHtml(st.label)}</div></div>`)
        .join("");
    }
  }

  function startHeroTyping() {
    const el = document.getElementById("hero-typing");
    const phrases = data.heroInterests || [];
    if (!el || !phrases.length) return;

    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;

    const tick = () => {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        el.textContent = current.slice(0, cIdx);
        if (cIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 50);
      } else {
        cIdx--;
        el.textContent = current.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 300);
          return;
        }
        setTimeout(tick, 28);
      }
    };
    tick();
  }

  /* ------------------------------------------------------------------------
     Recruiter Mode
     ------------------------------------------------------------------------ */
  function renderRecruiterMode() {
    const grid = document.getElementById("recruiter-grid");
    if (!grid) return;
    const p = data.profile;
    const edu = data.education[0];

    grid.innerHTML = `
      <article class="card recruiter-card recruiter-card--full">
        <h3>Professional Summary</h3>
        <p style="color:var(--text-secondary)">${escapeHtml(p.shortBio)}</p>
        <div class="recruiter-pills">
          <a class="social-pill" href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
          <a class="social-pill" href="tel:${escapeHtml(p.phone)}">${escapeHtml(p.phone)}</a>
          <a class="social-pill" href="${escapeHtml(p.socials[0].url)}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a class="social-pill" href="${escapeHtml(p.socials[1].url)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </article>

      <article class="card recruiter-card">
        <h3>Education</h3>
        <p><strong>${escapeHtml(edu.degree)}</strong></p>
        <p style="color:var(--text-secondary)">${escapeHtml(edu.school)} · ${escapeHtml(edu.period)} · ${escapeHtml(edu.note)}</p>
        <p style="color:var(--text-muted); font-size:0.88rem">11th &amp; 12th Standard: PCM (VIP International School, GSEB)</p>
      </article>

      <article class="card recruiter-card">
        <h3>Key Technical Skills</h3>
        <div class="recruiter-pills">
          ${data.skills.slice(0, 10).map((s) => `<span class="tag">${escapeHtml(s.name)}</span>`).join("")}
        </div>
      </article>

      <article class="card recruiter-card recruiter-card--full">
        <h3>Best Projects</h3>
        <ul class="recruiter-list">
          ${data.projects.map((pr) => `<li><strong>${escapeHtml(pr.title)}</strong> (${escapeHtml(pr.highlightMetric)}) — ${escapeHtml(pr.subtitle)} <a href="${escapeHtml(pr.githubUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-bright)">GitHub ↗</a></li>`).join("")}
        </ul>
      </article>
    `;
  }

  function toggleRecruiterMode(force) {
    state.recruiterMode = typeof force === "boolean" ? force : !state.recruiterMode;
    const btn = document.getElementById("recruiter-toggle");
    const view = document.getElementById("recruiter-view");
    const main = document.getElementById("main");
    if (btn) {
      btn.classList.toggle("is-active", state.recruiterMode);
      btn.setAttribute("aria-pressed", String(state.recruiterMode));
    }
    if (view) view.hidden = !state.recruiterMode;
    if (main) main.hidden = state.recruiterMode;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     Interactive Developer Terminal
     ------------------------------------------------------------------------ */
  function initTerminal() {
    const output = document.getElementById("terminal-output");
    const form = document.getElementById("terminal-form");
    const input = document.getElementById("terminal-input");
    if (!output || !form || !input) return;

    const commands = {
      help: () =>
        "Available commands:\n  help       Show this command list\n  about      Who Dev Parab is\n  skills     Core technical stack\n  projects   Featured repositories & accuracy\n  education  Academic background\n  contact    Email, phone, GitHub & LinkedIn\n  clear      Clear terminal output",
      about: () =>
        `${data.profile.name} — ${data.profile.roleLine}\n${data.profile.shortBio}`,
      skills: () =>
        data.skills.map((s) => `• ${s.name} [${s.category}]`).join("\n"),
      projects: () =>
        data.projects.map((p) => `• ${p.title} (${p.highlightMetric})\n  ${p.githubUrl}`).join("\n"),
      education: () =>
        data.education.map((e) => `• ${e.degree} — ${e.school} (${e.period}) ${e.note}`).join("\n"),
      contact: () =>
        `Email:    ${data.profile.email}\nPhone:    ${data.profile.phone}\nGitHub:   ${data.profile.socials[0].url}\nLinkedIn: ${data.profile.socials[1].url}`
    };

    const appendLine = (text, cls) => {
      const div = document.createElement("div");
      div.className = cls;
      div.textContent = text;
      output.appendChild(div);
      output.scrollTop = output.scrollHeight;
    };

    const runCommand = (raw) => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      state.cmdHistory.unshift(cmd);
      state.historyIdx = -1;

      if (cmd === "clear") {
        output.innerHTML = "";
        return;
      }

      appendLine(`dev@portfolio:~$ ${cmd}`, "term-line--cmd");
      const response = commands[cmd]
        ? commands[cmd]()
        : `Command not found: '${cmd}'. Type 'help' to see available commands.`;
      appendLine(response, "term-line--res");
    };

    appendLine("Welcome to Dev Parab's interactive console. Type 'help' to begin.", "term-line--res");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(input.value);
      input.value = "";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (state.historyIdx + 1 < state.cmdHistory.length) {
          state.historyIdx++;
          input.value = state.cmdHistory[state.historyIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (state.historyIdx > 0) {
          state.historyIdx--;
          input.value = state.cmdHistory[state.historyIdx];
        } else {
          state.historyIdx = -1;
          input.value = "";
        }
      }
    });

    document.querySelectorAll("[data-cmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        runCommand(btn.getAttribute("data-cmd"));
        input.focus();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Projects & Case Study Modal
     ------------------------------------------------------------------------ */
  function renderProjectFilters() {
    const container = document.getElementById("project-filters");
    if (!container) return;
    container.innerHTML = data.projectFilters
      .map((tag) => `<button type="button" class="filter-pill ${tag === state.projectFilter ? "is-active" : ""}" data-project-filter="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`)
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
    const list = state.projectFilter === "All"
      ? data.projects
      : data.projects.filter((p) => p.tags.includes(state.projectFilter));

    grid.innerHTML = list
      .map((proj) => `
        <article class="card project-card">
          <div class="project-card__head">
            <span class="badge-chip">${escapeHtml(proj.badge)}</span>
            <span class="project-card__metric">${escapeHtml(proj.highlightMetric)}</span>
          </div>
          <h3 class="project-card__title">${escapeHtml(proj.title)}</h3>
          <p class="project-card__subtitle">${escapeHtml(proj.subtitle)}</p>
          <div class="project-card__footer">
            <div class="tag-row">${proj.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
          </div>
          <div class="project-card__actions">
            <button type="button" class="btn btn--sm btn--primary" data-open-project="${escapeHtml(proj.id)}">View Case Study</button>
            <a class="btn btn--sm btn--outline" href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </article>`)
      .join("");

    grid.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project"), btn));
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

    body.innerHTML = `
      <div class="modal-meta-row">
        <span class="mono-chip">${escapeHtml(proj.highlightMetric)}</span>
        ${proj.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      <div class="modal-section"><h3>Problem Statement</h3><p>${escapeHtml(proj.problem)}</p></div>
      <div class="modal-two-col">
        <div class="modal-section"><h3>Project Objectives</h3><ul>${proj.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul></div>
        <div class="modal-section"><h3>My Contribution</h3><p>${escapeHtml(proj.contribution)}</p></div>
      </div>
      <div class="modal-section"><h3>Architecture &amp; Workflow</h3><p>${escapeHtml(proj.architecture)}</p></div>
      <div class="modal-two-col">
        <div class="modal-section"><h3>Challenges Faced</h3><p>${escapeHtml(proj.challenges)}</p></div>
        <div class="modal-section"><h3>Solutions Implemented</h3><p>${escapeHtml(proj.solutions)}</p></div>
      </div>
      <div class="modal-section"><h3>Technical Implementation &amp; Results</h3><p>${escapeHtml(proj.implementation)} — ${escapeHtml(proj.results)}</p></div>
      <div class="code-panel">
        <div class="code-panel__bar">
          <span>${escapeHtml(proj.codeLabel)}</span>
          <button type="button" class="copy-code-btn" id="copy-modal-code">Copy snippet</button>
        </div>
        <pre><code>${escapeHtml(proj.codeSnippet)}</code></pre>
      </div>
      <div class="modal-meta-row">
        <a class="btn btn--primary" href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer">View Repository ↗</a>
        <button type="button" class="btn btn--outline" id="modal-bottom-close">Close</button>
      </div>
    `;

    document.getElementById("copy-modal-code")?.addEventListener("click", () => copyText(proj.codeSnippet, "Code snippet copied"));
    document.getElementById("modal-bottom-close")?.addEventListener("click", closeProjectModal);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modal-close-btn").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    state.lastFocusedElement?.focus();
  }

  /* ------------------------------------------------------------------------
     Skills
     ------------------------------------------------------------------------ */
  function renderSkillFilters() {
    const container = document.getElementById("skill-filters");
    if (!container) return;
    container.innerHTML = data.skillCategories
      .map((cat) => `<button type="button" class="filter-pill ${cat === state.skillFilter ? "is-active" : ""}" data-skill-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`)
      .join("");

    container.querySelectorAll("[data-skill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.skillFilter = btn.getAttribute("data-skill-cat");
        renderSkillFilters();
        renderSkills();
      });
    });
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    const list = state.skillFilter === "All"
      ? data.skills
      : data.skills.filter((s) => s.category === state.skillFilter);

    grid.innerHTML = list
      .map((s) => `
        <article class="card skill-card">
          <div class="skill-card__top">
            <div class="skill-icon">${skillIconSvg(s.icon)}</div>
            <div>
              <h3 class="skill-card__name">${escapeHtml(s.name)}</h3>
              <p class="skill-card__cat">${escapeHtml(s.category)}</p>
            </div>
          </div>
          <p class="skill-card__desc">${escapeHtml(s.description)}</p>
        </article>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     Live GitHub Public API Integration
     ------------------------------------------------------------------------ */
  async function loadGitHubRepos() {
    const grid = document.getElementById("github-repos-grid");
    if (!grid) return;
    const user = data.githubUsername;
    setText("gh-username-label", user);

    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=6`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const repos = await res.json();

      if (!Array.isArray(repos) || !repos.length) {
        grid.innerHTML = '<div class="card github-state">No public repositories found.</div>';
        return;
      }

      grid.innerHTML = repos
        .map((r) => `
          <a class="card github-card" href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener noreferrer">
            <div class="github-card__top">
              <span class="github-card__name">${escapeHtml(r.name)}</span>
              <span class="mono-chip">★ ${Number(r.stargazers_count || 0)}</span>
            </div>
            <p class="github-card__desc">${escapeHtml(r.description || "Public repository on GitHub")}</p>
            <div class="github-card__meta">
              <span>${escapeHtml(r.language || "Notebook / Code")}</span>
              <span>Updated ${new Date(r.updated_at).toLocaleDateString()}</span>
            </div>
          </a>`)
        .join("");
    } catch (err) {
      grid.innerHTML = `<div class="card github-state">Could not load live GitHub repositories right now. <a href="https://github.com/${escapeHtml(user)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-bright)">View directly on GitHub ↗</a></div>`;
    }
  }

  /* ------------------------------------------------------------------------
     Timeline & Contact
     ------------------------------------------------------------------------ */
  function renderTimelineAndContact() {
    const expEl = document.getElementById("experience-timeline");
    if (expEl) {
      expEl.innerHTML = data.experience
        .map((item) => `
          <article class="card timeline-item">
            <div class="timeline-item__meta">
              <span class="timeline-item__period">${escapeHtml(item.period)}</span>
              <span class="mono-chip">${escapeHtml(item.type)}</span>
            </div>
            <h3>${escapeHtml(item.role)}</h3>
            <p class="timeline-item__org">${escapeHtml(item.organization)}</p>
            <p class="timeline-item__summary">${escapeHtml(item.summary)}</p>
            <ul class="timeline-item__list">${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
          </article>`)
        .join("");
    }

    const eduEl = document.getElementById("education-list");
    if (eduEl) {
      eduEl.innerHTML = data.education
        .map((e) => `
          <article class="card info-tile">
            <div class="info-tile__top">
              <p class="info-tile__title">${escapeHtml(e.degree)}</p>
              <span class="mono-chip">${escapeHtml(e.period)}</span>
            </div>
            <p class="info-tile__sub">${escapeHtml(e.school)}</p>
            ${e.note ? `<p class="info-tile__note">${escapeHtml(e.note)}</p>` : ""}
          </article>`)
        .join("");
    }

    const certEl = document.getElementById("certifications-list");
    if (certEl) {
      certEl.innerHTML = data.certifications
        .map((c) => `
          <article class="card info-tile">
            <div class="info-tile__top">
              <p class="info-tile__title">${escapeHtml(c.title)}</p>
              <span class="mono-chip">${escapeHtml(c.year)}</span>
            </div>
            <p class="info-tile__sub">${escapeHtml(c.issuer)}</p>
          </article>`)
        .join("");
    }

    const linksEl = document.getElementById("contact-links");
    if (linksEl) {
      linksEl.innerHTML = data.profile.socials
        .map((s) => `
          <a class="contact-link-item" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
            <span class="contact-link-item__left">${socialIconSvg(s.icon)}<span>${escapeHtml(s.label)}</span></span>
            <span class="contact-link-item__handle">${escapeHtml(s.handle)}</span>
          </a>`)
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Interactions
     ------------------------------------------------------------------------ */
  function wireInteractions() {
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
    });

    document.getElementById("recruiter-toggle")?.addEventListener("click", () => toggleRecruiterMode());
    document.getElementById("exit-recruiter-btn")?.addEventListener("click", () => toggleRecruiterMode(false));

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

    document.getElementById("copy-email-btn")?.addEventListener("click", () => copyText(data.profile.email, "Email copied"));
    document.getElementById("copy-phone-btn")?.addEventListener("click", () => copyText(data.profile.phone, "Phone copied"));

    document.getElementById("modal-close-btn")?.addEventListener("click", closeProjectModal);
    document.querySelector("#project-modal .modal__backdrop")?.addEventListener("click", closeProjectModal);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeProjectModal(); });

    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (form && feedback) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.elements.namedItem("name").value.trim();
        const email = form.elements.namedItem("email").value.trim();
        const message = form.elements.namedItem("message").value.trim();
        if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          feedback.textContent = "Please enter your name, a valid email, and a message.";
          return;
        }
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Hi Dev,\n\n${message}\n\nBest,\n${name} (${email})`);
        window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
        feedback.textContent = "Opening your email client…";
        form.reset();
      });
    }

    // Scroll progress & back-to-top
    const progressEl = document.getElementById("scroll-progress");
    const backTop = document.getElementById("back-to-top");
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (progressEl) progressEl.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      if (backTop) backTop.hidden = window.scrollY < 420;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Desktop-only cursor glow
    const glow = document.getElementById("cursor-glow");
    if (glow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.addEventListener("pointermove", (e) => {
        glow.style.opacity = "1";
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      });
    }

    // Scroll reveal
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     Technical Decision Log, Engineering Journal & GitHub Activity
     ------------------------------------------------------------------------ */
  function renderDecisionsAndJournal() {
    const decGrid = document.getElementById("decision-log-grid");
    if (decGrid && Array.isArray(data.decisionLog)) {
      decGrid.innerHTML = data.decisionLog
        .map((d) => `
          <article class="card decision-card">
            <span class="mono-chip" style="justify-self:start">${escapeHtml(d.project)}</span>
            <h3>${escapeHtml(d.decision)}</h3>
            <p>${escapeHtml(d.reasoning)}</p>
          </article>`)
        .join("");
    }

    const jGrid = document.getElementById("journal-grid");
    if (jGrid && Array.isArray(data.journalEntries)) {
      jGrid.innerHTML = data.journalEntries
        .map((j) => `
          <article class="card journal-card">
            <div class="journal-card__meta">
              <span>${escapeHtml(j.date)}</span>
              <span>${escapeHtml(j.readTime)}</span>
            </div>
            <h3>${escapeHtml(j.title)}</h3>
            <p>${escapeHtml(j.summary)}</p>
          </article>`)
        .join("");
    }
  }

  async function loadGitHubActivity() {
    const listEl = document.getElementById("github-activity-list");
    if (!listEl) return;
    const user = data.githubUsername;
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/events/public?per_page=5`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const events = await res.json();
      if (!Array.isArray(events) || !events.length) {
        listEl.innerHTML = '<div class="card github-state">No recent public GitHub events found.</div>';
        return;
      }
      listEl.innerHTML = events
        .map((ev) => `
          <div class="card activity-item">
            <span><strong>${escapeHtml(ev.type.replace(/Event$/, ""))}</strong> on <a href="https://github.com/${escapeHtml(ev.repo.name)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-bright)">${escapeHtml(ev.repo.name)}</a></span>
            <span class="mono-chip">${new Date(ev.created_at).toLocaleDateString()}</span>
          </div>`)
        .join("");
    } catch (e) {
      listEl.innerHTML = '<div class="card github-state">Recent public activity unavailable right now.</div>';
    }
  }

  function initApiPlayground() {
    const select = document.getElementById("api-endpoint-select");
    const btn = document.getElementById("api-send-btn");
    const pre = document.getElementById("api-response-pre");
    if (!select || !btn || !pre) return;

    btn.addEventListener("click", async () => {
      const url = select.value;
      pre.textContent = `Fetching ${url} ...`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        pre.textContent = JSON.stringify(json, null, 2);
      } catch (err) {
        pre.textContent = `Error: ${err.message}. Please try again in a moment.`;
      }
    });
  }

  function initCommandPalette() {
    const modal = document.getElementById("cmd-modal");
    const input = document.getElementById("cmd-input");
    const results = document.getElementById("cmd-results");
    const openBtn = document.getElementById("cmd-palette-btn");
    const closeBtn = document.getElementById("cmd-close-btn");
    if (!modal || !input || !results) return;

    let selectedIdx = 0;
    const actions = [
      { label: "Jump to Terminal", cat: "Section", run: () => location.hash = "#terminal" },
      { label: "Jump to Projects", cat: "Section", run: () => location.hash = "#projects" },
      { label: "Jump to Skills", cat: "Section", run: () => location.hash = "#skills" },
      { label: "Jump to GitHub Dashboard", cat: "Section", run: () => location.hash = "#github" },
      { label: "Jump to API Playground", cat: "Section", run: () => location.hash = "#api-playground" },
      { label: "Jump to Technical Decision Log", cat: "Section", run: () => location.hash = "#decisions" },
      { label: "Jump to Engineering Journal", cat: "Section", run: () => location.hash = "#journal" },
      { label: "Jump to Resume Preview", cat: "Section", run: () => location.hash = "#resume" },
      { label: "Jump to Contact", cat: "Section", run: () => location.hash = "#contact" },
      { label: "Toggle Recruiter Mode", cat: "Mode", run: () => toggleRecruiterMode() },
      { label: "Toggle Dark / Light Theme", cat: "Theme", run: () => document.getElementById("theme-toggle")?.click() },
      { label: "Open GitHub Profile", cat: "External", run: () => window.open(data.profile.socials[0].url, "_blank", "noopener") },
      { label: "Download Resume PDF", cat: "Action", run: () => { const a = document.createElement("a"); a.href = data.profile.resumeUrl; a.download = ""; a.click(); } },
      ...data.projects.map((p) => ({
        label: `Case Study: ${p.title}`,
        cat: "Project",
        run: () => openProjectModal(p.id, openBtn)
      }))
    ];

    const renderList = () => {
      const q = input.value.trim().toLowerCase();
      const filtered = q ? actions.filter((a) => a.label.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q)) : actions;
      if (!filtered.length) {
        results.innerHTML = '<div class="cmd-item">No matching commands</div>';
        return;
      }
      if (selectedIdx >= filtered.length) selectedIdx = 0;
      results.innerHTML = filtered
        .map((item, idx) => `<button type="button" class="cmd-item ${idx === selectedIdx ? "is-selected" : ""}" data-cmd-idx="${idx}"><span>${escapeHtml(item.label)}</span><span class="cmd-item__cat">${escapeHtml(item.cat)}</span></button>`)
        .join("");

      results.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = filtered[Number(btn.getAttribute("data-cmd-idx"))];
          closeCmd();
          item?.run();
        });
      });
    };

    const openCmd = () => {
      modal.hidden = false;
      input.value = "";
      selectedIdx = 0;
      renderList();
      input.focus();
    };
    const closeCmd = () => { modal.hidden = true; };

    openBtn?.addEventListener("click", openCmd);
    closeBtn?.addEventListener("click", closeCmd);
    document.querySelector("[data-close-cmd='true']")?.addEventListener("click", closeCmd);
    input.addEventListener("input", () => { selectedIdx = 0; renderList(); });

    input.addEventListener("keydown", (e) => {
      const items = results.querySelectorAll("[data-cmd-idx]");
      if (e.key === "ArrowDown") { e.preventDefault(); selectedIdx = (selectedIdx + 1) % Math.max(1, items.length); renderList(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); selectedIdx = (selectedIdx - 1 + Math.max(1, items.length)) % Math.max(1, items.length); renderList(); }
      else if (e.key === "Enter") { e.preventDefault(); items[selectedIdx]?.click(); }
      else if (e.key === "Escape") { closeCmd(); }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        modal.hidden ? openCmd() : closeCmd();
      }
    });
  }

  renderHero();
  startHeroTyping();
  renderRecruiterMode();
  initTerminal();
  renderProjectFilters();
  renderProjects();
  renderSkillFilters();
  renderSkills();
  renderTimelineAndContact();
  renderDecisionsAndJournal();
  loadGitHubRepos();
  loadGitHubActivity();
  initApiPlayground();
  initCommandPalette();
  wireInteractions();
})();
