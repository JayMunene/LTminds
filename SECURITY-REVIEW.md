# LT Minds security and performance review

## Scope and outcome

Reviewed the Next.js frontend and Supabase Edge Function for setup/admin authorization, request validation and size limits, error handling, CORS, security headers, database access patterns, and production caching. Production checks covered public endpoints, setup status, anonymous admin access, CORS behavior, and Vercel response headers. This was not a penetration test or a production load test.

## Findings

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟡 MEDIUM | [index.tsx](./supabase/functions/server/index.tsx#L176), [admin setup migration](./supabase/migrations/20261201144000_admin_setup_guard.sql#L25) | 176-196; 25-88 | First-admin setup lacked brute-force throttling and an atomic claim. **Fixed:** a shared database guard limits incorrect codes to 10 per 15 minutes and serializes setup claims for two minutes. | 9/10 |
| 2 | ⚪ LOW | [index.tsx](./supabase/functions/server/index.tsx#L306) | 306-307 | Upload failures exposed raw Supabase storage error text. **Fixed:** details are logged server-side and clients receive a generic error. | 8/10 |

## Changes deployed

- Setup submissions are capped at 8 KiB. Admin JSON writes are capped at 64 KiB, and upload requests at 51 MiB to accommodate the existing 50 MiB video limit plus multipart overhead. Admin authorization runs before those body-limit checks.
- Setup codes must be at least 32 characters. The database guard limits failed attempts, atomically claims setup, and marks setup complete. Its RPC functions are executable only by `service_role`.
- Admin upload, create, and update routes require an authenticated admin. Anonymous `GET /admin/library` was verified to return `401`; setup status reports `needsSetup: false`.
- Edge Function CORS allows the production site, recognized Vercel previews, and local development. An untrusted origin is not reflected.
- Production responses include CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, Referrer-Policy, and Permissions-Policy headers.
- Public library collection reads were consolidated from four sequential reads into one query. Published Resources responses are prerendered and cached by Vercel.

## Performance observations

Observed Supabase latency from the review environment was approximately 384 ms median for `/health` and 959 ms for `/public/library` before consolidation. After the query change, `/public/library` measured approximately 818 ms median. The network/edge round trip alone prevents a reliable 100 ms end-to-end guarantee from this path.

The production `/resources` response returned `200` with `x-vercel-cache: PRERENDER`. No production concurrency test was run. The database improvement reduces sequential query overhead but does not reduce the underlying network RTT.

## Remaining limitations

- CSP retains `'unsafe-inline'` for Next.js compatibility. A nonce-based policy could be stronger, but needs a rendering strategy change and compatibility testing.
- The setup attempt cap is project-wide rather than per-IP. It protects the one-time setup flow but can temporarily prevent legitimate setup attempts if exhausted.
- Supabase Auth provider limits, account/password policy, Storage policies, and external WAF/firewall settings were not independently verified.
- The CSP and caching headers were checked on the production homepage; embedded media and map flows should still be exercised in browsers before launch.

## Pre-launch verification checklist

- [ ] Run a staging load test at expected peak concurrency; record p50/p95/p99 for Vercel pages, Edge Function endpoints, and Supabase queries. Do not load-test production without approval.
- [ ] Confirm Vercel cache hits and revalidation for `/resources`; verify cache behavior does not expose admin or draft data.
- [ ] Check CSP, HSTS, Referrer-Policy, Permissions-Policy, frame protections, and `nosniff` on production routes. Exercise maps, YouTube/Vimeo embeds, and Supabase-hosted images.
- [ ] Verify anonymous requests cannot read or mutate admin resources; test expired/invalid admin sessions and role changes.
- [ ] In staging, verify setup code length enforcement, the 10-failure limit, `Retry-After`, concurrent setup claims, and completed setup behavior.
- [ ] In staging, test oversized JSON and multipart requests, supported file types, file-size boundaries, and upload error responses.
- [ ] Confirm Supabase Auth and Storage policies, production secrets, and any configured WAF/rate limits in their respective dashboards.
- [ ] Monitor function errors, Supabase query latency, Vercel cache status, and upload failures after launch; alert on sustained p95 regressions and elevated 4xx/5xx rates.
