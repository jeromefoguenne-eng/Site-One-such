import { NextResponse } from "next/server";

const ADMIN_PWD = process.env.ADMIN_PASSWORD || "onesuch2026";

function extractMeta(html: string, prop: string): string {
  const m =
    html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)["']`, "i")) ||
    html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${prop}["']`, "i"));
  return m ? m[1].trim() : "";
}

export async function POST(req: Request) {
  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const { url, brand, category } = (await req.json()) as {
      url: string;
      brand?: string;
      category?: string;
    };
    if (!url || !url.startsWith("http")) {
      return NextResponse.json({ error: "URL valide requise (https://...)." }, { status: 400 });
    }

    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; OneSuchImporter/1.0)" },
      signal: AbortSignal.timeout(8000),
    });
    const html = await res.text();

    const ogTitle = extractMeta(html, "og:title") || (html.match(/<title>(.*?)<\/title>/i)?.[1] ?? "Nouvel article");
    const ogDesc = extractMeta(html, "og:description") || extractMeta(html, "description");
    const ogImage = extractMeta(html, "og:image");
    const priceMatch = html.match(/([0-9]{1,3}[.,][0-9]{2})\s*€|€\s*([0-9]{1,3}[.,][0-9]{2})/);
    const rawPrice = priceMatch ? (priceMatch[1] || priceMatch[2]).replace(",", ".") : "49.00";

    const cleanTitle = ogTitle.split("|")[0].split("–")[0].trim();
    const detectedBrand = brand || new URL(url).hostname.replace("www.", "").split(".")[0].toUpperCase();

    return NextResponse.json({
      draft: {
        title: cleanTitle,
        brand: detectedBrand,
        category: category || "Vêtements",
        price: Number(rawPrice) || 49,
        image: ogImage || "/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg",
        description:
          ogDesc ||
          `Pièce sélectionnée par One Such (${detectedBrand}) — à découvrir dans notre lookbook et en boutique au Passage Lemonnier 36, Liège.`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Impossible de lire cette URL automatiquement. Vous pouvez remplir la fiche manuellement ci-dessous." },
      { status: 400 }
    );
  }
}
