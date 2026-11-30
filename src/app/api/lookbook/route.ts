import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export interface LookbookEntry {
  slug: string;
  title: string;
  brand: string;
  price: number;
  description: string;
  sourceBrandUrl?: string;
  gallery: string[];
  inStoreNote?: string;
}

export async function GET() {
  try {
    const products = getProducts();
    const clothingProducts = products.filter((p) => p.category === "Vêtements");
    const productMap = new Map(clothingProducts.map((p) => [p.slug, p]));

    const lookbookPath = path.join(process.cwd(), "data", "lookbook.json");
    let lookbookData: LookbookEntry[] = [];
    if (fs.existsSync(lookbookPath)) {
      lookbookData = JSON.parse(fs.readFileSync(lookbookPath, "utf-8"));
    }

    const joined = lookbookData
      .filter((entry) => productMap.has(entry.slug))
      .map((entry) => {
        const liveProduct = productMap.get(entry.slug)!;
        const mergedGallery = Array.from(
          new Set([
            ...(entry.gallery || []),
            liveProduct.image,
          ].filter(Boolean))
        );
        return {
          ...entry,
          title: liveProduct.title,
          brand: liveProduct.brand,
          price: liveProduct.price,
          description: liveProduct.description || entry.description,
          inStock: true,
          gallery: mergedGallery,
        };
      });

    // Include any new clothing products added in admin that aren't in lookbook.json yet
    const existingSlugs = new Set(joined.map((e) => e.slug));
    for (const p of clothingProducts) {
      if (!existingSlugs.has(p.slug)) {
        joined.push({
          slug: p.slug,
          title: p.title,
          brand: p.brand,
          price: p.price,
          description: p.description,
          gallery: p.image ? [p.image] : [],
          inStock: true,
          inStoreNote:
            "Retrouvez ce modèle et toutes nos tailles en magasin — Passage Lemonnier 36, 4000 Liège.",
        });
      }
    }

    return NextResponse.json({ items: joined });
  } catch (err) {
    console.error("Lookbook GET error:", err);
    return NextResponse.json(
      { error: "Erreur lors du chargement du lookbook." },
      { status: 500 }
    );
  }
}
