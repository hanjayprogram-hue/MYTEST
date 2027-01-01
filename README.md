# FUSION FIESTA 2027

Next.js 15 / TypeScript / Tailwind starter for the Surana Vidyalaya & Surana Vidyalaya PU College inter-school fest in Chandapura, Bengaluru.

## Included
- Responsive public homepage and nine-event catalogue.
- Registration form with add/remove participant rows.
- Server-side validation and Supabase registration API.
- Supabase schema migration, initial RLS policies and setup notes.

## Setup
1. Use Node.js 20.9+ and create a Supabase project.
2. Copy .env.example to .env.local and fill in Supabase URL, anon key and service-role key. Never expose the service-role key to the browser or commit .env.local.
3. Run supabase/migrations/001_initial_schema.sql in Supabase SQL Editor.
4. Run npm install and npm run dev.

## Production status
The public landing page and first-pass registration flow are included. The registration API queues a sync_logs row; it does not perform Google Sheets sync. A trusted worker/Edge Function, admin authentication and protected admin pages, event configuration, exports, event-specific fields, audit triggers, consent workflow, and production rate limiting/CAPTCHA remain to be implemented. Do not use this starter for live student data until security, privacy notice and consent controls are reviewed.

## Deployment
Set Vercel environment variables, run the SQL migration in Supabase, and set NEXT_PUBLIC_SITE_URL to the deployed domain. Add rate limiting and abuse protection before public launch.