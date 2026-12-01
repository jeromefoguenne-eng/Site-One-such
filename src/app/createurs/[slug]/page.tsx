"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CREATORS_PROFILES } from "@/data/creators";
import { useLang } from "@/context/LangContext";

export default function CreatorDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLang();
  const creator = CREATORS_PROFILES.find((c) => c.slug === slug) || CREATORS_PROFILES[0];

  return (
    <div className="bg-[#FAF9F6] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <nav className="text-xs sm:text-sm text-stone-500 flex items-center gap-2">
          <Link href="/" className="hover:text-onesuch-navy">
            {lang === "fr" ? "Accueil" : "Home"}
          </Link>
          <span>/</span>
          <Link href="/createurs" className="hover:text-onesuch-navy">
            {lang === "fr" ? "Créateurs" : "Creators"}
          </Link>
          <span>/</span>
          <span className="text-stone-800 font-semibold">{creator.name}</span>
        </nav>

        <header className="space-y-3 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-onesuch-gold">
            {lang === "fr" ? "Créateur One Such" : "One Such Creator"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-onesuch-navy leading-tight">
            {creator.headline}
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm">
            <img
              src={creator.cardImage}
              alt={creator.name}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="md:col-span-7 space-y-4">
            {creator.paragraphs.length > 0 ? (
              creator.paragraphs.map((p, idx) => (
                <p key={idx} className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  {p}
                </p>
              ))
            ) : (
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Découvrez l&apos;univers de {creator.name} chez One Such, Passage Lemonnier 36 à Liège.
              </p>
            )}

            <div className="pt-4 flex flex-wrap gap-3">
              {creator.shopBrand !== "all" && (
                <Link
                  href={`/boutique?creator=${encodeURIComponent(creator.shopBrand)}`}
                  className="bg-onesuch-navy hover:bg-onesuch-navyDark text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition"
                >
                  {lang === "fr" ? `Voir les articles ${creator.name} dans l'E-shop` : `Shop ${creator.name}`}
                </Link>
              )}
              <Link
                href="/createurs"
                className="border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition"
              >
                ← {lang === "fr" ? "Tous les créateurs" : "All creators"}
              </Link>
            </div>
          </div>
        </div>

        {creator.images.length > 1 && (
          <section className="pt-8 border-t border-stone-200 space-y-5">
            <h2 className="text-xl font-bold text-onesuch-navy">
              {lang === "fr" ? `En images · ${creator.name}` : `Gallery · ${creator.name}`}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {creator.images.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden border border-stone-200 bg-white aspect-[4/5]">
                  <img src={img} alt={`${creator.name} ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
