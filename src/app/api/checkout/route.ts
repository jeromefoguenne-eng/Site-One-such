import { NextResponse } from "next/server";
import { addOrder } from "@/lib/ordersStore";
import { getMembers, saveMembers } from "@/lib/store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const apiKey = process.env.MOLLIE_API_KEY;
    const orderId = `OS-${Date.now().toString().slice(-6)}`;

    const email = String(body.customer?.email || "").trim().toLowerCase();
    if (email) {
      const members = getMembers();
      if (!members.some((m) => m.email.toLowerCase() === email)) {
        members.unshift({
          id: `mem-${Date.now()}`,
          firstName: String(body.customer?.firstName || "Client"),
          lastName: String(body.customer?.lastName || ""),
          email,
          city: String(body.customer?.city || "Liège"),
          joinedAt: new Date().toISOString().slice(0, 10),
          newsletter: false,
        });
        saveMembers(members);
      }
    }

    addOrder({
      id: orderId,
      createdAt: new Date().toISOString(),
      status: "En attente",
      amount: Number(body.amount) || 0,
      shipping: body.shipping === "pickup" ? "pickup" : "bpost",
      paymentMethod: body.method || "bancontact",
      paymentMode: apiKey ? "mollie" : "simulation",
      customer: {
        firstName: String(body.customer?.firstName || ""),
        lastName: String(body.customer?.lastName || ""),
        email: String(body.customer?.email || ""),
        address: String(body.customer?.address || ""),
        zip: String(body.customer?.zip || ""),
        city: String(body.customer?.city || ""),
      },
      items: Array.isArray(body.items) ? body.items : [],
    });

    if (!apiKey) {
      return NextResponse.json({
        simulated: true,
        orderId,
        message: "MOLLIE_API_KEY non configurée : mode simulation local actif.",
      });
    }

    const origin = req.headers.get("origin") || "http://localhost:3000";
    const mollieRes = await fetch("https://api.mollie.com/v2/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: { currency: "EUR", value: String(body.amount) },
        description: `Commande One Such ${orderId}`,
        redirectUrl: `${origin}/commande?status=success&order=${orderId}`,
        method: body.method || undefined,
        metadata: { orderId, shipping: body.shipping },
      }),
    });

    const data = await mollieRes.json();
    if (!mollieRes.ok) {
      return NextResponse.json(
        { error: data.detail || "Erreur API Mollie" },
        { status: mollieRes.status }
      );
    }

    return NextResponse.json({
      orderId,
      checkoutUrl: data?._links?.checkout?.href,
    });
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
}
