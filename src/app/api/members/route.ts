import { NextResponse } from "next/server";
import { getMembersAsync, saveMembersAsync, type Member } from "@/lib/store";
import { readOrdersAsync } from "@/lib/ordersStore";

const ADMIN_PWD = process.env.ADMIN_PASSWORD || "onesuch2026";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (email) {
    const clean = email.trim().toLowerCase();
    const [members, orders] = await Promise.all([getMembersAsync(), readOrdersAsync()]);
    const member =
      members.find(
        (m) => m.email.toLowerCase() === clean && !(m as Member & { deleted?: boolean }).deleted
      ) || null;
    const memberOrders = orders.filter((o) => o.customer.email.toLowerCase() === clean);
    return NextResponse.json({ member, orders: memberOrders });
  }

  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const [orders, baseMembers] = await Promise.all([readOrdersAsync(), getMembersAsync()]);
  const seenEmails = new Set(baseMembers.map((m) => m.email.toLowerCase()));
  const activeBase = baseMembers.filter((m) => !(m as Member & { deleted?: boolean }).deleted);

  // Inclure aussi les e-mails issus des commandes qui ne seraient pas encore dans members.json
  const orderOnlyMembers: Member[] = [];
  for (const o of orders) {
    const em = (o.customer?.email || "").trim().toLowerCase();
    if (em && !seenEmails.has(em)) {
      seenEmails.add(em);
      orderOnlyMembers.push({
        id: `ord-${o.id}`,
        firstName: o.customer.firstName || "Client",
        lastName: o.customer.lastName || "",
        email: em,
        city: o.customer.city || "",
        joinedAt: (o.createdAt || new Date().toISOString()).slice(0, 10),
        newsletter: false,
      });
    }
  }

  const members = [...orderOnlyMembers, ...activeBase].map((m) => {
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

  const members = await getMembersAsync();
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
      favorites: Array.isArray(body.favorites) ? body.favorites.map(String) : [],
    };
    members.unshift(member);
    await saveMembersAsync(members);
  } else if ((member as Member & { deleted?: boolean }).deleted) {
    (member as Member & { deleted?: boolean }).deleted = false;
    member.firstName = body.firstName || member.firstName || "Client";
    member.lastName = body.lastName || member.lastName || "One Such";
    member.city = body.city || member.city || "Liège";
    member.newsletter = Boolean(body.newsletter ?? member.newsletter);
    await saveMembersAsync(members);
  }

  const allOrders = await readOrdersAsync();
  const orders = allOrders.filter((o) => o.customer.email.toLowerCase() === email);
  return NextResponse.json({ member, orders });
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    if (!email) {
      return NextResponse.json({ error: "E-mail requis." }, { status: 400 });
    }
    const favorites: string[] = Array.isArray(body.favorites)
      ? Array.from(new Set(body.favorites.map(String)))
      : [];

    const members = await getMembersAsync();
    let member = members.find((m) => m.email.toLowerCase() === email);
    if (!member) {
      member = {
        id: `mem-${Date.now()}`,
        firstName: "Client",
        lastName: "One Such",
        email,
        city: "Liège",
        joinedAt: new Date().toISOString().slice(0, 10),
        newsletter: false,
        favorites,
      };
      members.unshift(member);
    } else {
      member.favorites = favorites;
    }
    await saveMembersAsync(members);
    return NextResponse.json({ member });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  if (req.headers.get("x-admin-password") !== ADMIN_PWD) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    const targetId = String(body.id || "").trim();
    const targetEmail = String(body.email || "").trim().toLowerCase();
    if (!targetId && !targetEmail) {
      return NextResponse.json({ error: "ID ou e-mail requis." }, { status: 400 });
    }

    const allMembers = await getMembersAsync();
    const members = allMembers.filter((m) => {
      if (targetId && m.id === targetId) return false;
      if (targetEmail && m.email.toLowerCase() === targetEmail) return false;
      return true;
    });

    if (targetEmail) {
      const allOrders = await readOrdersAsync();
      const hasOrders = allOrders.some((o) => o.customer.email.toLowerCase() === targetEmail);
      if (hasOrders) {
        (members as Array<Member & { deleted?: boolean }>).push({
          id: `deleted-${Date.now()}`,
          firstName: "",
          lastName: "",
          email: targetEmail,
          city: "",
          joinedAt: "",
          newsletter: false,
          deleted: true,
        });
      }
    }

    await saveMembersAsync(members);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erreur lors de la suppression." }, { status: 400 });
  }
}
