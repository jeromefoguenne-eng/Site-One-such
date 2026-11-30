import { NextResponse } from "next/server";
import { getMembers, saveMembers, type Member } from "@/lib/store";
import { readOrders } from "@/lib/ordersStore";

const ADMIN_PWD = process.env.ADMIN_PASSWORD || "onesuch2026";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (email) {
    const clean = email.trim().toLowerCase();
    const member = getMembers().find((m) => m.email.toLowerCase() === clean) || null;
    const orders = readOrders().filter((o) => o.customer.email.toLowerCase() === clean);
    return NextResponse.json({ member, orders });
  }

  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const orders = readOrders();
  const members = getMembers().map((m) => {
    const mOrders = orders.filter((o) => o.customer.email.toLowerCase() === m.email.toLowerCase());
    return {
      ...m,
      ordersCount: mOrders.length,
      totalSpent: mOrders.reduce((s, o) => s + o.amount, 0),
    };
  });

  return NextResponse.json({ members });
}

export async function POST(req: Request) {
  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ error: "E-mail requis." }, { status: 400 });
  }

  const members = getMembers();
  let member = members.find((m) => m.email.toLowerCase() === email);
  if (!member) {
    member = {
      id: `mem-${Date.now()}`,
      firstName: body.firstName || "Client",
      lastName: body.lastName || "One Such",
      email,
      city: body.city || "Liège",
      joinedAt: new Date().toISOString().slice(0, 10),
      newsletter: Boolean(body.newsletter ?? true),
    };
    members.unshift(member);
    saveMembers(members);
  }

  const orders = readOrders().filter((o) => o.customer.email.toLowerCase() === email);
  return NextResponse.json({ member, orders });
}
