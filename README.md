# AI-Based Legal Decision Support System

A web application that helps lawyers and clients analyze legal cases using
AI — predicting case duration, estimating delay risk, retrieving similar
past cases, and suggesting likely legal sections, charges, and punishment
based on historical case data.

## Project structure

```
AI-Based Legal Decision Support System/
├── Frontend/
│   ├── index.html               (placeholder)
│   ├── login.html                ✅ implemented
│   ├── register.html            (placeholder)
│   ├── client-dashboard.html    (placeholder)
│   ├── lawyer-dashboard.html    (placeholder)
│   ├── admin-dashboard.html     (placeholder)
│   ├── profile.html             (placeholder)
│   ├── settings.html            (placeholder)
│   ├── css/
│   │   ├── style.css             ✅ shared design tokens & components
│   │   ├── responsive.css        ✅ shared breakpoints
│   │   ├── dashboard.css        (placeholder)
│   │   └── animations.css        ✅ shared keyframes
│   ├── js/
│   │   ├── script.js             ✅ shared utilities (toasts, etc.)
│   │   ├── auth.js               ✅ login form logic
│   │   ├── validation.js         ✅ shared field validators
│   │   ├── api.js                ✅ mocked API layer
│   │   └── dashboard.js         (placeholder)
│   └── assets/
│       ├── images/, icons/, fonts/, illustrations/  (empty, kept via .gitkeep)
│
├── Backend/                      (placeholder — Node/Express, not started)
│   ├── server.js, package.json, .env
│   └── routes/, controllers/, middleware/, models/, services/, config/, uploads/, utils/
│
├── Database/                     (placeholder — not started)
│   ├── schema.sql, seed.sql
│   └── migrations/, backups/, ER_Diagram/
│
├── README.md
└── .gitignore
```

## Current status

Only the **Login page** is functionally complete (frontend-only, no backend
yet). Every other file in the tree exists as a placeholder — either an
empty HTML shell or a commented stub — so the folder structure is stable
and future work can drop into the right place without reorganizing
anything.

## Running the login page

No build step is required yet — it's static HTML/CSS/JS plus the Tailwind
CDN script and Google Fonts.

1. Open `Frontend/login.html` directly in a browser, **or**
2. Serve the `Frontend/` folder with any static server, e.g.:
   ```bash
   cd Frontend
   npx serve .
   ```

Sign-in is currently mocked in `js/api.js` (no real backend call yet) —
any syntactically valid email + a password of 6+ characters will succeed,
show a success state, and stop there (no dashboard redirect yet, since the
dashboard pages aren't built).

## Tech stack

- **Frontend:** semantic HTML5, Tailwind CSS (utility classes) + custom
  CSS in `Frontend/css/` for shared design tokens/components, vanilla JS
  (no framework yet).
- **Backend (planned):** Node.js + Express.
- **Database (planned):** SQL (schema/migrations under `Database/`).
- **AI/ML (planned):** case duration prediction, delay-risk estimation,
  similar-case retrieval (NLP embeddings), and section/charge suggestion —
  to be integrated via `Backend/services/` once the backend is built.

## Conventions to keep as the project grows

- Reuse `css/style.css`, `css/responsive.css`, and `css/animations.css`
  on every page rather than writing page-specific stylesheets. Only
  dashboard-specific rules belong in `css/dashboard.css`.
- Reuse `js/script.js`, `js/validation.js`, and `js/api.js` the same way.
  Add new API calls to `js/api.js` only.
- Keep the folder structure above unchanged — new backend logic goes into
  the existing `routes/ controllers/ models/ services/` folders, not new
  top-level folders.
