# Learn Basic Security

A website for learning basic web application security in Indonesian. Each chapter shows a small vulnerable program, how the weakness is exploited, and how to fix it, with code you can run yourself and its expected output.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The site is published at https://ko-learn.github.io/learn-basic-security/.

## Running locally

```bash
npm install
npm run dev             # http://localhost:4321/learn-basic-security/
npm run build           # output in dist/
npm run preview
npm run check:examples  # runs the examples in the lessons and compares their output
```

`check:examples` requires Node.js 22.13 or later, curl, and Bash (Git Bash on Windows).

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | Security mindset, lab setup and ethics |
| `web/` | Input validation, SQL injection, XSS, CSRF, path traversal, SSRF |
| `auth/` | Password storage, sessions and cookies, authorization, tokens and JWT |
| `secrets/` | Secret management, basic cryptography |
| `infra/` | Dependencies and supply chain, HTTPS and security headers, logging and rate limiting |
| `ai/` | Prompt injection, AI agent security |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-basic-security`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://<owner>.github.io/learn-basic-security/`.

If the repository is renamed, update `base` in `astro.config.mjs` accordingly.
