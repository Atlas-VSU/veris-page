# veris-page Agent Guidelines

## Token & Context Hygiene (Read First)
- **Do NOT read `node_modules/next/dist/docs/`** for UI, styling, copy, or interaction edits. Only consult a specific doc there if you are changing Next.js 16 routing, caching, middleware/proxy, or server-action APIs and hit an actual version-specific error.
- **NEVER open or grep `graphify-out/graph.json`, `graphify-out/graph.html`, `package-lock.json`, `tsconfig.tsbuildinfo`, or `.next/`** — they are huge generated files that blow up context. If you need graph context, read `graphify-out/GRAPH_REPORT.md` or run `graphify query "<question>"`.
- **Stay scoped:** Read only the target feature folder (`src/features/<name>/`) and its route (`src/app/`). Do not scan unrelated features or sibling repos in `../`.
- **Skip full builds unless needed:** Prefer `npx tsc --noEmit` or `npm run lint` over `npm run build` for small UI/interaction edits.

## Stack & Layout
- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Base UI + shadcn, Supabase (`src/lib/supabase/config.ts`).
- Feature-Based Architecture (`ARCHITECTURE.md`):
  - `src/app/` — route pages and layouts only.
  - `src/features/` — `landing`, `services`, `pricing`, `about`, `faq`, `contact`, `bug-report`, `legal`, `shared`.
  - Cross-feature and `src/app/` imports must go through `@/features/<feature>` barrel exports (`index.ts`).
- Design tokens live in `DESIGN_TOKENS.md` (read only when changing colors, typography, or spacing).
