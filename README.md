# Pathfinder

**Pathfinder — From confusion to completion.** Type a goal in your own words
("I want to apply for a scholarship", "I need a domicile certificate",
"correct my name on Aadhaar") and Pathfinder matches it to a real, verified
Indian procedure and builds a personalised step-by-step roadmap — with
official links, documents needed, fees, spelling auto-detection, voice input,
notifications, and optional sign-in.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The app page (loads `style.css` and `app.js`) |
| `style.css` | All styling |
| `app.js` | All app logic |
| `manifest.json` | PWA manifest (name, icons, colours) |
| `sw.js` | Service worker — offline cache of the app shell |
| `icon.webp` | App icon |

## Upload to GitHub Pages

1. Create a GitHub repository (for example `pathfinder`).
2. Upload **all files in this folder** to the repository root — `index.html`
   must be at the root, with `style.css`, `app.js`, `manifest.json`,
   `sw.js` and `icon.webp` beside it.
3. In the repository, go to **Settings → Pages**, set Source to
   **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. Open the site at `https://<your-username>.github.io/pathfinder/`.

## Backend (Supabase) — your keys, never in this code

Pathfinder stores roadmaps and user profiles in Supabase. No Supabase URL or
key is hardcoded in these files.

1. Create a free project at https://supabase.com/ named **Pathfinder**.
2. In the app, open **Settings → Backend**.
3. Paste your **Project URL** and **Publishable key** there, then tap
   **Save, connect & sync**.
4. Tap **Copy setup SQL**, run it once in that project's **SQL Editor**,
   then tap **Save, connect & sync** again.
5. To enable Google sign-in: Supabase → **Authentication → Providers** →
   turn on **Google**.

Never paste your keys into GitHub, chat, or these files — enter them only
inside the app on your own device.
