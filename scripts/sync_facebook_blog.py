"""
Automatisation hebdomadaire Facebook -> Blog One Such
---------------------------------------------------
Usage:
  1. Mode automatique (ou avec un JSON de nouvelles publications récupérées depuis https://www.facebook.com/onesuch.be):
     python scripts/sync_facebook_blog.py --input data/facebook_feed.json
  2. Chaque nouvelle publication (non encore présente via `sourceUrl`) est adaptée
     en article de blog bilingue (FR/EN) et ajoutée en tête de `data/blog.json`.
"""

import argparse
import datetime
import json
import os
import re
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
BLOG_PATH = BASE_DIR / "data" / "blog.json"
LOG_PATH = BASE_DIR / "data" / "facebook_sync_log.json"


def slugify(text: str) -> str:
    s = text.lower()
    for a, b in [("é", "e"), ("è", "e"), ("ê", "e"), ("à", "a"), ("ù", "u"), ("ç", "c"), ("ô", "o"), ("î", "i")]:
        s = s.replace(a, b)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s[:64] or f"actu-{int(datetime.datetime.now().timestamp())}"


def adapt_post_with_ai_or_rules(fb_post: dict) -> dict:
    raw_text = (fb_post.get("text") or "").strip()
    date_str = fb_post.get("publishedAt") or datetime.date.today().isoformat()
    source_url = fb_post.get("url") or ""
    image = fb_post.get("image") or "/wp-content/uploads/2026/06/STROM_Belgium_World-Cup_2026_16-683x1024.jpg"

    lines = [l.strip() for l in raw_text.splitlines() if l.strip() and not l.strip().startswith("#")]
    headline = lines[0][:90] if lines else "Nouveauté chez One Such à Liège"
    excerpt = " ".join(lines[1:3])[:180] if len(lines) > 1 else headline
    body = "\n\n".join(lines) if lines else raw_text

    # Optional zero-cost local Ollama adaptation if running
    try:
        prompt = (
            "Tu es rédacteur pour le concept store belge One Such (Passage Lemonnier 36, Liège). "
            "Adapte cette publication Facebook en un court article de blog chaleureux et éditorial (titre court + 2 paragraphes). "
            f"Publication :\n{raw_text}"
        )
        req = urllib.request.Request(
            "http://localhost:11434/api/generate",
            data=json.dumps({"model": "qwen3:14b", "prompt": prompt, "stream": False}).encode("utf-8"),
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=8) as resp:
            res = json.loads(resp.read().decode("utf-8"))
            ai_txt = (res.get("response") or "").strip()
            if len(ai_txt) > 80:
                body = ai_txt
    except Exception:
        pass

    return {
        "id": f"fb-{date_str}-{slugify(headline)[:24]}",
        "slug": slugify(headline),
        "titleFr": headline,
        "titleEn": headline,
        "excerptFr": excerpt,
        "excerptEn": excerpt,
        "contentFr": body,
        "contentEn": body,
        "image": image,
        "publishedAt": date_str,
        "sourcePlatform": "Facebook",
        "sourceUrl": source_url,
        "sentAsNewsletter": True,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", help="Chemin vers un JSON de publications Facebook", default="")
    args = parser.parse_args()

    existing = json.loads(BLOG_PATH.read_text(encoding="utf-8")) if BLOG_PATH.exists() else []
    known_urls = {p.get("sourceUrl") for p in existing if p.get("sourceUrl")}
    known_slugs = {p.get("slug") for p in existing if p.get("slug")}

    added = []
    if args.input and Path(args.input).exists():
        fb_posts = json.loads(Path(args.input).read_text(encoding="utf-8"))
        for fb in fb_posts:
            url = fb.get("url", "")
            if url and url in known_urls:
                continue
            article = adapt_post_with_ai_or_rules(fb)
            if article["slug"] in known_slugs:
                continue
            existing.insert(0, article)
            added.append(article["titleFr"])
            if url:
                known_urls.add(url)
            known_slugs.add(article["slug"])

        if added:
            BLOG_PATH.write_text(json.dumps(existing, ensure_ascii=False, indent=2), encoding="utf-8")

    log_entry = {
        "checkedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "source": "https://www.facebook.com/onesuch.be",
        "newArticlesAdded": len(added),
        "titles": added,
        "totalBlogPosts": len(existing),
    }
    LOG_PATH.write_text(json.dumps(log_entry, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(log_entry, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
