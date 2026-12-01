"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";

interface LookbookItem {
  slug: string;
  title: string;
  brand: string;
  price: number;
  description: string;
  sourceBrandUrl?: string;
  gallery: string[];
  inStoreNote?: string;
  inStock?: boolean;
}

function RevealBlock({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 100px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-section ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function EditorialCarousel({
  items,
  onSelect,
  lang,
}: {
  items: LookbookItem[];
  onSelect: (item: LookbookItem) => void;
  lang: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  if (items.length === 0) return null;

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">
          {lang === "fr"
            ? `${items.length} silhouettes · Sans prix · À découvrir en boutique`
            : `${items.length} silhouettes · Price-free · In-store discovery`}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Précédent"
            className="w-9 h-9 rounded-full bg-[#E5E5E5] hover:bg-black hover:text-white text-black font-bold flex items-center justify-center transition"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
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
        {items.map((item, idx) => (
          <article
            key={item.slug}
            style={{ animationDelay: `${Math.min(idx, 10) * 80}ms` }}
            className="lookbook-card-reveal snap-start shrink-0 w-[68vw] sm:w-[235px] lg:w-[255px] group bg-[#F5F5F5] hover:bg-[#ECECEC] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
              {item.gallery[0] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.gallery[0]}
                  alt={item.title}
                  onClick={() => onSelect(item)}
                  className="w-full h-full object-cover cursor-zoom-in transition duration-500 group-hover:scale-[1.03]"
                />
              )}
              <button
                type="button"
                onClick={() => onSelect(item)}
                className="absolute left-1/2 bottom-4 -translate-x-1/2 bg-black text-white text-[11px] font-bold uppercase tracking-widest px-5 py-2.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition whitespace-nowrap"
              >
                {lang === "fr" ? "Découvrir" : "Discover"}
              </button>
            </div>
            <div className="p-3.5 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
                {item.brand}
              </p>
              <h4 className="text-xs font-bold uppercase tracking-wider text-black mt-1 line-clamp-2">
                {item.title}
              </h4>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const EDITORIAL_NOTES = [
  {
    kicker: "Matière & Toucher",
    title: "Prendre le temps d'essayer",
    body: "Un tombé se juge sur l'épaule, une maille se choisit au toucher. Retrouvez chaque coupe sous la verrière du Passage Lemonnier.",
  },
  {
    kicker: "Savoir-faire Belge",
    title: "Dessiné à Anvers, choisi à Liège",
    body: "Mon Col d'Anvers et STRØM partagent une même exigence : des pièces durables en coton biologique ou mailles structurées, en séries limitées.",
  },
  {
    kicker: "En Boutique Uniquement",
    title: "Pièces uniques & coloris rares",
    body: "Certaines teintes et fins de séries ne sont jamais mises en ligne. Passez en magasin pour découvrir l'ensemble du portant.",
  },
  {
    kicker: "Conseil Personnalisé",
    title: "Composer votre silhouette",
    body: "Associez un pantalon taille haute coloré à un pull épuré ou un t-shirt sérigraphié : notre équipe vous conseille du mardi au samedi.",
  },
];

export default function LookbookPage() {
  const { lang } = useLang();
  const [items, setItems] = useState<LookbookItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [lightbox, setLightbox] = useState<{ item: LookbookItem; index: number } | null>(null);

  useEffect(() => {
    fetch("/api/lookbook")
      .then((r) => r.json())
      .then((d) => setItems(d.items || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const monColItems = items.filter((i) => i.brand === "Mon Col d'Anvers");
  const stromSweaters = items.filter(
    (i) =>
      i.brand === "STRØM" &&
      (i.title.toLowerCase().includes("sweater") ||
        i.title.toLowerCase().includes("pull") ||
        i.slug.includes("sweater") ||
        i.slug.includes("pull"))
  );
  const stromTees = items.filter(
    (i) => i.brand === "STRØM" && !stromSweaters.some((s) => s.slug === i.slug)
  );

  const brands = Array.from(new Set(items.map((i) => i.brand)));
  const filteredItems = items.filter((item) =>
    selectedBrand === "all" ? true : item.brand === selectedBrand
  );

  const heroImage =
    monColItems[0]?.gallery[0] ||
    items[0]?.gallery[0] ||
    "/wp-content/uploads/2026/06/STROM_Belgium_World-Cup_2026_16-683x1024.jpg";

  const bannerImage =
    stromSweaters[0]?.gallery[0] ||
    items[2]?.gallery[0] ||
    heroImage;

  // Group filtered items into asymmetric editorial spreads of 5 items each
  const spreads: LookbookItem[][] = [];
  for (let i = 0; i < filteredItems.length; i += 5) {
    spreads.push(filteredItems.slice(i, i + 5));
  }

  return (
    <div className="bg-white min-h-screen text-black">
      {/* 1. HERO ÉDITORIAL PLEIN CADRE */}
      <section className="relative bg-[#11151C] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImage}
            alt="Lookbook One Such"
            className="w-full h-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#11151C]/90 via-[#11151C]/50 to-[#11151C]/85" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-36 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-5 space-y-4 animate-fade-up">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-onesuch-gold">
              One Such · Passage Lemonnier 36, Liège
            </span>
            <p className="text-sm text-stone-300 max-w-sm leading-relaxed border-l border-onesuch-gold pl-4">
              {lang === "fr"
                ? "Une mise en scène éditoriale sans prix, pensée pour révéler les coupes, les couleurs et les matières avant votre visite en boutique."
                : "A price-free editorial showcase crafted to highlight silhouettes, colors and fabrics before your visit in store."}
            </p>
          </div>

          <div className="lg:col-span-7 lg:text-right space-y-5 animate-fade-up-delay">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.02]">
              {lang === "fr" ? "Le Guide des Silhouettes" : "The Apparel Lookbook"}
            </h1>
            <p className="text-stone-200 text-sm sm:text-base lg:ml-auto max-w-lg leading-relaxed">
              {lang === "fr"
                ? "Mon Col d'Anvers & STRØM : mailles structurées, pantalons fluides et coton biologique anversois."
                : "Mon Col d'Anvers & STRØM: structured knits, fluid trousers and Antwerp organic cotton."}
            </p>
            <div className="flex flex-wrap lg:justify-end gap-6 pt-2">
              <a
                href="#chapitre-mailles"
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-onesuch-gold transition"
              >
                {lang === "fr" ? "Feuilleter les chapitres" : "Browse chapters"}
              </a>
              <Link
                href="/notre-boutique"
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 text-onesuch-gold hover:text-white transition"
              >
                {lang === "fr" ? "Venir en boutique à Liège" : "Visit our store in Liège"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BARRE DE SOUS-NAVIGATION D'ANCRAGE ("CHOISISSEZ VOTRE STYLE") */}
      <div className="border-b border-stone-200 bg-white sticky top-[68px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center gap-4 sm:gap-8">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-black pr-4 sm:border-r border-stone-300">
            {lang === "fr" ? "Choisissez votre style" : "Choose your style"}
          </span>
          <nav className="flex flex-wrap items-center gap-5 sm:gap-7 text-xs font-bold uppercase tracking-wider">
            <a href="#chapitre-mailles" className="underline underline-offset-4 hover:text-stone-500 transition">
              Mon Col d&apos;Anvers ({monColItems.length})
            </a>
            <a href="#chapitre-strom-pulls" className="underline underline-offset-4 hover:text-stone-500 transition">
              STRØM Pulls ({stromSweaters.length})
            </a>
            <a href="#chapitre-strom-tees" className="underline underline-offset-4 hover:text-stone-500 transition">
              STRØM T-Shirts ({stromTees.length})
            </a>
            <Link href="/lookbook/strom" className="px-3 py-1 bg-black text-white hover:bg-stone-800 transition">
              Lookbook STRØM →
            </Link>
            <Link href="/lookbook/mon-col-danvers" className="px-3 py-1 bg-black text-white hover:bg-stone-800 transition">
              Lookbook Mon Col d&apos;Anvers →
            </Link>
            <a href="#galerie-editoriale" className="underline underline-offset-4 hover:text-stone-500 transition">
              {lang === "fr" ? `Portfolio éditorial (${items.length})` : `Editorial Portfolio (${items.length})`}
            </a>
          </nav>
        </div>
      </div>

      {/* 3. CHAPITRE 01 : MON COL D'ANVERS */}
      <section id="chapitre-mailles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-12">
        <RevealBlock className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5 lg:pr-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-stone-500">
              01 / Mon Col d&apos;Anvers
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight leading-tight">
              {lang === "fr" ? "Mailles & Coupes Anversoises" : "Antwerp Knits & Tailoring"}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {lang === "fr"
                ? "Des pulls doux aux pantalons Clio et Han parfaitement coupés : Mon Col d'Anvers marie confort absolu et élégance urbaine."
                : "From soft knitwear to impeccably tailored Clio and Han trousers, Mon Col d'Anvers blends effortless comfort with urban elegance."}
            </p>
            <p className="text-xs text-stone-500 leading-relaxed border-l-2 border-black pl-3.5">
              <strong className="uppercase tracking-wider text-black">
                {lang === "fr" ? "Conseil en matière de style : " : "Styling tip: "}
              </strong>
              {lang === "fr"
                ? "Associez un pantalon taille haute coloris Biking Red ou Twill Grey avec une maille noire épurée. À essayer directement au Passage Lemonnier 36."
                : "Pair high-waisted Biking Red or Twill Grey trousers with a crisp black knit. Try the full range at Passage Lemonnier 36."}
            </p>
            <div>
              <Link
                href="/notre-boutique"
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-stone-500 transition"
              >
                {lang === "fr" ? "Essayer en boutique à Liège" : "Try in store in Liège"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            {monColItems[0] && (
              <button
                type="button"
                onClick={() => setLightbox({ item: monColItems[0], index: 0 })}
                className="group relative w-full aspect-[4/3] sm:aspect-[12/10] overflow-hidden bg-stone-100 text-left block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={monColItems[0].gallery[0]}
                  alt={monColItems[0].title}
                  className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-onesuch-gold">
                    {lang === "fr" ? "La sélection de la rédaction" : "Editor's Pick"}
                  </p>
                  <p className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight">
                    {monColItems[0].title}
                  </p>
                  <span className="inline-block text-xs font-bold uppercase tracking-widest underline underline-offset-4 pt-1">
                    {lang === "fr" ? "Découvrir la silhouette" : "Explore look"}
                  </span>
                </div>
              </button>
            )}
          </div>
        </RevealBlock>

        <RevealBlock>
          <EditorialCarousel
            items={monColItems}
            onSelect={(item) => setLightbox({ item, index: 0 })}
            lang={lang}
          />
        </RevealBlock>
      </section>

      {/* 4. BANNIÈRE PANORAMIQUE PLEINE LARGEUR (Style Story Head-Teaser) */}
      <section className="relative bg-[#14181F] text-white overflow-hidden">
        <div className="grid lg:grid-cols-12 min-h-[380px]">
          <div className="lg:col-span-7 relative min-h-[260px] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bannerImage}
              alt="Matières organiques One Such"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#14181F]/30 to-[#14181F]" />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-12 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-onesuch-gold">
              Story · Anvers × Liège
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight leading-tight">
              {lang === "fr"
                ? "Le plaisir du vrai essayage en boutique"
                : "The Joy of Real In-Store Fitting"}
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed">
              {lang === "fr"
                ? "Rien ne remplace la lumière naturelle de la verrière du Passage Lemonnier pour apprécier une teinte, comparer deux tailles et repartir avec la pièce qui vous va."
                : "Nothing beats natural light under the Passage Lemonnier glass roof to appreciate a shade, compare sizes and find your exact fit."}
            </p>
            <div className="pt-2">
              <Link
                href="/notre-boutique"
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 text-onesuch-gold hover:text-white transition"
              >
                {lang === "fr" ? "Préparer ma visite au Passage Lemonnier 36 →" : "Plan my visit →"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CHAPITRE 02 : STRØM PULLS & SWEATERS */}
      <section id="chapitre-strom-pulls" className="bg-[#FAF9F6] border-b border-stone-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <RevealBlock className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              {stromSweaters[0] && (
                <button
                  type="button"
                  onClick={() => setLightbox({ item: stromSweaters[0], index: 0 })}
                  className="group relative w-full aspect-[4/3] sm:aspect-[12/10] overflow-hidden bg-stone-200 text-left block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stromSweaters[0].gallery[0]}
                    alt={stromSweaters[0].title}
                    className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-onesuch-gold">
                      STRØM Antwerp · 100 % GOTS
                    </p>
                    <p className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight">
                      {stromSweaters[0].title}
                    </p>
                    <span className="inline-block text-xs font-bold uppercase tracking-widest underline underline-offset-4 pt-1">
                      {lang === "fr" ? "Zoom sur le visuel" : "View detail"}
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-5 lg:pl-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-stone-500">
                02 / STRØM Knit &amp; Sweatwear
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight leading-tight">
                {lang === "fr" ? "Sweaters & Pulls Graphiques" : "Graphic Sweaters & Pullovers"}
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {lang === "fr"
                  ? "Coton biologique épais, coupes relaxed-fit et imprimés dos signature dessinés à Anvers. Venez comparer les tombés en magasin."
                  : "Heavyweight organic cotton, relaxed fits and signature Antwerp backprints. Come compare the fits in store."}
              </p>
              <div>
                <Link
                  href="/notre-boutique"
                  className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-stone-500 transition"
                >
                  {lang === "fr" ? "Retrouver en magasin à Liège" : "Find in store in Liège"}
                </Link>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock>
            <EditorialCarousel
              items={stromSweaters}
              onSelect={(item) => setLightbox({ item, index: 0 })}
              lang={lang}
            />
          </RevealBlock>
        </div>
      </section>

      {/* 6. CHAPITRE 03 : STRØM T-SHIRTS & ESSENTIELS */}
      <section id="chapitre-strom-tees" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-10">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-stone-500">
              03 / STRØM Essentials
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight mt-1">
              {lang === "fr" ? "T-Shirts & Capsules Créatives" : "T-Shirts & Creative Capsules"}
            </h2>
          </div>
          <Link
            href="/notre-boutique"
            className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-stone-500 transition"
          >
            {lang === "fr" ? "Découvrir toutes les tailles en boutique →" : "Discover all sizes in store →"}
          </Link>
        </RevealBlock>

        <RevealBlock>
          <EditorialCarousel
            items={stromTees}
            onSelect={(item) => setLightbox({ item, index: 0 })}
            lang={lang}
          />
        </RevealBlock>
      </section>

      {/* 7. PORTFOLIO ÉDITORIAL ASYMÉTRIQUE (Déstructuré, avec texte intégré, sans grille uniforme) */}
      <section id="galerie-editoriale" className="bg-[#FAF8F5] border-t border-stone-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-300 pb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-stone-500">
                Portfolio · Édition Complète
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight mt-1">
                {lang === "fr" ? "L'Album des Silhouettes" : "The Silhouettes Portfolio"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedBrand("all")}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  selectedBrand === "all" ? "bg-black text-white" : "bg-white text-black border border-stone-300"
                }`}
              >
                Tout ({items.length})
              </button>
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBrand(b)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    selectedBrand === b ? "bg-black text-white" : "bg-white text-black border border-stone-300"
                  }`}
                >
                  {b} ({items.filter((i) => i.brand === b).length})
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-12 gap-8">
              <div className="sm:col-span-6 bg-stone-200 aspect-[3/4] animate-pulse" />
              <div className="sm:col-span-6 bg-stone-200 aspect-[4/3] animate-pulse" />
            </div>
          ) : (
            <div className="space-y-16 sm:space-y-24">
              {spreads.map((group, spreadIdx) => {
                const note = EDITORIAL_NOTES[spreadIdx % EDITORIAL_NOTES.length];
                const isReversed = spreadIdx % 2 === 1;
                const lead = group[0];
                const rest = group.slice(1);

                return (
                  <RevealBlock key={`spread-${spreadIdx}`} className="space-y-10">
                    {/* Rangée 1 du spread : Grande silhouette asymétrique + texte éditorial + 2e silhouette décalée */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                      {lead && (
                        <article
                          className={`group lg:col-span-6 ${
                            isReversed ? "lg:order-2 lg:mt-8" : "lg:order-1"
                          }`}
                        >
                          <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE6]">
                            {lead.gallery[0] && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={lead.gallery[0]}
                                alt={lead.title}
                                onClick={() => setLightbox({ item: lead, index: 0 })}
                                className="w-full h-full object-cover cursor-zoom-in transition duration-700 group-hover:scale-[1.03]"
                              />
                            )}
                            <button
                              type="button"
                              onClick={() => setLightbox({ item: lead, index: 0 })}
                              className="absolute bottom-5 left-5 bg-black text-white text-[11px] font-bold uppercase tracking-widest px-5 py-2.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition"
                            >
                              {lang === "fr" ? "Voir la silhouette" : "View look"}
                            </button>
                          </div>
                          <div className="pt-3.5 flex items-baseline justify-between gap-4">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
                                {lead.brand}
                              </span>
                              <h3 className="text-sm font-extrabold uppercase tracking-wider text-black">
                                {lead.title}
                              </h3>
                            </div>
                            <span className="text-[11px] text-stone-500 italic shrink-0">
                              En boutique
                            </span>
                          </div>
                        </article>
                      )}

                      <div
                        className={`lg:col-span-6 space-y-8 ${
                          isReversed ? "lg:order-1" : "lg:order-2 lg:mt-12"
                        }`}
                      >
                        {/* Bloc texte éditorial intégré dans la mise en page */}
                        <div className="bg-white p-7 sm:p-9 border-l-2 border-black space-y-3">
                          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-stone-500">
                            {note.kicker}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-black">
                            {note.title}
                          </h3>
                          <p className="text-sm text-stone-600 leading-relaxed">
                            {note.body}
                          </p>
                          <Link
                            href="/notre-boutique"
                            className="inline-block text-xs font-bold uppercase tracking-widest underline underline-offset-4 pt-1 hover:text-stone-500 transition"
                          >
                            {lang === "fr" ? "Passage Lemonnier 36 · Liège" : "Passage Lemonnier 36 · Liège"}
                          </Link>
                        </div>

                        {/* 2e silhouette en format plus compact décalé */}
                        {rest[0] && (
                          <article className="group sm:w-4/5 ml-auto">
                            <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                              {rest[0].gallery[0] && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={rest[0].gallery[0]}
                                  alt={rest[0].title}
                                  onClick={() => setLightbox({ item: rest[0], index: 0 })}
                                  className="w-full h-full object-cover cursor-zoom-in transition duration-700 group-hover:scale-[1.03]"
                                />
                              )}
                              <button
                                type="button"
                                onClick={() => setLightbox({ item: rest[0], index: 0 })}
                                className="absolute bottom-4 right-4 bg-black text-white text-[11px] font-bold uppercase tracking-widest px-4 py-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition"
                              >
                                {lang === "fr" ? "Découvrir" : "Discover"}
                              </button>
                            </div>
                            <div className="pt-3">
                              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
                                {rest[0].brand}
                              </span>
                              <h3 className="text-xs font-bold uppercase tracking-wider text-black mt-0.5">
                                {rest[0].title}
                              </h3>
                            </div>
                          </article>
                        )}
                      </div>
                    </div>

                    {/* Rangée 2 du spread : Trio asymétrique avec hauteurs/décalages différents */}
                    {rest.length > 1 && (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-8 items-start">
                        {rest.slice(1).map((item, idx) => {
                          const colClasses = [
                            "sm:col-span-4",
                            "sm:col-span-5 sm:mt-10",
                            "sm:col-span-3 sm:-mt-4",
                          ][idx % 3];
                          const aspectClasses = [
                            "aspect-[3/4]",
                            "aspect-[4/4]",
                            "aspect-[3/4]",
                          ][idx % 3];

                          return (
                            <article key={item.slug} className={`group ${colClasses}`}>
                              <div className={`relative ${aspectClasses} overflow-hidden bg-[#EFECE6]`}>
                                {item.gallery[0] && (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={item.gallery[0]}
                                    alt={item.title}
                                    onClick={() => setLightbox({ item, index: 0 })}
                                    className="w-full h-full object-cover cursor-zoom-in transition duration-700 group-hover:scale-[1.03]"
                                  />
                                )}
                                <button
                                  type="button"
                                  onClick={() => setLightbox({ item, index: 0 })}
                                  className="absolute left-1/2 bottom-4 -translate-x-1/2 bg-black text-white text-[11px] font-bold uppercase tracking-widest px-4 py-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition whitespace-nowrap"
                                >
                                  {lang === "fr" ? "Voir" : "View"}
                                </button>
                              </div>
                              <div className="pt-3">
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
                                  {item.brand}
                                </span>
                                <h3 className="text-xs font-bold uppercase tracking-wider text-black mt-0.5">
                                  {item.title}
                                </h3>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </RevealBlock>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 8. INVITATION BOUTIQUE PHYSIQUE */}
      <section className="bg-[#11151C] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-onesuch-gold">
              One Such · Passage Lemonnier 36, 4000 Liège
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
              {lang === "fr"
                ? "Venez découvrir et essayer nos vêtements en boutique"
                : "Come discover and try our apparel in store"}
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed">
              {lang === "fr"
                ? "Retrouvez toutes nos collections du mardi au samedi de 10h30 à 18h00, ainsi que des pièces uniques exclusivement disponibles en magasin."
                : "Open Tuesday to Saturday, 10:30 AM – 6:00 PM, with exclusive one-of-a-kind pieces available in store."}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/notre-boutique"
              className="bg-onesuch-gold text-black px-7 py-3.5 text-xs font-extrabold uppercase tracking-widest hover:bg-white transition"
            >
              {lang === "fr" ? "Infos & itinéraire →" : "Store info & map →"}
            </Link>
            <Link
              href="/boutique?category=Vêtements"
              className="border border-white/40 text-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition"
            >
              {lang === "fr" ? "Accéder à l'e-shop" : "Open E-Shop"}
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHTBOX ÉDITORIALE */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white overflow-hidden shadow-2xl grid md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white text-black font-bold shadow hover:bg-stone-100"
              aria-label="Fermer"
            >
              ✕
            </button>

            <div className="md:col-span-7 bg-[#F5F5F5] max-h-[68vh] md:max-h-[80vh] flex items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox.item.gallery[lightbox.index] || lightbox.item.gallery[0]}
                alt={lightbox.item.title}
                className="w-full h-full max-h-[68vh] md:max-h-[80vh] object-contain"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-stone-500">
                  {lightbox.item.brand}
                </span>
                <h3 className="text-2xl font-extrabold uppercase tracking-tight text-black leading-tight">
                  {lightbox.item.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {lightbox.item.description}
                </p>
                <div className="p-3.5 bg-[#FAF8F5] border-l-2 border-black text-xs text-stone-800 font-medium">
                  🏬 {lightbox.item.inStoreNote || "Disponible à l'essayage au Passage Lemonnier 36, Liège."}
                </div>

                {lightbox.item.gallery.length > 1 && (
                  <div className="flex gap-2 pt-2 overflow-x-auto">
                    {lightbox.item.gallery.map((img, i) => (
                      <button
                        key={`${lightbox.item.slug}-lb-${i}`}
                        type="button"
                        onClick={() => setLightbox({ ...lightbox, index: i })}
                        className={`w-12 h-16 overflow-hidden border-2 shrink-0 ${
                          i === lightbox.index ? "border-black" : "border-transparent opacity-65"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2.5">
                <Link
                  href="/notre-boutique"
                  className="block w-full text-center py-3.5 bg-black text-white text-xs font-extrabold uppercase tracking-widest hover:bg-stone-800 transition"
                >
                  {lang === "fr" ? "Venir essayer en boutique →" : "Try in store →"}
                </Link>
                <Link
                  href={`/produit/${lightbox.item.slug}`}
                  className="block w-full text-center py-3 border border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-stone-100 transition"
                >
                  {lang === "fr" ? "Voir la fiche e-shop" : "View on E-Shop"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
