# The Lightkeeper Group

> _Lost in the fog? We'll light your way home._

Real-estate consulting site for The Lightkeeper Group — connects sellers in San Antonio / Austin / Houston to either a vetted cash offer or a top-performing local MLS agent. Dark navy / amber lighthouse aesthetic, Google-Maps address autocomplete, GoHighLevel CRM integration on the back end.

---

## Stack

- **Framework**: Next.js 14 (App Router) · React 18 · TypeScript
- **Styles**: Tailwind CSS 3 with custom `ink` / `beam` / `sand` palette
- **Fonts**: Fraunces (display) · Inter (body) · JetBrains Mono — via `next/font`
- **Maps**: Google Maps JavaScript API + Places Autocomplete (`@googlemaps/js-api-loader`)
- **CRM**: GoHighLevel (LeadConnector v2 API) — server-side route at `/api/lead`
- **Hosting**: Vercel (recommended) or Railway — both work out of the box

---

## Getting started locally

```bash
# 1. Clone
git clone <your-repo-url>
cd lightkeeper-group

# 2. Install
npm install

# 3. Configure env
cp .env.example .env.local
# … fill in the four-ish keys (see "Environment Variables" below)

# 4. Run
npm run dev
# open http://localhost:3000
```

---

## Environment variables

All keys are documented in `.env.example`. The site will _build_ without them, but parts will be inert until you fill them in. See `.env.example` for the full annotated list — quick summary below.

| Variable | Where to get | Used for | Required? |
|----------|--------------|----------|-----------|
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | [Google Cloud Console](https://console.cloud.google.com/google/maps-apis) | Address autocomplete + map preview | Yes for autocomplete |
| `GHL_API_KEY` | GHL → Settings → My Staff → Private Integrations | Pushing leads to your CRM | Yes for lead capture |
| `GHL_LOCATION_ID` | GHL → Settings → Business Info | Which sub-account leads land in | Yes for lead capture |
| `GHL_DEFAULT_TAGS` | _(any)_ | Tags applied to every new contact (workflow trigger) | Optional |
| `GHL_PIPELINE_ID` / `GHL_PIPELINE_STAGE_ID` | GHL → Opportunities → Pipelines | Auto-create an opportunity record | Optional |
| `NEXT_PUBLIC_PHONE` / `NEXT_PUBLIC_PHONE_E164` | _(yours)_ | Display phone in header/footer | Optional, defaults provided |

### Google Maps key — APIs to enable

On the same key, enable in Google Cloud Console:

1. **Maps JavaScript API** — base map
2. **Places API** _(or Places API New)_ — address autocomplete
3. **Geocoding API** — pinning the marker

**Restrict the key** by HTTP referrer to your production + preview domains (`*.vercel.app`, your real domain). The key is exposed in the browser, so referrer restriction is the only thing keeping it safe.

### GoHighLevel — required scopes

When creating the Private Integration Token, grant at minimum:

- `contacts.write`
- `contacts.readonly`
- `locations.readonly`
- `opportunities.write` _(only if you set `GHL_PIPELINE_ID`)_

Custom-field keys the API route writes to (auto-created on first POST in most plans, otherwise pre-create them in **Settings → Custom Fields**):

```
path_preference        // cash | mls | undecided
timeline               // asap | 30_days | 90_days | exploring
property_condition     // excellent | good | fair | needs_work
beds                   // string
baths                  // string
sqft                   // string
reason_for_selling     // free text
notes                  // free text
```

Default tags applied to every new contact: `lightkeeper-web`, `new-lead` plus dynamic `path:cash` / `path:mls` / `src:find-my-path` etc. Trigger your GHL workflow on any of these.

---

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Homepage — hero with address form, paths preview, misconceptions, CTA |
| `/paths` | Side-by-side comparison: pros/cons, worked example, situational fit |
| `/cash-offer` | Deep dive on the cash path — timeline, formula, what's included |
| `/find-my-path` | 5-step questionnaire that POSTs to `/api/lead` → GoHighLevel |
| `/about` | About + principles + markets + phone |
| `/api/lead` | **POST-only** server route. Receives JSON, upserts contact in GHL |

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub.
2. In Vercel, **Add New Project** → import the repo. Framework preset auto-detects as Next.js.
3. Under **Environment Variables**, paste in everything from `.env.example`.
4. Deploy. Subsequent pushes auto-deploy.

`NEXT_PUBLIC_*` vars are exposed to the browser (intentional for Google Maps); the rest stay server-side. Vercel handles this automatically.

### Railway (alternative)

1. New Project → Deploy from GitHub.
2. Railway auto-detects Next.js. The included `npm run start` already binds to `$PORT`.
3. Add the env vars in the Railway service.
4. Deploy.

### Custom domain

After first deploy, point your domain at Vercel/Railway, then **come back to Google Cloud Console** and add the production domain to the Maps key's HTTP-referrer allowlist. Otherwise the autocomplete will silently fail in production.

---

## Project structure

```
lightkeeper-group/
├── app/
│   ├── layout.tsx           # Root layout, fonts, header, footer
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Tailwind + custom CSS
│   ├── not-found.tsx        # 404
│   ├── paths/page.tsx
│   ├── cash-offer/page.tsx
│   ├── find-my-path/page.tsx
│   ├── about/page.tsx
│   └── api/lead/route.ts    # POST endpoint → GoHighLevel
├── components/
│   ├── Header.tsx           # Nav + mobile drawer
│   ├── Footer.tsx
│   ├── AddressForm.tsx      # Google Places autocomplete + map preview
│   ├── PathCards.tsx        # Two-path neutral comparison
│   ├── PathQuiz.tsx         # 5-step questionnaire
│   ├── Misconceptions.tsx
│   ├── FreeMoveBanner.tsx
│   └── Lighthouse.tsx       # Custom SVG illustration
├── lib/
│   ├── google.ts            # Maps loader + place→address normalizer
│   └── ghl.ts               # Server-side GoHighLevel client
├── public/                  # Static assets (none required to ship)
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── package.json
└── .env.example
```

---

## Design notes

- The **two paths are presented neutrally** throughout — no "RECOMMENDED" badge, no visual hierarchy difference, no copy that nudges either way. The brief was explicit about this.
- The **free-move banner** is intentionally low-key and lives mid-page, not in the hero. There's a subtle "Free local move" checkmark on the address form too, but the proper callout is below the misconceptions section.
- The **lighthouse SVG** is hand-built, no external assets — the beam halo is a CSS gradient with a `beamPulse` animation. No image licensing concerns.
- The **Google Maps autocomplete dropdown** is themed to match the site (see `.pac-*` rules in `globals.css`) so it doesn't look like a stock Google component on a custom site.
- The map uses **Maps JavaScript API styles** (no paid Map ID required) for the dark theme.

---

## Customization quickstart

| Want to change… | Edit |
|-----------------|------|
| Brand colors | `tailwind.config.ts` → `colors.ink` / `colors.beam` / `colors.sand` |
| Fonts | `app/layout.tsx` — swap `Fraunces` / `Inter` / `JetBrains_Mono` |
| Phone number | Set `NEXT_PUBLIC_PHONE` and `NEXT_PUBLIC_PHONE_E164` in env |
| Misconceptions | `components/Misconceptions.tsx` — `ITEMS` array |
| Path cards copy | `components/PathCards.tsx` — `PATHS` array |
| Worked example numbers | `app/paths/page.tsx` — `ExampleCol` rows |
| Quiz logic | `components/PathQuiz.tsx` — `computePath()` function |
| Default GHL tags | `GHL_DEFAULT_TAGS` env var |
| Quiz custom fields | `lib/ghl.ts` — `customFields` array in `upsertContact()` |

---

## License

Code: MIT. Brand and copy: © The Lightkeeper Group.
