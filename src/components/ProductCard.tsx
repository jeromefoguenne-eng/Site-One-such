"use client";

import Link from "next/link";
import type { Product } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";

const fmt = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

export function ProductCard({ product }: { product: Product }) {
  const { isFavorite, toggleFavorite } = useWishlist();
  const fav = isFavorite(product.slug);

  return (
    <article className="group bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(product.slug);
        }}
        aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
        title={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
        className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center shadow-sm border transition ${
          fav
            ? "bg-rose-500 text-white border-rose-500 scale-105"
            : "bg-white/95 backdrop-blur text-stone-600 border-stone-200 hover:text-rose-500 hover:border-rose-300"
        }`}
      >
        {fav ? "♥" : "♡"}
      </button>
      <Link href={`/produit/${product.slug}`} className="relative aspect-[4/5] bg-stone-100 overflow-hidden block">
        <img
          src={product.image || "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-onesuch-navy text-xs font-bold px-2.5 py-1 rounded-full border border-stone-200 shadow-sm">
          {product.brand}
        </span>
        <span className="
          absolute bottom-3 right-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
          transition-all duration-300 bg-onesuch-navy/95 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow
        ">
          Aperçu rapide →
        </span>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-stone-500 font-medium">{product.category}</span>
        <Link href={`/produit/${product.slug}`} className="font-bold text-stone-900 mt-1 group-hover:text-onesuch-navy transition-colors">
          {product.title}
        </Link>
        <p className="text-xs text-stone-600 mt-1.5 line-clamp-2 flex-1">{product.description}</p>

        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <span className="font-bold text-onesuch-navy text-base">{fmt(product.price)}</span>
          <Link
            href={`/produit/${product.slug}`}
            className="bg-onesuch-navy hover:bg-onesuch-navyDark active:scale-95 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-all"
          >
            Voir le produit
          </Link>
        </div>
      </div>
    </article>
  );
}
