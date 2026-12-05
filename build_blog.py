import html
import json
import math
import re
from datetime import datetime
from pathlib import Path
import markdown  # pip install markdown

# --- CONFIGURAZIONE PERCORSI ---
BASE_URL = "https://vlad-pixelsvg.github.io/LCSPiemonte"
SRC_DIR = Path("src_blog")
ARTICOLI_MD_DIR = SRC_DIR / "articoli"
TEMPLATE_ARTICOLO = SRC_DIR / "template_articolo.html"
TEMPLATE_INDEX = SRC_DIR / "template_index.html"

OUTPUT_DIR = Path("blog")
SITEMAP_PATH = Path("sitemap.xml")

CATEGORIE_MAP = {
    "B": "Biblioteca",
    "A": "Archivio",
    "M": "Museo",
    "D": "Digital",
}

PAGINE_STATICHE = [
    ("", "weekly", "1.0"),
    ("database/", "weekly", "0.8"),
    ("enti-istruzione/", "weekly", "0.8"),
    ("archivio.html", "monthly", "0.8"),
    ("biblioteca.html", "monthly", "0.8"),
    ("digital.html", "monthly", "0.8"),
    ("sitografia.html", "monthly", "0.7"),
    ("blog/", "weekly", "0.9"),
]


def parse_frontmatter(raw_text: str):
    """Estrae i metadati tra --- e --- all'inizio del file .md e restituisce (metadati, corpo_md)."""
    match = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", raw_text, re.DOTALL)
    if not match:
        raise ValueError("Frontmatter YAML mancante. Racchiudi i metadati tra --- all'inizio del file.")

    meta_raw, body_md = match.groups()
    meta = {}
    for line in meta_raw.splitlines():
        if ":" in line:
            key, val = line.split(":", 1)
            meta[key.strip().lower()] = val.strip().strip('"').strip("'")
    return meta, body_md


def stima_lettura(testo_md: str) -> int:
    parole = len(re.findall(r"\w+", testo_md))
    return max(1, math.ceil(parole / 200))


def elabora_contenuto_e_toc(html_corpo: str) -> tuple[str, str]:
    """Aggiunge id='s1', 's2'... agli <h2> e genera la lista <li> per la sidebar #toc."""
    toc_items = []
    counter = 0

    def repl_h2(match):
        nonlocal counter
        counter += 1
        attrs, inner = match.groups()
        id_match = re.search(r'\bid=["\']([^"\']+)["\']', attrs)
        sec_id = id_match.group(1) if id_match else f"s{counter}"
        testo_pulito = re.sub(r"<[^>]+>", "", inner).strip()
        toc_items.append(f'<li><a href="#{html.escape(sec_id)}">{html.escape(testo_pulito)}</a></li>')
        if id_match:
            return f"<h2{attrs}>{inner}</h2>"
        return f'<h2 id="{sec_id}"{attrs}>{inner}</h2>'

    html_aggiornato = re.sub(r"<h2([^>]*)>(.*?)</h2>", repl_h2, html_corpo, flags=re.DOTALL)
    if not toc_items:
        toc_items.append('<li><a href="#contenuto">Inizio articolo</a></li>')
    return html_aggiornato, "\n".join(toc_items)


def render_media_box(immagine: str, alt: str, is_feature: bool = False) -> str:
    """Restituisce <img> se è indicato un percorso immagine nel frontmatter, altrimenti il placeholder .ph."""
    if immagine:
        return f'<img src="{html.escape(immagine)}" alt="{html.escape(alt)}" loading="lazy" style="border-radius:8px;width:100%;object-fit:cover">'
    label = "Immagine in evidenza" if is_feature else "Immagine"
    return f'<div class="ph" role="img" aria-label="{html.escape(alt or label)}">[{label}]</div>'


def genera_json_ld(url: str, titolo: str, descrizione: str, data_pub: str, data_mod: str, immagine: str) -> str:
    data = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": titolo,
        "description": descrizione,
        "datePublished": data_pub,
        "dateModified": data_mod,
        "author": {
            "@type": "Organization",
            "name": "LCSPiemonte",
            "url": f"{BASE_URL}/"
        },
        "publisher": {
            "@type": "Organization",
            "name": "LCSPiemonte",
            "url": f"{BASE_URL}/"
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url
        }
    }
    if immagine:
        data["image"] = immagine if immagine.startswith("http") else f"{BASE_URL}/blog/{immagine.lstrip('./')}"
    json_str = json.dumps(data, ensure_ascii=False, indent=2).replace("</", "<\\/")
    return f'<script type="application/ld+json">\n{json_str}\n</script>'


def aggiorna_sitemap(articoli_urls: list[tuple[str, str, str]]):
    oggi = datetime.now().strftime("%Y-%m-%d")
    righe = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    ]
    for path, changefreq, priority in PAGINE_STATICHE:
        url = f"{BASE_URL}/{path}" if path else f"{BASE_URL}/"
        righe.append(
            f"  <url>\n"
            f"    <loc>{url}</loc>\n"
            f"    <lastmod>{oggi}</lastmod>\n"
            f"    <changefreq>{changefreq}</changefreq>\n"
            f"    <priority>{priority}</priority>\n"
            f"  </url>"
        )
    for url, lastmod, changefreq in articoli_urls:
        righe.append(
            f"  <url>\n"
            f"    <loc>{url}</loc>\n"
            f"    <lastmod>{lastmod}</lastmod>\n"
            f"    <changefreq>{changefreq}</changefreq>\n"
            f"    <priority>0.8</priority>\n"
            f"  </url>"
        )
    righe.append("</urlset>")
    SITEMAP_PATH.write_text("\n".join(righe) + "\n", encoding="utf-8")


def build():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    ARTICOLI_MD_DIR.mkdir(parents=True, exist_ok=True)

    tpl_articolo = TEMPLATE_ARTICOLO.read_text(encoding="utf-8")
    tpl_index = TEMPLATE_INDEX.read_text(encoding="utf-8")

    articoli = []
    oggi = datetime.now().strftime("%Y-%m-%d")

    for md_file in ARTICOLI_MD_DIR.glob("*.md"):
        raw_text = md_file.read_text(encoding="utf-8")
        meta, body_md = parse_frontmatter(raw_text)

        slug = md_file.stem
        url_articolo = f"{BASE_URL}/blog/{slug}.html"
        html_raw = markdown.markdown(body_md, extensions=["extra", "tables", "sane_lists"])
        html_corpo, toc_html = elabora_contenuto_e_toc(html_raw)

        titolo = meta.get("titolo") or slug.replace("-", " ").replace("_", " ").capitalize()
        descrizione = meta.get("descrizione", "")
        lead = meta.get("lead") or descrizione
        data_pub = meta.get("data") or oggi
        data_mod = meta.get("data_modifica") or data_pub
        cat_code = (meta.get("categoria") or "D").strip().upper()
        if cat_code not in CATEGORIE_MAP:
            cat_code = "D"
        cat_label = CATEGORIE_MAP[cat_code]
        minuti = stima_lettura(body_md)
        immagine = meta.get("immagine", "")
        didascalia = meta.get("didascalia", "")
        in_evidenza = meta.get("in_evidenza", "").lower() in {"true", "si", "sì", "1", "yes"}

        articoli.append({
            "slug": slug,
            "url": url_articolo,
            "titolo": titolo,
            "descrizione": descrizione,
            "lead": lead,
            "data": data_pub,
            "lastmod": data_mod,
            "cat_code": cat_code,
            "cat_label": cat_label,
            "minuti": minuti,
            "immagine": immagine,
            "didascalia": didascalia,
            "in_evidenza": in_evidenza,
            "html_corpo": html_corpo,
            "toc_html": toc_html,
        })

    # Ordina dal più recente al più vecchio
    articoli.sort(key=lambda x: x["data"], reverse=True)

    # Genera le singole pagine articolo (inclusi fino a 3 correlati)
    for idx, art in enumerate(articoli):
        altri = [a for i, a in enumerate(articoli) if i != idx][:3]
        correlati_html = []
        for c in altri:
            correlati_html.append(
                f'<article class="card" data-cat="{c["cat_code"]}">'
                f'{render_media_box(c["immagine"], c["titolo"])}'
                f'<div><span class="pill {c["cat_code"]}">{html.escape(c["cat_label"])}</span></div>'
                f'<h3><a href="{html.escape(c["slug"])}.html">{html.escape(c["titolo"])}</a></h3>'
                f'<p>{html.escape(c["descrizione"])}</p>'
                f'<p class="meta">Redazione · {html.escape(c["data"])} · {c["minuti"]} min</p>'
                f'<a class="more" href="{html.escape(c["slug"])}.html">Leggi l\'articolo →</a>'
                f'</article>'
            )

        figura_html = ""
        if art["immagine"]:
            cap = f'<figcaption class="meta" style="margin-top:8px">{html.escape(art["didascalia"])}</figcaption>' if art["didascalia"] else ""
            figura_html = f'<figure><img src="{html.escape(art["immagine"])}" alt="{html.escape(art["titolo"])}" style="border-radius:8px;width:100%">{cap}</figure>'

        pagina_html = (
            tpl_articolo
            .replace("{{TITOLO}}", html.escape(art["titolo"]))
            .replace("{{DESCRIZIONE}}", html.escape(art["descrizione"]))
            .replace("{{LEAD}}", html.escape(art["lead"]))
            .replace("{{DATA}}", html.escape(art["data"]))
            .replace("{{MINUTI}}", str(art["minuti"]))
            .replace("{{CAT_CODE}}", art["cat_code"])
            .replace("{{CAT_LABEL}}", html.escape(art["cat_label"]))
            .replace("{{CANONICAL_URL}}", art["url"])
            .replace("{{JSON_LD}}", genera_json_ld(art["url"], art["titolo"], art["descrizione"], art["data"], art["lastmod"], art["immagine"]))
            .replace("{{FIGURA}}", figura_html)
            .replace("{{CONTENUTO}}", art["html_corpo"])
            .replace("{{TOC}}", art["toc_html"])
            .replace("{{CORRELATI}}", "\n".join(correlati_html))
        )
        (OUTPUT_DIR / f"{art['slug']}.html").write_text(pagina_html, encoding="utf-8")

    # Articolo in evidenza per blog/index.html
    featured = next((a for a in articoli if a["in_evidenza"]), articoli[0] if articoli else None)
    if featured:
        featured_html = (
            f'<article class="card feature">'
            f'{render_media_box(featured["immagine"], featured["titolo"], is_feature=True)}'
            f'<div><div><span class="pill {featured["cat_code"]}">{html.escape(featured["cat_label"])}</span></div>'
            f'<h3><a href="{html.escape(featured["slug"])}.html" style="text-decoration:none">{html.escape(featured["titolo"])}</a></h3>'
            f'<p style="font-size:17px">{html.escape(featured["descrizione"])}</p>'
            f'<p class="meta">Redazione · {html.escape(featured["data"])} · {featured["minuti"]} min</p>'
            f'<a class="more" href="{html.escape(featured["slug"])}.html" style="margin-top:0">Leggi l\'articolo →</a>'
            f'</div></article>'
        )
    else:
        featured_html = ""

    # Lista card per blog/index.html
    cards_html = []
    for art in articoli:
        cards_html.append(
            f'<article class="card" data-cat="{art["cat_code"]}">'
            f'{render_media_box(art["immagine"], art["titolo"])}'
            f'<div><span class="pill {art["cat_code"]}">{html.escape(art["cat_label"])}</span></div>'
            f'<h3><a href="{html.escape(art["slug"])}.html">{html.escape(art["titolo"])}</a></h3>'
            f'<p>{html.escape(art["descrizione"])}</p>'
            f'<p class="meta">Redazione · {html.escape(art["data"])} · {art["minuti"]} min</p>'
            f'<a class="more" href="{html.escape(art["slug"])}.html">Leggi l\'articolo →</a>'
            f'</article>'
        )

    index_html = (
        tpl_index
        .replace("{{CANONICAL_URL}}", f"{BASE_URL}/blog/")
        .replace("{{IN_EVIDENZA}}", featured_html)
        .replace("{{LISTA_ARTICOLI}}", "\n".join(cards_html))
    )
    (OUTPUT_DIR / "index.html").write_text(index_html, encoding="utf-8")

    # Aggiorna sitemap.xml
    aggiorna_sitemap([(a["url"], a["lastmod"], "monthly") for a in articoli])
    print(f"Build completata: {len(articoli)} articoli generati + blog/index.html + sitemap.xml.")


if __name__ == "__main__":
    build()
