import { NextResponse } from "next/server";
import { readAnalyticsAsync, recordVisitAsync, recordSocialClickAsync } from "@/lib/analyticsStore";
import { getPersistenceBackend } from "@/lib/cloudDb";

const EXPECTED_PASSWORD = process.env.ADMIN_PASSWORD || "onesuch2026";

export async function GET(req: Request) {
  const pwd = req.headers.get("x-admin-password");
  if (pwd !== EXPECTED_PASSWORD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const data = await readAnalyticsAsync();
  const today = new Date().toISOString().slice(0, 10);
  return NextResponse.json({
    totalVisits: data.totalVisits,
    todayVisits: data.dailyVisits[today] || 0,
    dailyVisits: data.dailyVisits,
    pageViews: data.pageViews,
    socialClicks: data.socialClicks,
    persistenceBackend: getPersistenceBackend(),
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    if (body.type === "social" && typeof body.network === "string") {
      const updated = await recordSocialClickAsync(body.network);
      return NextResponse.json({ ok: true, socialClicks: updated.socialClicks });
    }
    const pathname = typeof body.pathname === "string" ? body.pathname : "/";
    if (pathname.startsWith("/admin") || pathname.startsWith("/api")) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    const updated = await recordVisitAsync(pathname);
    return NextResponse.json({ ok: true, totalVisits: updated.totalVisits });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
