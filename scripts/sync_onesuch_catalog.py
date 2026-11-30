import html
import json
import os
import re
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
PUBLIC_DIR = BASE_DIR / "public"
DATA_PRODUCTS = BASE_DIR / "data" / "products.json"
SRC_PRODUCTS = BASE_DIR / "src" / "data" / "products.ts"
DATA_LOOKBOOK = BASE_DIR / "data" / "lookbook.json"

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}


def clean_html(text: str) -> str:
    text = html.unescape(text or "")
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def fetch_all_wc_products():
    all_items = []
    for page in range(1, 15):
        url = f"https://onesuch.be/wp-json/wc/store/v1/products?per_page=100&page={page}"
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=25) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        if not data:
            break
        all_items.extend(data)
    return all_items


def infer_brand(cats: list[str], title: str) -> str:
    brand_map = {
        "Mon Col Anvers": "Mon Col d'Anvers",
        "STRØM": "STRØM",
        "Tellmee": "Tellmee",
        "Monty’s Accessories": "Monty's Accessories",
        "Monty's Accessories": "Monty's Accessories",
        "Formy": "Formy",
        "Nuoceans": "Nuoceans",
        "Jour Férié": "Jour Férié",
        "Maison Kaori": "Maison Kaori",
        "Zusti Bijoux": "Zusti Bijoux",
        "Folies à trois": "Folies à Trois",
        "Tiroir De Lou": "Tiroir De Lou",
    }
    for c in cats:
        if c in brand_map:
            return brand_map[c]
    t = title.lower()
    if "chaussette" in t or "sock" in t:
        return "Monty's Accessories"
    return "One Such"


def infer_category(cats: list[str], brand: str, title: str) -> str:
    t = title.lower()
    if "Chaussettes" in cats or "Accessoires" in cats or "casquette" in t or "cap " in t or "parapluie" in t or "chaussette" in t or "belge" in t or "cool" in t or "loulou" in t:
        return "Accessoires"
    if brand in ("STRØM", "Mon Col d'Anvers") or "pull" in t or "pants" in t or "sweater" in t or "t-shirt" in t or "robe" in t or "veste" in t or "chemise" in t:
        return "Vêtements"
    if brand in ("Tellmee", "Zusti Bijoux", "Folies à Trois", "Tiroir De Lou"):
        return "Bijoux"
    if brand == "Nuoceans" or "sandale" in t:
        return "Chaussures"
    if brand == "Formy":
        return "Soins & Beauté"
    if brand == "Maison Kaori":
        return "Bougies & Maison"
    if brand == "Jour Férié":
        return "Puzzles"
    return "Accessoires"


def download_image(url: str) -> str:
    if not url:
        return ""
    parsed = urllib.parse.urlparse(url)
    rel_path = parsed.path.lstrip("/")
    if not rel_path:
        return url
    local_path = PUBLIC_DIR / rel_path
    if local_path.exists() and local_path.stat().st_size > 1000:
        return "/" + rel_path
    local_path.parent.mkdir(parents=True, exist_ok=True)
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = resp.read()
        if len(data) > 500:
            local_path.write_bytes(data)
            return "/" + rel_path
    except Exception:
        pass
    return url


def main():
    raw_products = fetch_all_wc_products()
    print(f"Fetched {len(raw_products)} raw products from onesuch.be")

    # Sort newest first by WooCommerce ID (descending)
    raw_products.sort(key=lambda p: p.get("id", 0), reverse=True)

    # Collect all image URLs to download in parallel
    all_img_urls = set()
    for p in raw_products:
        for img in p.get("images", []):
            if img.get("src"):
                all_img_urls.add(img["src"])

    print(f"Ensuring {len(all_img_urls)} product images are cached locally...")
    url_to_local = {}
    with ThreadPoolExecutor(max_workers=12) as ex:
        futs = {ex.submit(download_image, u): u for u in all_img_urls}
        for fut in as_completed(futs):
            u = futs[fut]
            url_to_local[u] = fut.result()

    products = []
    lookbook_entries = []
    seen_slugs = set()

    for idx, p in enumerate(raw_products):
        slug = p.get("slug", "").strip()
        if not slug or slug in seen_slugs:
            continue
        seen_slugs.add(slug)

        title = clean_html(p.get("name", ""))
        cats = [clean_html(c.get("name", "")) for c in p.get("categories", [])]
        brand = infer_brand(cats, title)
        category = infer_category(cats, brand, title)

        prices = p.get("prices", {})
        minor_unit = int(prices.get("currency_minor_unit", 2))
        raw_price = int(prices.get("price", "0") or 0)
        price = round(raw_price / (10 ** minor_unit), 2)

        desc = clean_html(p.get("short_description") or p.get("description") or "")
        if not desc:
            desc = f"{title} — {brand}. Disponible chez One Such, Passage Lemonnier 36 à Liège."

        imgs = [url_to_local.get(img.get("src", ""), img.get("src", "")) for img in p.get("images", []) if img.get("src")]
        main_img = imgs[0] if imgs else "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"

        sizes = ["Unique"]
        for attr in p.get("attributes", []):
            name = clean_html(attr.get("name", "")).lower()
            if "taille" in name or "size" in name or "pointure" in name:
                terms = [clean_html(t.get("name", "")) for t in attr.get("terms", []) if t.get("name")]
                if terms:
                    sizes = terms
                    break
        if category == "Vêtements" and sizes == ["Unique"]:
            sizes = ["XS", "S", "M", "L", "XL"]

        prod_obj = {
            "id": slug,
            "slug": slug,
            "wooId": p.get("id", 0),
            "title": title,
            "brand": brand,
            "category": category,
            "price": price,
            "image": main_img,
            "images": imgs,
            "description": desc[:420],
            "sizes": sizes,
            "isNew": idx < 12,
        }
        products.append(prod_obj)

        if category == "Vêtements":
            lookbook_entries.append({
                "slug": slug,
                "title": title,
                "brand": brand,
                "price": price,
                "description": desc[:320],
                "sourceBrandUrl": p.get("permalink", f"https://onesuch.be/produit/{slug}/"),
                "gallery": imgs if imgs else [main_img],
                "inStoreNote": "Disponible à l'essayage en magasin — Passage Lemonnier 36, 4000 Liège.",
            })

    DATA_PRODUCTS.parent.mkdir(parents=True, exist_ok=True)
    DATA_PRODUCTS.write_text(json.dumps(products, ensure_ascii=False, indent=2), encoding="utf-8")
    DATA_LOOKBOOK.write_text(json.dumps(lookbook_entries, ensure_ascii=False, indent=2), encoding="utf-8")

    # Also regenerate src/data/products.ts so static imports stay in sync
    categories = sorted({p["category"] for p in products})
    creators = sorted({p["brand"] for p in products})

    ts_products = [
        {
            "id": p["id"],
            "slug": p["slug"],
            "title": p["title"],
            "brand": p["brand"],
            "category": p["category"],
            "price": p["price"],
            "image": p["image"],
            "description": p["description"],
            "sizes": p["sizes"],
            "isNew": p["isNew"],
        }
        for p in products
    ]

    ts_content = f"""export interface Product {{
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
  isNew?: boolean;
}}

export const PRODUCTS: Product[] = {json.dumps(ts_products, ensure_ascii=False, indent=2)};

export const CATEGORIES: string[] = {json.dumps(categories, ensure_ascii=False, indent=2)};

export const CREATORS: string[] = {json.dumps(creators, ensure_ascii=False, indent=2)};
"""
    SRC_PRODUCTS.write_text(ts_content, encoding="utf-8")
    print(f"Saved {len(products)} products and {len(lookbook_entries)} lookbook clothing items.")
    print("Categories:", categories)
    print("Creators:", creators)


if __name__ == "__main__":
    main()
