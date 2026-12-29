#!/usr/bin/env python3
"""Validate SEO metadata, canonical URLs, robots directives and the main sitemap."""
from __future__ import annotations

import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITES = ROOT / "sites"
BASE = "https://darkcry10.github.io/"

PUBLIC_SITES = [
    "YourEromenos", "CrimsonSky", "APleaforShelter", "HorrorFilm",
    "MyLIVEHOME", "SmokeInTheKitchen", "los4pilares", "theatlas",
    "MommysPlayground", "TherianCollection", "altar-de-las-bestias",
]
EXPECTED_URLS = {
    BASE,
    BASE + "pilares.html",
    *(BASE + name + "/" for name in PUBLIC_SITES),
}

class SEOParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.meta: dict[str, list[str]] = {}
        self.canonicals: list[str] = []
        self.title_parts: list[str] = []
        self.in_title = False

    def handle_starttag(self, tag: str, attrs) -> None:
        attrs = dict(attrs)
        if tag == "meta":
            key = (attrs.get("name") or attrs.get("property") or "").strip().lower()
            if key:
                self.meta.setdefault(key, []).append(attrs.get("content", "").strip())
        elif tag == "link":
            rel = (attrs.get("rel") or "").lower().split()
            if "canonical" in rel:
                self.canonicals.append((attrs.get("href") or "").strip())
        elif tag == "title":
            self.in_title = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)

def fail(errors: list[str], message: str) -> None:
    errors.append(message)

def validate_page(errors: list[str], label: str, path: Path, expected_url: str,
                  indexable: bool = True, social: bool = True) -> None:
    if not path.is_file():
        fail(errors, f"{label}: missing file {path}")
        return
    parser = SEOParser()
    try:
        parser.feed(path.read_text(encoding="utf-8"))
    except Exception as exc:
        fail(errors, f"{label}: HTML parse error: {exc}")
        return

    title = "".join(parser.title_parts).strip()
    if not title:
        fail(errors, f"{label}: missing title")
    for key in ("description", "author", "robots"):
        if not any(parser.meta.get(key, [])):
            fail(errors, f"{label}: missing meta {key}")

    if parser.canonicals != [expected_url]:
        fail(errors, f"{label}: canonical must occur once and equal {expected_url}; got {parser.canonicals}")

    robots = " ".join(parser.meta.get("robots", [])).lower()
    if indexable and "noindex" in robots:
        fail(errors, f"{label}: public page unexpectedly has noindex")
    if not indexable and "noindex" not in robots:
        fail(errors, f"{label}: private/archive page must retain noindex")
    if not indexable and "nofollow" in robots:
        fail(errors, f"{label}: noindex archive must remain crawlable (remove nofollow)")
        fail(errors, f"{label}: private/archive page must retain noindex")

    if social:
        for key in ("og:title", "og:description", "og:url", "twitter:card",
                    "twitter:title", "twitter:description"):
            if not any(parser.meta.get(key, [])):
                fail(errors, f"{label}: missing social metadata {key}")
        og_urls = parser.meta.get("og:url", [])
        if og_urls and og_urls[0] != expected_url:
            fail(errors, f"{label}: og:url does not match canonical")

def main() -> int:
    errors: list[str] = []

    validate_page(errors, "portal", ROOT / "index.html", BASE)
    validate_page(errors, "four pillars", ROOT / "pilares.html", BASE + "pilares.html")

    for name in PUBLIC_SITES:
        validate_page(errors, name, SITES / name / "index.html", BASE + name + "/")

    # This archive is deliberately excluded from the public sitemap and remains noindex.
    validate_page(errors, "TheInvisibleBoy", SITES / "TheInvisibleBoy" / "index.html",
                  BASE + "TheInvisibleBoy/", indexable=False, social=False)

    robots_path = ROOT / "robots.txt"
    if not robots_path.is_file() or "Sitemap: " + BASE + "sitemap.xml" not in robots_path.read_text(encoding="utf-8"):
        fail(errors, "robots.txt: missing sitemap declaration")

    sitemap_path = ROOT / "sitemap.xml"
    if not sitemap_path.is_file():
        fail(errors, "missing sitemap.xml")
    else:
        try:
            tree = ET.parse(sitemap_path)
            ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
            locs = [node.text.strip() for node in tree.findall(".//sm:loc", ns) if node.text]
            if len(locs) != len(set(locs)):
                fail(errors, "sitemap.xml: duplicate URLs")
            actual = set(locs)
            missing = EXPECTED_URLS - actual
            unexpected = actual - EXPECTED_URLS
            if missing:
                fail(errors, "sitemap.xml: missing " + ", ".join(sorted(missing)))
            if unexpected:
                fail(errors, "sitemap.xml: unexpected URLs " + ", ".join(sorted(unexpected)))
            if any("TheInvisibleBoy" in url for url in actual):
                fail(errors, "sitemap.xml: noindex archive must not be listed")
        except ET.ParseError as exc:
            fail(errors, f"sitemap.xml: invalid XML: {exc}")

    # Keep the important discovery paths connected from the main portal.
    main_html = (ROOT / "index.html").read_text(encoding="utf-8")
    app_js = (ROOT / "app.js").read_text(encoding="utf-8")
    for url in (BASE + "los4pilares/", BASE + "theatlas/",
                BASE + "TherianCollection/", BASE + "altar-de-las-bestias/",
                BASE + "TheInvisibleBoy/"):
        if url not in main_html and url not in app_js:
            fail(errors, f"portal: missing internal discovery link {url}")

    if errors:
        print("SEO validation FAILED:")
        for item in errors:
            print(" - " + item)
        return 1

    print(f"SEO validation passed: {len(PUBLIC_SITES) + 3} pages, canonical URLs, social metadata, robots and sitemap.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
