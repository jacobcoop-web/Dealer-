# Nexa Launch Pro

A production-style Next.js starter for the Nexa dealership AI platform.

## Included
- Marketing site
- Demo request flow wired to an API route
- Role-based app areas for reps, managers, owners
- Calls, leads, analytics, scorecards, coaching, reports, integrations, settings, billing, routing lab
- Mock AI analysis endpoints
- V2 features represented in the product structure
- Supabase/Postgres-ready SQL schema
- Environment variable template

## Run locally
```bash
npm install
npm run dev
```

## What still needs real credentials/services
- Supabase project and env vars
- Real auth provider
- Real AI provider key and server-side prompts
- CRM / telephony integrations
- Payment processor
- Email sending
- Analytics / error monitoring keys

## Suggested launch sequence
1. Create Supabase project and run `supabase/schema.sql`
2. Replace mock data helpers with database reads/writes
3. Wire login to Supabase Auth or Clerk
4. Replace mock AI routes with server-side Anthropic or OpenAI calls
5. Add Stripe billing and HubSpot or Resend email automation
6. Pilot with 3-5 rooftops before public launch
