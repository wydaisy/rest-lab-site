# REST Lab Website (Eleventy + Decap CMS)

**Live editing** at `/admin` once deployed to Netlify with Identity + Git Gateway enabled.

## Quick start (first time)
1) Create a new GitHub repo and upload these files.
2) In Netlify: **New site from Git**, connect the repo.
3) Build command: `npm run build`; Publish directory: `dist` (auto from `netlify.toml`).
4) After first deploy, enable **Identity** (Invite yourself) and **Git Gateway** in Netlify.
5) Visit `/admin` to edit People, Projects, Publications, and News.

## Edit text & content
- **People**: add Markdown files in `src/people/` via CMS.
- **Projects**: add studies with CT.gov link, status, and CTA email.
- **Publications**: add selected highlights; full list links to Google Scholar.
- **News**: short updates with date.

## Contact form
The form on `/contact` uses **Netlify Forms**. In Netlify dashboard, enable form notifications to forward submissions to your email.
