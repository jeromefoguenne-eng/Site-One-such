"use client";

import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { CREATORS_PROFILES } from "@/data/creators";

export default function CreateursPage() {
  const { lang } = useLang();

  return (
    <div className="bg-[#FAF9F6] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <header className="text-center max-w-2xl mx-auto space-y-3 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-onesuch-gold">
            Your style, Your identity
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-onesuch-navy">
            {lang === "fr" ? "Nos créateurs" : "Our Creators"}
          </h1>
          <p className="text-stone-600 text-sm sm:text-base">
            {lang === "fr"
              ? "Découvrez les marques et créateurs belges sélectionnés par One Such, disponibles en ligne et au Passage Lemonnier 36 à Liège."
              : "Explore the Belgian brands and designers curated by One Such, available online and at Passage Lemonnier 36 in Liège."}
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CREATORS_PROFILES.map((c) => {
            const href = `/createurs/${c.slug}`;
            return (
              <article
                key={c.slug}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all group"
              >
                <Link href={href} className="aspect-[4/3] bg-stone-100 overflow-hidden block cursor-pointer">
                  <img
                    src={c.cardImage}
                    alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-2">
                  <Link href={href} className="hover:text-onesuch-navy">
                    <h2 className="text-xl font-bold text-onesuch-navy group-hover:underline">
                      {c.headline}
                    </h2>
                  </Link>
                  {c.paragraphs[0] && (
                    <p className="text-sm text-stone-600 line-clamp-2 leading-relaxed">
                      {c.paragraphs[0]}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
