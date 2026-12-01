# Content kit: videos, speaking events and photos

When Lisa sends videos or event photos, **fill in `library.json`, drop the files in `media/`, run two commands.** The checker enforces every rule below and refuses to publish anything that breaks one.

## The 3-step workflow

1. **Put the files in `content/media/`** (photos and uploaded videos go in the same folder; `images/` and `videos/` are just for tidiness, use paths like `images/nairobi-summit-main.jpg`).
2. **Copy entries from `library.example.json` into `library.json`** and replace every `REPLACE_ME`.
3. Run:
   ```bash
   pnpm content:check              # validates everything, changes nothing
   pnpm content:import -- --dry    # shows what would be published
   pnpm content:import             # uploads and publishes
   ```
   `content:import` needs `ADMIN_EMAIL` and `ADMIN_PASSWORD` (Lisa's admin login) plus the Supabase variables in `.env.local`. Running it again updates existing entries instead of duplicating them (it remembers them in `.imported.json`).

Lisa can still add or edit anything by hand at `/admin`. This kit is for adding many items at once, strictly by the rules.

## Rules (enforced by `pnpm content:check`)

### Use only what Lisa has supplied
- **Never invent** testimonials, client numbers, statistics, awards, articles or past events.
- **Never promise results.** Words like "guarantee", "cure", "100%", "miracle" are rejected.
- Names of clients, partners or attendees appear only with **written permission**.
- Language is warm, clear and dignified. Never make people feel broken. Avoid heavy jargon and generic motivational phrases. Faith-based topics are the exception and are labelled as tailored for Christian audiences.
- Do not add health or clinical history anywhere.

### Photos (every photo, every event)
| Rule | Requirement |
| --- | --- |
| Format | **JPG** (`.jpg` or `.jpeg`) |
| Size | **Longest side at least 2000 px**, under 10 MB |
| Look | Real photos, natural light, warm and calm. **No** generic stock, **no** clinical blue-and-white hospital images, **no** cartoon illustrations |
| Permission | `"permission": true` plus a `"permissionNote"` saying who gave **written** permission and when. Required for every photo of a client, student or attendee |
| Children | If a photo shows a student or child: `"showsMinors": true`, a `"consentNote"` recording **school and parental consent**, and `"facesProtected": true` (faces blurred or turned away) |
| Count per event | **1 main photo plus up to 4 more** (maximum 5). The first photo listed is the main one |

### Speaking events (`engagements`)
Each event needs: `name`, `organiser`, `date` (`YYYY-MM-DD`), `location`, `role`, `topic`, `description` (up to 1500 characters) and at least one photo. Optional: `caption` on photos, a related `videoSlug`, and an event `link` starting with `https://`. Newest events show first.

### Videos
| Field | Rule |
| --- | --- |
| `slug` | Short, lowercase, hyphens only, unique (e.g. `understanding-anxiety-2025`) |
| `title` | Required, up to 160 characters |
| `description` | Up to 600 characters |
| `source` | `"link"` (YouTube, Vimeo or a direct `.mp4` link in `url`) or `"upload"` (an `.mp4` in `file`, **under 50 MB**) |
| `cover` | A JPG still, at least 1280 px on the longest side. **Required** for uploaded videos. Optional for YouTube (picked up automatically) |
| `category` | `talk`, `interview`, `teaching`, `event` or `other` |
| `date` | `YYYY-MM-DD` |
| `featured` | `true` puts it first |
| `published` | `false` saves it as a draft |

For videos longer than a few minutes, upload them to YouTube or Vimeo and use `"source": "link"`.

## Photo slots to request from Lisa
From the designer brief. Statuses are from the brief, so tell me when new photos arrive and I will wire them to their pages.

| # | Photo | Where it goes | Status |
| --- | --- | --- | --- |
| 1 | Professional portrait of Lisa (portrait orientation, plain or warm background) | Home founder section, About profile | Have one (blue dress, wooden wall). The site currently uses a different portrait |
| 2 | Lisa speaking on stage or facilitating, ideally with an audience | Speaking page top banner | Needed |
| 3 | Lisa in conversation, e.g. a warm consultation setting (no real clients shown) | Therapy page | Needed |
| 4 | Office at Park Square Mall: entrance, waiting area, therapy room | Contact and Therapy pages | Needed |
| 5 | Workshop or corporate session in progress | Corporate Wellness and Training pages | Needed |
| 6 | School or youth session (only with school and parental consent; faces blurred or turned away) | Schools & Youth page, Project ROOTED | Needed |
| 7 | Past speaking events: 1 main photo plus up to 4 more per event | Speaking portfolio | Needed, per event (**use this kit**) |
| 8 | Calm nature or texture images (leaves, plants, natural light) | Page backgrounds, article images | Optional |
| 9 | Logos of organisations Lisa has worked with (with permission) | "Trusted by" strip on Corporate page | Optional |

Slot 7 is what this kit imports. Slots 1 to 6, 8 and 9 are site images that I place in the page designs once the files exist.

## Example
See `library.example.json`. A finished event looks like:

```json
{
  "slug": "nairobi-youth-summit-2025",
  "name": "Nairobi Youth Summit",
  "organiser": "Example Organiser",
  "date": "2025-03-12",
  "location": "Nairobi, Kenya",
  "role": "Keynote speaker",
  "topic": "Youth",
  "description": "Lisa spoke about building resilience in teenagers.",
  "photos": [
    { "file": "images/nairobi-youth-summit-main.jpg", "caption": "", "permission": true, "permissionNote": "Organiser gave written permission, 4 March 2025", "showsMinors": false, "consentNote": "", "facesProtected": false }
  ],
  "videoSlug": "",
  "link": "",
  "published": true
}
```
(The names above are for illustration only. Never publish an example.)
