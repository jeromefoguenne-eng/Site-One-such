"use client";

import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { CREATORS_PROFILES } from "@/data/creators";
import { NewsletterBanner } from "@/components/NewsletterBanner";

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

        {/* Bloc "Tu es créateur.trice ?" -> "Je postule" identique à onesuch.be */}
        <section className="bg-onesuch-navy text-white rounded-2xl p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {lang === "fr" ? "Tu es créateur.trice ?" : "Are you a creator?"}
          </h2>
          <p className="text-stone-200 text-sm sm:text-base max-w-2xl mx-auto">
            {lang === "fr"
              ? "Tu proposes des pièces uniques par leur design et tu voudrais rejoindre la plateforme ?"
              : "Do you design unique pieces and would like to join the platform?"}
          </p>
          <div className="pt-2">
            <Link
              href="/inscription-createurs"
              className="inline-block bg-onesuch-gold hover:brightness-95 text-stone-900 font-bold text-sm px-7 py-3 rounded-lg transition"
            >
              {lang === "fr" ? "Je postule" : "Apply now"}
            </Link>
          </div>
        </section>

        <NewsletterBanner />
      </div>
    </div>
  );
}
