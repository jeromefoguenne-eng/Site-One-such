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
  const [lookbookBrand, setLookbookBrand] = useState<"all" | "STRØM" | "Mon Col d'Anvers">("all");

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
          <div className="bg-[#FAF7F2] text-[#1D1B18] rounded-3xl px-5 py-12 sm:px-12 sm:py-16 space-y-16 overflow-hidden">
            {/* Ouverture + Sélecteur Lookbook STRØM / Lookbook Mon Col d'Anvers */}
            <header className="max-w-3xl mx-auto text-center space-y-5 animate-fade-up">
              <p className="font-serif italic text-stone-500 text-sm sm:text-base">
                Matières vraies, coupes justes, pièces singulières
              </p>
              <h2 className="text-3xl sm:text-5xl font-serif font-normal tracking-tight text-onesuch-navy">
                Nos Lookbooks Vêtements
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Découvrez nos deux univers textiles : des pièces souvent uniques, à venir toucher et essayer sous la verrière du Passage Lemonnier 36 à Liège.
              </p>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {[
                  { id: "all", label: "Les deux Lookbooks" },
                  { id: "STRØM", label: "Lookbook STRØM" },
                  { id: "Mon Col d'Anvers", label: "Lookbook Mon Col d'Anvers" },
                ].map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setLookbookBrand(b.id as "all" | "STRØM" | "Mon Col d'Anvers")}
                    className={`px-5 py-2.5 rounded-full font-serif text-sm transition ${
                      lookbookBrand === b.id
                        ? "bg-onesuch-navy text-white shadow"
                        : "bg-white/80 text-stone-700 border border-stone-300 hover:bg-white"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </header>

            {(() => {
              // Exclure l'image packshot "Cat Milk" retirée par le client
              const cleanClothing = filtered.filter(
                (p) => !p.title.toLowerCase().includes("cat milk")
              );

              const chapters: {
                brand: "STRØM" | "Mon Col d'Anvers";
                title: string;
                subtitle: string;
                whispers: { heading: string; body: string }[];
              }[] = [
                {
                  brand: "STRØM",
                  title: "Lookbook STRØM",
                  subtitle:
                    "Coton biologique 220 GSM, coupes contemporaines et éditions confidentielles — chaque pièce STRØM est différente et certaines ne sont jamais mises en ligne.",
                  whispers: [
                    {
                      heading: "Venez essayer en magasin",
                      body: "Chaque pièce STRØM a son propre tombé. Passez l'essayer au Passage Lemonnier 36 pour trouver la coupe parfaite.",
                    },
                    {
                      heading: "Des pièces uniques hors catalogue",
                      body: "Certaines éditions limitées STRØM ne figurent pas sur l'e-shop et vivent uniquement sur nos portants à Liège.",
                    },
                    {
                      heading: "L'esprit belge sans compromis",
                      body: "Des matières épaisses et durables, dessinées en Belgique, pensées pour traverser les saisons.",
                    },
                  ],
                },
                {
                  brand: "Mon Col d'Anvers",
                  title: "Lookbook Mon Col d'Anvers",
                  subtitle:
                    "Mailles aériennes, cols iconiques et pantalons fluides — une élégance anversoise chaleureuse à découvrir au toucher en boutique.",
                  whispers: [
                    {
                      heading: "Toucher la maille en vrai",
                      body: "Les teintes et la douceur de Mon Col d'Anvers se révèlent pleinement en boutique. Venez les essayer.",
                    },
                    {
                      heading: "D'autres coloris sur nos portants",
                      body: "Nous recevons régulièrement de petites séries exclusives en magasin : chaque visite réserve sa trouvaille.",
                    },
                    {
                      heading: "Un vestiaire féminin & lumineux",
                      body: "Des coupes pensées pour être mixées au quotidien, avec nos conseils personnalisés à Liège.",
                    },
                  ],
                },
              ];

              const visibleChapters =
                lookbookBrand === "all"
                  ? chapters
                  : chapters.filter((c) => c.brand === lookbookBrand);

              const renderLargePhoto = (
                item: (typeof cleanClothing)[number],
                aspectClass: string,
                extraClass = "",
                delay = 0
              ) => (
                <Link
                  key={item.slug}
                  href={`/produit/${item.slug}`}
                  style={{ animationDelay: `${delay}ms` }}
                  className={`lookbook-card-reveal block group ${extraClass}`}
                >
                  <div
                    className={`overflow-hidden rounded-2xl bg-stone-200/70 shadow-sm group-hover:shadow-2xl transition-all duration-700 ${aspectClass}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image || "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="pt-3 flex items-baseline justify-between gap-2">
                    <div>
                      <h4 className="font-serif text-lg sm:text-xl text-stone-900 group-hover:text-onesuch-navy transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs italic font-serif text-stone-500">{item.brand}</p>
                    </div>
                    <span className="text-xs font-serif italic text-stone-400 group-hover:text-onesuch-navy transition-colors shrink-0">
                      voir →
                    </span>
                  </div>
                </Link>
              );

              return visibleChapters.map((chap) => {
                const items = cleanClothing.filter((p) => p.brand === chap.brand);
                if (!items.length) return null;

                const pairs: typeof items[] = [];
                for (let i = 0; i < items.length; i += 2) {
                  pairs.push(items.slice(i, i + 2));
                }

                return (
                  <section key={chap.brand} className="space-y-16 sm:space-y-24 pt-8 border-t border-stone-300/70">
                    <div className="max-w-2xl space-y-3">
                      <h3 className="text-3xl sm:text-4xl font-serif text-onesuch-navy">{chap.title}</h3>
                      <p className="text-sm sm:text-base text-stone-600 leading-relaxed">{chap.subtitle}</p>
                    </div>

                    {pairs.map((pair, pIdx) => {
                      const w = chap.whispers[pIdx % chap.whispers.length];
                      const even = pIdx % 2 === 0;

                      return (
                        <div key={pIdx} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                          {even ? (
                            <>
                              {/* Très grande photo à gauche */}
                              <div className="md:col-span-7">
                                {pair[0] && renderLargePhoto(pair[0], "aspect-[3/4] min-h-[420px] sm:min-h-[540px]", "", 0)}
                              </div>

                              {/* Petit mot chaleureux + 2e grande photo décalée à droite */}
                              <div className="md:col-span-5 space-y-10">
                                <div className="border-l-2 border-onesuch-gold pl-5 py-1 space-y-2">
                                  <p className="font-serif italic text-xl sm:text-2xl text-onesuch-navy">{w.heading}</p>
                                  <p className="text-sm text-stone-600 leading-relaxed">{w.body}</p>
                                  <Link
                                    href="/notre-boutique"
                                    className="inline-block text-xs font-serif italic text-stone-500 hover:text-onesuch-navy underline underline-offset-4"
                                  >
                                    Passage Lemonnier 36, Liège
                                  </Link>
                                </div>
                                {pair[1] && renderLargePhoto(pair[1], "aspect-[4/5] min-h-[360px]", "md:w-11/12 ml-auto", 120)}
                              </div>
                            </>
                          ) : (
                            <>
                              {/* Petit mot à gauche + 2e photo grande + très grande photo à droite */}
                              <div className="md:col-span-5 space-y-10 md:pt-8">
                                {pair[0] && renderLargePhoto(pair[0], "aspect-[4/5] min-h-[360px]", "md:w-11/12", 0)}
                                <div className="border-l-2 border-stone-300 pl-5 py-1 space-y-2">
                                  <p className="font-serif italic text-xl text-onesuch-navy">{w.heading}</p>
                                  <p className="text-sm text-stone-600 leading-relaxed">{w.body}</p>
                                  <Link
                                    href="/notre-boutique"
                                    className="inline-block text-xs font-serif italic text-stone-500 hover:text-onesuch-navy underline underline-offset-4"
                                  >
                                    Venez l&apos;essayer en boutique
                                  </Link>
                                </div>
                              </div>

                              <div className="md:col-span-7">
                                {pair[1] && renderLargePhoto(pair[1], "aspect-[3/4] min-h-[420px] sm:min-h-[540px]", "", 140)}
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </section>
                );
              });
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
