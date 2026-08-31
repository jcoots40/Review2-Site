# Review²

A deployable starter website for reviewing restaurants and movies, plus rating the quality of individual reviews. The system intentionally does **not** create a score for a reviewer as a person.

## What is already built

- Home page
- Restaurant browse page
- Movie browse page
- Individual restaurant/movie page
- Review-quality form with four dimensions: useful, fair, clear, credible
- Email login screen
- Starter admin dashboard
- Supabase database schema and row-level security
- Mobile-friendly layout
- Demo data so the site opens before a database is connected

## Easiest launch path

1. Create a free GitHub account.
2. Create a free Supabase project.
3. In Supabase, open **SQL Editor**, paste the contents of `supabase/schema.sql`, and run it.
4. In Supabase Project Settings > API, copy the project URL and anon key.
5. Create a Vercel account and import this project from GitHub.
6. Add the environment variables from `.env.example` in Vercel.
7. Deploy.
8. Buy a domain from the registrar you prefer and attach it in Vercel under Project Settings > Domains.

## Environment variables

Copy `.env.example` to `.env.local` for local development:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ADMIN_EMAIL=your-email@example.com
```

Never expose the service-role key in browser code.

## Important product rule

Review² has two separate concepts:

1. **Experience rating:** the user rates a restaurant or movie.
2. **Review-quality rating:** another user rates a specific written review for usefulness, fairness, clarity, and credibility.

There is no reviewer/person score.

## Next production upgrades

The starter already contains the database structure. Before a public launch, wire the browse/detail pages to Supabase instead of demo data, protect `/admin` with `ADMIN_EMAIL`, add content reporting/moderation, add restaurant/movie search/import, and add terms/privacy/community-guideline pages.
