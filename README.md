# PropBoxIQ Marketing Site

Static marketing site for [propboxiq.com](https://propboxiq.com).

## Stack
Plain HTML / CSS / JS. No build step. Deploys as a static site on Render.

## Local preview
```bash
python3 -m http.server 5050
# open http://localhost:5050
```

## Files
- `index.html` — full single-page structure
- `base.css` — design tokens (Coastal Teal palette, Fontshare fonts)
- `style.css` — components and responsive rules
- `app.js` — Splitting hero reveal, cursor glow, count-up
- `assets/` — logo, comp map, PDF memo, iPhone mockup, favicon

## Deploy
Render publishes whatever is at the root of `main`. There is no build command.
- Build command: *(none)*
- Publish directory: `.`
