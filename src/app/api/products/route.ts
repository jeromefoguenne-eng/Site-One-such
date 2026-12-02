import { NextResponse } from "next/server";
import { getProductsAsync, saveProductsAsync } from "@/lib/store";
import type { Product } from "@/data/products";

const ADMIN_PWD = process.env.ADMIN_PASSWORD || "onesuch2026";

export async function GET() {
  const products = await getProductsAsync();
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const body = (await req.json()) as Partial<Product>;
  if (!body.title || !body.brand) {
    return NextResponse.json({ error: "Titre et créateur requis." }, { status: 400 });
  }
  const slug =
    body.slug ||
    body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const newProduct: Product = {
    id: slug,
    slug,
    title: body.title,
    brand: body.brand,
    category: body.category || "Bijoux",
    price: Number(body.price) || 39.95,
    image: body.image || "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png",
    description: body.description || `Création ${body.brand} disponible chez One Such à Liège.`,
    sizes: body.sizes?.length ? body.sizes : body.category === "Vêtements" ? ["XS", "S", "M", "L", "XL"] : ["Unique"],
  };

  const list = await getProductsAsync();
  const filtered = list.filter((p) => p.slug !== slug);
  filtered.unshift(newProduct);
  await saveProductsAsync(filtered);

  return NextResponse.json({ product: newProduct });
}

export async function DELETE(req: Request) {
  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const { slug } = (await req.json()) as { slug: string };
  const current = await getProductsAsync();
  const list = current.filter((p) => p.slug !== slug);
  await saveProductsAsync(list);
  return NextResponse.json({ ok: true });
}
