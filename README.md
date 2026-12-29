# nextjs-auth-practical

A practice project built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and ESLint. It includes reusable UI components, a typed API client, environment variable validation with Zod, and custom error, loading and 404 pages.

## Requirements

Node.js `20.19+`, `22.13+` or `24+` (includes npm).

## Setup

```bash
git clone https://github.com/prachi411/nextjs-auth-practical.git
cd nextjs-auth-practical
git checkout practical-01   # until the pull request is merged
npm install
cp .env.example .env.local
```

Then set the value in `.env.local`:

| Variable  | Description                                  |
| --------- | -------------------------------------------- |
| `API_URL` | Full base URL of the backend API (required). |

`npm run dev` and `npm run build` stop with an error if it is missing or not a valid URL. The home page does not call the backend, so the backend does not need to be running to view it.

## Run, build and lint

```bash
npm run dev     # development server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Folder structure

```text
docs/notes.md        # Server and Client Components
src/
├── app/             # routes, layout, error, loading and 404 pages
│   └── components/ui/   # Alert, Button, Counter, Input, Spinner
└── lib/             # code shared across the app
    ├── api/         # API client and ApiError
    └── env.ts       # environment variable validation
```
