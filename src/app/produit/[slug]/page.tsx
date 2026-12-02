"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/ProductCard";

const fmt = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useWishlist();
  const fav = isFavorite(product.slug);

  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length === 1 ? product.sizes[0] : "M"
  );

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Fil d'Ariane */}
      <nav className="text-xs sm:text-sm text-stone-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-onesuch-navy">Accueil</Link>
        <span>/</span>
        <Link href="/boutique" className="hover:text-onesuch-navy">Boutique</Link>
        <span>/</span>
        <span className="text-stone-800 font-medium truncate">{product.title}</span>
      </nav>

      {/* Mise en page 100% responsive (empilée sur mobile, 2 colonnes sur desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden aspect-[4/5] max-h-[620px] w-full">
          <img
            src={product.image || "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <span className="inline-block bg-amber-100 text-onesuch-navy text-xs font-bold px-3 py-1 rounded-full mb-2">
              Créé(e) par {product.brand}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-onesuch-navy">
              {product.title}
            </h1>
            <p className="text-2xl font-bold text-stone-900 mt-3">{fmt(product.price)}</p>
          </div>

          <p className="text-stone-600 leading-relaxed">{product.description}</p>

          {/* Attribut corrigé : "Taille" (et non "Pull") */}
          <div>
            <div className="flex justify-between items-center text-sm font-bold text-stone-800 mb-2">
              <span>Taille</span>
              <span className="font-normal text-stone-500">Sélectionnée : {selectedSize}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`min-w-[48px] px-3.5 py-2 rounded-lg text-sm font-semibold border transition ${
                    selectedSize === s
                      ? "bg-onesuch-navy text-white border-onesuch-navy"
                      : "bg-white text-stone-800 border-stone-300 hover:border-onesuch-navy"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() =>
                addItem({
                  slug: product.slug,
                  title: product.title,
                  brand: product.brand,
                  size: selectedSize,
                  price: product.price,
                  image: product.image,
                })
              }
              className="flex-1 bg-onesuch-navy hover:bg-onesuch-navyDark text-white font-bold py-3.5 px-6 rounded-xl text-base transition"
            >
              Ajouter au panier
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(product.slug)}
              aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
              title={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
              className={`px-4 rounded-xl border font-bold text-lg transition flex items-center justify-center ${
                fav
                  ? "bg-rose-50 border-rose-300 text-rose-600"
                  : "bg-white border-stone-300 text-stone-600 hover:border-rose-300 hover:text-rose-500"
              }`}
            >
              {fav ? "♥" : "♡"}
            </button>
          </div>

          {/* Badges de réassurance */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm text-stone-700">
            <div>✓ En stock · Expédition 3–5 j</div>
            <div>✓ Retrait gratuit à Liège</div>
            <div>✓ Paiement Bancontact / Carte</div>
            <div>✓ Retours gratuits sous 14 j</div>
          </div>

          {/* Détails accordéon */}
          <div className="border-t border-stone-200 pt-4 space-y-3 text-sm text-stone-600">
            <details open className="bg-white border border-stone-200 rounded-lg p-3.5">
              <summary className="font-bold text-stone-900 cursor-pointer">Livraison &amp; Retrait</summary>
              <p className="mt-2">
                Livraison via Bpost en 3 à 5 jours ouvrables (6,99 €, gratuite dès 50 € d&apos;achat) ou
                enlèvement gratuit dans notre boutique au Passage Lemonnier 36, 4000 Liège.
              </p>
            </details>
            <details className="bg-white border border-stone-200 rounded-lg p-3.5">
              <summary className="font-bold text-stone-900 cursor-pointer">À propos du créateur</summary>
              <p className="mt-2">
                Pièce sélectionnée par One Such auprès du créateur belge <strong>{product.brand}</strong>.
              </p>
            </details>
          </div>
        </div>
      </div>

      {/* Produits similaires */}
      <section className="mt-16 pt-10 border-t border-stone-200">
        <h2 className="text-2xl font-bold text-onesuch-navy mb-6">Vous pourriez être intéressé(e) par</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
