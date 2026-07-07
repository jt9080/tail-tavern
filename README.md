# 🐕 Tail Tavern

A little dog-adoption board with a cozy 16-bit RPG look — the tavern where you
recruit your next companion. Built as a CRUD learning project.

**🌐 Live demo:** [tail-tavern.onrender.com](https://tail-tavern.onrender.com/)

> Hosted on Render's free tier — the first load may take ~50s while the instance
> wakes from sleep, and the database re-seeds on each deploy.

## Features

- Photo-card board of adoptable dogs with status badges (available / pending / adopted)
- Full CRUD: add, view, edit, and delete dogs, plus one-click status changes
- Breed dropdown and breed-accurate photo fetching (dog.ceo, with Wikipedia and
  generic fallbacks when it's down)
- A pixel shiba (and its puppy) trotting across the header on a two-frame walk cycle
- Seed script with a 10-dog starter pack

## Stack

Next.js 16 (App Router, TypeScript, Tailwind v4) · Prisma 7 · SQLite

## Getting started

```bash
npm install
npx prisma migrate dev   # create the local SQLite database
npx prisma db seed       # optional: 10-dog starter pack
npm run dev              # http://localhost:3000
```

## Project layout

- `prisma/schema.prisma` — the `Dog` model
- `app/actions.ts` — all CRUD server actions
- `lib/dogApi.ts` — breed list + layered breed-photo lookup
- `app/api/breed-photo/route.ts` — photo endpoint used by the form
- `components/PixelDog.tsx` — the trotting sprite, drawn rect by rect
