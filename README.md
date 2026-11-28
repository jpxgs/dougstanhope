# Doug Stanhope website

This is the complete source code for the redesigned Doug Stanhope site (live preview: https://dougstanhope.vercel.app). It is a single-page site built with [Next.js](https://nextjs.org). The code is yours to keep, host, edit and change however you like.

## What's in this folder

| Path | What it is |
|---|---|
| `components/stanhope-content.ts` | **Most of the content you will edit:** past tour years, podcast episodes, video clips and press quotes. |
| `components/stanhope-site.tsx` | The page itself: section layout, navigation, the Books & Stand-up cards, the bio timeline, the "Go deeper" links and the social links. |
| `app/layout.tsx` | Page title, search description, share preview (the image and text shown when the link is posted on social media) and the site's address. |
| `app/globals.css` | All colors, fonts, spacing and the day/night themes. |
| `lib/theme.ts` | Remembers whether a visitor picked day or night mode. |
| `public/images/stanhope/` | Every image on the site (hero, portrait, podcast art, episode art, video thumbnails). |
| `public/` (top level) | Browser tab icons. |
| `next.config.mjs` | Security headers sent with every page. |
| `package.json`, `pnpm-lock.yaml` | The list of software the site needs, pinned to exact tested versions. |

## Running it on your own computer

You only need this to preview changes before publishing them.

1. Install **Node.js** version 20.9 or newer from https://nodejs.org (the "LTS" download).
2. Open a terminal in this folder and turn on the package manager that ships with Node:
   ```
   corepack enable
   ```
3. Install the site's dependencies (one time, or after changing `package.json`):
   ```
   pnpm install
   ```
4. Start a live preview:
   ```
   pnpm dev
   ```
   Open http://localhost:3000. The page reloads by itself every time you save a file.

Before publishing, run both checks. They must finish without errors:
```
pnpm typecheck
pnpm build
```
`typecheck` catches typos in the content files, such as a missing quote or comma. `build` produces the exact version that will go live.

## Common edits

All content lives in plain lists. Each entry sits between `{` and `}`, fields are written as `name: "value",`, and entries are separated by commas. Copy an existing entry, paste it where you want it, and change the text.

**Add or change a podcast episode**: `components/stanhope-content.ts`, list `podcastEpisodes`:
```ts
{
  title: "EP. #154: Episode title",
  date: "Sep 1, 2016",
  description: "One or two sentences about the episode.",
  image: "/images/stanhope/podcast/episode-154.webp",
},
```
Put the cover image in `public/images/stanhope/podcast/` using the same file name. Square images around 500×500 px work best.

**Add a video clip**: `components/stanhope-content.ts`, list `standUpGroups`. Each clip needs a title and its YouTube ID (the part after `watch?v=` in the YouTube address). Save a thumbnail as `public/images/stanhope/videos/<YouTube ID>.jpg` (640×360 px).

**Past tour years**: `components/stanhope-content.ts`, list `tourYears`. The full date-by-date archive is linked from `pastGigsArchive` in `components/stanhope-site.tsx`.

**Press quotes**: `components/stanhope-content.ts`, list `pressQuotes`.

**Books & specials, bio timeline, "Go deeper" links, social links**: `components/stanhope-site.tsx`, lists `workItems`, `timeline`, `sources` and `socialLinks` near the top of the file.

**Navigation**: `components/stanhope-site.tsx`, list `navItems`. Each `href` must match the `id` of a section on the page, for example `#podcast`.

**Photos**: replace a file in `public/images/stanhope/` with a new one of the same name and similar proportions. Use `.webp` or `.jpg` at a sensible size (the hero is 1200×675 px).

**Colors and fonts**: `app/globals.css`. Day-mode colors are defined once in the `.stanhope-site { ... }` block (`--paper`, `--ink`, `--red`, `--yellow`, and so on) and night-mode colors in the `.theme-night` block right below it. Everything else reuses those names.

## Publishing

The site is set up for **Vercel** (https://vercel.com). Check Vercel's current plans before choosing one: its free Hobby plan is meant for personal, non-commercial projects.

1. Put this folder in a GitHub repository, or upload it with the Vercel command-line tool.
2. In Vercel, choose **Add New → Project**, select the repository, and keep the detected settings. Vercel recognizes Next.js and runs `pnpm install` and `pnpm build` itself.
3. Turn on automatic deploys under **Project → Settings → Git** so every saved change on the main branch goes live by itself.

Any host that runs Node.js also works: run `pnpm build`, then `pnpm start` (the site listens on port 3000).

### Moving to dougstanhope.com

1. In the Vercel project, open **Settings → Domains**, add the domain and follow the DNS instructions it shows.
2. Under **Settings → Environment Variables**, add `SITE_URL` with the new address, for example `https://www.dougstanhope.com`, then redeploy. This makes search engines and share previews point to the new domain instead of the `vercel.app` address.
3. Keep the old site on a different address before switching the domain over, so it stays available as an archive.

## Good to know

- **Fonts** (Barlow Condensed and DM Sans) load from Google Fonts at the top of `app/globals.css`.
- **Visitor analytics** use Vercel Web Analytics and only collect data when the site is hosted on Vercel with Analytics turned on in the project. On other hosts it does nothing and can be removed from `app/layout.tsx`.
- **Videos** open in a player on the page and start at 50% volume. Nothing autoplays.
- **Day/night mode** follows the visitor's device setting until they press the toggle, then remembers their choice.
- **Audio and video** stay on the original platforms (All Things Comedy, Apple Podcasts, YouTube, Patreon). This site only links to them.
- **Updating the software**: run `pnpm outdated` to see newer versions, update them, then run `pnpm typecheck` and `pnpm build` before publishing.
