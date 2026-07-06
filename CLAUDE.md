# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run lint         # ESLint
npx tsc --noEmit     # Type check
```

Database migrations run via `node scripts/migrate.mjs` — never run automatically.

## Tech Stack

- **Framework**: Next.js 16.1.6 (App Router) with React 19
- **Language**: TypeScript 5.7 (strict mode)
- **Styling**: Tailwind CSS v4.2 (no tailwind.config — uses CSS-based config in `app/globals.css`)
- **Components**: shadcn/ui (New York style) + Radix UI primitives in `components/ui/`
- **Backend**: Supabase (auth + PostgreSQL CMS)
- **Forms**: react-hook-form + zod + @hookform/resolvers
- **Icons**: lucide-react
- **Fonts**: Inter (sans, `--font-inter`) + DM Serif Display (serif, `--font-dm-serif`)
- **Analytics**: @vercel/analytics
- **Locale**: Spanish (`<html lang="es">`)

## Architecture

### Routing

App Router with these routes:
- `/` — home (server component, composes section components)
- `/articulos` — articles list (client component with filtering)
- `/articulos/[slug]` — article detail (server component, uses `generateStaticParams`)
- `/normativa` — normativa listing
- `/admin/*` — protected admin area (auth required via middleware)

### Supabase Clients

Three separate client factories — use the right one per context:
- `lib/supabase/client.ts` — `createBrowserClient` for client components
- `lib/supabase/server.ts` — `createServerClient` with cookie store for server components/actions
- `lib/supabase/middleware.ts` — request-scoped client for `middleware.ts` session refresh

Critical: never put code between `createServerClient()` and `supabase.auth.getUser()` in middleware — causes random logouts.

### Auth & Route Protection

`middleware.ts` handles two layers:
1. `updateSession()` refreshes Supabase session on every request
2. `/admin/*` routes redirect unauthenticated users to `/admin/login`
3. `/protected/*` routes redirect to `/auth/login`

### Component Organization

- `components/` — feature/section components (hero-section, navigation, services-section, etc.)
- `components/ui/` — shadcn/ui primitives (50+ components). Add new ones with `npx shadcn@latest add <name>`
- `hooks/` — custom React hooks (use-mobile, use-toast)
- `lib/` — utilities (`cn()` in utils.ts), data (`articles.ts`), Supabase clients

### Data

Articles are currently hardcoded in `lib/articles.ts` with helper functions (`getArticleBySlug`, `getFeaturedArticle`, `getArticlesByCategory`). CMS tables exist in Supabase (see `scripts/001_create_cms_schema.sql`) with RLS policies for public read / authenticated write.

### CSS Utility

`cn()` from `lib/utils.ts` merges Tailwind classes via `clsx` + `tailwind-merge`. Use it for all conditional class composition.

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=        # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Supabase anon/public key
```

## Conventions

- Path alias: `@/*` maps to project root
- Package manager: npm (not yarn/pnpm, despite lockfile)
- No testing framework configured yet
- `next.config.mjs` has `ignoreBuildErrors: true` and `unoptimized` images — development convenience flags
- RLS policies enforce public=read-only, authenticated=full CRUD on CMS tables
