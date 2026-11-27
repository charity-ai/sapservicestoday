# SAP Services Today

DOT SAP evaluations in Riverside, CA. A service of **All Minds Clear Family Therapy, Inc.**
English at `/`, Spanish at `/es/`, with an EN/ES flag toggle in the header.

This is the **Option A** design Mabel approved (the bold "highway" look: dark asphalt, road-sign green,
caution gold), rebuilt as a Next.js static site. Source sample: the Option A page made Nov 2026 for
All Minds Clear Family Therapy, Inc.

## Status: review copy, not live

`review: true` in `site.config.ts` keeps the same review markers Mabel saw on Option A (top ribbon,
orange "confirm" tags, photo-slot notes, builder notes) and tells search engines not to index it
(`noindex` + `robots.txt` disallow). Nothing is deployed and no domain is connected.

## Build

```bash
npm install
npm run build      # static site in ./out
```

Cloudflare Pages: build command `npm run build`, output directory `out`.

## Where things live

| What | File |
|---|---|
| Domain, phone, address, booking link, form endpoint, Spanish flag, review mode | `site.config.ts` |
| English text | `content/en.ts` |
| Spanish text (5th grade reading level, "usted") | `content/es.ts` |
| Privacy policy (All Minds Clear's own text, EN + ES) | `content/privacy.json` |
| Look (copied from Option A) | `styles/site.css` |
| Homepage layout | `components/SapHome.tsx` |

In content files, `[[text]]` shows an orange "confirm" tag in review mode and `**text**` is bold.
Photo slots take a `src` (put the file in `public/img/`) and `alt`.

## Before launch

1. Answer every "confirm" item, then remove the `[[...]]` tags in **both** `content/en.ts` and `content/es.ts`:
   DOT SAP certification wording; days to first evaluation; live video option; payment plans;
   which DOT agencies Mabel serves; LMFT license number; SAP exam year; Mabel's approval of her quote;
   office hours; Notice of Privacy Practices link; "statewide by video".
2. Pick real stock photos (people, not AI) for the 10 empty photo slots. Mabel's headshot is already in.
3. Booking: every "Request an Appointment" button goes to `https://allmindsclear.com/contact`.
   Swap `bookingUrl` for the SimplePractice SAP link or the free 15-minute SAP consultation page if preferred.
4. "Rather we call you?" form: set `callbackEndpoint` (e.g. a GoHighLevel webhook), or the form is
   replaced by the phone number when review mode is off.
5. Spanish flag: `spanishFlag: "es"` (Spain) or `"mx"` (Mexico).
6. Have a fluent Spanish reader check `content/es.ts` and the Spanish privacy policy.
7. Set `review: false`, build, deploy, then connect sapservicestoday.com.
