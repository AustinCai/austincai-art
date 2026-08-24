# austincai.com

Austin's Art, migrated off Weebly. Astro, built to static HTML, deployed to
GitHub Pages at [austincai.com](https://austincai.com).

The design is "the Darkroom": one committed dark theme where each work is a
white-matted print on a near-black wall, and prints develop out of the dark —
on hover from the home-page index, on scroll inside a work's page. Type is
Schibsted Grotesk + Space Mono; the accent is safelight red. Without
JavaScript (or with reduced motion) every print is simply visible.

## Layout

```
archive/weebly/       raw Weebly HTML, exactly as served (provenance)
public/images/        every image variant Weebly had, byte-for-byte —
                      except the two portrait photos of Austin (About,
                      Taiko), removed on purpose; recover from git
                      history if ever wanted, and don't re-add via
                      harvest.py
public/manifest.json  what came from where: source URL, sha256, size
src/data/works.ts     the catalogue — source of truth, edit by hand
src/layouts/          Shell.astro: head, header, footer, develop-on-scroll
src/components/       Print.astro (one matted print), Redirect.astro
src/pages/            index (the index + easel), [slug] (work pages),
                      about, no, plus one stub per legacy redirect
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

Five old URLs no longer have their own page and are emitted as meta-refresh
redirects instead: `/seated-one.html`, `/seated-two.html`, `/seated-three.html`
land on their anchor inside `/seated-series.html`; `/installation.html` and
`/illustration.html` land on the matching group on the home index.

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
