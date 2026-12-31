# Data Analyst Portfolio (Former QA Engineer)

A clean, fast, zero-dependency portfolio website built with pure HTML, CSS, and JavaScript — designed to preview locally and host **100% free** later on GitHub Pages, Cloudflare Pages, Netlify, or Vercel.

## Folder Structure

- `index.html` — Page structure and metadata
- `styles.css` — Light/dark design system and responsive layout
- `data/profile.js` — **Single file to edit** all personal details, LinkedIn/GitHub URLs, skills, QA → Data Analyst bridge items, projects, experience, certifications, and education
- `app.js` — Interactive filters, SVG charts, case-study modal, theme switcher, copy-email button, and contact form
- `assets/` — Optional `profile.jpg`, `resume.pdf`, and dashboard screenshots

## Preview Locally

You have two easy options:

1. **Quickest:** Double-click `index.html` to open it straight in your browser.
2. **Local server (recommended):** Run this from `d:\My Portfolio`:
   ```powershell
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Updating With Your Real Details

Edit `data/profile.js` and:
- Set `isTemplatePreview: false` to hide the top starter notice banner
- Update `profile` (name, bio, email, LinkedIn, GitHub, optional `avatarUrl` and `resumeUrl`)
- Replace `skills`, `projects`, `experience`, `certifications`, and `education` with your real details

## Free Hosting (When You're Ready)

Because there's no build step or backend, you can deploy this folder straight to:
- **GitHub Pages** (`https://<username>.github.io`)
- **Cloudflare Pages**
- **Netlify**
- **Vercel**
