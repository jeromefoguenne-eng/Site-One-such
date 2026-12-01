"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, CREATORS, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

function BoutiqueContent() {
  const params = useSearchParams();
  const initialQuery = params.get("q") || "";
  const initialCreator = params.get("creator") || "all";
  const initialCategory = params.get("category") || "all";

  const [category, setCategory] = useState(initialCategory);
  const [creator, setCreator] = useState(initialCreator);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("featured");
  const [onlySocks, setOnlySocks] = useState(false);

  useEffect(() => {
    setCategory(params.get("category") || "all");
    setCreator(params.get("creator") || "all");
    setQuery(params.get("q") || "");
    setOnlySocks(false);
  }, [params]);

  const railRef = useRef<HTMLDivElement>(null);

  const newestLookbook = useMemo(() => {
    return PRODUCTS.filter((p) => p.isNew).slice(0, 10);
  }, []);

  const scrollRail = (dir: number) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (onlySocks) {
        const hay = `${p.title} ${p.brand}`.toLowerCase();
        if (!hay.includes("chaussette") && !hay.includes("monty")) return false;
      }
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
  }, [category, creator, query, sort, onlySocks]);

  const showNewLookbook =
    category === "all" && creator === "all" && !query.trim() && !onlySocks;

  const heroNew = newestLookbook[0];
  const railItems = newestLookbook.slice(1);

  return (
    <div className="bg-white min-h-screen">
      {/* EN-TÊTE BOUTIQUE + FILTRES EN HAUT DE PAGE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-4">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-onesuch-navy">
            Boutique One Such — Catalogue complet
          </h1>
          <p className="text-stone-600 text-sm sm:text-base mt-1">
            {filtered.length} produit{filtered.length > 1 ? "s" : ""} · Livraison Bpost gratuite dès 50 € ou retrait gratuit à Liège.
          </p>
        </div>

        {/* Cadre Filtres & Tri */}
        <div className="bg-onesuch-cream/60 border border-stone-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setCategory("all");
                setOnlySocks(false);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                category === "all" && !onlySocks
                  ? "bg-onesuch-gold text-stone-900"
                  : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              Tout voir ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setOnlySocks(false);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                  category === cat && !onlySocks
                    ? "bg-onesuch-gold text-stone-900"
                    : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
                }`}
              >
                {cat}
              </button>
            ))}
            <button
              onClick={() => {
                setCategory("Accessoires");
                setOnlySocks(!onlySocks);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                onlySocks
                  ? "bg-onesuch-navy text-white"
                  : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              🧦 Chaussettes
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5 w-full lg:w-auto">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrer par mot-clé..."
              className="flex-1 min-w-[160px] px-3 py-2 text-base sm:text-sm border border-stone-300 rounded-lg bg-white outline-none"
            />

            <select
              value={creator}
              onChange={(e) => setCreator(e.target.value)}
              className="flex-1 sm:flex-none px-3 py-2 text-base sm:text-sm border border-stone-300 rounded-lg bg-white"
              aria-label="Filtrer par créateur"
            >
              <option value="all">Tous les créateurs ({CREATORS.length})</option>
              {CREATORS.map((cr) => (
                <option key={cr} value={cr}>
                  {cr}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2 text-base sm:text-sm border border-stone-300 rounded-lg bg-white"
              aria-label="Trier les produits"
            >
              <option value="featured">Nouveautés</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>
      </div>

      {/* LES DERNIERS ARRIVAGES (sans étiquettes numérotées ni encadré robotique) */}
      {showNewLookbook && heroNew && (
        <section className="border-b border-stone-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-10">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-4 lg:pr-6 animate-fade-up">
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-tight text-black leading-[1.06]">
                  Les Derniers Arrivages
                </h2>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  Une sélection des pièces les plus récemment arrivées en boutique : puzzles illustrés Jour Férié, bijoux Tellmee, mailles Mon Col d&apos;Anvers et créations belges.
                </p>
              </div>

              <div className="lg:col-span-7 animate-fade-up-delay">
                <Link
                  href={`/produit/${heroNew.slug}`}
                  className="group relative block w-full aspect-[4/3] sm:aspect-[12/10] overflow-hidden bg-[#F5F5F5]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroNew.image}
                    alt={heroNew.title}
                    className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-stone-200">
                      La sélection du moment · {heroNew.brand}
                    </p>
                    <p className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight">
                      {heroNew.title}
                    </p>
                    <span className="inline-block text-xs font-bold uppercase tracking-widest underline underline-offset-4 pt-1">
                      Découvrir la pièce
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            {railItems.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">
                    Nouveautés en vitrine
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollRail(-1)}
                      aria-label="Précédent"
                      className="w-9 h-9 rounded-full bg-[#E5E5E5] hover:bg-black hover:text-white text-black font-bold flex items-center justify-center transition"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRail(1)}
                      aria-label="Suivant"
                      className="w-9 h-9 rounded-full bg-black text-white hover:bg-stone-800 font-bold flex items-center justify-center transition"
                    >
                      ›
                    </button>
                  </div>
                </div>

                <div
                  ref={railRef}
                  className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
                >
                  {railItems.map((item) => (
                    <Link
                      key={`new-${item.slug}`}
                      href={`/produit/${item.slug}`}
                      className="snap-start shrink-0 w-[68vw] sm:w-[230px] lg:w-[250px] group bg-[#F5F5F5] hover:bg-[#ECECEC] transition flex flex-col"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute left-1/2 bottom-4 -translate-x-1/2 bg-black text-white text-[11px] font-bold uppercase tracking-widest px-5 py-2.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition whitespace-nowrap">
                          Découvrir
                        </span>
                      </div>
                      <div className="p-3.5 text-center">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
                          {item.brand}
                        </p>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-black mt-1 line-clamp-2">
                          {item.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* GRILLE PRODUITS OU VERSION 3 CARNET & COLONNE POUR VÊTEMENTS */}
      <div id="catalogue-complet" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-stone-200">
            <p className="text-stone-600 mb-3">Aucun produit trouvé pour cette sélection.</p>
            <button
              onClick={() => {
                setCategory("all");
                setCreator("all");
                setQuery("");
                setOnlySocks(false);
              }}
              className="text-sm font-bold text-onesuch-navy underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : category === "Vêtements" ? (
          <div className="bg-[#FAF7F2] text-[#1D1B18] rounded-3xl px-5 py-10 sm:px-10 sm:py-16 space-y-14">
            {/* Ouverture poétique (sans gros bouton ni encadré rigide) */}
            <header className="max-w-2xl mx-auto text-center space-y-4 animate-fade-up">
              <p className="font-serif italic text-stone-500 text-sm sm:text-base">
                Sur nos portants, chaque pièce raconte une histoire singulière
              </p>
              <h2 className="text-3xl sm:text-5xl font-serif font-normal tracking-tight text-onesuch-navy">
                Le Vestiaire des Créateurs
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Certaines créations — notamment nos pièces <span className="italic font-serif text-stone-900">STRØM</span> — existent en séries confidentielles ou en exemplaires uniques qui ne passent jamais par l&apos;e-shop. Prenez le temps de flâner parmi ces silhouettes, et laissez-vous surprendre en boutique.
              </p>
            </header>

            {/* Galerie artistique asymétrique + petits mots intercalés */}
            {(() => {
              const whispers = [
                "« Chaque pièce est différente — certaines éditions STRØM ne vivent que sur nos portants, au Passage Lemonnier. »",
                "« Toucher la maille, comparer les tombés, trouver la coupe juste : le plaisir du vêtement se vit d'abord en vrai. »",
                "« D'autres coloris et pièces uniques vous attendent en boutique, hors catalogue en ligne. »",
              ];
              const chunks: typeof filtered[] = [];
              for (let i = 0; i < filtered.length; i += 6) {
                chunks.push(filtered.slice(i, i + 6));
              }

              return chunks.map((group, gIdx) => (
                <div key={gIdx} className="space-y-12">
                  <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
                    {group.map((item, idx) => {
                      const tall = (idx + gIdx) % 3 !== 1;
                      return (
                        <Link
                          key={item.slug}
                          href={`/produit/${item.slug}`}
                          style={{ animationDelay: `${Math.min(idx, 8) * 90}ms` }}
                          className={`lookbook-card-reveal break-inside-avoid block group ${
                            idx % 2 === 1 ? "sm:pt-4" : ""
                          }`}
                        >
                          <div
                            className={`overflow-hidden rounded-2xl bg-stone-200/70 shadow-sm group-hover:shadow-xl transition-all duration-500 ${
                              tall ? "aspect-[3/4]" : "aspect-[4/5]"
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.image || "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                            />
                          </div>
                          <div className="pt-3 px-1 flex items-baseline justify-between gap-3">
                            <div>
                              <h3 className="font-serif text-lg text-stone-900 group-hover:text-onesuch-navy transition-colors">
                                {item.title}
                              </h3>
                              <p className="text-xs italic font-serif text-stone-500">{item.brand}</p>
                            </div>
                            <span className="text-[11px] font-serif italic text-stone-400 group-hover:text-onesuch-navy transition-colors shrink-0">
                              voir →
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Petit mot manuscrit / éditorial entre deux séries de photos */}
                  {gIdx < chunks.length - 1 && (
                    <div className="max-w-xl mx-auto text-center py-6 border-y border-stone-300/60">
                      <p className="font-serif italic text-lg sm:text-xl text-onesuch-navy/90 leading-relaxed">
                        {whispers[gIdx % whispers.length]}
                      </p>
                      <Link
                        href="/notre-boutique"
                        className="inline-block mt-2 text-xs font-serif italic text-stone-500 hover:text-onesuch-navy underline underline-offset-4"
                      >
                        Passage Lemonnier 36, Liège
                      </Link>
                    </div>
                  )}
                </div>
              ));
            })()}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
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
