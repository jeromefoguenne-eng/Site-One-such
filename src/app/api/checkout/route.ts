import { NextResponse } from "next/server";
import { addOrderAsync, readOrdersAsync, saveOrdersAsync } from "@/lib/ordersStore";
import { getMembersAsync, saveMembersAsync } from "@/lib/store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const apiKey = process.env.MOLLIE_API_KEY;
    const orderId = `OS-${Date.now().toString().slice(-6)}`;

    const email = String(body.customer?.email || "").trim().toLowerCase();
    if (email) {
      const members = await getMembersAsync();
      if (!members.some((m) => m.email.toLowerCase() === email)) {
        members.unshift({
          id: `mem-${Date.now()}`,
          firstName: String(body.customer?.firstName || "Client"),
          lastName: String(body.customer?.lastName || ""),
          email,
          city: String(body.customer?.city || "Liège"),
          joinedAt: new Date().toISOString().slice(0, 10),
          newsletter: false,
          favorites: [],
        });
        await saveMembersAsync(members);
      }
    }

    // Toujours créée "en attente de paiement" tant que le paiement réel n'est pas confirmé
    await addOrderAsync({
      id: orderId,
      createdAt: new Date().toISOString(),
      status: "En attente",
      paymentStatus: "en attente de paiement",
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
        paymentStatus: "en attente de paiement",
        message: "Commande enregistrée en attente de paiement (mode simulation local).",
      });
    }

    const origin = req.headers.get("origin") || "https://site-one-such.vercel.app";
    const mollieRes = await fetch("https://api.mollie.com/v2/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: { currency: "EUR", value: String(body.amount) },
        description: `Commande One Such ${orderId}`,
        redirectUrl: `${origin}/mon-compte?order=${orderId}`,
        webhookUrl: `${origin}/api/mollie-webhook`,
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

    // Enregistrer l'identifiant Mollie pour le webhook
    if (data?.id) {
      const orders = await readOrdersAsync();
      const idx = orders.findIndex((o) => o.id === orderId);
      if (idx !== -1) {
        orders[idx].mollieId = data.id;
        await saveOrdersAsync(orders);
      }
    }

    return NextResponse.json({
      orderId,
      checkoutUrl: data?._links?.checkout?.href,
    });
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
}
