"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useLang } from "@/context/LangContext";

export function SiteHeader() {
  const { totalCount, openDrawer } = useCart();
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    router.push(`/boutique?q=${encodeURIComponent(search.trim())}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const navItems = [
    { href: "/boutique", label: t.navShop },
    { href: "/createurs", label: t.navCreators },
    { href: "/evenements", label: t.navEvents },
    { href: "/blog", label: t.navBlog },
    { href: "/a-propos", label: lang === "fr" ? "À propos" : "About" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-stone-200/80">
      {/* Bandeau d'annonce fin */}
      <div className="bg-onesuch-navy text-white text-[11px] sm:text-xs tracking-wide text-center py-1.5 px-4 font-medium">
        {t.topbar}
      </div>

      {/* Barre principale aérée */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Gauche : Burger mobile + Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300/80 text-onesuch-navy hover:bg-white transition"
            aria-label="Menu"
          >
            <span className="text-base leading-none">{mobileOpen ? "✕" : "☰"}</span>
          </button>

          <Link href="/" className="flex items-center shrink-0 group">
            <img
              src="/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png"
              alt="One Such"
              className="h-9 sm:h-10 w-auto object-contain group-hover:opacity-90 transition"
            />
          </Link>
        </div>

        {/* Centre : Navigation épurée avec soulignement animé */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-semibold tracking-wide text-stone-700">
          {navItems.map((item) => {
            const baseHref = item.href.split("?")[0];
            const isActive = pathname === baseHref && !item.href.includes("?");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap transition-colors hover:text-onesuch-navy
                  after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-onesuch-gold
                  after:origin-left after:transition-transform after:duration-300
                  ${isActive ? "text-onesuch-navy after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Droite : Actions minimalistes */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://www.facebook.com/onesuch.be"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              fetch("/api/analytics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type: "social", network: "facebook" }),
                keepalive: true,
              }).catch(() => {});
            }}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300/80 bg-white/80 hover:bg-white text-stone-700 hover:text-onesuch-navy transition"
            aria-label="Facebook One Such"
            title="Facebook One Such"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3h2.6v8h3.4Z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/onesuch.be/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              fetch("/api/analytics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type: "social", network: "instagram" }),
                keepalive: true,
              }).catch(() => {});
            }}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300/80 bg-white/80 hover:bg-white text-stone-700 hover:text-onesuch-navy transition"
            aria-label="Instagram One Such"
            title="Instagram One Such"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300/80 bg-white/80 hover:bg-white text-stone-700 hover:text-onesuch-navy transition"
            aria-label={t.searchPlaceholder}
            title={t.searchPlaceholder}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <Link
            href="/mon-compte"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300/80 bg-white/80 hover:bg-white text-stone-700 hover:text-onesuch-navy transition"
            aria-label={t.navAccount}
            title={t.navAccount}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path strokeLinecap="round" d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
            </svg>
          </Link>

          <div className="inline-flex rounded-full border border-stone-300/80 bg-white/80 p-0.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`px-2 py-1 rounded-full transition ${
                lang === "fr" ? "bg-onesuch-navy text-white" : "text-stone-600 hover:text-stone-900"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-1 rounded-full transition ${
                lang === "en" ? "bg-onesuch-navy text-white" : "text-stone-600 hover:text-stone-900"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-2 bg-onesuch-navy hover:bg-onesuch-navyDark text-white px-3.5 py-2 rounded-full text-xs font-bold tracking-wide shadow-sm transition"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12l-1 13H7L6 7Z" />
              <path strokeLinecap="round" d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            <span className="hidden sm:inline">{t.cart}</span>
            <span className="bg-onesuch-gold text-stone-900 text-[11px] font-extrabold min-w-[18px] h-[18px] px-1 rounded-full inline-flex items-center justify-center">
              {totalCount}
            </span>
          </button>
        </div>
      </div>

      {/* Barre de recherche dépliable élégante */}
      {searchOpen && (
        <div className="border-t border-stone-200 bg-white/95 backdrop-blur px-4 py-3 animate-fade-up">
          <form onSubmit={onSearch} className="max-w-xl mx-auto flex items-center gap-2">
            <input
              type="search"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === "fr" ? "Rechercher un bijou, un créateur, un vêtement..." : "Search jewelry, creator, apparel..."}
              className="flex-1 px-4 py-2 text-sm border border-stone-300 rounded-full bg-onesuch-cream outline-none focus:border-onesuch-navy"
            />
            <button
              type="submit"
              className="bg-onesuch-navy text-white text-xs font-bold px-5 py-2.5 rounded-full"
            >
              {lang === "fr" ? "Rechercher" : "Search"}
            </button>
          </form>
        </div>
      )}

      {/* Tiroir Mobile */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-5 py-5 space-y-4 shadow-lg">
          <form onSubmit={onSearch} className="flex items-center border border-stone-300 rounded-full px-3.5 py-2 bg-onesuch-cream">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="bg-transparent text-sm outline-none flex-1"
            />
            <button type="submit" className="text-onesuch-navy font-bold text-xs">OK</button>
          </form>
          <nav className="flex flex-col text-sm font-semibold text-stone-800 divide-y divide-stone-100">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 hover:text-onesuch-navy transition"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/mon-compte"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-onesuch-navy font-bold"
            >
              {t.navAccount}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
