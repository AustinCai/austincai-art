# austincai.com

Austin's Art, migrated off Weebly. Astro, built to static HTML, deployed to
GitHub Pages at [austincai.com](https://austincai.com).

The styling here is deliberately plain — the point of this pass was to get the
content and every original image off Weebly intact, not to reproduce the Weebly
theme. Restyle by editing `src/layouts/Layout.astro`, `src/components/`, and
`src/styles/global.css`; the content model underneath stays as it is.

## Layout

```
archive/weebly/       raw Weebly HTML, exactly as served (provenance)
public/images/        every image variant Weebly had, byte-for-byte
public/manifest.json  what came from where: source URL, sha256, size
src/data/pages.ts     the content model — source of truth, edit by hand
src/layouts/          page shell: header, nav, backgrounds, footer
src/components/       Blocks.astro renders one content block per type
scripts/harvest.py    re-downloads the archive from Weebly (stdlib only)
scripts/extract_content.py   one-time: archive/ -> src/data/pages.ts
```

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
`/about.html`, `/seated-one.html`, and so on — the exact URLs Weebly published.
Any existing link or bookmark keeps working. Renaming a slug in
`src/data/pages.ts` changes its URL, so don't, unless you want to break those.

`/no.html` is unlinked from the nav on purpose; About's "LinkedIn" icon points
at it. It was a joke on the original site and it still is.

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

Nothing is optimised at build time. If page weight becomes a problem, move the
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
