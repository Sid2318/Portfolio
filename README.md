# Portfolio — Siddhi Mohol

Personal portfolio website, split into a **React (webpack)** frontend and a
**Node.js + Express** backend.

> Migrated from a single Next.js app to a decoupled frontend/backend structure.
> The UI, styling (Tailwind CSS v4) and content are unchanged.

## Live site

**https://siddhi-mohol.onrender.com/**

## Role variants (paths)

The site renders in two role variants, selected with the `?role=` query
parameter. The same components (Hero, About, Skills, Projects, Contact, Résumé)
are reused — only the content changes per role (see `frontend/src/content/roles.js`).

| Role               | Path         | Live link                                                                    |
| ------------------ | ------------ | ---------------------------------------------------------------------------- |
| Full-Stack Web Dev | `/?role=web` | [siddhi-mohol.onrender.com/?role=web](https://siddhi-mohol.onrender.com/?role=web) |
| AI Engineer        | `/?role=ai`  | [siddhi-mohol.onrender.com/?role=ai](https://siddhi-mohol.onrender.com/?role=ai)   |

On the local dev server the same paths apply:

```
http://localhost:5173/?role=web   # Full-Stack Web Developer view
http://localhost:5173/?role=ai    # AI Engineer view
```

A bare or invalid `?role=` value silently falls back to `web`
(`DEFAULT_ROLE`) — the default Full-Stack Web Developer view.

## Structure

```
portfolio/
├── frontend/              # React single-page app (JSX), bundled with webpack
│   ├── public/            # static assets (images, resume PDF, video)
│   ├── src/
│   │   ├── components/    # Navbar, Hero, About, Skills, Projects, Contact, LightRays, ScrollStack
│   │   ├── App.jsx        # page composition
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Tailwind v4 + theme tokens
│   ├── index.html         # HTML template (webpack injects the bundle)
│   ├── webpack.config.js
│   ├── postcss.config.js  # Tailwind v4 via @tailwindcss/postcss
│   └── .babelrc           # @babel/preset-env + preset-react
│
└── backend/               # Node.js + Express API (ES modules)
    └── src/
        ├── config/        # mailer.js — Nodemailer (Gmail SMTP) transporter
        ├── controllers/   # contact.controller.js — request handling + validation
        ├── routes/        # contact.routes.js — route definitions
        ├── app.js         # Express app (CORS, JSON, routes)
        └── index.js       # server bootstrap
```

## Quick start — run both together

From the repo root, install everything once, then start the frontend and
backend with a single command:

```bash
npm run install:all   # installs root + frontend + backend deps
npm run dev           # runs BOTH: frontend (5173) + backend (5000)
```

`npm run dev` uses [`concurrently`](https://www.npmjs.com/package/concurrently)
to start both dev servers in one terminal (labelled `frontend`/`backend`).
Press `Ctrl+C` once to stop both.

Other root scripts:

```bash
npm run build    # production build of the frontend -> frontend/dist/
npm run start    # start the backend in production mode
```

## Frontend (run on its own)

```bash
cd frontend
npm install
npm run dev        # webpack-dev-server at http://localhost:5173
npm run build      # production build -> dist/ (static files)
```

Tech: React 19, webpack 5 (+ babel), Tailwind CSS v4 (via PostCSS), ogl
(WebGL light rays), lenis (smooth scroll), react-icons.

> **Why webpack and not Vite?** Vite depends on esbuild's native `.exe`, which
> was being blocked on the dev machine (`spawnSync … UNKNOWN`). Webpack is a
> pure-JavaScript toolchain with no native binary to spawn, so it installs and
> runs anywhere. The app code, styling and UI are identical either way.

## Backend

```bash
cd backend
npm install
cp .env.example .env   # then fill in your Gmail credentials
npm run dev            # http://localhost:5000 (auto-reload)
npm start              # production
```

### API

| Method | Endpoint       | Body                          | Description                       |
| ------ | -------------- | ----------------------------- | --------------------------------- |
| GET    | `/`            | —                             | Health check                      |
| POST   | `/api/contact` | `{ name, email, message }`    | Sends a contact email via Gmail   |

### Environment variables (`backend/.env`)

| Variable         | Description                                               |
| ---------------- | -------------------------------------------------------- |
| `PORT`           | Server port (default `5000`)                             |
| `CORS_ORIGIN`    | Allowed frontend origin(s), comma-separated              |
| `EMAIL_USER`     | Gmail address used to send                               |
| `EMAIL_PASSWORD` | Gmail **App Password** (not your account password)       |
| `EMAIL_RECIPIENT`| Where submissions are delivered (defaults to `EMAIL_USER`) |

> The contact form UI is currently informational only; the `POST /api/contact`
> endpoint is ready to be wired up to a form whenever you add one.
