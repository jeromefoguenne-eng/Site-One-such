"use client";

import Link from "next/link";
import { useLang } from "@/context/LangContext";

export default function AProposPage() {
  const { lang } = useLang();

  return (
    <div className="bg-[#FAF9F6] text-[#14181F] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        {/* En-tête */}
        <header className="text-center max-w-3xl mx-auto space-y-4 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-onesuch-gold">
            {lang === "fr" ? "À propos de One Such" : "About One Such"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-onesuch-navy leading-tight">
            {lang === "fr"
              ? "One Such, c’est un concept store unique dédié à la création belge, où chaque pièce raconte une histoire."
              : "One Such is a unique concept store dedicated to Belgian creation, where every piece tells a story."}
          </h1>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            {lang === "fr"
              ? "Nous sélectionnons avec soin des vêtements, bijoux, cosmétiques et objets de décoration pensés et fabriqués par des créateurs belges passionnés, dans une démarche artisanale, locale et engagée."
              : "We carefully curate clothing, jewelry, cosmetics, and home objects designed and crafted by passionate Belgian creators with a local, artisanal approach."}
          </p>
        </header>

        {/* Qui se cache derrière One Such ? */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-6 rounded-2xl overflow-hidden shadow-lg border border-stone-200">
            <img
              src="/wp-content/uploads/2025/05/Design-sans-titre-2.jpg"
              alt="Sena, fondatrice de One Such"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="md:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-onesuch-navy">
              {lang === "fr" ? "Qui se cache derrière One Such ?" : "Who is behind One Such?"}
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
              Je m’appelle <strong>Sena</strong> et j’ai lancé One Such avec un rêve simple : mettre en lumière le talent belge.
            </p>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              Passionnée de mode, d’art et de design, j’ai voulu créer un espace (physique et digital) où l’on valorise la création artisanale, le savoir-faire authentique et les objets porteurs de sens.
            </p>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              Aujourd’hui, One Such rassemble une communauté de créateurs et de client·es engagé·es, fiers de consommer autrement et de soutenir la création locale, au cœur du Passage Lemonnier 36 à Liège.
            </p>
          </div>
        </section>

        {/* Notre mission & Nos valeurs */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-stone-200 rounded-2xl p-8 space-y-4">
            <h2 className="text-2xl font-bold text-onesuch-navy">Notre mission</h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Chez One Such, nous croyons que la mode est un moyen de s’exprimer librement, pas un simple effet de mode. Nous mettons à l’honneur des pièces uniques, conçues pour durer, faites avec exigence, passion et authenticité.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Nous voulons vous offrir plus qu’un produit : une expérience créative et humaine, à travers chaque objet sélectionné.
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-8 space-y-4">
            <h2 className="text-2xl font-bold text-onesuch-navy">Nos valeurs</h2>
            <ul className="space-y-2.5 text-sm text-stone-700">
              <li><strong>Authenticité :</strong> chaque pièce est choisie pour son histoire et sa qualité.</li>
              <li><strong>Création belge :</strong> nous soutenons des créateurs talentueux, ancrés dans leur territoire.</li>
              <li><strong>Savoir-faire artisanal :</strong> pas de production de masse, mais du travail minutieux.</li>
              <li><strong>Engagement durable :</strong> matériaux responsables, marques éthiques, esprit slow fashion.</li>
              <li><strong>Partage :</strong> un cadeau One Such, c’est offrir du sens, du beau, du vrai.</li>
            </ul>
          </div>
        </section>

        {/* Tu es créateur.trice ? */}
        <section className="bg-onesuch-navy text-white rounded-2xl p-8 sm:p-10 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold">Tu es créateur.trice ?</h2>
          <p className="text-stone-200 text-sm sm:text-base max-w-2xl mx-auto">
            Tu crées en Belgique des vêtements, bijoux, bougies ou accessoires originaux et responsables ? Rejoins l’aventure One Such au Passage Lemonnier à Liège.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/createurs" className="bg-onesuch-gold text-stone-900 font-bold text-sm px-5 py-2.5 rounded-lg">
              Découvrir nos créateurs
            </Link>
            <Link href="/notre-boutique" className="border border-white/30 text-white font-semibold text-sm px-5 py-2.5 rounded-lg">
              Notre boutique à Liège
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
