"use client";

import { useLang } from "@/context/LangContext";

export default function NotreBoutiquePage() {
  const { lang } = useLang();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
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
    </div>
  );
}
