# LT Minds website

Next.js (App Router) + Tailwind CSS v4 frontend, Supabase backend (Auth, Storage, edge function). Deployed on Vercel.

- `src/app/(frontend)/(site)/` public pages (home, about, specialties, clinicians, resources, book), wrapped by `components/Shell.tsx`
- `src/app/(frontend)/admin/` the admin page (`components/admin/*`), no public navigation
- `src/app/api/revalidate/route.ts` lets the admin page refresh the cached Resources page
- `src/views/` page-level client components; `src/components/` shared UI; `src/data.ts` clinicians and services (static)
- `src/lib/library.ts` reads the published library from the edge function; `src/lib/supabase.ts` holds the Supabase config
- `supabase/functions/server/index.tsx` the edge function (public library, admin CRUD, uploads, first-time setup)
- `supabase/migrations/` SQL for the key-value table

Run `pnpm dev`, `pnpm build`, `pnpm lint:types`. See README.md for setup.
