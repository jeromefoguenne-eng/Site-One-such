"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

const fmt = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQty, subtotal } = useCart();
  if (!isDrawerOpen) return null;

  const freeThreshold = 50;
  const remaining = Math.max(0, freeThreshold - subtotal);
  const pct = Math.min(100, (subtotal / freeThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={closeDrawer}>
      <div
        className="w-full max-w-md bg-white h-full flex flex-col p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-stone-200">
          <h2 className="text-lg font-bold text-onesuch-navy">Votre Panier</h2>
          <button onClick={closeDrawer} className="text-xl font-bold text-stone-500 hover:text-stone-900" aria-label="Fermer">
            ✕
          </button>
        </div>

        <div className="my-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs sm:text-sm">
          {remaining === 0 ? (
            <p className="font-semibold text-emerald-800">
              Bravo ! Vous bénéficiez de la livraison Bpost gratuite.
            </p>
          ) : (
            <p className="text-stone-700">
              Ajoutez <strong>{fmt(remaining)}</strong> pour la livraison gratuite dès 50 €.
            </p>
          )}
          <div className="h-1.5 bg-stone-200 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-emerald-600 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {items.length === 0 ? (
            <p className="text-center text-stone-500 py-12 text-sm">Votre panier est vide.</p>
          ) : (
            items.map((item) => (
              <div key={item.key} className="flex items-center gap-3 p-3 rounded-lg border border-stone-200">
                <img
                  src={item.image || "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded-md bg-stone-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-stone-900 truncate">{item.title}</p>
                  <p className="text-xs text-stone-500">
                    {item.brand} · Taille : {item.size}
                  </p>
                  <p className="text-sm font-bold text-onesuch-navy mt-0.5">{fmt(item.price)}</p>
                </div>
                <div className="flex items-center gap-2 border border-stone-300 rounded-md px-2 py-1 text-sm font-semibold">
                  <button onClick={() => updateQty(item.key, -1)} aria-label="Diminuer">−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.key, 1)} aria-label="Augmenter">+</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-4 border-t border-stone-200 space-y-3">
          <div className="flex justify-between items-center text-base font-bold">
            <span>Sous-total</span>
            <span className="text-onesuch-navy">{fmt(subtotal)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/panier"
              onClick={closeDrawer}
              className="text-center py-2.5 rounded-lg border border-onesuch-navy text-onesuch-navy font-semibold text-sm hover:bg-stone-50"
            >
              Voir le panier
            </Link>
            <Link
              href="/commande"
              onClick={closeDrawer}
              className="text-center py-2.5 rounded-lg bg-onesuch-navy text-white font-semibold text-sm hover:bg-onesuch-navyDark"
            >
              Commander
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
