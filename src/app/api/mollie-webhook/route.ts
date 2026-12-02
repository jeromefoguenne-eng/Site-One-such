import { NextResponse } from "next/server";
import { markOrderPaidByMollieIdAsync } from "@/lib/ordersStore";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.MOLLIE_API_KEY;
    if (!apiKey) return NextResponse.json({ ok: true });

    const form = await req.formData();
    const paymentId = String(form.get("id") || "");
    if (!paymentId) return NextResponse.json({ error: "Missing id" }, { status: 400 });

    const res = await fetch(`https://api.mollie.com/v2/payments/${encodeURIComponent(paymentId)}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    const payment = await res.json();

    if (res.ok && payment?.status === "paid") {
      await markOrderPaidByMollieIdAsync(paymentId, payment?.metadata?.orderId);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Webhook error" }, { status: 400 });
  }
}
