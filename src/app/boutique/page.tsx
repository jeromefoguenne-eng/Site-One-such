"use client";

import React, { Suspense, useMemo, useRef, useState } from "react";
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
      {/* LOOKBOOK NOUVEAUTÉS — DESIGN ÉDITORIAL MONOCHROME INSPIRÉ HUGO BOSS */}
      {showNewLookbook && heroNew && (
        <section className="border-b border-stone-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16 space-y-12">
            {/* Grille asymétrique 50/50 : Texte aéré à gauche + Grand visuel plein cadre à droite */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5 lg:pr-6 animate-fade-up">
                <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-stone-500">
                  01 / Nouveautés One Such
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-tight text-black leading-[1.06]">
                  Les Derniers Arrivages
                </h1>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  Une sélection éditoriale des pièces les plus récemment arrivées en boutique : puzzles illustrés Jour Férié, bijoux Tellmee, mailles Mon Col d&apos;Anvers et créations belges.
                </p>
                <p className="text-xs text-stone-500 leading-relaxed border-l-2 border-black pl-3.5">
                  <strong className="uppercase tracking-wider text-black">L&apos;esprit One Such : </strong>
                  Des séries choisies avec soin, à commander en ligne ou à venir découvrir sous la verrière du Passage Lemonnier 36 à Liège.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <a
                    href="#catalogue-complet"
                    className="text-xs font-bold uppercase tracking-widest text-black underline underline-offset-4 hover:text-stone-500 transition"
                  >
                    Tout le catalogue ({PRODUCTS.length})
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory("Vêtements");
                      document.getElementById("catalogue-complet")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-xs font-bold uppercase tracking-widest text-black underline underline-offset-4 hover:text-stone-500 transition"
                  >
                    Vêtements · Carnet de Style
                  </button>
                </div>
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

            {/* Carrousel horizontal épuré sans prix (#F5F5F5) */}
            {railItems.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-stone-500">
                    Nouveautés · Galerie éditoriale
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
                  className="flex gap-4 sm:gap-5 overflow-x-auto pb-3 snap-x snap-mandatory"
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

      {/* CATALOGUE COMPLET E-SHOP */}
      <div id="catalogue-complet" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-onesuch-navy">
            Boutique One Such — Catalogue complet
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-1">
            {filtered.length} produit{filtered.length > 1 ? "s" : ""} · Livraison Bpost gratuite dès 50 € ou retrait gratuit à Liège.
          </p>
        </div>

        {/* Filtres & Tri */}
        <div className="bg-onesuch-cream/60 border border-stone-200 rounded-xl p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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

        {/* Grille Responsive (ou Version 3 Carnet & Colonne pour les Vêtements) */}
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
          <div className="bg-[#F6F3EC] text-[#1B1E23] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Colonne gauche éditoriale fixe au scroll (Version 3) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 animate-fade-up">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.3em] text-onesuch-navy">
                Carnet de Style · Liège
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif leading-tight">
                Vêtements &amp; Créateurs Belges
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Pièces textiles sélectionnées (STRØM, Mon Col d&apos;Anvers, Nuoceans…) à découvrir et essayer directement au Passage Lemonnier 36 à Liège.
              </p>
              <div className="rounded-xl overflow-hidden border border-stone-300 aspect-[4/3]">
                <img
                  src="/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg"
                  alt="Boutique One Such Passage Lemonnier"
                  className="w-full h-full object-cover"
                />
              </div>
              <Link
                href="/notre-boutique"
                className="inline-block bg-onesuch-navy text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg"
              >
                Venir essayer au Passage Lemonnier 36
              </Link>
            </aside>

            {/* Colonne droite défilante des silhouettes */}
            <div className="lg:col-span-7 space-y-8">
              {filtered.map((item, idx) => (
                <article
                  key={item.slug}
                  style={{ animationDelay: `${Math.min(idx, 10) * 85}ms` }}
                  className="lookbook-card-reveal bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm group"
                >
                  <div className="aspect-[4/5] max-h-[520px] w-full overflow-hidden bg-stone-100">
                    <img
                      src={item.image || "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
                        {String(idx + 1).padStart(2, "0")} · {item.brand}
                      </span>
                      <h3 className="text-xl font-serif mt-0.5">{item.title}</h3>
                      <p className="text-xs text-stone-600 mt-1 line-clamp-2">{item.description}</p>
                    </div>
                    <Link
                      href={`/produit/${item.slug}`}
                      className="shrink-0 border border-onesuch-navy text-onesuch-navy hover:bg-onesuch-navy hover:text-white transition text-xs font-bold px-4 py-2 rounded-lg"
                    >
                      Fiche &amp; tailles
                    </Link>
                  </div>
                </article>
              ))}
            </div>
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
