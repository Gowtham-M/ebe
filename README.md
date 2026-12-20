# EBE — Elegant Built Environment

Marketing site for EBE, a design consultancy for real estate builders.
Built with **Next.js (static export)** so it runs on any plain web host —
including Hostinger shared hosting.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build the static site

```bash
npm run build
```

This produces a self-contained **`out/`** folder (plain HTML/CSS/JS, no server
needed). `next.config.mjs` sets `output: "export"`.

## Deploy to Hostinger (shared hosting / hPanel)

1. Run `npm run build` locally.
2. Open **hPanel → Files → File Manager** (or connect over FTP).
3. Go into **`public_html`** and delete the default placeholder files.
4. Upload **everything inside `out/`** (not the `out` folder itself) into
   `public_html`. The easiest way: zip the *contents* of `out/`, upload the zip,
   and extract it inside `public_html`.
5. Visit your domain — done. SSL is managed by Hostinger.

> `trailingSlash: true` is enabled so Apache serves folder-style URLs cleanly.

### Updating the site later
Re-run `npm run build` and re-upload the contents of `out/`.

## Where to edit content

| What | File |
|------|------|
| Hero animation & tagline | `components/Hero.js` |
| Services | `SERVICES` array in `app/page.js` |
| Process steps | `STEPS` in `app/page.js` |
| Stats | `STATS` in `app/page.js` |
| Work / portfolio | `WORK` in `app/page.js` |
| Contact email / phone | `components/Contact.js` (`INBOX`) |
| Colours & type | `app/globals.css` (`:root` tokens) |

## Contact form

Static hosting has no backend, so the form opens the visitor's email client
with a pre-filled message to `studio@ebe.design` (change `INBOX` in
`components/Contact.js`). To capture submissions server-side instead, point it at
a free service like **Formspree** or Hostinger's form/email handler.
