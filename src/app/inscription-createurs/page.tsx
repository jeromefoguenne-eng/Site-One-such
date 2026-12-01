"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";

export default function InscriptionCreateursPage() {
  const { lang } = useLang();
  const [form, setForm] = useState({
    lastName: "",
    firstName: "",
    brandName: "",
    website: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/creator-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erreur lors de l'envoi.");
      } else {
        setSent(true);
      }
    } catch {
      setError("Impossible d'envoyer le formulaire.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-3 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-onesuch-gold">
            Your style, Your identity
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-onesuch-navy">
            {lang === "fr" ? "Inscription pour les créateurs" : "Creator Application"}
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            {lang === "fr"
              ? "Vous souhaitez rejoindre notre communauté de créateurs et proposer vos articles sur notre e-shop ou en magasin ? Remplissez ce formulaire et nous vous recontacterons très bientôt."
              : "Would you like to join our community of creators and offer your pieces on our e-shop or in store? Fill out this form and we will get back to you soon."}
          </p>
          <p className="font-semibold text-onesuch-navy text-sm">
            {lang === "fr" ? "Au plaisir de vous rencontrer !" : "Looking forward to meeting you!"}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          {sent ? (
            <div className="text-center py-8 space-y-4">
              <p className="text-lg font-bold text-emerald-700">
                {lang === "fr"
                  ? "Merci ! Votre candidature a bien été envoyée à l'équipe One Such."
                  : "Thank you! Your application has been sent to the One Such team."}
              </p>
              <Link
                href="/createurs"
                className="inline-block bg-onesuch-navy text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg"
              >
                ← {lang === "fr" ? "Retour aux créateurs" : "Back to creators"}
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-lg">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Nom *</label>
                  <input
                    type="text"
                    required
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    placeholder="Nom"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm outline-none focus:border-onesuch-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Prénom *</label>
                  <input
                    type="text"
                    required
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    placeholder="Prénom"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm outline-none focus:border-onesuch-navy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Nom de la marque *</label>
                  <input
                    type="text"
                    required
                    value={form.brandName}
                    onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                    placeholder="Nom de la marque"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm outline-none focus:border-onesuch-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Site internet</label>
                  <input
                    type="url"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm outline-none focus:border-onesuch-navy"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">E-mail *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="E-mail"
                  className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm outline-none focus:border-onesuch-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Message</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Message"
                  className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm outline-none focus:border-onesuch-navy"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-onesuch-navy hover:bg-onesuch-navyDark text-white font-bold py-3 rounded-xl text-sm transition"
              >
                {loading
                  ? "Envoi..."
                  : lang === "fr"
                    ? "Envoyer ma candidature"
                    : "Submit application"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
