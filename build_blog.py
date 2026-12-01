import json
import os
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


def genera_json_ld(meta: dict, url: str) -> str:
    """Genera lo snippet Schema.org BlogPosting per la SEO."""
    data = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": meta.get("titolo", ""),
        "description": meta.get("descrizione", ""),
        "datePublished": meta.get("data", ""),
        "dateModified": meta.get("data_modifica", meta.get("data", "")),
        "author": {
            "@type": "Organization",
            "name": "LCSPiemonte",
            "url": BASE_URL
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url
        }
    }
    return f'<script type="application/ld+json">\n{json.dumps(data, ensure_ascii=False, indent=2)}\n</script>'


def aggiorna_sitemap(articoli_urls: list[tuple[str, str]]):
    """Aggiorna o crea sitemap.xml aggiungendo la home del blog e tutti gli articoli."""
    pagine_base = [
        (f"{BASE_URL}/", datetime.now().strftime("%Y-%m-%d"), "1.0"),
        (f"{BASE_URL}/blog/", datetime.now().strftime("%Y-%m-%d"), "0.9"),
    ]

    righe = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    ]

    for url, lastmod, priority in pagine_base:
        righe.append(
            f"  <url>\n"
            f"    <loc>{url}</loc>\n"
            f"    <lastmod>{lastmod}</lastmod>\n"
            f"    <priority>{priority}</priority>\n"
            f"  </url>"
        )

    for url, data_pub in articoli_urls:
        righe.append(
            f"  <url>\n"
            f"    <loc>{url}</loc>\n"
            f"    <lastmod>{data_pub}</lastmod>\n"
            f"    <priority>0.8</priority>\n"
            f"  </url>"
        )

    righe.append("</urlset>")
    SITEMAP_PATH.write_text("\n".join(righe), encoding="utf-8")


def build():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    tpl_articolo = TEMPLATE_ARTICOLO.read_text(encoding="utf-8")
    tpl_index = TEMPLATE_INDEX.read_text(encoding="utf-8")

    articoli_elaborati = []

    for md_file in ARTICOLI_MD_DIR.glob("*.md"):
        raw_text = md_file.read_text(encoding="utf-8")
        meta, body_md = parse_frontmatter(raw_text)

        slug = md_file.stem
        url_articolo = f"{BASE_URL}/blog/{slug}.html"
        html_corpo = markdown.markdown(body_md, extensions=["extra", "tables", "sane_lists"])

        titolo = meta.get("titolo", slug.replace("-", " ").capitalize())
        descrizione = meta.get("descrizione", "")
        data_pub = meta.get("data", datetime.now().strftime("%Y-%m-%d"))
        categoria = meta.get("categoria", "Generale")

        # Compila il template del singolo articolo
        pagina_html = (
            tpl_articolo
            .replace("{{TITOLO}}", titolo)
            .replace("{{DESCRIZIONE}}", descrizione)
            .replace("{{DATA}}", data_pub)
            .replace("{{CATEGORIA}}", categoria)
            .replace("{{CANONICAL_URL}}", url_articolo)
            .replace("{{JSON_LD}}", genera_json_ld(meta, url_articolo))
            .replace("{{CONTENUTO}}", html_corpo)
        )

        out_file = OUTPUT_DIR / f"{slug}.html"
        out_file.write_text(pagina_html, encoding="utf-8")

        articoli_elaborati.append({
            "slug": slug,
            "url": url_articolo,
            "titolo": titolo,
            "descrizione": descrizione,
            "data": data_pub,
            "categoria": categoria
        })

    # Ordina gli articoli dal più recente al più vecchio
    articoli_elaborati.sort(key=lambda x: x["data"], reverse=True)

    # Genera le card HTML per la home page del blog
    cards_html = []
    for art in articoli_elaborati:
        card = f"""
        <article class="blog-card" data-categoria="{art['categoria']}">
          <span class="blog-meta">{art['data']} · {art['categoria']}</span>
          <h2><a href="{art['slug']}.html">{art['titolo']}</a></h2>
          <p>{art['descrizione']}</p>
          <a href="{art['slug']}.html" class="read-more">Leggi l'articolo →</a>
        </article>
        """.strip()
        cards_html.append(card)

    index_html = tpl_index.replace("{{LISTA_ARTICOLI}}", "\n".join(cards_html))
    (OUTPUT_DIR / "index.html").write_text(index_html, encoding="utf-8")

    # Aggiorna sitemap.xml
    aggiorna_sitemap([(a["url"], a["data"]) for a in articoli_elaborati])

    print(f"Build completata: generati {len(articoli_elaborati)} articoli, blog/index.html e sitemap.xml.")


if __name__ == "__main__":
    build()
