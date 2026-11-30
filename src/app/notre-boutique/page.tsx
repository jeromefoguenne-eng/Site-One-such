"use client";

import Link from "next/link";
import { useLang } from "@/context/LangContext";

export default function NotreBoutiquePage() {
  const { lang } = useLang();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">Concept Store · Liège</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-onesuch-navy">
            {lang === "fr" ? "Notre boutique au Passage Lemonnier" : "Our Boutique at Passage Lemonnier"}
          </h1>
          <p className="text-stone-600 leading-relaxed">
            {lang === "fr"
              ? "Situé au Passage Lemonnier 36 à Liège, One Such réunit le meilleur de la création belge : mode, bijoux, accessoires et idées cadeaux."
              : "Located at Passage Lemonnier 36 in Liège, One Such brings together Belgian fashion, jewelry, accessories, and gift ideas."}
          </p>
          <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-2 text-sm">
            <p><strong>Adresse :</strong> Passage Lemonnier 36, 4000 Liège, Belgique</p>
            <p><strong>Horaires :</strong> Mardi au Samedi · 10h30 – 18h00</p>
            <p><strong>Click &amp; Collect :</strong> Retrait gratuit de vos commandes e-shop</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/lookbook" className="bg-onesuch-navy text-white font-semibold px-5 py-2.5 rounded-lg text-sm">
              {lang === "fr" ? "Voir le Lookbook Textiles" : "View Apparel Lookbook"}
            </Link>
            <Link href="/evenements" className="border border-stone-300 bg-white font-semibold px-5 py-2.5 rounded-lg text-sm">
              {lang === "fr" ? "Événements à venir" : "Upcoming Events"}
            </Link>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-lg">
          <img
            src="/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg"
            alt="Boutique One Such Passage Lemonnier Liège"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}
