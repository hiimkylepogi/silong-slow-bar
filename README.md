# Silong Coffee House Tagaytay

Unofficial portfolio concept website for Silong Slow Bar, a coffee shop in Tagaytay. Built with Next.js and Tailwind CSS.

## Run

- `npm run dev` starts the site at http://localhost:3000
- `npm run build` checks and builds it

## Edit

- `lib/menu.ts`: menu items and prices
- `lib/site.ts`: address, links and reviews
- `lib/hours.ts`: opening hours, including the December 2026 Tuesday schedule
- `app/opengraph-image.jpg`: link preview image
- `public/images`: logo and photos

## Private preview

`proxy.ts` locks every built page and image behind a password. Set `SITE_PASSWORD` in the host's environment variables, then sign in with any username. `npm run dev` stays open. Get the shop's permission before removing the lock.
