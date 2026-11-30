"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const fmt = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

export default function PanierPage() {
  const { items, updateQty, subtotal } = useCart();
  const [shipping, setShipping] = useState<"bpost" | "pickup">("bpost");

  const bpostCost = subtotal >= 50 || subtotal === 0 ? 0 : 6.99;
  const shipCost = shipping === "pickup" ? 0 : bpostCost;
  const total = subtotal + shipCost;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-3xl font-extrabold text-onesuch-navy mb-8">Votre Panier</h1>

      {items.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-xl p-10 text-center">
          <p className="text-stone-600 mb-4">Votre panier est actuellement vide.</p>
          <Link
            href="/boutique"
            className="inline-block bg-onesuch-navy text-white font-semibold px-6 py-3 rounded-lg"
          >
            Retour à la boutique
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="bg-white border border-stone-200 rounded-xl p-4 flex flex-wrap sm:flex-nowrap items-center gap-4"
              >
                <img
                  src={item.image || "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-lg bg-stone-100 shrink-0"
                />
                <div className="flex-1 min-w-[140px]">
                  <Link href={`/produit/${item.slug}`} className="font-bold text-stone-900 hover:text-onesuch-navy">
                    {item.title}
                  </Link>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {item.brand} · Taille : {item.size}
                  </p>
                  <p className="text-sm font-bold text-onesuch-navy mt-1">{fmt(item.price)}</p>
                </div>
                <div className="flex items-center gap-2 border border-stone-300 rounded-lg px-2 py-1 font-semibold ml-auto">
                  <button type="button" onClick={() => updateQty(item.key, -1)} className="w-7 h-7 flex items-center justify-center rounded hover:bg-stone-100">−</button>
                  <span className="min-w-[20px] text-center">{item.qty}</span>
                  <button type="button" onClick={() => updateQty(item.key, 1)} className="w-7 h-7 flex items-center justify-center rounded hover:bg-stone-100">+</button>
                </div>
              </div>
            ))}
          </div>

          <aside className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-bold text-onesuch-navy">Total panier</h2>

            <div className="flex justify-between text-sm">
              <span className="text-stone-600">Sous-total</span>
              <span className="font-semibold">{fmt(subtotal)}</span>
            </div>

            <div className="space-y-2 text-sm">
              <p className="font-semibold text-stone-800">Mode de livraison</p>
              <label className="flex items-center justify-between p-3 rounded-lg border border-stone-200 cursor-pointer">
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="ship"
                    checked={shipping === "bpost"}
                    onChange={() => setShipping("bpost")}
                  />
                  Livraison via Bpost
                </span>
                <span className="font-semibold">{bpostCost === 0 ? "Gratuit" : fmt(bpostCost)}</span>
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg border border-stone-200 cursor-pointer">
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="ship"
                    checked={shipping === "pickup"}
                    onChange={() => setShipping("pickup")}
                  />
                  Enlèvement Liège (Passage Lemonnier 36)
                </span>
                <span className="font-semibold text-emerald-700">Gratuit</span>
              </label>
            </div>

            <div className="pt-4 border-t border-stone-200 flex justify-between items-center text-lg font-bold">
              <span>Total</span>
              <span className="text-onesuch-navy">{fmt(total)}</span>
            </div>

            <Link
              href={`/commande?ship=${shipping}`}
              className="block text-center w-full bg-onesuch-navy hover:bg-onesuch-navyDark text-white font-bold py-3.5 rounded-xl transition"
            >
              Valider la commande
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
