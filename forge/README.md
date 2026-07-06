# FORGE — Gym Equipment, Supplements & Coaching Website

A complete, multi-page front-end website. Pure HTML/CSS/JS — no build step,
no server, no dependencies to install.

## How to run it in VS Code

1. Unzip this folder and open it in VS Code (`File → Open Folder`).
2. Install the **"Live Server"** extension (by Ritwick Dey) from the Extensions tab, if you don't have it.
3. Right-click `index.html` in the file explorer → **"Open with Live Server"**.
4. Your browser opens the site at something like `http://127.0.0.1:5500`.

That's it — every page, filter, login, and booking flow works from there.

(You can also just double-click `index.html` to open it directly in a browser,
but a couple of things — like page-to-page navigation — work more reliably
through a local server, so Live Server is recommended.)

## Pages included

- `index.html` — homepage / hero / featured everything
- `equipment.html` + `equipment-detail.html` — machine catalog + full detail pages (how-to, what it trains, tips, paired supplements)
- `supplements.html` + `supplement-detail.html` — supplement catalog + full detail pages (dosage, benefits, tips)
- `articles.html` + `article-detail.html` — training/nutrition articles and papers
- `nutritionists.html` — bookable nutritionist profiles (bios, credentials, pricing)
- `login.html` / `signup.html` / `account.html` — full account system with a dashboard showing bookings & orders

## How the account system works

There's no real backend. Accounts, sessions, bookings, and orders are all
stored in your browser's `localStorage`, so:

- Signing up creates a real, working account you can log back into.
- Booking a nutritionist or ordering a supplement requires being logged in —
  if you're not, you're sent to login/signup and returned right back to
  finish the action.
- Everything shows up in **My Dashboard** after logging in.
- No real payments are processed anywhere — this is a front-end demo of the full flow.

## Customizing

- All catalog content (equipment, supplements, articles, nutritionists) lives in one place: `js/data.js`. Add, edit, or remove entries there and every page updates automatically.
- Design tokens (colors, fonts, spacing) are CSS variables at the top of `css/style.css`.
- Images are pulled live by keyword (e.g. "barbell,gym", "protein-powder,supplement") from loremflickr.com so each photo actually matches its item, plus pravatar.cc for nutritionist avatars. Swap in your own real photos any time by replacing the `img` URLs in `js/data.js` with local paths (e.g. `img/my-machine.jpg`).
