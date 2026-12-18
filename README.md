# AGROSPACE® website

React + Vite + Tailwind CSS v4. The UI and content come from the client's three AGROSPACE pages:
- 108 Integrated Life Sciences
- 54 Resource Categories & Ecosystem Partners
- 12 Resell Categories & Ecosystem Portals

## Run it

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the built dist/
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: 3R model, highlights, partner call-to-action |
| `/sciences` | 108 sciences: domain tabs, evidence filter, search, load more, detail drawer, Join a class (`?join=1`) |
| `/resources` | 54 resource categories: pillar tabs, source filter, search, card/table views, detail drawer, Source / Partner (`?source=1`) |
| `/resell` | 12 resell categories with portal tabs, detail drawer, Register / Partner per category |
| `/partners` | Ecosystem partners: type tabs, search, profile drawer, Register Partner (`?register=1`) |

## Data

Content is extracted from the client's HTML files into `src/data/client/*.json` (108 sciences, 54 resources, 12 resell categories, 9 pillars, 9 domains, 9 partner types, 9 partner profiles, 3 portals). `src/data/index.js` exposes them and builds the long descriptions and safety notes the same way the client pages do.

To refresh the data, re-run the extraction against the updated HTML files.

## Forms and backend

Forms validate on the client and submit through `submitForm` in `src/api/client.js`. This is a local mock, so nothing is sent to a server. Partner registrations are added to the list for the current session only. Set `VITE_API_BASE_URL` and replace `submitForm` when a backend exists.

## Structure

```
src/
  api/client.js          Mock submission layer
  components/
    forms/               RequestModal (generic request form)
    layout/              Header (glass nav, mobile drawer), Footer, Layout
    ui/                  common (Modal, Drawer, PillTabs, PageHero, EmptyState), Reveal
  context/ToastContext.jsx
  data/                  index.js (helpers), site.js (nav and copy), client/*.json (content)
  hooks/useScrollAnimations.js
  pages/                 Home, Sciences, Resources, Resell, Partners, NotFound
```

## Accessibility and motion

Drawers and modals close on Escape and restore focus. Forms use labels, `aria-invalid` and error text. Scroll reveals and the hero orbit respect `prefers-reduced-motion`.
