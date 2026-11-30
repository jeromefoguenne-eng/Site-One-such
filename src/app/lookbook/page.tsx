"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import type { Product } from "@/data/products";

export default function LookbookPage() {
  const { lang } = useLang();
  const [items, setItems] = useState<Product[]>([]);
  const [brandFilter, setBrandFilter] = useState("all");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        const list = (d.products || []) as Product[];
        const textiles = list.filter((p) => p.category === "Vêtements" || p.brand === "STRØM");
        setItems(textiles.length ? textiles : list.slice(0, 8));
      });
  }, []);

  const brands = Array.from(new Set(items.map((i) => i.brand)));
  const visible = brandFilter === "all" ? items : items.filter((i) => i.brand === brandFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="bg-onesuch-navy text-white rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="inline-block bg-onesuch-gold text-stone-900 text-xs font-bold px-3 py-1 rounded-full">
            {lang === "fr" ? "Lookbook Textiles & Nouveautés" : "Apparel Lookbook & New Drops"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
            {lang === "fr"
              ? "Essayez nos pièces textiles au Passage Lemonnier"
              : "Try Our Apparel Collection at Passage Lemonnier"}
          </h1>
          <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
            {lang === "fr"
              ? "Notre sélection textile (STRØM, Mon Col Anvers, Nuoceans…) est à découvrir en lookbook et à essayer directement en boutique à Liège pour un conseil taille sur mesure."
              : "Explore our apparel lookbook (STRØM, Mon Col Anvers, Nuoceans…) and try every piece directly in our Liège boutique."}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/notre-boutique" className="bg-onesuch-gold text-stone-900 font-bold px-5 py-2.5 rounded-lg text-sm">
              {lang === "fr" ? "Horaires & Adresse Liège" : "Liège Store Hours & Map"}
            </Link>
            <Link href="/boutique" className="border border-white/30 text-white font-semibold px-5 py-2.5 rounded-lg text-sm">
              {lang === "fr" ? "Voir les Bijoux en ligne" : "Shop Jewelry Online"}
            </Link>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-white/15">
          <img
            src="/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg"
            alt="One Such Liège"
            className="w-full h-64 object-cover"
          />
        </div>
      </div>

      {/* Filtre créateurs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setBrandFilter("all")}
          className={`px-4 py-2 rounded-full text-xs font-bold border ${
            brandFilter === "all" ? "bg-onesuch-navy text-white border-onesuch-navy" : "bg-white text-stone-700 border-stone-300"
          }`}
        >
          {lang === "fr" ? "Toutes les marques" : "All brands"}
        </button>
        {brands.map((b) => (
          <button
            key={b}
            onClick={() => setBrandFilter(b)}
            className={`px-4 py-2 rounded-full text-xs font-bold border ${
              brandFilter === b ? "bg-onesuch-navy text-white border-onesuch-navy" : "bg-white text-stone-700 border-stone-300"
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      {/* Grille Lookbook */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {visible.map((item) => (
          <article key={item.slug} className="group bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
            <div className="aspect-[3/4] bg-stone-100 overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white/95 text-onesuch-navy text-xs font-bold px-3 py-1 rounded-full">
                {item.brand}
              </span>
            </div>
            <div className="p-5 space-y-2">
              <h2 className="text-lg font-bold text-onesuch-navy">{item.title}</h2>
              <p className="text-xs text-stone-600 line-clamp-2">{item.description}</p>
              <div className="pt-3 flex items-center justify-between border-t border-stone-100">
                <span className="text-xs font-bold text-emerald-700">
                  {lang === "fr" ? "Disponible en magasin · Liège" : "In store · Liège"}
                </span>
                <Link href={`/produit/${item.slug}`} className="text-xs font-bold text-onesuch-navy underline">
                  {lang === "fr" ? "Fiche & tailles →" : "Details & sizes →"}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
