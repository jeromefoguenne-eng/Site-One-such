"use client";

import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useLang } from "@/context/LangContext";
import { NewsletterBanner } from "@/components/NewsletterBanner";

const CREATOR_BADGES = [
  { name: "Leather Be", img: "/wp-content/uploads/2025/08/1-min-2-100x100.png", href: "/boutique?creator=Leather%20Be" },
  { name: "Mon Col d'Anvers", img: "/wp-content/uploads/2025/08/2-min-2-100x100.png", href: "/boutique?creator=Mon%20Col%20d%27Anvers" },
  { name: "Terrae", img: "/wp-content/uploads/2025/08/3-min-2-100x100.png", href: "/createurs" },
  { name: "Zusti Bijoux", img: "/wp-content/uploads/2025/08/4-min-2-100x100.png", href: "/boutique?creator=Zusti%20Bijoux" },
  { name: "Nuoceans", img: "/wp-content/uploads/2025/08/5-min-2-100x100.png", href: "/boutique?creator=Nuoceans" },
  { name: "Monty's Accessories", img: "/wp-content/uploads/2025/08/6-min-2-100x100.png", href: "/boutique?creator=Monty%27s%20Accessories" },
  { name: "Jangka", img: "/wp-content/uploads/2025/08/7-min-2-100x100.png", href: "/createurs" },
  { name: "Maison Kaori", img: "/wp-content/uploads/2025/08/8-min-2-100x100.png", href: "/boutique?creator=Maison%20Kaori" },
  { name: "Formy", img: "/wp-content/uploads/2025/08/9-min-2-100x100.png", href: "/boutique?creator=Formy" },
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
                href={c.href}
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

      {/* Lookbook Éditorial Dynamique sur l'accueil */}
      <section className="bg-[#FAF7F2] py-14 sm:py-20 border-b border-stone-200 overflow-hidden">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl sm:text-5xl font-serif italic text-onesuch-navy leading-none">
                {t.lookbookSectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-xl">{t.lookbookSectionSub}</p>
            </div>
            <Link
              href="/boutique?category=V%C3%AAtements"
              className="text-xs font-bold uppercase tracking-widest text-onesuch-navy border-b-2 border-onesuch-gold pb-1 hover:text-onesuch-navyDark transition"
            >
              {lang === "fr" ? "Explorer la collection →" : "Explore collection →"}
            </Link>
          </div>

          {/* Composition asymétrique dynamique (sans grille rigide) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Grande pièce maîtresse à gauche */}
            {lookbookNew[0] && (
              <Link
                href={`/produit/${lookbookNew[0].slug}`}
                className="lg:col-span-6 group relative rounded-2xl overflow-hidden min-h-[420px] lg:min-h-[560px] bg-stone-200 shadow-md lookbook-card-reveal"
              >
                <img
                  src={lookbookNew[0].image}
                  alt={lookbookNew[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="inline-block bg-onesuch-gold text-stone-900 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded">
                    {lookbookNew[0].brand}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif leading-tight">{lookbookNew[0].title}</h3>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    {lang === "fr" ? "Découvrir & commander →" : "Discover & shop →"}
                  </span>
                </div>
              </Link>
            )}

            {/* Colonne droite décalée avec jeu typographique + 2 visuels vivants */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {lookbookNew[1] && (
                  <Link
                    href={`/produit/${lookbookNew[1].slug}`}
                    style={{ animationDelay: "120ms" }}
                    className="lookbook-card-reveal group relative rounded-2xl overflow-hidden aspect-[3/4] bg-stone-200 shadow-sm hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <img
                      src={lookbookNew[1].image}
                      alt={lookbookNew[1].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-onesuch-gold">{lookbookNew[1].brand}</p>
                      <p className="font-serif text-lg leading-snug">{lookbookNew[1].title}</p>
                    </div>
                  </Link>
                )}

                {lookbookNew[2] && (
                  <Link
                    href={`/produit/${lookbookNew[2].slug}`}
                    style={{ animationDelay: "220ms" }}
                    className="lookbook-card-reveal sm:mt-8 group relative rounded-2xl overflow-hidden aspect-[3/4] bg-stone-200 shadow-sm hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <img
                      src={lookbookNew[2].image}
                      alt={lookbookNew[2].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-onesuch-gold">{lookbookNew[2].brand}</p>
                      <p className="font-serif text-lg leading-snug">{lookbookNew[2].title}</p>
                    </div>
                  </Link>
                )}
              </div>

              {/* Bloc éditorial incitant à l'achat / visite */}
              <div className="bg-onesuch-navy text-white rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                <div>
                  <p className="font-serif italic text-xl sm:text-2xl text-onesuch-gold">
                    {lang === "fr" ? "Créateurs belges, pièces choisies." : "Belgian creators, curated pieces."}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-200 mt-1">
                    {lang === "fr"
                      ? "Commandez en ligne ou essayez au Passage Lemonnier 36 à Liège."
                      : "Shop online or try on at Passage Lemonnier 36, Liège."}
                  </p>
                </div>
                <Link
                  href="/boutique"
                  className="shrink-0 bg-onesuch-gold text-stone-900 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg hover:brightness-95 transition text-center"
                >
                  {lang === "fr" ? "Accéder à l'E-shop" : "Shop now"}
                </Link>
              </div>
            </div>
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

      {/* Bandeau Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <NewsletterBanner />
      </section>
    </div>
  );
}
