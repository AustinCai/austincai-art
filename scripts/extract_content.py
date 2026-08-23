#!/usr/bin/env python3
"""One-time migration helper: archive/weebly/*.html  ->  src/data/pages.ts

`harvest.py` archives the Weebly source; this reads that archive and derives the
content model the Astro pages render from. It ran once during the migration and
is kept for provenance — src/data/pages.ts is the source of truth now, so edit
that by hand and only re-run this if you want to re-derive from the archive.

Needs beautifulsoup4 + lxml (unlike harvest.py, which is stdlib-only):
    pip install beautifulsoup4 lxml
"""

import json
import os
import re

from bs4 import BeautifulSoup, NavigableString

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARCHIVE = os.path.join(ROOT, "archive", "weebly")
OUT = os.path.join(ROOT, "src", "data", "pages.ts")
PRE = "/uploads/4/5/0/5/45055093/"

ORDER = [
    "index.html", "installation.html", "seated-series.html", "seated-one.html",
    "seated-two.html", "seated-three.html", "waterbottles.html", "levity.html",
    "organic-machinery.html", "toilet-tapestry.html", "neon-form.html",
    "illustration.html", "as-we-reach.html", "ambivalent.html", "life-and-death.html",
    "figure-drawings.html", "doodles.html", "performance.html", "about.html", "no.html",
]

ZWSP = "​"


def image_path(url):
    """A Weebly upload URL reduced to its path under public/images/."""
    if not url:
        return None
    url = url.split("?")[0]
    if url.startswith("http"):
        url = "/" + url.split("/", 3)[3]
    return url[len(PRE):] if url.startswith(PRE) else url


def gallery_image(url):
    """A slideshow frame plus its full-resolution "_orig" twin, if harvest got one.

    Weebly slideshows list only the downscaled frame; the full upload sits beside
    it under the same name with an _orig suffix. Resolved here against what is
    actually on disk rather than guessed at render time.
    """
    src = image_path(url)
    stem, _, ext = src.rpartition(".")
    full = f"{stem}_orig.{ext}"
    on_disk = os.path.exists(os.path.join(ROOT, "public", "images", full))
    return {"src": src, "full": full if on_disk else None}


def inline_html(node):
    """Text with <a>/<br>/<strong>/<em> kept, every other wrapper flattened."""
    out = []
    for el in node.children:
        if isinstance(el, NavigableString):
            out.append(str(el))
        elif el.name == "br":
            out.append("<br>")
        elif el.name == "a" and el.get("href"):
            href = el["href"]
            # The LinkedIn "easter egg" link is written absolute; make it local
            # so it works off the live domain too.
            href = href.replace("https://www.austincai.com", "")
            out.append(f'<a href="{href}">{inline_html(el)}</a>')
        elif el.name in ("strong", "b"):
            out.append(f"<strong>{inline_html(el)}</strong>")
        elif el.name in ("em", "i"):
            out.append(f"<em>{inline_html(el)}</em>")
        else:
            out.append(inline_html(el))
    return re.sub(r"[ \t]+", " ", "".join(out)).replace(ZWSP, "").strip()


def blocks_in(scope):
    out = []
    for el in scope.find_all(["h2", "img", "iframe", "script", "a", "div"]):
        cls = el.get("class") or []
        if el.name == "h2" and "wsite-content-title" in cls:
            out.append({"type": "title", "text": el.get_text(" ", strip=True).replace(ZWSP, "")})
        elif el.name == "img":
            link = el.find_parent("a")
            out.append({
                "type": "image",
                "src": image_path(el.get("src")),
                "full": image_path(link.get("href")) if link and link.get("href") else None,
                "alt": el.get("alt") or "",
            })
        elif el.name == "iframe" and "youtube" in (el.get("src") or ""):
            out.append({"type": "youtube", "id": re.search(r"/embed/([^?]+)", el["src"]).group(1)})
        elif el.name == "a" and "wsite-button" in cls:
            out.append({"type": "button", "href": el["href"], "label": el.get_text(" ", strip=True)})
        elif el.name == "a" and "wsite-social-item" in cls:
            link = {
                "href": el["href"].replace("https://www.austincai.com", ""),
                "label": el.get("aria-label") or el.get("alt") or "",
            }
            # Weebly's social widget is one element rendering several icons;
            # keep it as one block so it lays out as a row.
            if out and out[-1]["type"] == "socials":
                if link not in out[-1]["links"]:
                    out[-1]["links"].append(link)
            else:
                out.append({"type": "socials", "links": [link]})
        elif el.name == "div" and "paragraph" in cls:
            html = inline_html(el)
            if html:
                out.append({"type": "text", "html": html})
        elif el.name == "script":
            m = re.search(r"images:(\[.*?\])\}\)", el.string or "", re.S)
            if m:
                out.append({
                    "type": "gallery",
                    "images": [gallery_image("/uploads/" + e["url"]) for e in json.loads(m.group(1))],
                })

    # find_all walks nested matches, so identical neighbours can appear twice.
    deduped = []
    for block in out:
        if deduped and deduped[-1] == block:
            continue
        deduped.append(block)
    return deduped


def parse_nav(soup):
    root = soup.select_one("ul.wsite-menu-default")

    def walk(ul):
        items = []
        for li in ul.find_all("li", recursive=False):
            link = li.find("a", recursive=False) or li.select_one(":scope > .wsite-menu-item-wrap > a")
            if not link:
                continue
            # Weebly appends a ">" affordance to labels that have a submenu.
            label = link.get_text(" ", strip=True).rstrip(" >")
            item = {"label": label, "href": link.get("href")}
            sub = li.select_one(":scope > ul, :scope > div > ul")
            if sub:
                item["children"] = walk(sub)
            items.append(item)
        return items

    return walk(root)


def parse_page(name):
    html = open(os.path.join(ARCHIVE, name), encoding="utf-8", errors="replace").read()
    soup = BeautifulSoup(html, "lxml")
    for junk in soup.select(
        ".mobile-nav, .paris-header, .footer-wrap, #weebly-footer-signup-container-v3"
    ):
        junk.decompose()
    content = soup.select_one("#wsite-content")

    # The photo Weebly fixes behind the whole page, via an injected <style>.
    m = re.search(r'\.wsite-background\s*\{background-image:\s*url\("([^"]+)"\)', html)
    background = image_path(m.group(1)) if m else None
    m = re.search(r"\.wsite-background\s*\{[^}]*?background-position:\s*([^!;}]+)", html)
    background_position = m.group(1).strip() if m else None

    # Doodles and Performance sit under a full-width titled banner.
    banner = None
    header = soup.select_one(".wsite-header-elements .wsite-header-section")
    if header:
        m = re.search(r'url\((?:&quot;|")?([^")&]+)', header.get("style", ""))
        banner = {
            "background": image_path(m.group(1)),
            "title": header.get_text(" ", strip=True),
        }

    sections = []
    for wrap in content.select(".wsite-section-wrap"):
        section = wrap.select_one(".wsite-section")
        style = section.get("style", "") if section else ""
        m = re.search(r'background-image:\s*url\("?([^")]+)"?\)', style)
        pos = re.search(r"background-position:\s*([^;]+)", style)
        sections.append({
            "background": image_path(m.group(1)) if m and "uploads" in m.group(1) else None,
            "backgroundPosition": pos.group(1).strip() if pos else None,
            "blocks": blocks_in(section),
        })
    if not sections:
        sections = [{"background": None, "backgroundPosition": None, "blocks": blocks_in(content)}]

    return {
        "slug": "" if name == "index.html" else name[: -len(".html")],
        "title": (soup.find("title").get_text()
                  .replace(" - Austin's Art", "").replace("Austin's Art - ", "").strip()),
        "background": background,
        "backgroundPosition": background_position,
        "banner": banner,
        "sections": sections,
    }


def prune(value):
    """Drop absent keys so the generated TypeScript stays readable.

    Empty strings survive: the home page's slug is legitimately "".
    """
    if isinstance(value, dict):
        return {k: prune(v) for k, v in value.items() if v not in (None, [], {})}
    if isinstance(value, list):
        return [prune(v) for v in value]
    return value


HEADER = '''// Content of austincai.weebly.com, derived from archive/weebly/ by
// scripts/extract_content.py. This file is the source of truth now — edit it
// directly; re-running the script overwrites it.
//
// Image paths are relative to public/images/. Every original the Weebly site
// exposed is on disk (see public/manifest.json); `full` is the higher-resolution
// upload that the thumbnail linked to.

export type Block =
  | { type: "title"; text: string }
  | { type: "text"; html: string }
  | { type: "button"; href: string; label: string }
  | { type: "socials"; links: { href: string; label: string }[] }
  | { type: "image"; src: string; full?: string; alt?: string }
  | { type: "youtube"; id: string }
  | { type: "gallery"; images: { src: string; full?: string }[] };

export interface Section {
  background?: string;
  backgroundPosition?: string;
  blocks: Block[];
}

export interface Page {
  /** "" for the home page; otherwise the Weebly slug, e.g. "seated-one". */
  slug: string;
  title: string;
  background?: string;
  backgroundPosition?: string;
  banner?: { background: string; title: string };
  sections: Section[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const siteTitle = "Austin's Art";

'''


def main():
    soup = BeautifulSoup(
        open(os.path.join(ARCHIVE, "index.html"), encoding="utf-8", errors="replace").read(),
        "lxml",
    )
    nav = parse_nav(soup)
    pages = [parse_page(n) for n in ORDER]

    with open(OUT, "w") as f:
        f.write(HEADER)
        f.write("export const nav: NavItem[] = ")
        f.write(json.dumps(prune(nav), indent=2))
        f.write(";\n\nexport const pages: Page[] = ")
        f.write(json.dumps(prune(pages), indent=2))
        f.write(";\n")

    print(f"wrote {OUT}: {len(pages)} pages, {len(nav)} top-level nav items")


if __name__ == "__main__":
    main()
