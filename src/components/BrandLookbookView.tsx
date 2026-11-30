"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";

export interface LookbookItem {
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

export interface BrandLookbookConfig {
  brandName: string;
  kickerFr: string;
  kickerEn: string;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  storyTitleFr: string;
  storyTitleEn: string;
  storyBodyFr: string;
  storyBodyEn: string;
  styleTipFr: string;
  styleTipEn: string;
  bannerKicker: string;
  bannerTitleFr: string;
  bannerTitleEn: string;
  bannerBodyFr: string;
  bannerBodyEn: string;
  otherBrandHref: string;
  otherBrandLabelFr: string;
  otherBrandLabelEn: string;
  notes: Array<{ kicker: string; title: string; body: string }>;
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

export function BrandLookbookView({ config }: { config: BrandLookbookConfig }) {
  const { lang } = useLang();
  const [items, setItems] = useState<LookbookItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<{ item: LookbookItem; index: number } | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/lookbook")
      .then((r) => r.json())
      .then((d) => {
        const all: LookbookItem[] = d.items || [];
        setItems(all.filter((i) => i.brand === config.brandName));
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [config.brandName]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const scrollRail = (dir: number) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const heroItem = items[0];
  const bannerItem = items[1] || items[0];
  const spreads: LookbookItem[][] = [];
  for (let i = 0; i < items.length; i += 5) {
    spreads.push(items.slice(i, i + 5));
  }

  return (
    <div className="bg-white min-h-screen text-black">
      {/* 1. HERO PLEIN CADRE DE LA MARQUE */}
      <section className="relative bg-[#11151C] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          {heroItem?.gallery[0] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={heroItem.gallery[0]}
              alt={config.brandName}
              className="w-full h-full object-cover animate-ken-burns"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#11151C]/90 via-[#11151C]/50 to-[#11151C]/85" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-32 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-5 space-y-4 animate-fade-up">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-onesuch-gold">
              {lang === "fr" ? config.kickerFr : config.kickerEn}
            </span>
            <p className="text-sm text-stone-300 max-w-sm leading-relaxed border-l border-onesuch-gold pl-4">
              {lang === "fr" ? config.subtitleFr : config.subtitleEn}
            </p>
          </div>

          <div className="lg:col-span-7 lg:text-right space-y-5 animate-fade-up-delay">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.02]">
              {lang === "fr" ? config.titleFr : config.titleEn}
            </h1>
            <div className="flex flex-wrap lg:justify-end gap-6 pt-2">
              <a
                href="#galerie-marque"
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-onesuch-gold transition"
              >
                {lang === "fr" ? `Explorer les ${items.length} silhouettes` : `Explore ${items.length} looks`}
              </a>
              <Link
                href={config.otherBrandHref}
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 text-onesuch-gold hover:text-white transition"
              >
                {lang === "fr" ? config.otherBrandLabelFr : config.otherBrandLabelEn}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BARRE DE NAVIGATION INTER-LOOKBOOKS */}
      <div className="border-b border-stone-200 bg-white sticky top-[68px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-7 text-xs font-bold uppercase tracking-wider">
            <Link href="/lookbook" className="text-stone-500 hover:text-black transition">
              ← {lang === "fr" ? "Tous les Lookbooks" : "All Lookbooks"}
            </Link>
            <Link
              href="/lookbook/strom"
              className={`underline underline-offset-4 transition ${
                config.brandName === "STRØM" ? "text-black" : "text-stone-500 hover:text-black"
              }`}
            >
              Lookbook STRØM
            </Link>
            <Link
              href="/lookbook/mon-col-danvers"
              className={`underline underline-offset-4 transition ${
                config.brandName === "Mon Col d'Anvers" ? "text-black" : "text-stone-500 hover:text-black"
              }`}
            >
              Lookbook Mon Col d&apos;Anvers
            </Link>
          </div>
          <Link
            href="/notre-boutique"
            className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-black underline underline-offset-4"
          >
            Passage Lemonnier 36 · Liège
          </Link>
        </div>
      </div>

      {/* 3. CHAPITRE D'OUVERTURE ASYMÉTRIQUE + CARROUSEL SANS PRIX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-12">
        <RevealBlock className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5 lg:pr-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-stone-500">
              01 / {config.brandName}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight leading-tight">
              {lang === "fr" ? config.storyTitleFr : config.storyTitleEn}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {lang === "fr" ? config.storyBodyFr : config.storyBodyEn}
            </p>
            <p className="text-xs text-stone-500 leading-relaxed border-l-2 border-black pl-3.5">
              <strong className="uppercase tracking-wider text-black">
                {lang === "fr" ? "Conseil en matière de style : " : "Styling tip: "}
              </strong>
              {lang === "fr" ? config.styleTipFr : config.styleTipEn}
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
            {heroItem && (
              <button
                type="button"
                onClick={() => setLightbox({ item: heroItem, index: 0 })}
                className="group relative w-full aspect-[4/3] sm:aspect-[12/10] overflow-hidden bg-stone-100 text-left block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroItem.gallery[0]}
                  alt={heroItem.title}
                  className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-onesuch-gold">
                    {lang === "fr" ? "La sélection de la rédaction" : "Editor's Pick"}
                  </p>
                  <p className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight">
                    {heroItem.title}
                  </p>
                  <span className="inline-block text-xs font-bold uppercase tracking-widest underline underline-offset-4 pt-1">
                    {lang === "fr" ? "Découvrir la silhouette" : "Explore look"}
                  </span>
                </div>
              </button>
            )}
          </div>
        </RevealBlock>

        {/* Carrousel horizontal #F5F5F5 sans prix */}
        {items.length > 0 && (
          <RevealBlock>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">
                {config.brandName} · {items.length} silhouettes · Sans prix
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

            <div ref={railRef} className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
              {items.map((item) => (
                <article
                  key={`rail-${item.slug}`}
                  className="snap-start shrink-0 w-[68vw] sm:w-[235px] lg:w-[255px] group bg-[#F5F5F5] hover:bg-[#ECECEC] transition flex flex-col"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
                    {item.gallery[0] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.gallery[0]}
                        alt={item.title}
                        onClick={() => setLightbox({ item, index: 0 })}
                        className="w-full h-full object-cover cursor-zoom-in transition duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setLightbox({ item, index: 0 })}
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
          </RevealBlock>
        )}
      </section>

      {/* 4. BANNIÈRE PANORAMIQUE STORY */}
      <section className="relative bg-[#14181F] text-white overflow-hidden">
        <div className="grid lg:grid-cols-12 min-h-[360px]">
          <div className="lg:col-span-7 relative min-h-[240px] overflow-hidden">
            {bannerItem?.gallery[0] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={bannerItem.gallery[0]}
                alt={config.brandName}
                className="w-full h-full object-cover opacity-80"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#14181F]/30 to-[#14181F]" />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-12 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-onesuch-gold">
              {config.bannerKicker}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight leading-tight">
              {lang === "fr" ? config.bannerTitleFr : config.bannerTitleEn}
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed">
              {lang === "fr" ? config.bannerBodyFr : config.bannerBodyEn}
            </p>
            <div className="pt-2">
              <Link
                href="/notre-boutique"
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 text-onesuch-gold hover:text-white transition"
              >
                {lang === "fr" ? "Venir découvrir en boutique →" : "Discover in store →"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PORTFOLIO ÉDITORIAL DÉSTRUCTURÉ DE LA MARQUE */}
      <section id="galerie-marque" className="bg-[#FAF8F5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          <div className="border-b border-stone-300 pb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-stone-500">
                Portfolio · {config.brandName}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight mt-1">
                {lang === "fr" ? "Toutes les silhouettes" : "All Silhouettes"}
              </h2>
            </div>
            <Link
              href={`/boutique?creator=${encodeURIComponent(config.brandName)}`}
              className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-stone-500 transition"
            >
              {lang === "fr" ? `Voir ${config.brandName} sur l'e-shop →` : `Shop ${config.brandName} →`}
            </Link>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-12 gap-8">
              <div className="sm:col-span-6 bg-stone-200 aspect-[3/4] animate-pulse" />
              <div className="sm:col-span-6 bg-stone-200 aspect-[4/3] animate-pulse" />
            </div>
          ) : (
            <div className="space-y-16 sm:space-y-24">
              {spreads.map((group, spreadIdx) => {
                const note = config.notes[spreadIdx % config.notes.length];
                const isReversed = spreadIdx % 2 === 1;
                const lead = group[0];
                const rest = group.slice(1);

                return (
                  <RevealBlock key={`brand-spread-${spreadIdx}`} className="space-y-10">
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
                        <div className="bg-white p-7 sm:p-9 border-l-2 border-black space-y-3">
                          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-stone-500">
                            {note.kicker}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-black">
                            {note.title}
                          </h3>
                          <p className="text-sm text-stone-600 leading-relaxed">{note.body}</p>
                          <Link
                            href="/notre-boutique"
                            className="inline-block text-xs font-bold uppercase tracking-widest underline underline-offset-4 pt-1 hover:text-stone-500 transition"
                          >
                            Passage Lemonnier 36 · Liège
                          </Link>
                        </div>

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

      {/* 6. INVITATION FINALE */}
      <section className="bg-[#11151C] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-onesuch-gold">
              One Such · Passage Lemonnier 36, 4000 Liège
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
              {lang === "fr"
                ? `Venez essayer ${config.brandName} en boutique`
                : `Try ${config.brandName} in store`}
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed">
              {lang === "fr"
                ? "Retrouvez nos collections et nos pièces uniques directement au magasin du mardi au samedi de 10h30 à 18h00."
                : "Discover our collections and unique in-store pieces Tuesday to Saturday, 10:30 AM – 6:00 PM."}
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
              href={config.otherBrandHref}
              className="border border-white/40 text-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition"
            >
              {lang === "fr" ? config.otherBrandLabelFr : config.otherBrandLabelEn}
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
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
                <p className="text-sm text-stone-600 leading-relaxed">{lightbox.item.description}</p>
                <div className="p-3.5 bg-[#FAF8F5] border-l-2 border-black text-xs text-stone-800 font-medium">
                  🏬 {lightbox.item.inStoreNote || "Disponible à l'essayage au Passage Lemonnier 36, Liège."}
                </div>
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
