# Mawaddah Consultancy — Website

A bilingual (BM/EN), mobile-responsive website for a Shariah &amp; Faraid consultancy.
Pure HTML/CSS/JS — no build step, no backend, no framework. Deploys directly to Vercel.

## Files
- `index.html` — all page content and structure
- `style.css` — all styling (emerald/gold Islamic-geometric theme)
- `script.js` — language toggle, Faraid estimator, tabs, FAQ, WhatsApp links
- `README.md` — this file

## ⚠️ Before you publish — edit these placeholders

Open `index.html` and search (Ctrl+F) for square brackets `[` — every one marks
something you must fill in yourself:

1. **Lawyer bio** (`#peguam` section) — the short paragraph is a starting draft;
   personalise it if you'd like.
2. **Testimonials** (`#testimoni` section) — 3 cards currently say
   `"[Tulis testimoni sebenar pelanggan anda di sini...]"`. Replace with real
   client testimonials **only after getting their permission**.

Also double-check in `script.js` (top of file) and `index.html`:
- `WHATSAPP_NUMBER` / phone links — currently `601110544175` (+60 11-1054 4175).
- Service area text says "Kedah" — update if this changes.

**Not included on purpose:** home address, references' personal phone numbers,
and unrelated career history — these don't belong on a public client-facing site.

## Editing text
Search for the Bahasa Malaysia text in `script.js` inside the `translations.ms`
object — the matching English line is directly below it in `translations.en`.
Each line is one sentence/label; edit both languages to keep them in sync.

## Local preview
Just double-click `index.html` — it opens in your browser, no server needed.
(Some browsers may warn about the Google Fonts / Font Awesome CDN links —
that's normal and only affects you offline.)

## Deploy
See the deployment guide provided in chat for exact GitHub + Vercel steps.
