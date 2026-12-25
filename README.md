# Arav Neil Dey: personal site

React, TypeScript, Vite, Tailwind CSS 4 and Motion.

    npm install
    npm run dev       # local development
    npm run build     # type-check, build and prerender into dist/
    npm run preview   # serve the built site

`dist/` is a static site that runs on any host, at a domain root or in a sub-folder.
Every push to `main` builds the site and puts it on GitHub Pages (`.github/workflows/deploy.yml`), which also fills in the
address social previews need. On any other host, set `VITE_SITE_URL` in `.env` before building.

## Editing

**Add Arav's portrait.** Put the photo in `public/` (portrait orientation, about 1600 × 2000 px, JPEG or WebP, ideally under
400 KB) and set `person.portrait` in `src/content.ts`, e.g. `'./arav.jpg'`. It replaces the bow and arrow on the cover.

All copy and data live in `src/content.ts`. Colours and the type scale are at the top of `src/index.css`.

**Add a case-study page.** Give a project in `content.ts` a `caseStudy` (see boAt or Tata.ev). The page at
`#case-<slug>` and its link on the home page appear automatically. The Gilded Paw doesn't have one yet.

**Documents.** The resume and project PDFs are in `public/documents/`. To update one, replace the file and keep its name.
To add one to a project, set `document` on it in `content.ts`.
Check a file for personal details before adding it, since everything here is public.

**Paper grain.** In `src/assets`, applied with the `textured` (light) and `textured-ink` (dark) classes. `scripts/make-paper.py` regenerates it.

**Motion.** The pieces are in `src/components/motion.tsx`, with timings under "Opening sequence" and "Staged motion" in
`src/index.css`. All of it switches off for visitors who ask their device for reduced motion.

**Add project images.** Put files in `public/work/` and list them in that case study:

    images: [{ src: './work/bare-who.jpg', width: 1600, height: 900, alt: 'BARE wordmark', caption: 'Wordmark' }]

`half: true` puts two side by side. `cover` opens the page. The home-page folders (their speed is `SPEED` in `FolderStrip.tsx`) and shadow pictures are the `folders` and
`shadows` lists in `content.ts`. The shadow drawings and their movement are in `src/components/Shadow.tsx`, with timings under
"Shadow pictures" in `src/index.css`.

**Replace the Gilded Paw lettering.** Edit the `GildedPaw` component in `src/sections/Work.tsx`.

## Where the facts come from

The CV is the source of truth. The boAt and Tata.ev figures come from the final project decks; Tata.ev figures are
plan targets, and are labelled that way on the site. BARE's 70% and 65% survey figures, its target
audience and the shadow captions come from Arav's own version of the site. Everpaw is a fictional brand from an individual assignment and is not
on the CV.
