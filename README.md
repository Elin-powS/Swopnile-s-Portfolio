# Aciful Islam Khan — Personal Portfolio

A responsive, single-page personal portfolio built with **Next.js 15** and **React 19**, with a built-in **admin panel** for editing every section from the browser. It presents my professional background, company and personal projects, research publications, certificates and experience in a clean, interactive interface with dark / light mode.

**Live site:** [swopnile-s-portfolio.vercel.app](https://swopnile-s-portfolio.vercel.app/)

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Admin Panel](#admin-panel)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Content Data Model](#content-data-model)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Deployment on Vercel](#deployment-on-vercel)
- [Security](#security)
- [Free-Tier Limits](#free-tier-limits)
- [Customization Without the Admin](#customization-without-the-admin)
- [Design System](#design-system)
- [Accessibility and Responsiveness](#accessibility-and-responsiveness)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [License](#license)
- [Contact](#contact)

---

## Overview

The public site is a **single page, statically rendered** for speed. Its content comes from two places:

1. **A Neon Postgres database** (free tier), edited through the admin panel at **`/admin`**. Each section is stored as one JSON document.
2. **Defaults in [`assets/assets.js`](assets/assets.js)**, used for any section that has never been saved from the admin, or when no database is configured.

When you save a section in the admin, the page is regenerated within seconds (Next.js on-demand revalidation), so changes go live without a redeploy. Images, videos and PDFs uploaded from the admin are stored in **Vercel Blob** (free tier).

Components only render data passed to them, so adding a project, publication, certificate or job never requires editing component code.

External services:

| Service | Used for | Cost |
| --- | --- | --- |
| [Neon](https://neon.tech) Postgres | Site content and admin settings | Free plan |
| [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) | Uploaded images, videos, PDFs | Free on the Hobby plan |
| [Web3Forms](https://web3forms.com) | Delivers contact-form messages by email | Free plan |

---

## Tech Stack

| Layer          | Technology                                                        |
| -------------- | ----------------------------------------------------------------- |
| Framework      | Next.js 15 (App Router, Turbopack in dev, ISR + on-demand revalidation) |
| UI library     | React 19                                                          |
| Styling        | Tailwind CSS v4 (tokens defined in `app/globals.css`)             |
| Animations     | `motion` (`motion/react`, Framer Motion successor)                |
| Carousel       | Swiper.js (certificates)                                          |
| PDF            | Embedded viewer for certificates                                  |
| Database       | Neon serverless Postgres (`@neondatabase/serverless`)             |
| File storage   | Vercel Blob (`@vercel/blob`, direct browser uploads)              |
| Auth           | Password login, PBKDF2-SHA256 hashing, HMAC-signed session cookie (Web Crypto, no auth library) |
| Fonts          | Ovo and Outfit via `next/font/google`                             |
| Contact form   | Web3Forms API                                                     |
| Linting        | ESLint 9 with `eslint-config-next`                                |
| Deployment     | Vercel (Hobby plan)                                               |

---

## Features

### Public sections

| Section          | What it does |
| ---------------- | ------------ |
| **Home**         | Animated introduction with profile photo, name, headline and intro, plus buttons for contact and resume download. |
| **About**        | Personal summary with a "Read more" toggle that collapses the text to the height of the photo, three info cards (education, languages and tools, current role) and a tools grid. |
| **Education**    | Degree and school cards with years. |
| **Projects**     | Two tabs: **Company Projects** (shown first; work at Markopolo AI, SOFOF TECH and Transforms AI) and **Personal Projects**. Each card has an auto-sliding screenshot carousel (or the company logo when there are no screenshots), category badge, company and period, tech tags, a configurable link button (GitHub, Google Play, …), a demo-video pop-up and a full-screen image viewer. "See More / See Less" paging per tab. |
| **Publications** | Research papers with status badges (Published / Accepted / Under Review / Preprint), expandable abstracts, tags, paper links (DOI / arXiv) and paging. |
| **Achievements** | Swiper carousel of certificates with a pop-up that previews the certificate PDF. |
| **Experiences**  | 3D card carousel with auto-advance, arrow navigation and dots. Clicking a card opens a detailed pop-up with the role summary, projects worked on, a pipeline, a timeline and the tech stack. |
| **Contact**      | Working contact form (Web3Forms) with sending, success and error states. |
| **Footer**       | Email and social links, copyright and quick links (LinkedIn, GitHub, LeetCode, Codeforces, Kaggle). |

### Interaction details

- **Dark / light mode** toggle. The first visit follows the operating system preference; the choice is remembered in `localStorage`.
- **Project image viewer**: navigate with the on-screen arrows, the dots, the keyboard (`←` `→`), or by dragging the image. `Esc` closes it.
- **Demo video pop-up** for YouTube links or `.mp4` files (the video loads only when opened). The Magpie app demo includes a narrated voice-over.
- **Certificate pop-up** with an embedded PDF preview.
- All pop-ups close with `Esc`, a click on the backdrop, or the close button, and lock page scrolling while open.
- Scroll-triggered entrance animations (`whileInView`) and hover effects on cards and buttons.

---

## Admin Panel

Open **`/admin`** on the live site (or `http://localhost:3000/admin` locally) and sign in with the admin password.

### What you can edit

| Admin section       | Controls on the site |
| ------------------- | -------------------- |
| Header              | Name, headline, intro paragraph, profile photo, resume PDF |
| About               | Photo and the About paragraphs |
| About cards         | The three info cards (title, text, light/dark icons) |
| Tools               | Tool icons in About |
| Education           | Institution, degree, years, logo |
| Company projects    | Company project cards |
| Personal projects   | Personal project cards |
| Publications        | Papers: title, status, venue, year, pages, link, abstract, tags |
| Achievements        | Certificates: text, PDF, icons |
| Experience          | Carousel cards and the full detail pop-up (projects, pipeline, timeline, tech stack) |
| Section intros      | The intro paragraph under each section heading |
| Footer              | Email, social links, footer links, copyright |
| 🔒 Password         | Change the admin password |
| 🗄️ Database         | Move all content into the database and all files into Vercel Blob |

### How editing works

- **Lists** (projects, publications, …): **+ Add new** inserts an entry at the top (so it appears first on the site). Each entry can be expanded to edit, moved up or down, or deleted (with confirmation).
- **Uploads**: every image, video and PDF field accepts either a pasted URL or an **Upload** button. Screenshot galleries support multiple uploads and reordering. Files go straight from the browser to Vercel Blob (up to 200 MB each; PNG, JPEG, WebP, GIF, SVG, MP4, WebM, PDF).
- **Lists of short text** (tech tags, bullet points) are edited one per line.
- **Save changes** saves one section at a time. Empty fields are removed automatically, and required fields are checked. An amber dot marks sections with unsaved edits, and the browser warns before leaving with unsaved changes.
- **🗄️ Database → Move everything to the database** copies every section into Neon and uploads every image, PDF and video the site uses to Vercel Blob (under `site/`), so the live site loads all content from the database instead of `assets/assets.js`. It is safe to run again; it overwrites the same rows and files.
- **Reset to default** discards the saved copy of a section and returns it to the version in `assets/assets.js`.
- Banners at the top of the admin say when the database or Blob storage is not connected.

### Password and recovery

- The password is never stored in plain text. Only a salted **PBKDF2-SHA256** hash (210,000 iterations) is stored, in the format `pbkdf2-sha256:<iterations>:<salt>:<hash>`.
- **Change password**: 🔒 Password in the admin menu (requires the current password; minimum 8 characters). The new hash is saved in the database and takes priority over the `ADMIN_PASSWORD_HASH` environment variable.
- **Forgot password**: on the sign-in page, click **Forgot password?**, enter the secret `ADMIN_RESET_CODE` and a new password.
- **Generate a hash** for a new `ADMIN_PASSWORD_HASH` value:

  ```bash
  npm run admin:hash -- "your new password"
  ```

---

## Architecture

```
Browser ──▶ app/page.js (server component, static + ISR)
              │  getContent()  ← lib/content/store.js
              │      ├─ Neon Postgres: table site_content (one JSON doc per section)
              │      └─ fallback: defaults from assets/assets.js (lib/content/defaults.js)
              ▼
           Components/HomeClient.jsx (client: theme state) ──▶ section components (props only)

Admin ──▶ /admin (client UI, schema-driven forms from lib/content/schema.js)
           ├─ POST/DELETE /api/admin/login         sign in / sign out (session cookie)
           ├─ GET/PUT/DELETE /api/admin/content    read, save, reset a section → revalidatePath("/")
           ├─ POST /api/admin/upload               issues Vercel Blob upload tokens
           ├─ POST /api/admin/password             change password (signed in)
           └─ POST /api/admin/password/reset       forgot password (reset code)
middleware.js guards /admin/* and /api/admin/* (except the login and reset endpoints).
```

- **Rendering**: the home page is statically generated and revalidated every 5 minutes, and immediately after each admin save.
- **Storage fallbacks**: with no `DATABASE_URL`, local development saves to `data/content.local.json` and uploads to `public/uploads/` (both git-ignored); a production deployment without a database shows the `assets.js` defaults in read-only mode.
- **Database tables** (`site_content`, `admin_settings`) are created automatically on first use.

---

## Project Structure

```
/
├── app/
│   ├── layout.js                    # Root layout: fonts, metadata, body classes
│   ├── page.js                      # Server component: loads content, renders HomeClient
│   ├── globals.css                  # Tailwind import, theme tokens, Swiper overrides
│   ├── admin/
│   │   ├── layout.js                # Admin shell (noindex)
│   │   ├── page.js                  # Admin dashboard
│   │   └── login/page.js            # Sign in + forgot password
│   └── api/admin/
│       ├── login/route.js           # Sign in / sign out
│       ├── content/route.js         # Read / save / reset sections
│       ├── upload/route.js          # Vercel Blob upload tokens (or local uploads in dev)
│       └── password/                # Change password, reset with code
├── Components/
│   ├── HomeClient.jsx               # Client wrapper: theme state, passes content to sections
│   ├── Navbar.jsx                   # Fixed nav, mobile drawer, theme toggle
│   ├── Header.jsx                   # Home / hero (#home)
│   ├── About.jsx                    # About + info cards + tools (#about)
│   ├── Education.jsx                # (#education)
│   ├── Projects.jsx                 # Company / Personal tabs (#projects)
│   ├── Project_Image_Modal.jsx      # Full-screen image viewer
│   ├── Project_Demo_Video_Modal.jsx # Demo video pop-up
│   ├── Publications.jsx             # (#publications)
│   ├── Achievements.jsx             # Certificate carousel (#achievements)
│   ├── Pop_Up.jsx                   # Certificate PDF pop-up
│   ├── Experiences.jsx              # 3D experience carousel (#experiences)
│   ├── Experience_Detail_Modal.jsx  # Experience details pop-up
│   ├── Contact.jsx                  # Contact form (#contact)
│   ├── Footer.jsx
│   ├── useModalA11y.js              # Shared hook: Esc to close + scroll lock
│   └── admin/
│       ├── FieldEditor.jsx          # Generic form fields, list editor, uploads
│       └── PasswordPanel.jsx        # Change-password form
├── lib/
│   ├── auth.js                      # Session cookie signing / verification
│   ├── password.js                  # PBKDF2 hashing and verification
│   ├── adminPassword.js             # Active password hash, change, reset code
│   ├── uploads.js                   # Upload mode, allowed types, size limit
│   └── content/
│       ├── schema.js                # Section and field definitions (drives the admin)
│       ├── defaults.js              # Default content from assets.js
│       └── store.js                 # Neon / local-file storage
├── scripts/hash-password.mjs        # npm run admin:hash
├── middleware.js                    # Protects /admin and /api/admin
├── assets/assets.js                 # Default content + UI icons
├── public/
│   ├── content/                     # Logos, icons and photos referenced by content
│   ├── Magpie/                      # Magpie app screenshots and narrated demo video
│   └── …                            # CV, certificate PDFs, other project screenshots
├── next.config.mjs                  # Blob image domains, optional distDir
└── package.json
```

> The components folder is named `Components` (capital C) and imported as `@/Components/...`. Keep the casing exact so builds work on case-sensitive systems such as Vercel.

### Page anchors

The navigation depends on these section ids. Keep them unchanged:

`#home` `#about` `#education` `#projects` `#publications` `#achievements` `#experiences` `#contact`

---

## Content Data Model

Each section's shape is defined once in [`lib/content/schema.js`](lib/content/schema.js); the admin forms and the save validation are generated from it. The defaults live in [`assets/assets.js`](assets/assets.js):

| Section key         | Default export in `assets.js` |
| ------------------- | ----------------------------- |
| `header`            | `headerData`                  |
| `about`             | `aboutData`                   |
| `infoCards`         | `infoList`                    |
| `tools`             | `toolsData`                   |
| `education`         | `educationData`               |
| `companyProjects`   | `companyProjectsData`         |
| `personalProjects`  | `workData`                    |
| `publications`      | `publicationsData`            |
| `achievements`      | `achievementsData`            |
| `experiences`       | `experienceData`              |
| `sectionText`       | `sectionText`                 |
| `footer`            | `footerData`                  |

Images in content are plain URL strings: either a path under `public/` (for example `/content/Markopolo.jpg`) or a Vercel Blob URL from an upload.

### Project

```js
{
  title: "Magpie: Voice Notes for Asia",
  company: "Markopolo AI",            // company projects only
  period: "2026",
  category: "Mobile / AI",            // badge
  description: "…",
  tech: ["Android", "Speech-to-Text"],
  images: ["/Magpie/01_Magpie_Home.png"],   // slider; empty → logo is shown
  logo: "/content/Magpie.png",
  demo: "/Magpie/Magpie_Demo.mp4",    // .mp4 or YouTube link
  link: "https://play.google.com/…",
  linkLabel: "Google Play"            // button text, default "GitHub"
}
```

### Experience

```js
{
  icon: "/content/Markopolo.jpg",
  title: "Markopolo AI",
  description: "Forward Deployed Engineer.\nOctober 2026 – Present", // "\n" splits lines
  detail: {                           // optional: enables the pop-up
    role, period, location, summary,
    projects: [{ name, description, points: [], tech: [] }],
    pipeline: ["Step 1", "Step 2"],
    timeline: [{ date, title, detail }],
    techStack: []
  }
}
```

### Publication

```js
{
  title, publisher, issueDate, volume, pages,
  doi: "https://arxiv.org/abs/…",     // any paper link
  abstract,
  tags: ["Agentic AI"],
  status: "Published" // | "Accepted" | "Under Review" | "Preprint"
}
```

### Certificate

```js
{ icon, iconDark, backgroundImage: "/certificate.pdf", title, description, more_description, skills_gained }
```

---

## Getting Started

### Prerequisites

- Node.js 18.18 or newer (Node 20+ recommended)
- npm

### Installation

```bash
git clone https://github.com/Elin-powS/Swopnile-s-Portfolio.git
cd Swopnile-s-Portfolio
npm install
```

### Run locally

1. Create a `.env` file (see [Environment Variables](#environment-variables)). At minimum, set the three `ADMIN_*` values to use the admin panel.
2. Start the dev server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) for the site and [http://localhost:3000/admin](http://localhost:3000/admin) for the admin.

Without a `DATABASE_URL`, local admin edits are saved to `data/content.local.json` and uploads to `public/uploads/`. Both are git-ignored and never affect the live site.

### Production build

```bash
npm run build
npm start
```

---

## Environment Variables

All `.env*` files are git-ignored. Never commit secrets.

| Variable | Required | Where it comes from | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | For the contact form | [web3forms.com](https://web3forms.com) | Contact-form delivery (visible in the browser; restrict it to your domain in Web3Forms) |
| `ADMIN_PASSWORD_HASH` | For the admin | `npm run admin:hash -- "password"` | Initial admin password (hash only) |
| `ADMIN_SESSION_SECRET` | Recommended | Any long random string | Signs the admin session cookie (falls back to the password hash) |
| `ADMIN_RESET_CODE` | For password recovery | Any secret string you choose | Enables **Forgot password?** |
| `DATABASE_URL` | For saving content | Added automatically by the Vercel ↔ Neon integration | Neon Postgres connection (`POSTGRES_URL` also works) |
| `BLOB_READ_WRITE_TOKEN` | For uploads | Added automatically when the Blob store is connected | Vercel Blob uploads |

Generate random secrets with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

---

## Scripts

| Command                              | Description                                   |
| ------------------------------------ | --------------------------------------------- |
| `npm run dev`                        | Start the dev server (Turbopack)              |
| `npm run build`                      | Create an optimized production build          |
| `npm start`                          | Serve the production build                    |
| `npm run lint`                       | Run ESLint                                    |
| `npm run admin:hash -- "password"`   | Print a PBKDF2 hash for `ADMIN_PASSWORD_HASH` |

---

## Deployment on Vercel

The project deploys from GitHub to Vercel; every push to `master` rebuilds production, and other branches get preview deployments.

One-time setup (all free):

1. **Storage → Create Database → Neon → Free plan**, connected to the project (adds `DATABASE_URL`).
2. **Storage → Create → Blob**, **Public** access, with **"Add a read-write token env var"** ticked, connected to the project (adds `BLOB_READ_WRITE_TOKEN`).
3. **Settings → Environment Variables**: add `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`, `ADMIN_RESET_CODE` and `NEXT_PUBLIC_WEB3FORMS_KEY` for Production and Preview.
4. Redeploy, then open `https://<your-site>/admin`.

> The database is connected to Production and Preview only, so local development keeps using the local file and cannot change the live site by accident. To work against the live database locally, copy `DATABASE_URL` from the Neon store's Quickstart into your local `.env` (edits will then go live).

---

## Security

- `/admin/*` and `/api/admin/*` are protected by `middleware.js`, and every admin API route checks the session again.
- Session cookie: `httpOnly`, `SameSite=Strict`, `Secure` in production, 7-day expiry, HMAC-SHA256 signed.
- Passwords are stored only as salted PBKDF2-SHA256 hashes; comparisons are constant-time; failed sign-ins and reset attempts are delayed to slow guessing.
- Uploads are restricted by file type and size, and only signed-in admins can obtain upload tokens.
- Saved sections are validated against the schema (known section keys, correct shape, 1 MB limit).
- Admin pages are marked `noindex`.

---

## Free-Tier Limits

Everything runs on free plans; on the Vercel Hobby plan, services pause at their limits instead of charging.

| Service | Free allowance (at the time of setup) |
| --- | --- |
| Vercel Hobby | 100 GB data transfer / month, 1M CDN requests / month |
| Neon Free | 1 GB storage, 100 compute-hours / month per project |
| Vercel Blob (Hobby) | 1 GB storage, 10 GB data transfer / month |

Replaced or deleted uploads are not removed from Blob storage automatically; delete unused files from **Storage → Blob → Manage Blobs** if you approach the limit.

---

## Customization Without the Admin

The admin covers all content. For code-level changes:

1. **Defaults**: edit `assets/assets.js` (used when a section has never been saved, or after **Reset to default**).
2. **New fields**: add them to `lib/content/schema.js` so the admin can edit them, then render them in the component.
3. **Metadata**: page title and description in `app/layout.js`.
4. **Static files**: put them in `public/` and reference them by path.

---

## Design System

Tokens are defined in `app/globals.css` with Tailwind v4 `@theme`:

| Token          | Value     | Use                         |
| -------------- | --------- | --------------------------- |
| `lightHover`   | `#efdaf7` | Light hover / chip color    |
| `darkHover`    | `#8a50b5` | Dark hover / accent         |
| `darkTheme`    | `#11001f` | Dark-mode page background   |
| `font-Ovo`     | Ovo       | Headings and body text      |
| `font-Outfit`  | Outfit    | Navigation and UI text      |

Dark mode is class-based (`html.dark`) through `@custom-variant dark`. Every public component ships `dark:` variants.

---

## Accessibility and Responsiveness

- Layout works from 360px phones to large desktops without horizontal scrolling.
- The full navigation bar shows from 1280px; smaller screens use a slide-in menu.
- Icon-only buttons have accessible labels; pop-ups use `role="dialog"`, close with `Esc`, and lock background scroll.
- Content images have alt text; the contact form and admin report status through live regions.
- Project tabs use `role="tablist"` / `role="tab"` with `aria-selected`.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Dev server shows errors after a production build | Stop `npm run dev`, delete the `.next` folder, start it again. To build while the dev server runs, use `NEXT_DIST_DIR=.next-verify npm run build`. |
| "Admin is not set up" on sign-in | `ADMIN_PASSWORD_HASH` is missing in the environment. |
| Admin says changes cannot be saved | No `DATABASE_URL` in that environment; connect the Neon store. |
| Uploads are off | No `BLOB_READ_WRITE_TOKEN`; connect the Blob store with a read-write token. |
| Hash in `.env` stops working | The hash format uses `:` separators on purpose; Next.js expands `$` in `.env` files. Regenerate with `npm run admin:hash`. |

---

## Roadmap

- [x] Admin panel for all sections, with uploads and password management
- [x] Company / personal project tabs
- [ ] Real demo videos for every project (placeholders are used for some)
- [ ] Automatic cleanup of unused Blob files
- [ ] AI chatbot integration (in progress)
- [ ] SEO improvements and Open Graph metadata
- [ ] Automated tests and CI (lint and build)
- [ ] Spam protection for the contact form

---

## License

This project is open-source under the **MIT License**. See [LICENSE](LICENSE).

Personal content (photos, CV, certificates, text) belongs to its owner and should be replaced if you reuse the template.

---

## Contact

**Aciful Islam Khan**

[LinkedIn](https://www.linkedin.com/in/aciful-islam-khan/) · [GitHub](https://github.com/Elin-powS) · [Kaggle](https://www.kaggle.com/acifulsopnil) · sopnil493@gmail.com
