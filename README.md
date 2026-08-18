# Darkstar Games — Studio Site

A minimal single-page landing site for Darkstar Games. Plain HTML with
inline CSS — no build step, no frameworks, no JavaScript, no external
dependencies.

## Structure
```
index.html      All page content + styling (inline)
assets/         favicon.svg (swap in a real logo when ready)
```

## Sections
- **Hero** — "Build Beyond Reality" tagline
- **About** — studio blurb
- **Games** — "Coming Soon" card
- **Contact** — `mailto:` button

## Things to edit
- The footer copyright year is hardcoded — bump it each new year.
- Replace `assets/favicon.svg` with a real logo mark if you have one.
- Update the contact email in the `#contact` section when it changes.

## Run locally
Just open `index.html` in a browser, or serve it:
```
python3 -m http.server 8000
```

Live at: https://darkstar970.github.io/darkstar-games-site/
