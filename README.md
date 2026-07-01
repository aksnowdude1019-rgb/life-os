# Life OS ⚔️

A gamified life-tracking app — an RPG character sheet for real life. Track five
life domains, complete daily quests to earn XP and levels, keep streaks alive,
and clear weekly boss fights for the big wins.

## Domains

Each domain has its own XP, level, editable daily quest checklist, and a streak
that only advances when **every** quest in that domain is completed on the same
day:

- **Health & Discipline**
- **Business**
- **Trading Discipline**
- **Faith**
- **Relationship**

**Weekly Boss Fights** are bigger, higher-XP milestones (e.g. business
deliverables) tracked separately.

## Leveling

```
level = floor(sqrt(xp / 40)) + 1
```

Overall character level is computed from all domain XP plus completed boss-fight
XP. A toast fires whenever any domain — or your overall level — ticks up.

## Data

Everything is stored in `localStorage` (key `life-os:v1`). No backend, no
accounts. Daily quest checkmarks reset at local midnight; a streak breaks if a
day is missed.

## Development

```bash
npm install
npm run dev      # start Vite dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in
`.github/workflows/deploy.yml`, which builds the app and publishes `dist/` to
GitHub Pages.

**One-time setup:** in the repo, go to **Settings → Pages → Build and
deployment → Source** and select **GitHub Actions**.

The Vite `base` is set to `/life-os/` in `vite.config.ts` to match the repo
name. If you rename the repo, update that value.

## Tech

React · Vite · TypeScript · Tailwind CSS · JetBrains Mono + Inter
