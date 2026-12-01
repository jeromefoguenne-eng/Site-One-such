"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

type MockupStyle = "editorial" | "gallery" | "streetwear";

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
  const [style, setStyle] = useState<MockupStyle>("editorial");
  const [brandTitle, setBrandTitle] = useState("STRØM × ONE SUCH");
  const [seasonSubtitle, setSeasonSubtitle] = useState(
    "Collection Automne-Hiver · Pièces belges à découvrir et essayer au Passage Lemonnier 36, Liège."
  );
  const [looks, setLooks] = useState<CustomLookItem[]>(DEFAULT_LOOKS);

  // Formulaire ajout rapide d'un vêtement dans la maquette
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
    <div className="min-h-screen bg-stone-100">
      {/* Barre de sélection & personnalisation des 3 maquettes */}
      <section className="bg-white border-b border-stone-300 sticky top-[88px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-onesuch-gold">
                Comparateur · 3 Propositions Lookbook
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-onesuch-navy">
                Choisissez &amp; personnalisez votre style de Lookbook
              </h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "editorial", label: "1. Éditorial Magazine (Sézane / Jacquemus)" },
                { id: "gallery", label: "2. Galerie Minimaliste (COS / Arket)" },
                { id: "streetwear", label: "3. Drop Streetwear (Arte / Carhartt)" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setStyle(m.id as MockupStyle)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                    style === m.id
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

      {/* MAQUETTE 1 : ÉDITORIAL MAGAZINE (Sézane / Jacquemus) */}
      {style === "editorial" && (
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

      {/* MAQUETTE 2 : GALERIE MINIMALISTE (COS / Arket) */}
      {style === "gallery" && (
        <div className="bg-white text-black py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="border-b border-black pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-up">
              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] text-stone-500">Archive &amp; Coupe</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-1">{brandTitle}</h2>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 max-w-md">{seasonSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-stone-200">
              {looks.map((item, idx) => (
                <article
                  key={item.id}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className="lookbook-card-reveal border-r border-b border-stone-200 p-5 flex flex-col justify-between group hover:bg-stone-50 transition-colors"
                >
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-stone-500 mb-3">
                      <span>#{String(idx + 1).padStart(2, "0")}</span>
                      <span>{item.brand}</span>
                    </div>
                    <div className="aspect-[3/4] overflow-hidden bg-stone-100 mb-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-base font-bold">{item.title}</h3>
                    <p className="text-xs text-stone-600 mt-1 line-clamp-2">{item.note}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between text-xs">
                    <span className="font-medium text-emerald-700">En boutique · Liège</span>
                    <Link href="/notre-boutique" className="font-bold underline">
                      Voir les horaires
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MAQUETTE 3 : DROP STREETWEAR (Arte Antwerp / Carhartt WIP) */}
      {style === "streetwear" && (
        <div className="bg-[#11151C] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#1B2230] to-[#11151C] p-8 sm:p-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 animate-fade-up">
              <div className="space-y-2">
                <span className="inline-block bg-onesuch-gold text-stone-900 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded">
                  New Drop · In-Store Only
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{brandTitle}</h2>
                <p className="text-sm text-stone-300 max-w-xl">{seasonSubtitle}</p>
              </div>
              <Link
                href="/notre-boutique"
                className="bg-white text-stone-900 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg hover:bg-onesuch-gold transition"
              >
                Passage Lemonnier 36 →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {looks.map((item, idx) => (
                <article
                  key={item.id}
                  style={{ animationDelay: `${idx * 80}ms` }}
                  className="lookbook-card-reveal group relative rounded-2xl overflow-hidden aspect-[3/4] border border-white/10 bg-stone-900"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-6 flex flex-col justify-end">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-onesuch-gold">
                      {item.brand} · Look {idx + 1}
                    </span>
                    <h3 className="text-xl font-extrabold mt-1">{item.title}</h3>
                    <p className="text-xs text-stone-300 mt-1 line-clamp-2">{item.note}</p>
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
