"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";

export function SiteFooter() {
  const { lang, t } = useLang();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (res.ok) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-onesuch-navyDark text-stone-200 pt-12 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/15">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">One Such — Concept Store</h3>
          <p className="text-sm text-stone-300 leading-relaxed">
            {lang === "fr"
              ? "Concept Store Belge au cœur de Liège. Bijoux & accessoires en ligne, lookbook mode en boutique."
              : "Belgian Concept Store in the heart of Liège. Jewelry & accessories online, fashion lookbook in store."}
          </p>
          <p className="text-sm text-onesuch-gold font-medium mt-3">Passage Lemonnier 36, 4000 Liège</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">One Such</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/boutique" className="hover:text-onesuch-gold transition">{t.navShop}</Link></li>
            <li><Link href="/createurs" className="hover:text-onesuch-gold transition">{t.navCreators}</Link></li>
            <li><Link href="/a-propos" className="hover:text-onesuch-gold transition">{lang === "fr" ? "À propos" : "About"}</Link></li>
            <li><Link href="/evenements" className="hover:text-onesuch-gold transition">{t.navEvents}</Link></li>
            <li><Link href="/blog" className="hover:text-onesuch-gold transition">{t.navBlog}</Link></li>
            <li><Link href="/mon-compte" className="hover:text-onesuch-gold transition">{t.navAccount}</Link></li>
            <li><Link href="/admin" className="text-onesuch-gold font-medium hover:underline">Espace Admin</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Informations</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/notre-boutique" className="hover:text-onesuch-gold transition">{t.navStore}</Link></li>
            <li><Link href="/panier" className="hover:text-onesuch-gold transition">Livraison Bpost &amp; Retrait</Link></li>
            <li><Link href="/commande" className="hover:text-onesuch-gold transition">Paiement Mollie / Bancontact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">{t.newsletterTitle}</h4>
          <p className="text-xs text-stone-300 mb-3">{t.newsletterSub}</p>
          {subscribed ? (
            <p className="text-xs font-semibold text-emerald-300">{t.newsletterOk}</p>
          ) : (
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@exemple.be"
                className="flex-1 min-w-0 px-3 py-2 rounded-lg text-xs text-stone-900 bg-white outline-none"
              />
              <button
                type="submit"
                className="bg-onesuch-gold text-stone-900 font-bold text-xs px-3.5 py-2 rounded-lg shrink-0"
              >
                {t.newsletterBtn}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-stone-400">
        <span>© 2020-2026 One Such. Tous droits réservés.</span>
        <span>Bancontact · Belfius · KBC/CBC · Visa / Mastercard</span>
      </div>
    </footer>
  );
}
