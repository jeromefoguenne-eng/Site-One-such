"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, CREATORS, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

function BoutiqueContent() {
  const params = useSearchParams();
  const initialQuery = params.get("q") || "";
  const initialCreator = params.get("creator") || "all";

  const [category, setCategory] = useState("all");
  const [creator, setCreator] = useState(initialCreator);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (creator !== "all" && p.brand !== creator) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!`${p.title} ${p.brand} ${p.category} ${p.description}`.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, creator, query, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-onesuch-navy">Boutique One Such</h1>
        <p className="text-stone-600 text-sm sm:text-base mt-1">
          {filtered.length} produit{filtered.length > 1 ? "s" : ""} · Livraison Bpost gratuite dès 50 € ou retrait gratuit à Liège.
        </p>
      </div>

      {/* Filtres & Tri */}
      <div className="bg-white border border-stone-200 rounded-xl p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("all")}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
              category === "all" ? "bg-onesuch-gold text-stone-900" : "bg-onesuch-cream text-stone-700 hover:bg-stone-200"
            }`}
          >
            Tout voir
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                category === cat ? "bg-onesuch-gold text-stone-900" : "bg-onesuch-cream text-stone-700 hover:bg-stone-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrer par mot-clé..."
            className="px-3 py-2 text-sm border border-stone-300 rounded-lg bg-onesuch-cream outline-none"
          />

          <select
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
            className="px-3 py-2 text-sm border border-stone-300 rounded-lg bg-onesuch-cream"
            aria-label="Filtrer par créateur"
          >
            <option value="all">Tous les créateurs</option>
            {CREATORS.map((cr) => (
              <option key={cr} value={cr}>
                {cr}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2 text-sm border border-stone-300 rounded-lg bg-onesuch-cream"
            aria-label="Trier les produits"
          >
            <option value="featured">Nouveautés</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
          </select>
        </div>
      </div>

      {/* Grille Responsive */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-stone-200">
          <p className="text-stone-600 mb-3">Aucun produit trouvé pour cette sélection.</p>
          <button
            onClick={() => {
              setCategory("all");
              setCreator("all");
              setQuery("");
            }}
            className="text-sm font-bold text-onesuch-navy underline"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function BoutiquePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-12">Chargement de la boutique...</div>}>
      <BoutiqueContent />
    </Suspense>
  );
}
