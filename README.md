# VERIS website

VERIS (`veris-page`) is the public marketing and informational website for VERIS, a software suite for campus student organizations and student councils. The site explains the VERIS products (CORAL, USSC Connect, VERIS Student Portal, and E-Passport), publishes subscription tiers and FAQs, accepts demo requests, and links to the [VERIS Helpdesk](https://veris-helpdesk.fc-ssc.online/) for issue reports.

This guide is for developers setting up the project locally. For architecture conventions and design tokens, see [ARCHITECTURE.md](ARCHITECTURE.md) and [DESIGN_TOKENS.md](DESIGN_TOKENS.md).

## Tech stack

The following table lists the main technologies in this repository:

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling and UI | Tailwind CSS 4, Base UI, Lucide React, Hugeicons |
| Data and backend | Supabase (`@supabase/supabase-js`) and Supabase Edge Functions |

## Before you begin

Make sure you have the following before you start:

- Node.js 20 or later and npm.
- A Supabase project URL and public anonymous key (request them from a project maintainer if you don't have access).

## Set up and run locally

1. Clone the repository and open the project directory:

   ```bash
   git clone REPOSITORY_URL
   cd veris-page
   ```

   Replace `REPOSITORY_URL` with the Git URL for this repository.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the repository root and add your Supabase credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=SUPABASE_PROJECT_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY=SUPABASE_ANON_KEY
   ```

   Replace `SUPABASE_PROJECT_URL` with your Supabase project URL and `SUPABASE_ANON_KEY` with its public anonymous key.

4. Start the local development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser and confirm that the homepage loads without errors.

## Verify changes

Run these checks before opening a pull request.

- To run ESLint:

  ```bash
  npm run lint
  ```

- To run TypeScript type checking:

  ```bash
  npx tsc --noEmit
  ```

- To run the unit tests:

  ```bash
  node --test src/features/pricing/services/pricingContent.test.mjs supabase/functions/_shared/escapeHtml.test.mjs
  ```

- To run a production build:

  ```bash
  npm run build
  ```

## Project layout

The codebase groups code by domain under `src/features/` instead of by technical layer:

```text
src/
├── app/            # Next.js App Router pages (/, /services, /pricing, /about, /faq, /contact, /privacy, /terms)
├── features/       # Domain modules: landing, services, pricing, about, faq, contact, legal, shared
└── lib/            # Supabase client setup (supabase/config.ts) and shared helpers
supabase/           # Database migrations, Edge Functions, and local Supabase config
```

## What's next

- Read [ARCHITECTURE.md](ARCHITECTURE.md) for feature-module boundaries and Supabase data rules.
- Read [DESIGN_TOKENS.md](DESIGN_TOKENS.md) for color, typography, and spacing tokens.
- Update the external helpdesk link in `src/features/shared/constants.ts` if the support URL changes.
