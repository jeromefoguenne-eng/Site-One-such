import { NextResponse } from "next/server";
import { getEventsAsync, saveEventsAsync, type StoreEvent } from "@/lib/store";

const ADMIN_PWD = process.env.ADMIN_PASSWORD || "onesuch2026";

export async function GET() {
  const events = await getEventsAsync();
  return NextResponse.json({ events });
}

export async function POST(req: Request) {
  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const body = await req.json();
  const evt: StoreEvent = {
    id: `evt-${Date.now()}`,
    titleFr: body.titleFr || "Événement One Such",
    titleEn: body.titleEn || body.titleFr || "One Such Event",
    date: body.date || new Date().toISOString().slice(0, 10),
    time: body.time || "18h00 – 21h00",
    location: body.location || "Passage Lemonnier 36, 4000 Liège",
    descriptionFr: body.descriptionFr || "",
    descriptionEn: body.descriptionEn || body.descriptionFr || "",
  };
  const events = await getEventsAsync();
  events.unshift(evt);
  await saveEventsAsync(events);
  return NextResponse.json({ event: evt });
}
