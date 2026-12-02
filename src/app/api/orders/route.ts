import { NextResponse } from "next/server";
import {
  readOrdersAsync,
  updateOrderStatusAsync,
  deleteOrderAsync,
  type OrderStatus,
  type PaymentStatus,
} from "@/lib/ordersStore";

const EXPECTED_PASSWORD = process.env.ADMIN_PASSWORD || "onesuch2026";

function isAuthorized(req: Request) {
  const pwd = req.headers.get("x-admin-password");
  return pwd === EXPECTED_PASSWORD;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Mot de passe admin invalide." }, { status: 401 });
  }
  const orders = await readOrdersAsync();
  return NextResponse.json({ orders });
}

export async function PATCH(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  try {
    const { id, status, paymentStatus } = (await req.json()) as {
      id: string;
      status: OrderStatus;
      paymentStatus?: PaymentStatus;
    };
    const updated = await updateOrderStatusAsync(id, status, paymentStatus);
    if (!updated) {
      return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    }
    return NextResponse.json({ order: updated });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "ID de commande requis." }, { status: 400 });
    }
    const ok = await deleteOrderAsync(id);
    if (!ok) {
      return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erreur lors de la suppression." }, { status: 400 });
  }
}
