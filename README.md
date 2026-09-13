# Salma ELQADI — Portfolio

Modern, bilingual (FR / EN / AR with RTL support), light/dark themed portfolio built with **React 19 + Vite**.

## ✨ Features

- Redesigned modern, elegant & professional UI (desktop / tablet / mobile)
- Dark / Light mode with system-preference detection, persisted via `localStorage`
- Trilingual: French 🇫🇷 · English 🇬🇧 · Arabic 🇲🇦 (RTL), persisted via `localStorage`
- Fully functional contact form (validation, loading / success / error states, spam protection)
- Smooth scroll, entrance animations, custom cursor, particles background
- SEO metadata, Open Graph tags, semantic HTML, accessible focus states
- GitHub Pages ready (relative base)

## 🚀 Getting started

```bash
npm install
npm run dev      # local dev server
npm run lint     # oxlint
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## 📧 Contact form (email delivery)

No secret is ever stored in the frontend. Two safe, keyless-or-public-key options are built in:

1. **EmailJS (recommended)** — create a free account at [emailjs.com](https://www.emailjs.com),
   add an email service, create a template whose **To Email** is your inbox, then copy the
   `.env.example` values into a real `.env`:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY` (public by design — not a secret)
   - `VITE_CONTACT_EMAIL=elqadisalma1@gmail.com`

2. **FormSubmit (no account)** — leave the EmailJS variables empty. The form automatically falls
   back to `https://formsubmit.co/ajax/<VITE_CONTACT_EMAIL>`. The first submission sends a one-time
   activation link to your inbox; click it and it works forever after.

> `VITE_*` variables are inlined into the client bundle at build time — that is why no real
> password / SMTP secret / private key may ever go there.

## 📦 GitHub Pages deployment

The project is pre-configured with a **relative base (`base: './'`)** so the built app works at
any GitHub Pages path.

```bash
npm run build
# push the dist/ output (e.g. via a gh-pages branch or the GitHub Actions workflow)
```

Enable Pages in the repository **Settings → Pages** and point the source to the branch/folder
that contains `dist/` (or use a workflow). No rewrite / SPA fallback is required: the site is a
single page using anchor links.

## 🌐 Custom `.dev` / `.me` domain (GitHub Student Developer Pack)

Later steps (do **not** purchase anything unless you want to):

1. Register your free student domain (e.g. `.me` or `.dev`).
2. In your domain provider's DNS, create:
   - `CNAME` `@` → `salma-elqadi.github.io` (GitHub Pages domain)
   - `A` records for apex-only setups → the 4 GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
   - Add a `CNAME` containing just `yourdomain.dev` inside `public/` (Vite copies it to the build)
3. In **Settings → Pages** of the repo, enter your custom domain and enable HTTPS.

## 🔐 Security

`.env` files are git-ignored (see `.gitignore`). `.env.example` contains placeholders only.
Never commit real credentials.