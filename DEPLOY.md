# Deploying RoadFirst to Hostinger

You've only bought the domain so far — you still need **hosting** (any Hostinger web hosting plan works; this is a plain static site, no Node server required on the server side).

## Option A — fastest (just the built files)
1. In this project run: `npm install` then `npm run build`
2. That creates a `dist/` folder — this is your entire website.
3. In Hostinger's **hPanel → File Manager**, open `public_html` for your domain and delete the default `index.html` if present.
4. Upload **everything inside `dist/`** (not the `dist` folder itself) into `public_html`.
5. Visit your domain — it's live. No database, no backend, nothing else to configure.

## Option B — via FTP
1. Get your FTP credentials from hPanel → Files → FTP Accounts.
2. Connect with FileZilla (or similar), and upload the contents of `dist/` into `/public_html`.

## Making changes later
Anytime you edit `src/`, just run `npm run build` again and re-upload the new `dist/` contents.

## About the phone number & address
Update the placeholder phone number and address in `src/App.jsx` inside the `Hero` component before going live — search for `+91 12345 67890` and `Prestige Tower`.

## If you later want a real contact form
Since there's no backend running on shared Hostinger hosting by default, the simplest path is a form service like Web3Forms or Formspree (free tiers available) — they email you submissions without you needing to host Express/MongoDB yourself. If you later upgrade to a Hostinger VPS, a full Express + MongoDB backend becomes possible and I can scaffold that too.
