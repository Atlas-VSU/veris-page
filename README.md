# VERIS Campus Marketing & Informational Site

The official campus-wide marketing and informational web application for **VERIS**, showcasing its core software ecosystem: **CORAL**, **USSC Connect**, **VERIS Student Portal**, and the **E-Passport** campus tour platform. The navigation and footer link directly to the VERIS helpdesk for problem reports.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router), TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend / Services**: Supabase (dynamic site content)
- **Architecture**: Feature-Based Architecture (`src/features/`)

---

## Repository Architecture

```text
src/
├── app/                        # Next.js App Router (Routes & Layouts)
│   ├── about/                  # About VERIS route
│   ├── contact/                # Contact route
│   ├── faq/                    # Frequently Asked Questions route
│   ├── pricing/                # Subscription Tiers & Pricing route
│   ├── privacy/                # Privacy Policy route
│   ├── services/               # Services overview route
│   ├── terms/                  # Terms of Service route
│   ├── layout.tsx              # Root layout with global navigation & footer
│   └── page.tsx                # Home / Landing page route
├── features/                   # Feature-Based Architecture (FBA)
│   ├── landing/                # Hero, Call-to-Action, Testimonials, Key Benefits
│   ├── services/               # Overview, CORAL, USSC Connect, VERIS Systems, E-Passport
│   ├── pricing/                # Pricing Table, Tiers, Feature Comparison, FAQ
│   ├── about/                  # Mission, Vision, Team Profiles, Press Mentions
│   ├── faq/                    # General, Billing, Tech, Account, Security FAQ
│   ├── contact/                # Contact Form, Department Info, Map Embed
│   ├── legal/                  # Terms of Service & Privacy Policy
│   └── shared/                 # Shared UI (Navbar, Footer, Button, Input, Card)
└── lib/                        # Core Infrastructure & Services
    └── supabase/               # Supabase client initialization & helpers
```

---

## Helpdesk

The Navbar and Footer share the helpdesk URL from `src/features/shared/constants.ts`: [VERIS Helpdesk](https://veris-helpdesk.fc-ssc.online/).

---

## Core Task Checklist & Progress

Contributors can claim tasks from the checklist below:

### 1. Home / Landing Page
- [ ] Hero Section
- [ ] Navigation Bar
- [ ] Call to Action Buttons
- [ ] Footer
- [ ] Social Links
- [ ] Testimonials Section
- [ ] Key Benefits Section
- [ ] Responsive Design

### 2. Services / What VERIS Does
- [ ] Service Overview
- [ ] CORAL System Overview
- [ ] USSC Connect Integration
- [ ] VERIS Systems (CORAL Instance)
- [ ] E-Passport Campus Tour Platform

### 3. Subscription Tiers / Pricing
- [ ] Pricing Table
- [ ] Basic Tier Details
- [ ] Plus Tier Details
- [ ] Premium Tier Details
- [ ] Feature Comparison Matrix
- [ ] Pricing FAQ Section

### 4. About VERIS
- [ ] Mission Statement
- [ ] Vision Statement
- [ ] Team Profiles
- [ ] Press Mentions

### 5. Frequently Asked Questions (FAQ)
- [ ] General Questions
- [ ] Billing Questions
- [ ] Technical Questions
- [ ] Account Management
- [ ] Security Questions
- [ ] Contact Support Link

### 6. Contact Information
- [ ] Contact Form
- [ ] Department Address
- [ ] Phone Number
- [ ] Email Address
- [ ] Google Maps Embed

### 7. Helpdesk
- [x] Direct helpdesk links in the navigation and footer

### 8. Legal Pages
- [ ] **Terms of Service**: Introduction, User Responsibilities, Account Terms, Payment Terms, Cancellation Policy, Modifications, Copyright, General Conditions, Limitation of Liability, Governing Law, Contact Info.
- [ ] **Privacy Policy**: Information Collection, Usage, Protection, Cookie Policy, Third-Party Disclosure, User Rights, Policy Changes, Contact Info.

---

## Run Locally

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Setup Steps
1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` to connect to Supabase.

3. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify Code Quality**:
   ```bash
   npm run lint
   npm run build
   ```
