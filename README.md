# yatharthchauhan.me

Personal site of Yatharth Chauhan: AI engineer at Ascendion and founder of Yatri Cloud, UImitra and Webxela.
Live at https://www.yatharthchauhan.me

## Stack

Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4, motion, Lenis. Deployed on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Environment

| Key | Where | What |
| --- | --- | --- |
| `YT_API_KEY` | `.env.local`, Vercel project settings | YouTube Data API key for live subscriber and view counts. Never commit it. |
| `RESEND_API_KEY` | `.env.local`, Vercel project settings | Resend key for the contact form (`/api/contact`). Never commit it. |
| `CONTACT_FROM` | optional | Sender, default `Yatharth Chauhan website <hello@yatharthchauhan.me>`. The domain must be verified in Resend. |
| `CONTACT_TO` | optional | Inbox for form messages, default `contact@yatharthchauhan.me`. |

`npm run sync:youtube` refreshes the YouTube analytics snapshot in `src/lib/youtube.ts` (needs a local Google OAuth token, kept outside this repo).

## Where things live

- `src/lib/site.ts`: every fact, link and number on the site
- `src/lib/seo.ts`: structured data (Person, WebSite, ProfilePage, FAQPage, Service, Event, breadcrumbs) and page metadata
- `src/lib/faq.ts`, `src/lib/talks.ts`: content shared by pages and structured data
- `src/app/*/page.tsx`: one route per page; `src/components/pages/*.tsx`: that page's sections
- `src/app/sitemap.ts`, `src/app/robots.ts`, `public/llms.txt`, `public/llms-full.txt`: search and AI discovery
- `AGENTS.md`: design and copy rules for anyone (or any agent) editing the site
