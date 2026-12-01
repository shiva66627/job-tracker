# JobTrack: Job Application Tracker

A clean, responsive dashboard for tracking job applications, built with **React** and **Vite**.
There is no backend, database or external API. Your data is saved in the browser's
**localStorage**, so it is still there after you refresh or reopen the page.

**Live demo:** <https://shiva66627.github.io/job-tracker/>

## Features

- **Add, edit and delete** applications with company, role, location, application date,
  job posting URL, notes and status
- **Statuses:** Applied, Assessment, Interview, Offer, Rejected (colour-coded badges)
- **Dashboard:** total applications, Applied / Interview / Offer counts, a status
  breakdown and the five most recent applications
- **Applications page:** search by company or role, filter by status, sort by date
  (newest or oldest first)
- Form validation (required fields, valid URL, no future dates)
- Confirmation dialog before deleting
- Helpful empty states (no data yet / no search results)
- Responsive layout: collapsible sidebar on tablets and phones, table rows become cards
  on small screens
- Accessible modals (Escape to close, focus trap, focus restored on close)
- Changes stay in sync across multiple open tabs

## Requirements

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (required by Vite)
- npm (comes with Node.js)

## Getting started

```bash
# 1. Go to the project folder
cd job-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the URL printed in the terminal (usually <http://localhost:5173>).

## Available scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the development server with hot reload      |
| `npm run build`   | Create an optimised production build in `dist/`   |
| `npm run preview` | Serve the production build locally                |
| `npm run lint`    | Lint the source code with oxlint                  |

## Deployment (GitHub Pages)

Every push to `main` is deployed to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs
dependencies, lints, builds and publishes the `dist/` folder.

GitHub Pages serves the site from `/<repo-name>/`, so the workflow builds with
`BASE_PATH=/<repo-name>/` (read by `vite.config.js`). Locally, the app is served from `/`.
Pages must be set to use GitHub Actions as its source
(**Settings → Pages → Build and deployment → Source: GitHub Actions**).

## Project structure

```
src/
├── main.jsx                 # React entry point
├── App.jsx / App.css        # App shell: sidebar, top bar, pages, modals
├── index.css                # Design tokens, base styles, buttons, inputs, cards
├── constants/
│   ├── statuses.js          # Application statuses
│   └── navigation.js        # Sidebar items and page titles
├── hooks/
│   ├── useLocalStorage.js   # State persisted to localStorage (+ cross-tab sync)
│   ├── useApplications.js   # Add / update / delete applications
│   └── useHashRoute.js      # Lightweight hash routing (#/dashboard, #/applications)
├── utils/
│   └── applications.js      # Filtering, sorting, counting, dates, URL validation
├── components/              # Reusable UI components (each with its own CSS)
│   ├── Sidebar, TopBar, StatCard, StatusBadge, StatusBreakdown
│   ├── ApplicationTable, ApplicationFilters, ApplicationForm, FormField
│   ├── Modal, ConfirmDialog, EmptyState
│   └── Icon                 # Inline SVG icons (no icon library)
└── pages/
    ├── DashboardPage.jsx
    └── ApplicationsPage.jsx
```

## Data storage

Applications are stored as JSON under the localStorage key
`job-tracker.applications.v1`. To reset the app, clear that key from your browser's
developer tools (Application → Local Storage), or clear the site data.

Because the data lives in your browser, it is specific to that browser and device, and
clearing your browser data removes it.
