# austincai.com

Austin's personal site: work, art, travel and writing. Astro, built to static
HTML, deployed to GitHub Pages at [austincai.com](https://austincai.com).

The design is "the Periodical": the site is a magazine. The home page is a
cover (a Didone nameplate, a cover story, a table of contents) and there are
four departments, each with its own spot colour:

| Department | Page | Where its content lives |
|---|---|---|
| Work | `/work.html` | `src/data/career.ts` |
| Studio | `/studio.html` and one page per work | `src/data/works.ts` |
| Field Notes | `/field-notes.html` and one page per trip | `src/content/field-notes/*.md` |
| Writing | `/writing.html` and one page per essay | `src/content/writing/*.md` |

Type is Bodoni Moda, Newsreader and Archivo. No JavaScript.

## Adding content

- **A trip:** put the photos in `public/images/travel/<trip>/` (resized to
  about 2000px; photos that pair up side by side look best cropped to 3:4),
  copy `src/content/field-notes/guatemala.md`, and list the photos at the top.
- **An essay:** copy `src/content/writing/sample-essay.md`.
- **The résumé:** fill in the `[BRACKETED]` placeholders in `src/data/career.ts`.
- **The cover story:** change the slug at the top of `src/pages/index.astro`.

Entries with `draft: true` show under `npm run dev` and are left out of the
built site. The sample essay is a draft.

## Layout

```
archive/weebly/       raw Weebly HTML, exactly as served (provenance)
public/images/        every image variant Weebly had, byte-for-byte —
                      except the two portrait photos of Austin (About,
                      Taiko), removed on purpose; recover from git
                      history if ever wanted, and don't re-add via
                      harvest.py
public/manifest.json  what came from where: source URL, sha256, size
public/images/web/    the copies the site displays, built by
                      scripts/prepare_images.mjs (frames trimmed, ≤2000px)
public/images/travel/ Field Notes photographs
src/data/works.ts     the art catalogue — source of truth, edit by hand
src/data/career.ts    the Work page
src/content/          Field Notes and Writing, one Markdown file per entry
src/layouts/          Shell.astro: head, nameplate, department nav, colophon
src/components/       Redirect.astro
src/pages/            index (the cover), work, studio, field-notes, writing,
                      [slug] (a studio work), about, no, plus one stub per
                      legacy redirect
scripts/harvest.py    re-downloads the archive from Weebly (stdlib only)
scripts/extract_content.py   one-time: archive/ -> the retired pages.ts model
```

The catalogue in `src/data/works.ts` groups works the way the old nav did
(Installation / Illustration / Doodles / Performance); a work owns all of its
images (Seated Series holds all three Seated installations), its YouTube ids,
and any prose. Numbers on the site are derived from array order.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview
npm run check    # typecheck
```

## URLs

`astro.config.mjs` sets `build.format: "file"`, so pages are emitted as
`/about.html`, `/seated-series.html`, and so on — the exact URLs Weebly
published. Any existing link or bookmark keeps working. Renaming a slug in
`src/data/works.ts` changes its URL, so don't, unless you want to break those.

Three old URLs no longer have their own page and are emitted as meta-refresh
redirects instead: `/seated-one.html`, `/seated-two.html`, `/seated-three.html`
land on their anchor inside `/seated-series.html`. `/installation.html` and
`/illustration.html` each show one studio category in full; the studio index
links to them from the category's title.

`/no.html` is unlinked. It was the old site's "No LinkedIn. Just art." joke;
the address still works and now points at the Work page.

## Images

Weebly stored up to three files per upload and the page only ever displayed the
smallest one:

| variant | example | size |
|---|---|---|
| what `<img src>` rendered | `bronze-man-final_1.jpg` | 198 KB |
| the `_orig` twin | `img-20180825-171441_orig.jpg` | 246 KB (vs 42 KB shown) |
| the upload behind the `<a href>` | `bronze_man_final_1.jpg` | **1,012 KB** |

Some of those are genuinely different files rather than downscales — Seated One
displays a 1 MB PNG composite but links a 3 MB JPG. So `harvest.py` probes every
naming variant it can derive from each reference and keeps each distinct one,
un-re-encoded and un-resized. 128 files, 55 MB.

In the rendered pages, an artwork's thumbnail links to its full-resolution
upload where one exists (`full` in `pages.ts`); the same goes for each frame of
the Doodles gallery.

The site displays copies, never the uploads themselves. Many uploads have a
black frame baked in, uneven from side to side, so `scripts/prepare_images.mjs`
trims it and redraws it at one even width (a composite's frame matches its own
gutters); a work photographed on a black ground is trimmed to the object and
given a wider even margin. It writes JPEGs, at most 2000px, to
`public/images/web/`. Re-run it after adding or changing an image in
`works.ts`:

```sh
node scripts/prepare_images.mjs
```

Nothing else is optimised at build time. If page weight becomes a problem, move the
displayed images into `src/assets/` and run them through `astro:assets` — the
originals in `public/images/` stay untouched either way.

## Re-running the harvest

`harvest.py` is idempotent: it skips anything already on disk, so it only fetches
what is missing. It needs the Weebly site to still be up.

```sh
python3 scripts/harvest.py
```

`extract_content.py` regenerates `src/data/pages.ts` from `archive/weebly/` and
**overwrites hand edits**. It ran once during the migration and is kept for
provenance. It needs `beautifulsoup4` and `lxml`.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds and publishes to Pages.
The custom domain lives in `public/CNAME` and in the repo's Pages settings.

### DNS

`austincai.com` was bought through Weebly but its DNS is hosted at
register.com. Point it at GitHub:

| Host | Type | Value |
|---|---|---|
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `austincai.github.io` |

Replace the existing apex A record (`199.34.228.159`, Weebly) and the `www` A
record pointing at the same address. AAAA records are optional:
`2606:50c0:8000::153` through `2606:50c0:8003::153`.

Once DNS resolves, GitHub issues the TLS certificate on its own; turn on
**Enforce HTTPS** in Settings → Pages after it appears. Until then the apex
serves over HTTP and `austincai.github.io/austincai-art/` redirects to it.
