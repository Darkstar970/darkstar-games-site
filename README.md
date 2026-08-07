# Darkstar Games — Studio Site

A single-page landing site for Darkstar Games. Gold-on-black, recon-dossier
theme (nods to the studio name). Pure HTML/CSS/JS — no build step, no
dependencies beyond Google Fonts.

## Structure
```
index.html      All page content/sections
styles.css      Design tokens + all styling
script.js       Mobile nav toggle, footer year, hero readout rotation
assets/         favicon.svg (swap in a real logo when ready)
```

## Things to edit
- **DARKSTAR DRIVE** and **SOARYN** dossiers use placeholder copy — update
  `index.html` with real genre/description once ready to reveal them.
- Swap `hello@darkstargames.dev` and the YouTube link in the "Open a
  Channel" section for real contact details.
- Replace `assets/favicon.svg` with a real logo mark if you have one.

## Run locally
Just open `index.html` in a browser, or serve it:
```
python3 -m http.server 8000
```

Live at: https://darkstar970.github.io/darkstar-games-site/
