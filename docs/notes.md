# Server and Client Components

## Server Component: `src/app/page.tsx`

Components in the App Router are Server Components by default. `page.tsx` has no `"use client"` line. It renders on the server (for this page, at build time), and its own code is not sent to the browser. It can read server-only values such as `API_URL`, but it cannot use state or event handlers like `onClick`.

## Client Component: `src/app/components/ui/Counter.tsx`

`Counter.tsx` starts with `"use client"`. It is pre-rendered on the server, then its JavaScript runs in the browser so it can respond to clicks. It needs this because it uses `useState` and `onClick`.

## How they work together

The home page (server) renders `<Counter />` (client). Only the interactive part needs browser JavaScript, so `"use client"` is placed on the small component and not on the whole page.
