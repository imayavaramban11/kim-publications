# Kim Publications

A production-oriented Next.js 15 publishing house and bookstore with TypeScript, Tailwind, Framer Motion, Shadcn-style components, and Supabase.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add Supabase credentials to `.env.local`, run `supabase/schema.sql` in the Supabase SQL editor, and create a public `manuscripts` storage bucket for manuscript uploads. Without credentials the UI remains fully explorable in demo mode.

## Production

Set the four variables documented in `.env.example`, deploy to Vercel, and update the Supabase Auth site URL and redirect allow-list. Admin authorization should be tied to a `profiles.role = 'admin'` claim before launch.
