import { NextResponse } from "next/server";
import { getMembersAsync, saveMembersAsync } from "@/lib/store";

export async function POST(req: Request) {
  const { email } = (await req.json()) as { email?: string };
  const clean = String(email || "").trim().toLowerCase();
  if (!clean || !clean.includes("@")) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }

  const members = await getMembersAsync();
  const existing = members.find((m) => m.email.toLowerCase() === clean);
  if (existing) {
    existing.newsletter = true;
  } else {
    members.unshift({
      id: `mem-${Date.now()}`,
      firstName: "Abonné",
      lastName: "Newsletter",
      email: clean,
      city: "Liège",
      joinedAt: new Date().toISOString().slice(0, 10),
      newsletter: true,
    });
  }
  await saveMembersAsync(members);
  return NextResponse.json({ ok: true });
}
