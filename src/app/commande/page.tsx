"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";

const fmt = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

function CommandeContent() {
  const params = useSearchParams();
  const initialShip = params.get("ship") === "pickup" ? "pickup" : "bpost";
  const { items, subtotal, clearCart } = useCart();

  const [shipping, setShipping] = useState<"bpost" | "pickup">(initialShip);
  const [paymentMethod, setPaymentMethod] = useState("bancontact");
  const [acceptCgv, setAcceptCgv] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const bpostCost = subtotal >= 50 || subtotal === 0 ? 0 : 6.99;
  const shipCost = shipping === "pickup" ? 0 : bpostCost;
  const total = subtotal + shipCost;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!acceptCgv || items.length === 0) return;

    setLoading(true);
    setStatus(null);
    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total.toFixed(2),
          method: paymentMethod,
          shipping,
          customer: {
            firstName: form.get("firstName"),
            lastName: form.get("lastName"),
            email: form.get("email"),
            address: form.get("address"),
            zip: form.get("zip"),
            city: form.get("city"),
          },
          items,
        }),
      });
      const data = await res.json();
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      if (data.simulated) {
        clearCart();
        setStatus(
          `Commande simulée enregistrée (${data.orderId}) via ${paymentMethod.toUpperCase()}. Configurez MOLLIE_API_KEY dans .env.local pour activer les vrais paiements Bancontact / Cartes.`
        );
      } else {
        setStatus(data.error || "Erreur lors de l'initialisation du paiement.");
      }
    } catch {
      setStatus("Impossible de joindre l'API de paiement.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-3xl font-extrabold text-onesuch-navy mb-8">Finaliser la commande</h1>

      {status && (
        <div className="mb-8 p-5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-medium">
          {status}{" "}
          <Link href="/boutique" className="underline font-bold ml-2">
            Retour à la boutique
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-onesuch-navy">Détails de facturation</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="firstName" required placeholder="Prénom *" className="px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm" />
            <input name="lastName" required placeholder="Nom *" className="px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm" />
          </div>
          <input name="email" type="email" required placeholder="Adresse e-mail *" className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm" />
          <input name="address" required placeholder="Numéro et nom de rue *" className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="zip" required placeholder="Code postal *" className="px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm" />
            <input name="city" required placeholder="Ville *" className="px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm" />
          </div>
          <input name="phone" placeholder="Téléphone (optionnel)" className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm" />
        </div>

        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 space-y-5">
          <h2 className="text-lg font-bold text-onesuch-navy">Votre commande</h2>

          <div className="space-y-2 text-sm border-b border-stone-200 pb-4">
            {items.map((item) => (
              <div key={item.key} className="flex justify-between">
                <span>
                  {item.title} ({item.size}) × {item.qty}
                </span>
                <span className="font-semibold">{fmt(item.price * item.qty)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            <label className="flex justify-between items-center">
              <span>
                <input type="radio" checked={shipping === "bpost"} onChange={() => setShipping("bpost")} className="mr-2" />
                Livraison Bpost
              </span>
              <span>{bpostCost === 0 ? "Gratuit" : fmt(bpostCost)}</span>
            </label>
            <label className="flex justify-between items-center">
              <span>
                <input type="radio" checked={shipping === "pickup"} onChange={() => setShipping("pickup")} className="mr-2" />
                Retrait Passage Lemonnier 36
              </span>
              <span className="text-emerald-700 font-semibold">Gratuit</span>
            </label>
          </div>

          <div className="flex justify-between text-lg font-bold border-t border-stone-200 pt-3">
            <span>Total</span>
            <span className="text-onesuch-navy">{fmt(total)}</span>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-semibold text-stone-800">Moyen de paiement (Mollie)</p>
            {[
              { id: "bancontact", label: "Bancontact" },
              { id: "belfius", label: "Belfius Pay Button" },
              { id: "kbc", label: "Bouton de paiement KBC / CBC" },
              { id: "creditcard", label: "Carte bancaire (Visa / Mastercard)" },
            ].map((m) => (
              <label key={m.id} className="flex items-center gap-2 p-2.5 border border-stone-200 rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="pay"
                  checked={paymentMethod === m.id}
                  onChange={() => setPaymentMethod(m.id)}
                />
                <span>{m.label}</span>
              </label>
            ))}
          </div>

          {/* Coquille corrigée : "les conditions générales de vente" (sans doublon) */}
          <label className="flex items-start gap-2 text-xs text-stone-600 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={acceptCgv}
              onChange={(e) => setAcceptCgv(e.target.checked)}
              className="mt-0.5"
            />
            <span>J&apos;ai lu et j&apos;accepte les conditions générales de vente *</span>
          </label>

          <button
            type="submit"
            disabled={loading || items.length === 0}
            className="w-full bg-onesuch-navy hover:bg-onesuch-navyDark disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition"
          >
            {loading ? "Redirection..." : `Payer ${fmt(total)}`}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function CommandePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-12">Chargement...</div>}>
      <CommandeContent />
    </Suspense>
  );
}
