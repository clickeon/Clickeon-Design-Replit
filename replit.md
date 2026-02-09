# Clickeon Fintech Marketing Website

## Overview

Clickeon is a marketing agency website specializing in fintech (Forex & Crypto) marketing services. The site is a multi-page marketing website with a dark, institutional-grade aesthetic. It features a homepage with hero section, services showcase, and partner network; plus dedicated pages for About, Case Studies, Contact, Careers, Privacy Policy, and Terms of Service. The contact form submits inquiries to a PostgreSQL database and sends notification emails via Resend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, bundled via Vite
- **Routing**: Wouter (lightweight client-side router) — not React Router
- **Styling**: Tailwind CSS v4 (using `@tailwindcss/vite` plugin and `@import "tailwindcss"` syntax in CSS), with CSS custom properties for theming
- **UI Components**: shadcn/ui (New York style) built on Radix UI primitives. Components live in `client/src/components/ui/`
- **Animations**: Framer Motion for page transitions and scroll animations
- **Data Fetching**: TanStack React Query with a custom `apiRequest` helper for mutations
- **Fonts**: Space Grotesk (headings/display) and Inter (body), loaded via Google Fonts
- **Design System**: Fintech dark mode theme — deep navy-black background, electric cyan accent, sharp 0px border radius, glassmorphism panels. Full spec in `branding_guide.md`

### Backend
- **Runtime**: Node.js with Express 5 (ESM modules)
- **Language**: TypeScript, transpiled with tsx in development, esbuild for production builds
- **API**: Single REST endpoint — `POST /api/inquiries` for contact form submissions
- **Email**: Resend integration via Replit Connectors for sending inquiry notifications to sales@clickeon.com
- **Static Serving**: In production, serves built Vite output from `dist/public`. In development, Vite dev server runs as middleware with HMR

### Database
- **Database**: PostgreSQL (required, via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` — single `inquiries` table with fields: id, name, email, company, service, message, createdAt
- **Validation**: Zod schemas generated from Drizzle schema via `drizzle-zod`
- **Migrations**: Managed via `drizzle-kit push` (schema push approach, not migration files)

### Project Structure
```
client/           → Frontend React app
  src/
    components/   → Reusable components (Navbar, Hero, Services, Footer)
    components/ui/→ shadcn/ui primitive components
    pages/        → Route page components
    hooks/        → Custom React hooks
    lib/          → Utilities (queryClient, cn helper)
    assets/       → Static assets imported by components
  public/         → Public static files (favicon, opengraph images)
server/           → Express backend
  index.ts        → Server entry point
  routes.ts       → API route definitions
  storage.ts      → Database access layer (repository pattern)
  db.ts           → Database connection (not shown but referenced)
  email.ts        → Resend email client
  vite.ts         → Vite dev server middleware setup
  static.ts       → Production static file serving
shared/           → Shared code between client and server
  schema.ts       → Drizzle schema + Zod validation types
```

### Build System
- **Development**: `npm run dev` starts Express server with Vite middleware for HMR
- **Production Build**: `npm run build` runs Vite build for client + esbuild for server, outputting to `dist/`
- **Production Start**: `npm start` runs the bundled server from `dist/index.cjs`

### Path Aliases
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

## External Dependencies

- **PostgreSQL**: Required database, connection via `DATABASE_URL` environment variable. Schema managed with Drizzle ORM
- **Resend**: Email service for sending inquiry notifications. Connected via Replit Connectors (uses `REPLIT_CONNECTORS_HOSTNAME` and Replit identity tokens for credential retrieval)
- **Google Fonts**: Space Grotesk and Inter fonts loaded via CDN in index.html
- **Replit Plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` (dev only)