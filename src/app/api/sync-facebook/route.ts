import { NextResponse } from "next/server";
import { getBlogPostsAsync, saveBlogPostsAsync, type BlogPost } from "@/lib/store";

const ADMIN_PWD = process.env.ADMIN_PASSWORD || "onesuch2026";

interface FbAttachment {
  media_type?: string;
  url?: string;
  media?: { image?: { src?: string }; source?: string };
  subattachments?: { data?: FbAttachment[] };
}

interface FbPost {
  id: string;
  message?: string;
  created_time?: string;
  full_picture?: string;
  permalink_url?: string;
  attachments?: { data?: FbAttachment[] };
}

function toBlogPost(fb: FbPost): BlogPost {
  const text = (fb.message || "Publication Facebook One Such").trim();
  const firstLine = text.split("\n")[0].slice(0, 90);
  const slug = `fb-${fb.id.replace(/[^a-zA-Z0-9]/g, "-")}`;

  let videoUrl: string | undefined;
  const gallery: string[] = [];

  for (const att of fb.attachments?.data || []) {
    if (att.media_type === "video") {
      videoUrl = att.media?.source || fb.permalink_url || att.url;
    }
    if (att.media?.image?.src) gallery.push(att.media.image.src);
    for (const sub of att.subattachments?.data || []) {
      if (sub.media?.image?.src) gallery.push(sub.media.image.src);
    }
  }

  return {
    id: slug,
    slug,
    titleFr: firstLine,
    titleEn: firstLine,
    excerptFr: text.slice(0, 160),
    excerptEn: text.slice(0, 160),
    contentFr: text,
    contentEn: text,
    image: fb.full_picture || gallery[0] || "/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg",
    videoUrl,
    gallery: gallery.length > 1 ? gallery : undefined,
    publishedAt: (fb.created_time || new Date().toISOString()).slice(0, 10),
    sentAsNewsletter: true,
  };
}

export async function GET(req: Request) {
  const cronAuth = req.headers.get("authorization");
  const adminPwd = req.headers.get("x-admin-password");
  const expectedCron = process.env.CRON_SECRET ? `Bearer ${process.env.CRON_SECRET}` : null;

  const isCron = expectedCron && cronAuth === expectedCron;
  const isAdmin = adminPwd === ADMIN_PWD;
  if (!isCron && !isAdmin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const pageId = process.env.FACEBOOK_PAGE_ID;
  const pageToken = process.env.FACEBOOK_PAGE_TOKEN;

  if (!pageId || !pageToken) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "FACEBOOK_PAGE_ID et FACEBOOK_PAGE_TOKEN non configurés dans .env.local. Ajoutez-les (ou utilisez Make/Zapier vers POST /api/sync-facebook).",
      },
      { status: 400 }
    );
  }

  const fields = "id,message,created_time,full_picture,permalink_url,attachments{media_type,url,media,subattachments}";
  const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(pageId)}/posts?fields=${encodeURIComponent(fields)}&limit=15&access_token=${encodeURIComponent(pageToken)}`;

  const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
  const data = await res.json();
  if (!res.ok) {
    return NextResponse.json({ error: data?.error?.message || "Erreur Graph API Meta" }, { status: res.status });
  }

  const existing = await getBlogPostsAsync();
  const existingIds = new Set(existing.map((p) => p.id));
  const incoming = ((data.data || []) as FbPost[]).map(toBlogPost);
  const added = incoming.filter((p) => !existingIds.has(p.id));

  if (added.length > 0) {
    await saveBlogPostsAsync([...added, ...existing]);
  }

  return NextResponse.json({ ok: true, added: added.length, total: existing.length + added.length });
}

// Webhook compatible Make.com / Zapier / n8n
export async function POST(req: Request) {
  const adminPwd = req.headers.get("x-admin-password");
  const body = await req.json();
  const secretOk = process.env.CRON_SECRET && body.secret === process.env.CRON_SECRET;

  if (adminPwd !== ADMIN_PWD && !secretOk) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const post = toBlogPost({
    id: body.id || String(Date.now()),
    message: body.message || body.contentFr || "Nouvelle publication Facebook",
    created_time: body.created_time || new Date().toISOString(),
    full_picture: body.image,
    permalink_url: body.videoUrl,
    attachments: body.videoUrl
      ? { data: [{ media_type: "video", url: body.videoUrl }] }
      : undefined,
  });

  const currentPosts = await getBlogPostsAsync();
  const existing = currentPosts.filter((p) => p.id !== post.id);
  await saveBlogPostsAsync([post, ...existing]);
  return NextResponse.json({ ok: true, post });
}
