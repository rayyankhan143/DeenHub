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
  - `src/hadith/` is the Hadith tab (piece 3, live): `books.json` lists the six books and their chapters (made from the fawazahmed0 hadith-api `info.json`), `api.js` loads one chapter's text at a time from that API (jsDelivr, falling back to raw.githubusercontent.com), `grading.js` decides the badge colour (green Sahih/Hasan, red/orange warning for Da'if, Mawdu' and similar). A pillar with `live: true` in `tabs.js` loses its "Soon" tag.
  - `src/state/userState.jsx` keeps the visitor's settings and progress in the browser's localStorage under `deenhub_user_state` (the layout from the owner's blueprint). Daily items reset each new day.
  - **Who sees what**: visitors see only the landing page (`/`, `src/pages/Landing.jsx`) and log in / sign up (`/login`, `/signup`, `src/pages/Join.jsx`; old `/join` and `/auth.html` redirect there). Everything else (`/home`, the five tabs, `/admin`) needs a login. `src/state/auth.jsx` has `useAuth()`, `RequireAuth` and `GuestOnly`; new app pages go inside the `RequireAuth` + `Layout` route in `src/App.jsx`.
  - **Quran tab** (`/quran`, piece 2, done) lives in `src/quran/`: `Explorer.jsx` (Surah/Juz lists + search), `Reader.jsx` (`/quran/:surah` and `/quran/juz/:n`, ayah cards with ids like `surah-2-ayah-255`), `Player.jsx` + `audio.js` (floating player; plays one file per ayah so the reader can highlight it), `api.js` (quran.com v4 API, no key needed). Default translation is Saheeh International (id 20); id 131 from the blueprint is no longer offered by quran.com. Ayah audio URLs are relative to `https://verses.quran.com/`.
  - **Duas and Sunnah tabs** (piece 4, live) live in `src/worship/`: `adhkar.js` (morning, evening, after-salah and sleep adhkar from Hisn al-Muslim, each with its hadith source; Quran passages link to the Quran tab instead of being typed out) and `Duas.jsx` (`/duas/:set` tap counters + `/duas/tasbih`), `sunnah.js` + `Sunnah.jsx` (daily checklist in six areas). Today's taps are kept in `progress_tracking.dhikr_counts`, ticks in `completed_sunnah_ids`; both reset each new day.
  - **Arena (competitions)**: `worker/competitions.js` (tables `competitions`, `competition_questions`, `competition_attempts` (UNIQUE per user = one attempt, written before questions are sent), `competition_results`, `certificates`; answers never leave the server; publish ranks by score then speed, gives XP 500/300/200/150/100/75/50/30/20/10 to the top 10 and certificates to the top 3). Frontend in `src/compete/`: `Arena.jsx` (`/arena`, play, results top 10), `AdminCompetitions.jsx` (on the admin page), `WinnerPopup.jsx` (in `Layout`), `Certificates.jsx` (`/certificates`). `users.xp` holds points (added with ALTER TABLE in `ensureTables`).
  - **Prayer times and XP**: `src/state/prayer.jsx` gets times from the AlAdhan API (free, no key) for the city or GPS spot saved in settings (`prayer_location`, `prayer_method`); windows are Fajr→Sunrise, Dhuhr→Asr, Asr→Maghrib, Maghrib→Isha, Isha→midnight. `src/pages/TodayWidgets.jsx` holds the prayer card (only the current prayer can be ticked; passed ones show Qadha'), the 15-minute alert (shown in `Layout`), the fasting reminder (Mon/Thu, the evening before, and the White Days) and the Friday-only Jumu'ah card. XP: `worker/xp.js` (table `xp_log`, one row per user/day/action so nothing pays twice; prayer 10, sunnah/jumuah/after-salah dhikr 5; daily cap 600) and `src/state/xp.jsx` (`useXp().claim(action)`). After-salah adhkar counts are stored per prayer window so they start fresh at each adhan.
  - **Help desk and account controls**: `worker/desk.js`: `POST /api/contact` (landing page and `/help`, saves to table `tickets`, max 5 per email per day; also emails the admin through Resend only if `RESEND_API_KEY` and `ADMIN_EMAIL` are set as Cloudflare secrets), admin replies (`ticket_replies`, shown to the user as a popup by `src/desk/ReplyPopup.jsx`), statuses open/high/closed (blue/red/green). Admin accounts table (`src/desk/AdminUsers.jsx`): freeze/unfreeze (`users.is_locked`, ends their sessions, blocks login) and set a new password.
  - **Bookmarks**: hearts on ayat (`src/quran/Reader.jsx`) and hadith (`src/hadith/Hadith.jsx`) via `HeartButton` in `src/state/bookmarks.jsx`, saved per account in table `bookmarks` (`worker/xp.js`). Vault at `/bookmarks`; each saved item links back with a `#anchor` and the page scrolls to it.
  - **Community** (`/community`, tabs Leaderboard, Friends, Groups, Chat, Competitions→`/arena`; profiles at `/profile/:id`): `worker/community.js` (tables `friendships`, `conversations` (dm or group), `conversation_members` (with `last_read_id` for Seen), `messages` (edit/delete flags, image as small data URL or https link)). Chat polls every 4 s. Deen ID = `DH-` + 5-digit user id. Profanity: whole-word list of severe words in `hasProfanity`; a blocked message isn't sent and costs 50 XP. Reports become High tickets in the help desk.
  - **Academy** (`/academy`): course data in `src/academy/` (`tajweed.js`, `prophets.js` (id `meanings`: prophets, Musa fire comparison table, 30 root-word flip cards), `fiqh.js` (the only course with `certificate: true`), `seerah.js` (timeline blocks)); `courses.js` lists them and is imported by the server too, so quizzes are scored on the server. Block types: p, h, tip, warn, list, table, time, cards; `12:34` style references become links to the Quran tab. Lesson pass = 4/5 (+10 XP once). Final exam = every lesson question, one try (table `academy_exams`), shown as e.g. 26/30 (87%); 75%+ gives +50 XP once, plus a certificate for Fiqh. Retakes: `academy_retakes`, approved/rejected in the admin page (`AdminRetakes.jsx`); approving deletes the old exam row. `Hifz.jsx` = Juz 'Amma (78–114) from quran.com, Alafasy audio fixed at 1.0x, 3-question test unlocked after listening, +15 XP once (`worker/academy.js`).
  - **Redesign layer**: `src/brand.js` holds the site name (`BRAND`, also change `index.html` and `public/manifest.webmanifest` when renaming). `src/components/PageHero.jsx` is the dark banner on each main page; `src/polish.css` (imported last in `main.jsx`) restyles the tabs; Home is `src/pages/Home.jsx` + `home.css`.
  - **Ayah and hadith of the day** (`src/daily/`): `daily.js` keeps only *references* (verse keys and Sahih al-Bukhari numbers) and fetches the words from quran.com (translation 20) and the hadith-api single-hadith files; picked by date, cached for the day in localStorage `deenhub_daily`. `share.js` draws a 1080x1350 PNG on a canvas and shares it (or downloads it). Shown on Home by `DailyCards.jsx`.
  - **Tools** (`src/tools/`, listed as `TOOLS` in `tabs.js`): `/calendar` (Hijri month grid from the browser's Umm al-Qura calendar in `hijri.js`, White Days, Mon/Thu, agreed special days and countdowns), `/qibla` (great-circle bearing in `geo.js`, live compass via DeviceOrientation), `/mosques` (OpenStreetMap Overpass API, no key; city-only locations are looked up with Nominatim).
  - **More tools** (also in `src/tools/`): `/reminders` = prayer notifications that arrive with the app closed (Web Push). `src/state/push.js` uploads the next 30 days of chosen prayer times (AlAdhan monthly calendar) and refreshes them once a day; `worker/push.js` stores `push_subs` and `push_times`, makes its own VAPID key pair on first use (table `app_secrets`, no secret to set up), and the cron trigger in `wrangler.jsonc` (every minute, `scheduled()` in `worker/index.js`) sends an empty push; `public/sw.js` then asks `/api/push/due` which prayer it was. iPhone needs the app added to the Home Screen first. `/ramadan` (suhoor/iftar countdown, 29/30-day tracker in localStorage `deenhub_ramadan_<hijri year>`, iftar and Laylat al-Qadr duas with sources, Bukhari 38 fetched live; Home shows a banner in Ramadan and 90 days before). `/khatm` (plan in pages of the 604-page Madinah mushaf; Juz 1 = pages 1–21, then 20 pages per juz; localStorage `deenhub_khatm`). `/zakat` (2.5% above nisab 85 g gold or 595 g silver; live prices from gold-api.com and open.er-api.com, typed by hand if those fail). `/names` (99 Names from the AlAdhan `asmaAlHusna` API, practice quiz, learned names in localStorage).
  - **Stories of the Prophets** (`/stories`, `src/stories/`): `prophets.js` = the 23-step journey in Ibn Kathir's order (each unlocks after the one before; only `live` ones are built), `adam.js` = Adam's 9 chapters, 57 scenes (every prophet should be this long: about 8–9 chapters, ~50 scenes, a quiz per chapter and a game in some) (our own short narration + verse keys / a Bukhari number, fetched live and shown as they are; no Isra'iliyyat), games and quizzes (also imported by the server). `Scenes.jsx` = animated SVG scenes (people only as faceless silhouettes, angels as light, Iblis as fire); on phones (`NARROW`) actors are pulled to the centre and the scene sits above the text. `Games.jsx` = memory match, "guard your heart" tap game, put-in-order, "gather the earth". The player has word-by-word narration, a slow camera drift, floating motes and an Auto button (remembered in localStorage `deenhub_story_auto`) that moves on by itself and waits at games and quizzes. A hadith scene always shows its reference, even if the text can't be loaded. `Stories.jsx` = journey map, story intro, full-screen player, and the Home "continue" card. Server: `worker/stories.js` (table `story_progress`; quiz needs all-but-one right; +20 XP per chapter once, +50 when the story is finished). To add a prophet: write `<id>.js` like `adam.js`, add it to `STORIES`, set `live: true`.
  - `src/pages/Admin.jsx` (`/admin`, admins only) is the base for future admin tools. It shows account numbers and the newest accounts.
  - `public/` holds files copied as they are: icons, `manifest.webmanifest`, `sw.js` (offline support).
  - `npm run build` builds everything into `dist/`. Never edit `dist/`.
- **Hosting**: Cloudflare Workers, serving `dist/` as static assets. The Worker is named `deenhub`. Unknown addresses load the app (`single-page-application` mode), which shows its own "page not found".
- **Database**: Cloudflare D1, named `deenhub-db`, connected as `DB` in `wrangler.jsonc`. A small Worker script, `worker/index.js`, handles `/api/*` and creates its tables if missing:
  - Accounts: `POST /api/signup`, `POST /api/login`, `POST /api/logout`, `GET /api/me`. Tables `users` (passwords stored only as salted PBKDF2-SHA256 hashes, 100,000 rounds, the Workers maximum) and `sessions` (only a SHA-256 of the session token is stored; the browser holds it in an HttpOnly cookie `dh_session` for 30 days).
  - The **first account ever created becomes the admin** (`role = 'admin'`). To make someone else admin for now, run in the D1 console: `UPDATE users SET role = 'admin' WHERE email = '...'`.
  - `GET /api/admin/stats` (admins only) feeds the admin page. `POST /api/admin/users` (admins only) lets an admin add an account (user or admin, password 6+ characters) from the admin page.
  - Old name-only sign-up, `POST/GET /api/names` (table `names`), is kept for old links; the app no longer uses it.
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
- Log in / sign up gave "Something went wrong" (500) on preview links only: previews don't inherit the main bindings, so `env.DB` was missing. Fixed by listing the D1 database again inside the `previews` block of `wrangler.jsonc`. Previews therefore use the same live database as production.
- Preview builds then failed with "The name in your wrangler.jsonc file (deenhub) must match the name of your Worker". That means the Cloudflare build connection points at an old copy of the Worker, not that the name is wrong. Fix: in Settings → Build, disconnect the Git repository and connect it again.
