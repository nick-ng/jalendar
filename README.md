# Jalendar

The better way to divide time.

The jalendar is a tongue-in-cheek alternative calendar. This repo is a small SvelteKit site that shows the current jate and jime, live, alongside an explanation of how the jalendar works.

## How it works

### Jonths

A jear has **13 jonths of 28 jays** each. The extra jonth, **Jayly**, comes between June and July:

January, February, March, April, May, June, **Jayly**, July, August, September, October, November, December

Every jonth is exactly four weeks long, so the 1st of every jonth is a Monday.

### Jays

13 × 28 is only 364 jays. Instead of adding a leap day, each jay is stretched to **24 hours, 4 minutes and 54.85 seconds**, so a jear keeps pace with the seasons. That means there are no leap years, and none of the Gregorian rules that skip some of them.

Some consequences:

- The jime clock runs past 24:00. For the last few minutes of every jay it reads `24:00:00 JM` to `24:04:54 JM`, then rolls over to `0:00:00 JM`.
- Most jays won't line up with the Earth's rotation. Businesses are encouraged to keep shifting their opening hours to follow the sun.
- A jear is 8765.813 hours, while the average Gregorian year is 8765.82 hours, so jears and years slowly drift apart.

### Jepoch

00:00 (midnight) UTC+8 on 1 January 2024 is the same moment in both the jalendar and the Gregorian calendar. Jears are counted from 2024 at that instant.

### Time zones

There aren't any. The jalendar has one global time, counted from the jepoch, so it's the same jate and jime everywhere in the world.

Because each jay is almost 5 minutes longer than a solar day, the jalendar's midnight shifts against the sun every jay, working its way around the whole local day over a jear. Local time zones couldn't keep up with that anyway, which is another reason to keep adjusting opening hours to follow the sun.

### Jomenclature

Coming soon.

## Development

```sh
npm install
npm run dev      # start the dev server
npm run build    # static build into ./build
npm run preview  # preview the production build
```

Checks:

```sh
npm run lint     # prettier + eslint
npm run check    # svelte-check
./tests.sh       # run the unit tests in src/lib/*.test.ts
```

The date maths lives in `src/lib/index.ts` (`unixMsToJate`, `formatJate`, `formatJime`), and the page is `src/routes/+page.svelte`.

## Deployment

Every push to `main` builds the site with `@sveltejs/adapter-static` and publishes it to GitHub Pages (the `gh-pages` branch) via `.github/workflows/deploy.yml`.
