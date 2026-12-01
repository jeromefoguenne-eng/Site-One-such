"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

type EditorialVariant = "classique" | "cinema" | "carnet";

interface CustomLookItem {
  id: string;
  title: string;
  brand: string;
  note: string;
  image: string;
}

const DEFAULT_LOOKS: CustomLookItem[] = PRODUCTS.filter(
  (p) => p.category === "Vêtements" || p.brand === "STRØM"
)
  .slice(0, 6)
  .map((p) => ({
    id: p.slug,
    title: p.title,
    brand: p.brand,
    note: p.description,
    image: p.image,
  }));

export default function LookbookMaquettesPage() {
  const [variant, setVariant] = useState<EditorialVariant>("classique");
  const [brandTitle, setBrandTitle] = useState("STRØM × ONE SUCH");
  const [seasonSubtitle, setSeasonSubtitle] = useState(
    "Collection Automne-Hiver · Pièces belges à découvrir et essayer au Passage Lemonnier 36, Liège."
  );
  const [looks, setLooks] = useState<CustomLookItem[]>(DEFAULT_LOOKS);

  const [newTitle, setNewTitle] = useState("");
  const [newBrand, setNewBrand] = useState("Nouvelle Marque");
  const [newNote, setNewNote] = useState("Coton bio · Disponible en boutique à Liège");
  const [newImage, setNewImage] = useState(
    "/wp-content/uploads/2026/06/STROM_Belgium_World-Cup_2026_16-683x1024.jpg"
  );

  const addCustomLook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setLooks((prev) => [
      {
        id: `custom-${Date.now()}`,
        title: newTitle.trim(),
        brand: newBrand.trim() || brandTitle,
        note: newNote.trim(),
        image: newImage.trim() || "/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg",
      },
      ...prev,
    ]);
    setNewTitle("");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Barre de sélection & personnalisation */}
      <section className="bg-white border-b border-stone-300 sticky top-[88px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-onesuch-gold">
                3 Variations Éditoriales · Lookbook
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-onesuch-navy">
                Choisissez votre maquette éditoriale
              </h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "classique", label: "Éditorial 1A · Asymétrique (Sézane)" },
                { id: "cinema", label: "Éditorial 1B · Double-Page (Jacquemus)" },
                { id: "carnet", label: "Éditorial 1C · Carnet & Colonne (Bellerose)" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setVariant(m.id as EditorialVariant)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                    variant === m.id
                      ? "bg-onesuch-navy text-white shadow"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Personnalisation live marque + ajout vêtement */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-2 border-t border-stone-200 text-xs">
            <div className="lg:col-span-4 flex flex-col sm:flex-row gap-2">
              <input
                value={brandTitle}
                onChange={(e) => setBrandTitle(e.target.value)}
                placeholder="Nom de la marque"
                className="px-3 py-2 border border-stone-300 rounded-lg font-semibold flex-1"
              />
              <input
                value={seasonSubtitle}
                onChange={(e) => setSeasonSubtitle(e.target.value)}
                placeholder="Sous-titre collection"
                className="px-3 py-2 border border-stone-300 rounded-lg flex-1"
              />
            </div>

            <form onSubmit={addCustomLook} className="lg:col-span-8 flex flex-wrap gap-2">
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="+ Ajouter un vêtement (ex: Pull Mohair Écru)"
                className="px-3 py-2 border border-stone-300 rounded-lg flex-1 min-w-[180px]"
              />
              <input
                value={newBrand}
                onChange={(e) => setNewBrand(e.target.value)}
                placeholder="Marque"
                className="px-3 py-2 border border-stone-300 rounded-lg w-32"
              />
              <input
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
                placeholder="URL image"
                className="px-3 py-2 border border-stone-300 rounded-lg w-44"
              />
              <button
                type="submit"
                className="bg-onesuch-gold text-stone-900 font-bold px-4 py-2 rounded-lg hover:brightness-95"
              >
                Ajouter au lookbook
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* VARIANTE 1A : ÉDITORIAL ASYMÉTRIQUE (Sézane) */}
      {variant === "classique" && (
        <div className="bg-[#FAF7F2] text-[#1E1C1A] py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
            <header className="text-center max-w-2xl mx-auto space-y-3 animate-fade-up">
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Lookbook Éditorial</p>
              <h2 className="text-4xl sm:text-5xl font-serif font-normal tracking-tight">{brandTitle}</h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">{seasonSubtitle}</p>
            </header>

            <div className="space-y-16">
              {looks.map((item, idx) => (
                <article
                  key={item.id}
                  style={{ animationDelay: `${idx * 90}ms` }}
                  className="lookbook-card-reveal grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                >
                  <div className={`md:col-span-7 ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                    <div className="overflow-hidden rounded-sm bg-stone-200 aspect-[4/5] max-h-[540px] w-full group">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  <div className={`md:col-span-5 space-y-4 ${idx % 2 === 1 ? "md:order-1 md:text-right" : ""}`}>
                    <span className="text-xs font-bold tracking-[0.25em] uppercase text-stone-400">
                      Silhouette {String(idx + 1).padStart(2, "0")} · {item.brand}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif">{item.title}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{item.note}</p>
                    <div className="pt-2">
                      <Link
                        href="/notre-boutique"
                        className="inline-block border-b border-stone-900 pb-1 text-xs font-bold uppercase tracking-widest hover:text-onesuch-navy"
                      >
                        Essayer au Passage Lemonnier 36 →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VARIANTE 1B : DOUBLE-PAGE MAGAZINE (Jacquemus) */}
      {variant === "cinema" && (
        <div className="bg-[#FDFBF7] text-[#1D1B18] py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
            <header className="border-y border-stone-300 py-8 flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-up">
              <div>
                <span className="text-[11px] uppercase tracking-[0.35em] text-onesuch-navy font-bold">
                  Édition Liège · N°01
                </span>
                <h2 className="text-4xl sm:text-6xl font-serif tracking-tight mt-2">{brandTitle}</h2>
              </div>
              <p className="text-sm text-stone-600 max-w-md leading-relaxed">{seasonSubtitle}</p>
            </header>

            <div className="space-y-20">
              {looks.map((item, idx) => (
                <article
                  key={item.id}
                  style={{ animationDelay: `${idx * 100}ms` }}
                  className="lookbook-card-reveal space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                    <div className="md:col-span-8 overflow-hidden bg-stone-200 aspect-[16/10] group">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                    <div className="md:col-span-4 bg-[#EFECE6] p-7 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-stone-500">
                          Look {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-2xl font-serif mt-2 text-onesuch-navy">{item.title}</h3>
                        <p className="text-xs uppercase tracking-widest font-bold text-stone-500 mt-1">
                          {item.brand}
                        </p>
                      </div>
                      <div className="space-y-4 pt-6 border-t border-stone-300">
                        <p className="text-sm text-stone-700 leading-relaxed">{item.note}</p>
                        <Link
                          href="/notre-boutique"
                          className="inline-block text-xs font-bold uppercase tracking-widest text-onesuch-navy border-b border-onesuch-navy pb-1"
                        >
                          Découvrir en boutique →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VARIANTE 1C : CARNET DE STYLE & COLONNE STICKY (Bellerose) */}
      {variant === "carnet" && (
        <div className="bg-[#F6F3EC] text-[#1B1E23] py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Colonne gauche éditoriale fixe au scroll */}
            <aside className="lg:col-span-5 lg:sticky lg:top-44 space-y-5 animate-fade-up">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.3em] text-onesuch-navy">
                Carnet de Style · Liège
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif leading-tight">{brandTitle}</h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">{seasonSubtitle}</p>
              <div className="rounded-xl overflow-hidden border border-stone-300 aspect-[4/3]">
                <img
                  src="/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg"
                  alt="Boutique One Such Passage Lemonnier"
                  className="w-full h-full object-cover"
                />
              </div>
              <Link
                href="/notre-boutique"
                className="inline-block bg-onesuch-navy text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg"
              >
                Venir essayer au Passage Lemonnier 36
              </Link>
            </aside>

            {/* Colonne droite défilante des silhouettes */}
            <div className="lg:col-span-7 space-y-10">
              {looks.map((item, idx) => (
                <article
                  key={item.id}
                  style={{ animationDelay: `${idx * 85}ms` }}
                  className="lookbook-card-reveal bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm group"
                >
                  <div className="aspect-[4/5] max-h-[520px] w-full overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
                        {String(idx + 1).padStart(2, "0")} · {item.brand}
                      </span>
                      <h3 className="text-xl font-serif mt-0.5">{item.title}</h3>
                      <p className="text-xs text-stone-600 mt-1">{item.note}</p>
                    </div>
                    <Link
                      href="/notre-boutique"
                      className="shrink-0 border border-onesuch-navy text-onesuch-navy hover:bg-onesuch-navy hover:text-white transition text-xs font-bold px-4 py-2 rounded-lg"
                    >
                      En boutique
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
