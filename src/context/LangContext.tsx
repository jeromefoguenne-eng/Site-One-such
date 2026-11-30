"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "fr" | "en";

const DICT = {
  fr: {
    topbar: "Profitez de la livraison gratuite à partir de 50€ d'achat ! · Retrait gratuit Passage Lemonnier 36, Liège",
    navStore: "Notre boutique à Liège",
    navShop: "E-shop",
    navLookbook: "Lookbook",
    navCreators: "Créateurs",
    navEvents: "Événements",
    navBlog: "Blog",
    navAccount: "Mon compte",
    searchPlaceholder: "Rechercher...",
    cart: "Panier",
    heroKicker: "Passage Lemonnier 36 · Liège",
    heroTitle: "Concept Store Belge — Artisanat & Originalité",
    heroDesc:
      "Découvrez notre sélection de créateurs belges : bijoux & accessoires en ligne, et notre lookbook vêtements à découvrir en boutique à Liège.",
    heroCtaShop: "Découvrir l'E-shop",
    heroCtaLookbook: "Voir le Lookbook",
    lookbookSectionTitle: "Lookbook Nouveautés — Textiles & Mode",
    lookbookSectionSub: "Pièces textiles sélectionnées à découvrir et essayer au Passage Lemonnier 36, Liège.",
    featuredTitle: "Sélection E-shop (Bijoux & Accessoires)",
    viewAllShop: "Voir toute la boutique →",
    reviewsTitle: "C'est nos clients qui le disent",
    newsletterTitle: "Newsletter & Blog One Such",
    newsletterSub: "Chaque nouvelle newsletter est publiée simultanément sur notre blog : nouveautés créateurs, lookbook et événements à Liège.",
    newsletterBtn: "S'inscrire",
    newsletterOk: "Merci ! Vous êtes inscrit(e) à la newsletter One Such.",
  },
  en: {
    topbar: "Free shipping on orders over €50! · Free in-store pickup at Passage Lemonnier 36, Liège",
    navStore: "Our Liège Store",
    navShop: "E-shop",
    navLookbook: "Lookbook",
    navCreators: "Creators",
    navEvents: "Events",
    navBlog: "Blog",
    navAccount: "My Account",
    searchPlaceholder: "Search...",
    cart: "Cart",
    heroKicker: "Passage Lemonnier 36 · Liège",
    heroTitle: "Belgian Concept Store — Craft & Originality",
    heroDesc:
      "Explore our curated Belgian designers: jewelry & accessories online, plus our apparel lookbook available to try in our Liège boutique.",
    heroCtaShop: "Explore the E-shop",
    heroCtaLookbook: "View Lookbook",
    lookbookSectionTitle: "New Arrivals Lookbook — Apparel",
    lookbookSectionSub: "Curated fashion pieces to discover and try on at Passage Lemonnier 36, Liège.",
    featuredTitle: "E-shop Selection (Jewelry & Accessories)",
    viewAllShop: "View full shop →",
    reviewsTitle: "What our customers say",
    newsletterTitle: "One Such Newsletter & Blog",
    newsletterSub: "Every newsletter is published simultaneously on our blog: new creators, lookbook drops, and Liège store events.",
    newsletterBtn: "Subscribe",
    newsletterOk: "Thank you! You are subscribed to the One Such newsletter.",
  },
} as const;

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof DICT)["fr"] | (typeof DICT)["en"];
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("onesuch_lang");
      if (saved === "fr" || saved === "en") setLangState(saved);
    } catch {
      // ignore
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("onesuch_lang", l);
    } catch {
      // ignore
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: DICT[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
