# DeenHub

Context for Claude. Read this before doing anything in this repo.

## About the owner

- The owner is a **vibe coder, not a programmer**. Keep explanations short, friendly and in plain language. No jargon walls, no long lists of options. Give one clear recommendation.
- When the owner needs to do something in a dashboard (Cloudflare, GitHub), give simple numbered steps, and say what they should see when it works.
- The owner often shares screenshots. Read them carefully before answering.
- Do the technical work yourself (code, commits, pull requests) rather than asking the owner to run commands.

## What this is

DeenHub is an Islamic website. The idea and features are still being decided with the owner. Right now the site is just a placeholder landing page. When the owner describes the idea, build it here.

## How the site is built and hosted

- **React app built with Vite** (a "PWA": it can be installed on a phone and opens offline).
  - `index.html` + `src/` hold the app. `src/main.jsx` starts it, `src/App.jsx` lists the pages, `src/components/Layout.jsx` is the shell (sidebar on desktop, bottom bar under 768px, light/dark switch).
  - `src/tabs.js` lists the five tabs (Quran, Hadith, Duas, Sunnah, QuranBuddy). Each one is a "coming soon" page until its piece is built.
  - `src/state/userState.jsx` keeps the visitor's settings and progress in the browser's localStorage under `deenhub_user_state` (the layout from the owner's blueprint). Daily items reset each new day.
  - `src/pages/Join.jsx` is the log in / sign up page (`/join`; the old `/auth.html` still works).
  - `public/` holds files copied as they are: icons, `manifest.webmanifest`, `sw.js` (offline support).
  - `npm run build` builds everything into `dist/`. Never edit `dist/`.
- **Hosting**: Cloudflare Workers, serving `dist/` as static assets. The Worker is named `deenhub`. Unknown addresses load the app (`single-page-application` mode), which shows its own "page not found".
- **Database**: Cloudflare D1, named `deenhub-db`, connected as `DB` in `wrangler.jsonc`. A small Worker script, `worker/index.js`, handles `/api/*` (for now `POST /api/names` saves a name, `GET /api/names` returns only the count) and creates the `names` table if it is missing. The sign-up form saves only the name; email and password are not stored yet.
- **Config**: `wrangler.jsonc`. Its `build.command` runs `npm install` and `npm run build` before every deploy and preview upload, so no build command is needed in the Cloudflare dashboard. It also sets the assets folder, turns on the `workers.dev` production URL and turns on preview URLs.
- **Cloudflare builds are connected to this GitHub repo**:
  - **Production**: branch `main`, deploy command `npx wrangler deploy`. Every change to `main` goes live.
  - **Preview**: every other branch, deploy command `npx wrangler preview` (set in the dashboard under Settings → Build → Previews Base; needs the `previews` block in `wrangler.jsonc`). Each push gets its own preview link, which the owner finds under **Deployments** in the Cloudflare dashboard.

## How we work

1. Make changes on a **separate branch**, never directly on `main`.
2. Push the branch. Cloudflare builds a preview link.
3. Tell the owner where to find the preview, and what changed, in a few lines.
4. The owner checks the preview. They either ask for changes or say "merge".
5. Only merge into `main` when the owner says so. Open a pull request and merge it (squash).
6. After a merge, start the next piece of work from the latest `main` so pull requests don't conflict.

Before pushing, check the site still deploys:

```bash
npx wrangler deploy --dry-run
```

It should run the build, then say it read the files from the `dist` assets directory, with no errors.

## Design notes

- Emerald accent (`#1f6f50` light, `#5cc796` dark), warm ivory background in light mode, slate/charcoal in dark mode, amber (`--amber`) for highlights. Colours live as variables at the top of `src/styles.css`. Theme follows the visitor's system setting on the first visit, then the switch in the corner. Fonts: Inter for the interface, Amiri Quran for Arabic (class `arabic`).
- Pages must work well on phones.
- Treat Islamic content with care: Quran text, hadith and translations must come from reliable, properly attributed sources. Never invent or paraphrase them as if they were exact quotes.

## History

- The first Cloudflare deploys failed with "Could not detect a directory containing static files" because the repo only had a README. Fixed by adding `wrangler.jsonc` and the `public/` folder.
- Production and preview URLs are set up and working.
- The owner's full blueprint is split into 5 pieces: 1 Foundation (app shell, done), 2 Quran, 3 Hadith, 4 Duas and Sunnah, 5 QuranBuddy (needs a paid AI key).
- Preview builds failed because Cloudflare's preview deploy command (`npx wrangler preview`) needs a `previews` block in `wrangler.jsonc`. Fixed by adding `"previews": {}`.
- In Cloudflare, "Retry build" re-runs a build with the settings it had at the time. After changing build settings, push a new commit to get a build that uses them.
- Preview builds then failed with "The name in your wrangler.jsonc file (deenhub) must match the name of your Worker". That means the Cloudflare build connection points at an old copy of the Worker, not that the name is wrong. Fix: in Settings → Build, disconnect the Git repository and connect it again.
