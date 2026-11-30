"use client";

import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useLang } from "@/context/LangContext";

const CREATOR_BADGES = [
  { name: "Zusti Bijoux", img: "/wp-content/uploads/2025/08/1-min-2-100x100.png" },
  { name: "Leather Be", img: "/wp-content/uploads/2025/08/2-min-2-100x100.png" },
  { name: "Mon Col Anvers", img: "/wp-content/uploads/2025/08/3-min-2-100x100.png" },
  { name: "Tellmee", img: "/wp-content/uploads/2025/08/4-min-2-100x100.png" },
  { name: "STRØM", img: "/wp-content/uploads/2025/08/5-min-2-100x100.png" },
  { name: "Folies à Trois", img: "/wp-content/uploads/2025/08/6-min-2-100x100.png" },
  { name: "Nuoceans", img: "/wp-content/uploads/2025/08/7-min-2-100x100.png" },
  { name: "Tiroir De Lou", img: "/wp-content/uploads/2025/08/8-min-2-100x100.png" },
  { name: "Maison Kaori", img: "/wp-content/uploads/2025/08/9-min-2-100x100.png" },
];

export default function HomePage() {
  const { lang, t } = useLang();
  const jewelryFeatured = PRODUCTS.filter((p) => p.category !== "Vêtements").slice(0, 6);
  const lookbookNew = PRODUCTS.filter((p) => p.category === "Vêtements" || p.brand === "STRØM").slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-stone-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5 animate-fade-up">
            <span className="inline-flex items-center gap-2 bg-amber-100 text-onesuch-navy text-xs font-bold px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-onesuch-gold animate-pulse" />
              {t.heroKicker}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-onesuch-navy leading-tight">
              {t.heroTitle}
            </h1>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">{t.heroDesc}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/boutique"
                className="bg-onesuch-navy hover:bg-onesuch-navyDark hover:shadow-lg active:scale-95 text-white font-semibold px-6 py-3 rounded-lg transition-all"
              >
                {t.heroCtaShop}
              </Link>
              <Link
                href="/lookbook"
                className="border border-stone-300 bg-onesuch-cream hover:bg-stone-100 active:scale-95 text-stone-800 font-semibold px-6 py-3 rounded-lg transition-all"
              >
                {t.heroCtaLookbook}
              </Link>
            </div>
          </div>

          <div className="relative animate-fade-up-delay">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200 group">
              <img
                src="/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg"
                alt="Boutique One Such Liège"
                className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur border border-stone-200 shadow-lg rounded-xl px-4 py-2.5 absolute -bottom-4 left-6 animate-float-slow">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-onesuch-navy">
                {lang === "fr" ? "Click & Collect gratuit à Liège" : "Free Click & Collect in Liège"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau Créateurs */}
      <section id="createurs" className="bg-onesuch-cream py-10 border-b border-stone-200">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-onesuch-navy text-center mb-6">
            {lang === "fr" ? "Nos créateurs belges à l'honneur" : "Featured Belgian Creators"}
          </h2>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {CREATOR_BADGES.map((c) => (
              <Link
                key={c.name}
                href={`/boutique?creator=${encodeURIComponent(c.name)}`}
                className="flex flex-col items-center gap-2 group w-20 sm:w-24 hover:-translate-y-1 transition-transform duration-200"
              >
                <img
                  src={c.img}
                  alt={c.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white shadow group-hover:border-onesuch-gold transition-all"
                />
                <span className="text-xs font-semibold text-stone-700 text-center group-hover:text-onesuch-navy">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Lookbook Nouveautés Textiles sur l'accueil */}
      <section className="bg-white py-12 border-b border-stone-200">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">Lookbook</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-onesuch-navy">{t.lookbookSectionTitle}</h2>
              <p className="text-sm text-stone-600 mt-1">{t.lookbookSectionSub}</p>
            </div>
            <Link href="/lookbook" className="text-sm font-bold text-onesuch-navy hover:underline">
              {lang === "fr" ? "Explorer tout le lookbook →" : "Explore full lookbook →"}
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {lookbookNew.map((item) => (
              <Link
                key={item.slug}
                href="/lookbook"
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-stone-100 border border-stone-200"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 text-white">
                  <span className="text-[11px] font-bold uppercase text-onesuch-gold">{item.brand}</span>
                  <p className="font-bold text-sm">{item.title}</p>
                  <span className="text-[11px] opacity-90">
                    {lang === "fr" ? "À découvrir en boutique" : "Available in Liège store"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Sélection E-shop (Bijoux & Accessoires) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-onesuch-navy">{t.featuredTitle}</h2>
              <p className="text-sm text-stone-600 mt-1">
                {PRODUCTS.length} {lang === "fr" ? "créations disponibles" : "creations available"}
              </p>
            </div>
            <Link href="/boutique" className="text-sm font-bold text-onesuch-navy hover:translate-x-1 transition-transform inline-block">
              {t.viewAllShop}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jewelryFeatured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Avis Clients */}
      <section className="bg-white border-y border-stone-200 py-12">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-onesuch-navy text-center mb-8">{t.reviewsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                author: "Camille D.",
                text: "Superbe concept store au cœur de Liège ! Accueil chaleureux et de magnifiques créateurs belges.",
              },
              {
                author: "Thomas L.",
                text: "J’ai commandé en ligne et récupéré mon colis le lendemain au Passage Lemonnier. Top service.",
              },
              {
                author: "Sophie M.",
                text: "Idéal pour trouver des cadeaux originaux et locaux. Bijoux et vêtements de très belle qualité.",
              },
            ].map((rev) => (
              <div key={rev.author} className="p-6 rounded-xl bg-onesuch-cream border border-stone-200">
                <div className="text-onesuch-gold text-sm mb-2">★★★★★</div>
                <p className="text-sm text-stone-700 leading-relaxed mb-3">&laquo; {rev.text} &raquo;</p>
                <span className="text-xs font-bold text-onesuch-navy">{rev.author} · Google</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
