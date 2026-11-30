#!/usr/bin/env python3
"""
Récupère les photos officielles de lookbook sur strom-clothing.com
UNIQUEMENT pour les pièces vestimentaires présentes sur la boutique One Such (data/products.json).
"""

from __future__ import annotations

import concurrent.futures
import json
import re
import ssl
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS_PATH = ROOT / "data" / "products.json"
OUT_DIR = ROOT / "public" / "images" / "lookbook"
OUT_JSON = ROOT / "data" / "lookbook.json"

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
SSL_CTX = ssl.create_default_context()

# Mots-clés exacts pour retrouver la page produit correspondante sur strom-clothing.com
SLUG_MATCHERS: dict[str, list[str]] = {
    "sweater-backprint-eggs": ["eggs", "breakfast"],
    "t-shirt-cappucinno-strom": ["cappuccino", "cappucinno"],
    "t-shirt-coffee-maker": ["coffee-maker", "coffeemaker"],
    "t-shirt-backprint-lobster": ["lobster"],
    "t-shirt-backprint-margarita": ["margarita"],
    "t-shirt-citron": ["citron", "lemon", "limon"],
    "t-shirt-frontprint-limonata": ["limonata"],
    "t-shirt-croissant": ["croissant"],
    "t-shirt-crop-belgium": ["belgium", "crop-belgium"],
    "t-shirt-off-white-bp": ["off-white", "breakfast"],
    "t-shirt-natural-raw-fp": ["cat-milk", "natural-raw", "milk"],
    "sweater-the-castle-of": ["castle", "pyrenees", "magritte"],
    "sweater-backprint-coffee": ["sweater-backprint-coffee", "coffee"],
    "pull-longsleeve-relaxed-fit": ["longsleeve", "into-the-woods", "relaxed-fit"],
}


def fetch(url: str, timeout: int = 18) -> bytes:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as resp:
        return resp.read()


def get_strom_urls() -> list[str]:
    xml = fetch("https://strom-clothing.com/product-sitemap.xml").decode("utf-8", errors="replace")
    locs = re.findall(r"<loc>(.*?)</loc>", xml)
    return [u for u in locs if "/shop/" in u and "/nl/" not in u]


def find_best_url(slug: str, all_urls: list[str]) -> str | None:
    keys = SLUG_MATCHERS.get(slug, [])
    for k in keys:
        matches = [u for u in all_urls if k in u.lower()]
        if matches:
            # Préférer l'URL la plus spécifique au type (sweater/t-shirt)
            if "sweater" in slug:
                sw = [u for u in matches if "sweater" in u.lower()]
                if sw:
                    return sw[0]
            if "t-shirt" in slug:
                ts = [u for u in matches if "t-shirt" in u.lower()]
                if ts:
                    return ts[0]
            return matches[0]
    return None


def extract_product_images(page_url: str) -> list[str]:
    html = fetch(page_url).decode("utf-8", errors="replace")
    # WooCommerce gallery images (woocommerce-product-gallery__image ou wp-content/uploads)
    urls = re.findall(
        r"https://strom-clothing\.com/wp-content/uploads/[0-9]{4}/[0-9]{2}/[A-Za-z0-9_.-]+\.(?:jpg|jpeg|png|webp)",
        html,
        re.IGNORECASE,
    )
    cleaned: list[str] = []
    seen_base: set[str] = set()
    for u in urls:
        # Ignorer les petites miniatures -150x150, -300x..., etc. et préférer les grandes ou originales
        if re.search(r"-\d{2,3}x\d{2,3}\.", u):
            continue
        if any(skip in u.lower() for skip in ("logo", "icon", "favicon", "certif", "gots", "fair")):
            continue
        base = re.sub(r"-\d+x\d+(?=\.)", "", u)
        if base not in seen_base:
            seen_base.add(base)
            cleaned.append(u)
    return cleaned[:4]


def download_image(url: str, dest: Path) -> bool:
    if dest.exists() and dest.stat().st_size > 10_000:
        return True
    try:
        data = fetch(url, timeout=25)
        if len(data) < 8_000:
            return False
        dest.write_bytes(data)
        return True
    except Exception:
        return False


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    products = json.loads(PRODUCTS_PATH.read_text(encoding="utf-8"))
    clothing = [p for p in products if p.get("category") == "Vêtements"]

    print(f"Pièces vêtements présentes sur One Such : {len(clothing)}")
    strom_urls = get_strom_urls()
    print(f"URLs STRØM indexées : {len(strom_urls)}")

    lookbook_entries: list[dict] = []

    for prod in clothing:
        slug = prod["slug"]
        match_url = find_best_url(slug, strom_urls)
        gallery_local: list[str] = []

        # Toujours inclure l'image locale officielle déjà sur One Such en premier ou fallback
        if prod.get("image"):
            gallery_local.append(prod["image"])

        if match_url:
            try:
                brand_imgs = extract_product_images(match_url)
                for idx, img_url in enumerate(brand_imgs):
                    ext = Path(urllib.parse.urlsplit(img_url).path).suffix or ".jpg"
                    fname = f"{slug}-{idx+1}{ext}"
                    dest = OUT_DIR / fname
                    if download_image(img_url, dest):
                        public_path = f"/images/lookbook/{fname}"
                        if public_path not in gallery_local:
                            gallery_local.append(public_path)
            except Exception as exc:
                print(f"  WARN {slug}: {exc}")

        print(f"  {slug} -> {len(gallery_local)} photo(s) (source: {match_url or 'One Such local'})")
        lookbook_entries.append(
            {
                "slug": slug,
                "title": prod["title"],
                "brand": prod["brand"],
                "price": prod["price"],
                "description": prod.get("description", ""),
                "sourceBrandUrl": match_url,
                "gallery": gallery_local[:4],
                "inStoreNote": "Disponible en magasin — Passage Lemonnier 36, Liège",
            }
        )

    OUT_JSON.write_text(
        json.dumps(lookbook_entries, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"Lookbook JSON généré : {OUT_JSON} ({len(lookbook_entries)} pièces)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
