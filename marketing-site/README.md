# Dar Al Shams Public Marketing Website

This application is isolated under `marketing-site/` on the `feature/public-marketing-site` branch. It does not replace or modify the existing ERP entry points, Firebase data, ledger code, invoice templates, or PDF generation.

## Stack
- React + TypeScript + Vite
- Express + TypeScript API
- MongoDB for lead storage
- English/Arabic language switch and RTL layout
- WhatsApp click-to-chat using the verified company phone from the ERP invoice header
- Marketing events are consent-aware and must be configured with approved Google Analytics / Google Ads IDs before production.

## Run locally
1. `cd marketing-site/client && npm install && npm run dev`
2. `cd marketing-site/server && cp .env.example .env && npm install && npm run dev`
3. Set `VITE_API_BASE_URL=http://localhost:4000` in the client environment if the API is running locally.

## Hosting and API routing

- The Vercel frontend uses `client/vercel.ts` to proxy `/api/*` to the Express API on Render. Production builds use the production API origin; preview builds require an explicit branch-scoped `VITE_API_PROXY_ORIGIN`, so an unconfigured preview does not silently write to production.
- The PR #17 preview is configured to use its matching Render preview API and a separate MongoDB database name (`dar_al_shams_marketing_pr17_preview`). Do not submit real customer information to preview environments.
- The Render static-site deployment remains configured separately. Keep its existing API environment settings until the Vercel production proxy is reviewed and approved.

## Before public launch
- The original ERP logo assets `LOGO.png`, `LOGO.jpeg`, and `logo white .png` have been copied unchanged into `client/public/brand/`. The site logo and favicon use the local `/brand/LOGO.png` asset; verify the white variant on dark backgrounds during visual review.
- Service cards in `client/src/content.ts` are initial drafts inferred from the ERP workflow and must be approved by management before advertising.
- Confirm phone, email, location, legal business name, Arabic company name, service descriptions, offers, terms and privacy notice.
- Set a strong admin authentication provider before enabling admin lead-management routes. This starter deliberately does not expose unauthenticated lead-list or update endpoints.
- Configure MongoDB, HTTPS hosting, spam protection, privacy/consent controls, backups, monitoring, Google Search Console, Analytics and Ads conversion actions.
- Domain availability and ownership have not been checked or registered.
- WhatsApp click-to-chat opens a prepared message; it does not confirm message delivery. For verified conversation events, connect the approved WhatsApp Business Platform.

## ERP protection
Do not merge this branch into production until the pull request is reviewed. The new files live only in `marketing-site/`. No existing ERP files or database records are changed by this branch.
