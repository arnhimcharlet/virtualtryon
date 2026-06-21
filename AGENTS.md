# AGENTS.md

## Project
Image-to-image generation SPA. Upload two images (person + clothing), POST to n8n webhook, display returned binary image.

## Tech Stack
- Next.js 16 (App Router, fully client-side `"use client"`)
- React 19, TypeScript 5
- Tailwind CSS v4 (`@import "tailwindcss"` in CSS, no `tailwind.config.ts`; configure via `@theme` directive)
- Fetch API (no Axios)
- React Hooks only (useState, useEffect, useCallback, useRef)

## Directories & Entrypoints
- `src/app/page.tsx` — SPA entrypoint, all state lives here
- `src/components/` — Client Components (`"use client"` required for hooks/DOM events)
- `src/app/layout.tsx` — root layout with Geist font

## Commands
```sh
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build (includes TypeScript checking)
npm run start    # Start production server
npm run lint     # Run ESLint (flat config, eslint.config.mjs)
```
Verify order: `npm run lint` → `npm run build`

## No tests, no CI
No test framework installed. No `.github/` workflows.

## Path alias
`@/*` → `./src/*` (configured in tsconfig.json)

## API Contract
- **Endpoint:** `POST https://arnhimcharlet.app.n8n.cloud/webhook/8983f3a1-f8e3-4254-bb78-98d661ca5002`
- **Body:** `FormData` with keys `image1` and `image2` (binary files)
- **Headers:** Do NOT set `Content-Type` — browser sets `multipart/form-data` with boundary
- **Response:** Expected raw binary → `response.blob()` → `URL.createObjectURL(blob)`
- **Known prod issue:** Server currently returns `Content-Type: application/json` with empty body. This is an n8n workflow config problem (the "Respond to Webhook" node needs to return the binary image), not a frontend bug.
- **Timeout:** 90s via `AbortController`
- **Accepted formats:** `.jpg`, `.jpeg`, `.png`, `.webp`

## Error Handling Chain (order matters)
1. `AbortError` → timeout message
2. `TypeError` → offline/unreachable message
3. Generic `Error` → `err.message`
Non-image content-type responses are read as text and parsed for `message`/`error` fields before falling back to raw text.

## Object URL Lifecycle
Object URLs are manually managed. On every preview or result change, the previous URL is revoked via functional updater pattern:
```ts
setPreview1((prev) => {
  if (prev) URL.revokeObjectURL(prev);
  return URL.createObjectURL(newFile);
});
```
The `useEffect` return in `page.tsx` revokes all three URLs on unmount.

## Image Display
Blob URLs cannot use `next/image`. Always use `<img>` with `eslint-disable-next-line @next/next/no-img-element`.

## Design Tokens
- Background: `#FFFFFF`, text: `#000000`, muted: `#F5F5F5`
- Black pill buttons (`rounded-full`), white cards, generous whitespace
- Upload zones: dashed border, `rounded-[24px]`
- Max width: `max-w-6xl`, centered
