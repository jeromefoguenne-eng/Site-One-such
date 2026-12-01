"use client";

import React, { useState } from "react";
import { useLang } from "@/context/LangContext";

export function NewsletterBanner() {
  const { lang, t } = useLang();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (res.ok) {
      setDone(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-[#EFECE6] border border-stone-200 rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="space-y-1.5 max-w-xl text-center md:text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-onesuch-navy">
          Newsletter One Such
        </span>
        <h2 className="text-2xl font-extrabold text-onesuch-navy">
          {lang === "fr" ? "Restez informé(e) des nouveautés & événements" : "Stay updated on new drops & events"}
        </h2>
        <p className="text-sm text-stone-600">{t.newsletterSub}</p>
      </div>

      <div className="w-full md:w-auto md:min-w-[340px]">
        {done ? (
          <p className="text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl text-center">
            {t.newsletterOk}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.be"
              className="flex-1 px-4 py-3 text-sm border border-stone-300 rounded-xl bg-white outline-none focus:border-onesuch-navy"
            />
            <button
              type="submit"
              className="bg-onesuch-navy hover:bg-onesuch-navyDark text-white font-bold text-sm px-6 py-3 rounded-xl transition shrink-0"
            >
              {t.newsletterBtn}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
