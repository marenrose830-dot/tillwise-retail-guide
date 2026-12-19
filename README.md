# Tillwise static website
Four pages: index, about, contact, privacy-policy. Pure HTML/CSS/JS, no build step.
## Deploy
- **Cloudflare Pages / Netlify / Vercel:** upload this folder (or the ZIP contents) as a static site; no build command, output directory is the root.
## After deploying
Replace `https://YOUR-DOMAIN.example` in all HTML files, `robots.txt` and `sitemap.xml` with your real URL (find & replace).
## Notes
- Contact form is a front-end demo; connect Netlify Forms, Formspree etc. for real submissions, then update the privacy policy.
- All contact details are fictional samples.
- Fonts load from Google Fonts with Georgia/system fallbacks.
