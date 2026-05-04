# Qianyu Yang — Portfolio

A personal portfolio website built with Next.js, React, and Tailwind CSS. Code version of a previously Framer-built site.

**Live site:** https://qianyuyangportfolio.framer.website (original Framer version)

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19
- **Styling:** Tailwind CSS 4
- **Typography:** Inter (sans) + Playfair Display (serif), via `next/font`
- **Storage:** Local JSON file (`data/projects.json`) — no database needed
- **Language:** TypeScript

---

## Prerequisites

- Node.js 18 or higher
- npm (comes with Node.js)

That's it. No database setup required.

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/GIX-Luyao/personal-web-Qianyu3126.git
cd personal-web-Qianyu3126
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The page auto-reloads as you edit files.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the codebase |

---

## Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── projects/
│   │   │   ├── route.ts         # GET all / POST new project
│   │   │   └── [id]/route.ts    # GET / PUT / DELETE one project
│   │   └── init/route.ts        # Optional MongoDB init endpoint
│   ├── about/page.tsx           # About page
│   ├── projects/[id]/page.tsx   # Project detail page
│   ├── page.tsx                 # Home page (project grid)
│   ├── layout.tsx               # Root layout, fonts, metadata
│   └── globals.css              # Global styles, theme tokens
├── lib/
│   ├── filedb.ts                # Local JSON file storage (active)
│   ├── db.ts                    # MongoDB connection (optional)
│   └── models/Project.ts        # Mongoose model (optional)
├── data/
│   └── projects.json            # All project data lives here
├── public/
│   └── images/                  # Project cover images (01.png – 07.png)
└── package.json
```

---

## Pages

| Path | Description |
|------|-------------|
| `/` | Home — hero + 3-column project grid |
| `/projects/[id]` | Project detail — title, author, metadata sections |
| `/about` | About page |

---

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects` | List all projects |
| `GET` | `/api/projects/[id]` | Get one project (e.g. `01`) |
| `POST` | `/api/projects` | Create a project |
| `PUT` | `/api/projects/[id]` | Update a project |
| `DELETE` | `/api/projects/[id]` | Delete a project |

The API reads from and writes to `data/projects.json`.

---

## Updating Content

### Project metadata

Edit `data/projects.json` directly. Each project has:

```jsonc
{
  "id": "01",
  "title": "PROJECT NAME",            // ALL CAPS, used on home grid
  "displayTitle": "Project Name",     // Proper case, used on detail page
  "description": "Short blurb",
  "category": "Category | Subcategory",
  "year": "'23 - Present",
  "image": "/images/01.png",
  "details": {
    "TIMELINE": "...",
    "ADVISOR": "...",
    "CATEGORY": "...",
    "EXHIBITION": "..."               // Optional; any label is allowed
  }
}
```

The detail page renders every key inside `details` as a `| LABEL |` section, so you can add/remove labels freely.

### Project images

1. Drop a `.png` (or `.jpg`) into `public/images/`.
2. Reference it as `/images/your-file.png` in the project's `image` field.

### Editing pages

- **Home hero text:** `app/page.tsx`
- **About content:** `app/about/page.tsx`
- **Detail page layout:** `app/projects/[id]/page.tsx`
- **Site-wide colors / fonts:** `app/globals.css` and `app/layout.tsx`

The site uses CSS variables defined in `globals.css`:

- `--background` (default `#f5f3ef`)
- `--foreground` (default `#1a1a1a`)
- `--muted` (default `#8a8a85`)

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — accept the defaults and deploy.

No environment variables are required for the JSON-file setup.

### Other platforms

Any Node.js host (Render, Railway, Fly, self-hosted) works:

```bash
npm run build
npm run start
```

---

## Optional: MongoDB Backend

The repo also ships with a MongoDB-backed implementation if you outgrow the JSON file:

- `lib/db.ts` — Mongoose connection
- `lib/models/Project.ts` — Mongoose schema
- `app/api/init/route.ts` — POST to seed the database

To switch to MongoDB:

1. Set `MONGODB_URI` in `.env.local`.
2. Replace `filedb` imports in the API routes with the Mongoose `Project` model.
3. POST to `/api/init` once to seed initial data.

See [`SETUP.md`](./SETUP.md) for full database setup details.

---

## Troubleshooting

**Port 3000 is already in use**
Kill the stale process or run on another port: `npm run dev -- -p 3001`.

**Hydration warning about `ai-translate-*` attributes**
That's a browser extension (e.g., Lenovo AI Translate) injecting attributes into `<body>`. The `<body>` already has `suppressHydrationWarning` to silence it.

**Image not displaying**
- Confirm the file exists at `public/images/<file>.png`.
- The `image` field in `data/projects.json` should start with `/images/`.
- Hard-refresh the browser (`Ctrl + Shift + R`).

**API returns "Project not found"**
Make sure the `id` in the URL matches exactly (e.g., `01`, not `1`).

---

## License

MIT
