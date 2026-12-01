# LT Minds website

Public marketing site plus an admin page (`/admin`) for managing videos, speaking events, articles and downloadable PDF materials.

- Frontend: Next.js 16 (App Router), React 19, Tailwind CSS v4, deployed on **Vercel**
- Backend: **Supabase** (Auth for the admin login, Storage for uploads, one Edge Function, one table)

## 1. Run locally

```bash
pnpm install
cp .env.example .env.local   # then fill in the values (step 3)
pnpm dev                     # http://localhost:3000
```

Requires Node 20.9 or newer. Other scripts: `pnpm build`, `pnpm start`, `pnpm lint:types`.

## 2. Set up Supabase

1. Create a project at supabase.com.
2. Install the [Supabase CLI](https://supabase.com/docs/guides/cli) and link it:
   ```bash
   supabase login
   supabase link --project-ref YOUR-PROJECT-REF
   ```
3. Create the table: `supabase db push` (runs `supabase/migrations/*.sql`), or paste that SQL into the SQL editor.
4. Choose a private, cryptographically random **setup code** of at least 32 characters (anyone with it can create the first admin account, once):
   ```bash
   supabase secrets set ADMIN_SETUP_CODE="use-a-32-character-or-longer-random-secret"
   ```
   Setup rejects oversized request bodies and allows at most 10 incorrect codes per 15 minutes across the project. A valid setup claim expires after two minutes if interrupted.
5. Deploy the edge function:
   ```bash
   supabase functions deploy make-server-626492fc --no-verify-jwt
   ```
   (`supabase/config.toml` already maps this name to `supabase/functions/server/index.tsx`.)
   Check it: `https://YOUR-PROJECT-REF.supabase.co/functions/v1/make-server-626492fc/health` returns `{"status":"ok"}`.
6. The function creates the public storage bucket `make-626492fc-lt-minds-media` on the first upload. Admin uploads can include images, videos and PDF materials.

## 3. Environment variables

Set these in `.env.local` and in Vercel (Project > Settings > Environment Variables):

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL from Supabase > Project Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | The anon (or publishable) key from the same page |
| `NEXT_PUBLIC_SITE_URL` | Your live site address (used for the sitemap and sharing image) |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` keeps the site hidden from search engines. Set to `true` once Lisa approves the launch |

The app does not fall back to a preview Supabase project. It requires the Supabase URL and public anon/publishable key above, so it cannot silently connect to the wrong project.

## 4. First admin account

Open `/admin`. On first visit it asks for an email, a password (10 to 256 characters) and the setup code from step 2.4. After that it is a normal sign-in. Use Supabase > Authentication > Users to reset a password if needed.

## 5. Deploy to Vercel

1. Push this repo to GitHub and import it in Vercel (framework: Next.js, default settings).
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel for every environment that needs the backend. Set `NEXT_PUBLIC_SITE_URL` to your production domain; Vercel's domain is used as a fallback if it is omitted.
3. Set `NEXT_PUBLIC_ALLOW_INDEXING` to `true` only after launch approval.
4. Deploy. In Supabase > Authentication > URL Configuration, set the Site URL to `https://ltminds.vercel.app`.

Never add the Supabase service-role key to a `NEXT_PUBLIC_` variable or the frontend. The edge function uses Supabase's server-side `SUPABASE_SERVICE_ROLE_KEY` automatically.

## Adding many videos or events at once

See `content/README.md`. Fill in `content/library.json`, add files to `content/media/`, then run `pnpm content:check` and `pnpm content:import`. The checker enforces the brief's photo, permission and wording rules.

## How content reaches the site

The Resources page reads published videos, events, articles and downloads from the edge function and is cached for up to a minute. Saving in `/admin` also calls `/api/revalidate`, which refreshes the page immediately.

## Site images

The consulting-room photo, Lisa's portrait and decorative foliage are stored in the public Supabase Storage bucket `make-626492fc-lt-minds-media` under `site/`. `src/lib/media.ts` builds their public URLs from `NEXT_PUBLIC_SUPABASE_URL`. Photos added to the speaking portfolio and video library use the same bucket.

## Good to know

- Uploaded images are limited to 10 MB, PDF materials to 20 MB, and videos to 50 MB (Supabase free plan limit). For longer videos, paste a YouTube or Vimeo link.
- The clinician profiles (`src/data.ts`) are illustrative placeholders, not real people. Replace them before launch.
- Booking and enquiry forms are front-end only for now; they do not send email yet.
- The About page's "Verify us" cards need real addresses in `PORTALS` in `src/data.ts` (until then they show "Link coming soon").
- `.figma/` is only used by Figma Make and can be deleted.
