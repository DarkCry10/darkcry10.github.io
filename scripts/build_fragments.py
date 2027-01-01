#!/usr/bin/env python3
"""
Genera la sección estática rastreable de fragmentos de letras, el bloque JSON-LD
(MusicGroup + MusicComposition) en index.html y el mapa de fragmentos en app.js
a partir de data/fragments-169.json.
"""
from __future__ import annotations

import html
import json
import re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "fragments-169.json"
INDEX_PATH = ROOT / "index.html"
APP_JS_PATH = ROOT / "app.js"
BASE_URL = "https://darkcry10.github.io/"

ERA_ORDER = [
    ("era-1", "Era 1.0 · The Invisible Boy"),
    ("era-1-es", "Era 1.0 · Versiones en español y ecos"),
    ("era-2", "Era 2.0 · When We Were Young / Ceniza y fuego"),
    ("era-3", "Era 3.0 · The Awakening / Echoes of Blue"),
    ("era-0", "Álbum 0 · The Dark Side of the Moon & DCX"),
    ("era-4", "Era 4.0 · The Ice Throne / I'm Bad, So Bad"),
    ("black-tuesday", "Black Tuesday EP"),
    ("shadow-ban", "Shadow & Ban"),
    ("poems-misc", "Compilación · Poemas y canciones del archivo"),
    ("dolly-archive", "Archivo Dolly / Bad Baby (solo registro)"),
]

SAME_AS = [
    "https://open.spotify.com/artist/6F8eJq3A26DYKtYW4e17Qq",
    "https://www.youtube.com/@darkcry1.0lyrics",
    "https://www.youtube.com/@darkcry1.0music",
    "https://www.instagram.com/darkcry1.0",
    "https://www.tiktok.com/@darkcry1.0music",
    "https://www.tiktok.com/@darkcry1.0",
    "https://x.com/DarkCry1_0",
    "https://www.musixmatch.com/artist/DarkCry-1-0",
    "https://www.pinterest.com/darkcry10/",
]

ARTIST_NOTE = "La letra completa se facilita previa autorización del artista."


def replace_between(text: str, start_marker: str, end_marker: str, replacement: str) -> str:
    pattern = re.compile(
        re.escape(start_marker) + r".*?" + re.escape(end_marker),
        re.DOTALL,
    )
    if not pattern.search(text):
        raise RuntimeError(f"Markers not found: {start_marker} ... {end_marker}")
    return pattern.sub(lambda _: f"{start_marker}\n{replacement}\n{end_marker}", text, count=1)


def build_jsonld(works: list[dict]) -> str:
    music_group = {
        "@type": "MusicGroup",
        "@id": f"{BASE_URL}#darkcry-1-0",
        "name": "DarkCry 1.0",
        "url": BASE_URL,
        "logo": f"{BASE_URL}assets/DarkCry%201.0%20logo%202.1.png",
        "image": f"{BASE_URL}assets/dcx_logo.png",
        "description": (
            "Universo musical, poético y narrativo creado por Jesús Ríos Vásquez. "
            "Reúne personajes, álbumes conceptuales, diarios, archivos visuales y "
            "fragmentos públicos seleccionados de poemas y letras."
        ),
        "foundingLocation": "Chile",
        "sameAs": SAME_AS,
        "member": [
            {"@type": "Person", "name": "Invisible Boy (I.B.)"},
            {"@type": "Person", "name": "Violet"},
            {"@type": "Person", "name": "DCX"},
            {"@type": "Person", "name": "Dolly"},
        ],
    }

    graph: list[dict] = [music_group]
    creator = {"@type": "Person", "name": "Jesús Ríos Vásquez"}

    for w in works:
        if w.get("excluded") or not w.get("fragment"):
            continue
        url = f"{BASE_URL}#{w['slug']}"
        recording: dict = {
            "@type": "MusicRecording",
            "name": w["title"],
            "byArtist": {"@id": f"{BASE_URL}#darkcry-1-0"},
            "inAlbum": {"@type": "MusicAlbum", "name": w["album"]},
        }
        if w.get("listenUrl"):
            recording["url"] = w["listenUrl"]

        comp = {
            "@type": "MusicComposition",
            "@id": url,
            "name": w["title"],
            "composer": creator,
            "lyricist": creator,
            "inLanguage": w.get("inLanguage", "en"),
            "url": url,
            "lyrics": {
                "@type": "CreativeWork",
                "text": w["fragment"],
            },
            "recordedAs": recording,
        }
        graph.append(comp)

    payload = {"@context": "https://schema.org", "@graph": graph}
    dumped = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    return f'  <script type="application/ld+json">{dumped}</script>'


def build_static_html(works: list[dict]) -> str:
    by_group: dict[str, list[dict]] = {}
    for w in works:
        by_group.setdefault(w["groupId"], []).append(w)

    total_with_frag = sum(1 for w in works if not w.get("excluded") and w.get("fragment"))
    total_excluded = len(works) - total_with_frag

    parts: list[str] = []
    parts.append('<div class="lyrics-archive" id="fragmentos-letras">')
    parts.append('  <div class="lyrics-archive__header">')
    parts.append('    <div>')
    parts.append('      <div class="section-kicker">ARCHIVO ESTÁTICO RASTREABLE · 169 OBRAS REGISTRADAS</div>')
    parts.append('      <h3>Fragmentos públicos de letras por era y álbum</h3>')
    parts.append(
        f'      <p>{total_with_frag} obras con fragmento público seleccionado en texto indexable y '
        f'{total_excluded} títulos reservados solo como registro editorial. Haz clic en cualquier '
        'título o enlace <code>#</code> para copiar su enlace directo.</p>'
    )
    parts.append('    </div>')
    parts.append('  </div>')

    for idx, (gid, gname) in enumerate(ERA_ORDER):
        items = by_group.get(gid, [])
        if not items:
            continue
        frag_cnt = sum(1 for w in items if not w.get("excluded") and w.get("fragment"))
        open_attr = " open" if idx == 0 else ""
        badge = f"{frag_cnt} con fragmento · {len(items)} obras" if frag_cnt else f"{len(items)} títulos · solo registro"
        parts.append(f'  <details class="lyrics-era-group" data-era-group="{html.escape(gid)}"{open_attr}>')
        parts.append(
            f'    <summary><span class="lyrics-era-group__title">{html.escape(gname)}</span>'
            f'<span class="lyrics-era-group__count">{html.escape(badge)}</span></summary>'
        )
        parts.append('    <div class="fragment-grid">')

        for w in items:
            slug = html.escape(w["slug"])
            title = html.escape(w["title"])
            num = w["num"]
            lang = html.escape(w.get("inLanguage", "en").upper())
            mailto = f"mailto:mriospard@gmail.com?subject={quote('Solicitud de acceso a ' + w['title'])}"

            if not w.get("excluded") and w.get("fragment"):
                frag_html = html.escape(w["fragment"]).replace("\n", "<br>")
                listen_html = ""
                if w.get("listenUrl"):
                    lurl = html.escape(w["listenUrl"])
                    platform = "Spotify" if "spotify.com" in w["listenUrl"] else "YouTube"
                    listen_html = (
                        f'<a class="fragment-listen" href="{lurl}" target="_blank" '
                        f'rel="noopener noreferrer">Escuchar en {platform} ↗</a>'
                    )
                parts.append(f'      <article class="fragment-card" id="{slug}" data-work-num="{num}">')
                parts.append('        <div class="fragment-card__top">')
                parts.append(
                    f'          <h4><a class="fragment-anchor" href="#{slug}" '
                    f'aria-label="Enlace directo a {title}">#</a> {num}. {title}</h4>'
                )
                parts.append(f'          <span class="fragment-lang">{lang}</span>')
                parts.append('        </div>')
                parts.append(f'        <blockquote class="fragment-excerpt">{frag_html}</blockquote>')
                parts.append('        <div class="fragment-card__footer">')
                parts.append(f'          <p class="fragment-note">{ARTIST_NOTE}</p>')
                parts.append('          <div class="fragment-actions">')
                if listen_html:
                    parts.append(f'            {listen_html}')
                parts.append(f'            <a class="fragment-request" href="{mailto}">Solicitar letra completa ↗</a>')
                parts.append('          </div>')
                parts.append('        </div>')
                parts.append('      </article>')
            else:
                parts.append(f'      <article class="fragment-card fragment-card--reserved" id="{slug}" data-work-num="{num}">')
                parts.append('        <div class="fragment-card__top">')
                parts.append(
                    f'          <h4><a class="fragment-anchor" href="#{slug}" '
                    f'aria-label="Enlace directo a {title}">#</a> {num}. {title}</h4>'
                )
                parts.append('          <span class="fragment-lang fragment-lang--muted">REGISTRO</span>')
                parts.append('        </div>')
                parts.append(
                    f'        <p class="fragment-note">Título en el índice oficial (2026-A-8311) sin '
                    f'fragmento público en el portal. {ARTIST_NOTE}</p>'
                )
                parts.append('        <div class="fragment-actions">')
                parts.append(f'          <a class="fragment-request" href="{mailto}">Solicitar acceso autorizado ↗</a>')
                parts.append('        </div>')
                parts.append('      </article>')

        parts.append('    </div>')
        parts.append('  </details>')

    parts.append('</div>')
    return "\n".join(parts)


def build_js_data(works: list[dict]) -> str:
    compact = []
    for w in works:
        entry = {
            "n": w["num"],
            "r": w["raw"],
            "t": w["title"],
            "s": w["slug"],
            "a": w["album"],
            "l": w.get("inLanguage", "en"),
        }
        if w.get("listenUrl"):
            entry["u"] = w["listenUrl"]
        if not w.get("excluded") and w.get("fragment"):
            entry["f"] = w["fragment"]
        else:
            entry["x"] = 1
        compact.append(entry)
    return "const workFragments169 = " + json.dumps(compact, ensure_ascii=False, separators=(",", ":")) + ";"


def main() -> None:
    works = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    assert len(works) == 169, f"Expected 169 works, got {len(works)}"

    # Update index.html
    index_text = INDEX_PATH.read_text(encoding="utf-8")
    index_text = replace_between(index_text, "<!-- JSONLD_ARCHIVE:START -->", "<!-- JSONLD_ARCHIVE:END -->", build_jsonld(works))
    index_text = replace_between(index_text, "<!-- FRAGMENTS_ARCHIVE:START -->", "<!-- FRAGMENTS_ARCHIVE:END -->", build_static_html(works))
    INDEX_PATH.write_text(index_text, encoding="utf-8")

    # Update app.js
    app_text = APP_JS_PATH.read_text(encoding="utf-8")
    app_text = replace_between(app_text, "/* FRAGMENTS_DATA:START */", "/* FRAGMENTS_DATA:END */", build_js_data(works))
    APP_JS_PATH.write_text(app_text, encoding="utf-8")

    # Validate JSON-LD parses cleanly
    m = re.search(r'<script type="application/ld\+json">(.*?)</script>', index_text, re.DOTALL)
    assert m, "JSON-LD script tag missing after build"
    parsed_ld = json.loads(m.group(1))
    comps = [n for n in parsed_ld["@graph"] if n.get("@type") == "MusicComposition"]
    print(f"Built successfully: index.html ({len(index_text.encode('utf-8'))} bytes), app.js ({len(app_text.encode('utf-8'))} bytes), JSON-LD MusicCompositions: {len(comps)}")


if __name__ == "__main__":
    main()
