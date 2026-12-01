"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useLang } from "@/context/LangContext";

export function SiteHeader() {
  const { totalCount, openDrawer } = useCart();
  const { lang, setLang, t } = useLang();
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
      <div className="bg-onesuch-navy text-white text-xs sm:text-sm text-center py-2 px-4 font-medium">
        {t.topbar}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-300 text-onesuch-navy"
            aria-label="Menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"
              alt="One Such"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>
        </div>

        <nav className="hidden xl:flex items-center gap-5 text-sm font-semibold text-stone-700">
          <Link href="/notre-boutique" className="hover:text-onesuch-navy transition">{t.navStore}</Link>
          <Link href="/boutique" className="hover:text-onesuch-navy transition">{t.navShop}</Link>
          <Link href="/boutique?category=V%C3%AAtements" className="hover:text-onesuch-navy transition">
            {lang === "fr" ? "Vêtements" : "Apparel"}
          </Link>
          <Link href="/createurs" className="hover:text-onesuch-navy transition">{t.navCreators}</Link>
          <Link href="/a-propos" className="hover:text-onesuch-navy transition">
            {lang === "fr" ? "À propos" : "About"}
          </Link>
          <Link href="/evenements" className="hover:text-onesuch-navy transition">{t.navEvents}</Link>
          <Link href="/blog" className="hover:text-onesuch-navy transition">{t.navBlog}</Link>
          <Link href="/mon-compte" className="hover:text-onesuch-navy transition">{t.navAccount}</Link>
        </nav>

        <div className="flex items-center gap-2">
          <form onSubmit={onSearch} className="hidden md:flex items-center border border-stone-300 rounded-full px-3 py-1.5 bg-onesuch-cream">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="bg-transparent text-sm outline-none w-32 lg:w-36"
            />
            <button type="submit" className="text-onesuch-navy text-sm font-bold pl-1" aria-label="Search">
              🔍
            </button>
          </form>

          <div className="inline-flex rounded-full border border-stone-300 overflow-hidden text-xs font-bold">
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`px-2.5 py-1 transition ${lang === "fr" ? "bg-onesuch-navy text-white" : "bg-white text-stone-600"}`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 transition ${lang === "en" ? "bg-onesuch-navy text-white" : "bg-white text-stone-600"}`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-2 bg-onesuch-navy hover:bg-onesuch-navyDark text-white px-3.5 py-2 rounded-full text-sm font-semibold transition"
          >
            <span className="hidden sm:inline">{t.cart}</span>
            <span className="bg-onesuch-gold text-stone-900 text-xs font-bold min-w-[20px] h-5 px-1.5 rounded-full inline-flex items-center justify-center">
              {totalCount}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-3 max-h-[calc(100dvh-5rem)] overflow-y-auto shadow-lg">
          <form onSubmit={onSearch} className="flex items-center border border-stone-300 rounded-lg px-3 py-2 bg-onesuch-cream">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="bg-transparent text-base sm:text-sm outline-none flex-1"
            />
            <button type="submit" className="text-onesuch-navy font-semibold text-sm">OK</button>
          </form>
          <nav className="flex flex-col gap-1 text-sm font-semibold text-stone-800">
            <Link href="/notre-boutique" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">{t.navStore}</Link>
            <Link href="/boutique" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">{t.navShop}</Link>
            <Link href="/createurs" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">{t.navCreators}</Link>
            <Link href="/a-propos" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">{lang === "fr" ? "À propos" : "About"}</Link>
            <Link href="/evenements" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">{t.navEvents}</Link>
            <Link href="/blog" onClick={() => setMobileOpen(false)} className="py-2 border-b border-stone-100">{t.navBlog}</Link>
            <Link href="/mon-compte" onClick={() => setMobileOpen(false)} className="py-2">{t.navAccount}</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
