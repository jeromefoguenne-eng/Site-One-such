import { NextResponse } from "next/server";
import { getBlogPostsAsync, saveBlogPostsAsync, type BlogPost } from "@/lib/store";

const ADMIN_PWD = process.env.ADMIN_PASSWORD || "onesuch2026";

export async function GET() {
  const posts = await getBlogPostsAsync();
  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const body = await req.json();
  const slug = String(body.titleFr || "article")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const post: BlogPost = {
    id: `post-${Date.now()}`,
    slug,
    titleFr: body.titleFr || "Nouvel article",
    titleEn: body.titleEn || body.titleFr || "New post",
    excerptFr: body.excerptFr || "",
    excerptEn: body.excerptEn || body.excerptFr || "",
    contentFr: body.contentFr || "",
    contentEn: body.contentEn || body.contentFr || "",
    image: body.image || "/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg",
    videoUrl: body.videoUrl ? String(body.videoUrl).trim() : undefined,
    publishedAt: new Date().toISOString().slice(0, 10),
    sentAsNewsletter: Boolean(body.sentAsNewsletter),
  };

  const posts = await getBlogPostsAsync();
  posts.unshift(post);
  await saveBlogPostsAsync(posts);
  return NextResponse.json({ post });
}

export async function DELETE(req: Request) {
  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "ID de l'article requis." }, { status: 400 });
    }
    const posts = await getBlogPostsAsync();
    const filtered = posts.filter((p) => p.id !== id);
    if (filtered.length === posts.length) {
      return NextResponse.json({ error: "Article introuvable." }, { status: 404 });
    }
    await saveBlogPostsAsync(filtered);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erreur lors de la suppression." }, { status: 400 });
  }
}
