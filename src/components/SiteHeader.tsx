"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export function SiteHeader() {
  const { totalCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/boutique?q=${encodeURIComponent(search.trim())}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
      {/* Top Announcement Bar */}
      <div className="bg-onesuch-navy text-white text-xs sm:text-sm text-center py-2 px-4 font-medium">
        Profitez de la livraison gratuite à partir de{" "}
        <span className="text-onesuch-gold font-semibold">50€ d&apos;achat !</span>{" "}
        <span className="hidden sm:inline">· Retrait gratuit Passage Lemonnier 36, Liège</span>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-300 text-onesuch-navy"
            aria-label="Ouvrir le menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"
              alt="One Such — Création belge, originalité, good vibes"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-stone-700">
          <Link href="/#boutique-liege" className="hover:text-onesuch-navy transition">
            Notre boutique à Liège
          </Link>
          <Link href="/boutique" className="hover:text-onesuch-navy transition">
            E-shop
          </Link>
          <Link href="/#createurs" className="hover:text-onesuch-navy transition">
            Créateurs
          </Link>
          <Link href="/#apropos" className="hover:text-onesuch-navy transition">
            À propos
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form onSubmit={onSearch} className="hidden md:flex items-center border border-stone-300 rounded-full px-3 py-1.5 bg-onesuch-cream">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="bg-transparent text-sm outline-none w-36 lg:w-44"
              aria-label="Rechercher un produit"
            />
            <button type="submit" className="text-onesuch-navy text-sm font-bold pl-1" aria-label="Lancer la recherche">
              🔍
            </button>
          </form>

          <span className="hidden sm:inline-block text-xs font-semibold px-2.5 py-1 rounded-full border border-stone-300 text-stone-600">
            FR / EN
          </span>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-2 bg-onesuch-navy hover:bg-onesuch-navyDark text-white px-3.5 py-2 rounded-full text-sm font-semibold transition"
          >
            <span>Panier</span>
            <span className="bg-onesuch-gold text-stone-900 text-xs font-bold min-w-[20px] h-5 px-1.5 rounded-full inline-flex items-center justify-center">
              {totalCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-3">
          <form onSubmit={onSearch} className="flex items-center border border-stone-300 rounded-lg px-3 py-2 bg-onesuch-cream">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un produit..."
              className="bg-transparent text-sm outline-none flex-1"
            />
            <button type="submit" className="text-onesuch-navy font-semibold text-sm">
              OK
            </button>
          </form>
          <nav className="flex flex-col gap-2 text-sm font-semibold text-stone-800">
            <Link href="/boutique" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">
              E-shop
            </Link>
            <Link href="/#createurs" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">
              Créateurs belges
            </Link>
            <Link href="/#boutique-liege" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">
              Notre boutique à Liège
            </Link>
            <Link href="/panier" onClick={() => setMobileOpen(false)} className="py-2">
              Mon panier ({totalCount})
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
