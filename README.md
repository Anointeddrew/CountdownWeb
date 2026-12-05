# Countdown – website

A small React (Vite) site with two static pages:

- `/` – landing page with a live countdown demo
- `/privacy/` – privacy policy (use this URL in Google Play / App Store)

## Edit your details
Open `src/config.js` and set your developer name, contact email and store links.
Leave a store link empty to show a "Coming soon" button.

## Run locally
1. npm install
2. npm run dev

## Build
npm run build

Upload the contents of the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages,
GitHub Pages, Firebase Hosting). Links are relative, so it also works from a sub-folder.
No server rewrite rules are needed – `/privacy/` is a real page.
