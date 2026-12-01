"use client";

import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { PRODUCTS } from "@/data/products";

const DISCOVER_COLLECTIONS = [
  {
    brand: "STRØM",
    titleFr: "Découvrez la collection We Are Belgium! — STRØM",
    titleEn: "Discover the We Are Belgium! collection — STRØM",
    ctaFr: "Découvrir la collection STRØM",
    ctaEn: "Discover STRØM collection",
  },
  {
    brand: "Tellmee",
    titleFr: "Découvrez la collection bijoux Tellmee",
    titleEn: "Discover Tellmee jewelry collection",
    ctaFr: "Découvrir la collection Tellmee",
    ctaEn: "Discover Tellmee collection",
  },
  {
    brand: "Folies à Trois",
    titleFr: "Découvrez la collection Folies à Trois",
    titleEn: "Discover Folies à Trois collection",
    ctaFr: "Découvrir Folies à Trois",
    ctaEn: "Discover Folies à Trois",
  },
  {
    brand: "Mon Col d'Anvers",
    titleFr: "Découvrez la collection Mon Col d'Anvers",
    titleEn: "Discover Mon Col d'Anvers collection",
    ctaFr: "Découvrir Mon Col d'Anvers",
    ctaEn: "Discover Mon Col d'Anvers",
  },
  {
    brand: "Zusti Bijoux",
    titleFr: "Découvrez la collection Zusti Bijoux",
    titleEn: "Discover Zusti Bijoux collection",
    ctaFr: "Découvrir Zusti Bijoux",
    ctaEn: "Discover Zusti Bijoux",
  },
  {
    brand: "Nuoceans",
    titleFr: "Découvrez la collection Nuoceans",
    titleEn: "Discover Nuoceans collection",
    ctaFr: "Découvrir Nuoceans",
    ctaEn: "Discover Nuoceans",
  },
];

export default function NotreBoutiquePage() {
  const { lang } = useLang();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
      <div className="max-w-2xl mx-auto text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">
          Concept Store · Liège
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-onesuch-navy">
          {lang === "fr"
            ? "Notre boutique au Passage Lemonnier"
            : "Our Boutique at Passage Lemonnier"}
        </h1>
        <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
          {lang === "fr"
            ? "Situé au Passage Lemonnier 36 à Liège, One Such réunit le meilleur de la création belge : mode, bijoux, accessoires et idées cadeaux. Ouvert du mardi au samedi de 10h30 à 18h."
            : "Located at Passage Lemonnier 36 in Liège, One Such brings together Belgian fashion, jewelry, accessories, and gift ideas. Open Tuesday to Saturday from 10:30 AM to 6:00 PM."}
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-lg max-w-4xl mx-auto">
        <img
          src="/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg"
          alt="Boutique One Such Passage Lemonnier Liège"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Galeries "Découvrez" reprises de onesuch.be avec liens vers l'E-shop */}
      <section className="space-y-14 pt-6 border-t border-stone-200">
        {DISCOVER_COLLECTIONS.map((col) => {
          const items = PRODUCTS.filter(
            (p) => p.brand === col.brand && p.image && !p.title.toLowerCase().includes("cat milk")
          ).slice(0, 3);
          if (!items.length) return null;

          const href = `/boutique?creator=${encodeURIComponent(col.brand)}`;

          return (
            <div key={col.brand} className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-2xl sm:text-3xl font-serif text-onesuch-navy">
                  {lang === "fr" ? col.titleFr : col.titleEn}
                </h2>
                <Link
                  href={href}
                  className="text-xs font-bold uppercase tracking-widest text-onesuch-navy border-b border-onesuch-gold pb-0.5 hover:text-onesuch-navyDark transition"
                >
                  {lang === "fr" ? col.ctaFr : col.ctaEn} →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/produit/${item.slug}`}
                    className="group block overflow-hidden rounded-xl bg-stone-100 border border-stone-200"
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-3 bg-white flex items-center justify-between gap-2">
                      <span className="font-serif text-sm text-stone-900 truncate">{item.title}</span>
                      <span className="text-xs font-serif italic text-stone-400 group-hover:text-onesuch-navy shrink-0">
                        voir →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
