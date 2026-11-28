# Naveenkumar S. — Full-Stack Software Developer Portfolio

A high-contrast, responsive personal portfolio web application built for **Naveenkumar S.** in React, Vite, Tailwind CSS, Express, and Three.js.

## Architecture
- **Frontend:** React 19, Vite, Tailwind CSS, Framer Motion, Three.js 3D WebGL background and perspective tilt cards.
- **Backend / Server:** Express production server (`server.js`) serving static client builds, healthcheck endpoint (`/api/health`), and contact inquiry receiver (`/api/contact`).
- **Cloud Deployment Config:** `vercel.json` for one-click Vercel hosting, plus GitHub Actions CI workflow (`.github/workflows/deploy.yml`).
- **Official Resume:** [`public/resume.pdf`](public/resume.pdf) integrated for direct PDF downloads.

## Scripts

```powershell
# Install dependencies
npm install

# Start local client development server
npm run dev

# Build client production bundle
npm run build

# Start production Express server (serves dist on port 5000)
npm start
```

## Cloud Deployment (Vercel)
This repository is configured with `vercel.json` for instant deployment:
1. Go to [Vercel](https://vercel.com/new).
2. Import `https://github.com/Naveenkumar113/portfolio`.
3. Click **Deploy**.
