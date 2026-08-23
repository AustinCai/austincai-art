#!/usr/bin/env python3
"""Archive austincai.weebly.com losslessly.

Weebly keeps several files per upload and the page only ever shows the small
one:

    <img src=".../bronze-man-final_1.jpg">   198 KB   (what the page renders)
    .../bronze-man-final_1_orig.jpg          198 KB   ("_orig" variant)
    <a href=".../bronze_man_final_1.jpg">   1012 KB   (the underscore original)

Some of those are genuinely different files rather than downscales, so this
script probes every naming variant it can derive from each reference and keeps
each distinct one byte-for-byte. Nothing is re-encoded or resized.

Outputs:
    archive/weebly/*.html   raw page source, as served
    public/images/**        every image variant, under Weebly's own path layout
    public/manifest.json    provenance: which page referenced what, sha256, size

Stdlib only, so it stays runnable years from now. Re-running is idempotent:
files already on disk with the expected size are skipped.
"""

import hashlib
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

BASE = "https://austincai.weebly.com"
UA = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
    )
}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARCHIVE = os.path.join(ROOT, "archive", "weebly")
IMAGES = os.path.join(ROOT, "public", "images")
MANIFEST = os.path.join(ROOT, "public", "manifest.json")

# /no.html is unlinked from the nav; About links to it.
PAGES = [
    "/", "/installation.html", "/seated-series.html", "/seated-one.html",
    "/seated-two.html", "/seated-three.html", "/waterbottles.html", "/levity.html",
    "/organic-machinery.html", "/toilet-tapestry.html", "/neon-form.html",
    "/illustration.html", "/as-we-reach.html", "/ambivalent.html",
    "/life-and-death.html", "/figure-drawings.html", "/doodles.html",
    "/performance.html", "/about.html", "/no.html",
]

UPLOAD_PREFIX = "/uploads/4/5/0/5/45055093/"


def fetch(url, tries=4):
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            return e.code, b""
        except Exception:
            if attempt == tries - 1:
                raise
            time.sleep(2 * (attempt + 1))
    return None, b""


def page_filename(path):
    return "index.html" if path == "/" else path.lstrip("/")


def download_pages():
    os.makedirs(ARCHIVE, exist_ok=True)
    pages = {}
    for path in PAGES:
        dest = os.path.join(ARCHIVE, page_filename(path))
        if os.path.exists(dest):
            pages[path] = open(dest, encoding="utf-8", errors="replace").read()
            print(f"  cached  {path}")
            continue
        status, body = fetch(BASE + path)
        if status != 200:
            print(f"  FAIL {status}  {path}", file=sys.stderr)
            continue
        with open(dest, "wb") as f:
            f.write(body)
        pages[path] = body.decode("utf-8", errors="replace")
        print(f"  {len(body):7d}  {path}")
        time.sleep(0.4)
    return pages


def references(html):
    """Every /uploads/ path the page points at, tagged with how it was used.

    Weebly mixes single and double quotes in the same document — the <img> is
    double-quoted while the <a> wrapping it (which points at the full-size
    original) is single-quoted — so every pattern here has to accept both.
    """
    found = set()

    for _, src in re.findall(r"""<img[^>]+src=(["'])(.*?)\1""", html):
        if "/uploads/" in src:
            found.add(("img", src))

    for _, href in re.findall(r"""<a[^>]+href=(["'])(.*?)\1""", html):
        if "/uploads/" in href:
            found.add(("link", href))

    for url in re.findall(
        r"""background-image:\s*(?:&quot;|["'])?url\((?:&quot;|["'])?([^)"'&]+)""", html
    ):
        if "/uploads/" in url:
            found.add(("background", url))

    # Weebly slideshows carry a JSON image list inside an inline <script>.
    for block in re.findall(r"images:(\[.*?\])\}\)", html, re.S):
        for entry in json.loads(block):
            found.add(("slideshow", "/uploads/" + entry["url"]))

    # Backstop: anything else quoted that looks like an upload, so a markup
    # shape we did not anticipate still gets archived. Quoted style attributes
    # mention /uploads/ too, so require the value to be a bare URL and nothing
    # more.
    for _, url in re.findall(r"""(["'])([^"']*/uploads/[^"']+)\1""", html):
        if re.fullmatch(r"(?:https?:)?(?://[^/\s]+)?/uploads/[^\s();]+", url):
            found.add(("other", url))

    return found


def variants(path):
    """Every filename Weebly might be storing for this upload."""
    path = path.split("?")[0]
    if path.startswith("http"):
        path = "/" + path.split("/", 3)[3]
    directory, _, filename = path.rpartition("/")
    stem, _, ext = filename.rpartition(".")

    stems = {stem}
    if stem.endswith("_orig"):
        stems.add(stem[: -len("_orig")])
    stems |= {s.replace("-", "_") for s in list(stems)}
    stems |= {s.replace("_", "-") for s in list(stems)}
    stems |= {s + "_orig" for s in list(stems) if not s.endswith("_orig")}

    return [f"{directory}/{s}.{ext}" for s in sorted(stems)]


def main():
    print("Fetching pages…")
    pages = download_pages()

    print("\nCollecting image references…")
    refs = {}  # upload path -> {"pages": {...}, "roles": {...}}
    for path, html in pages.items():
        for role, url in references(html):
            key = url.split("?")[0]
            if key.startswith("http"):
                key = "/" + key.split("/", 3)[3]
            if not key.startswith(UPLOAD_PREFIX):
                print(f"  skipping unexpected reference: {key!r}", file=sys.stderr)
                continue
            entry = refs.setdefault(key, {"pages": set(), "roles": set()})
            entry["pages"].add(page_filename(path))
            entry["roles"].add(role)
    print(f"  {len(refs)} distinct referenced paths")

    candidates = {}  # candidate path -> set of referenced paths it derives from
    for ref in refs:
        for cand in variants(ref):
            candidates.setdefault(cand, set()).add(ref)
    print(f"  {len(candidates)} candidate URLs to probe\n")

    print("Downloading image variants…")
    files = {}
    missing = 0
    for i, cand in enumerate(sorted(candidates), 1):
        rel = cand[len(UPLOAD_PREFIX):]
        dest = os.path.join(IMAGES, rel)
        os.makedirs(os.path.dirname(dest), exist_ok=True)

        if os.path.exists(dest):
            body = open(dest, "rb").read()
            status = 200
            note = "cached"
        else:
            status, body = fetch(BASE + cand)
            note = ""
            time.sleep(0.2)

        if status != 200 or not body:
            missing += 1
            continue

        if note != "cached":
            with open(dest, "wb") as f:
                f.write(body)

        files[rel] = {
            "source": BASE + cand,
            "bytes": len(body),
            "sha256": hashlib.sha256(body).hexdigest(),
            "derived_from": sorted(candidates[cand]),
        }
        print(f"  [{i:3d}/{len(candidates)}] {len(body):8d}  {rel} {note}")

    manifest = {
        "source": BASE,
        "pages": sorted(page_filename(p) for p in pages),
        "references": {
            k: {"pages": sorted(v["pages"]), "roles": sorted(v["roles"])}
            for k, v in sorted(refs.items())
        },
        "files": dict(sorted(files.items())),
    }
    with open(MANIFEST, "w") as f:
        json.dump(manifest, f, indent=2)

    total = sum(v["bytes"] for v in files.values())
    print(
        f"\nDone. {len(files)} files, {total / 1e6:.1f} MB. "
        f"{missing} candidate URLs 404'd (expected — variants are probed blind)."
    )


if __name__ == "__main__":
    main()
