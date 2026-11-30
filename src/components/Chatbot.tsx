"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";

interface Msg {
  from: "bot" | "user";
  text: string;
  link?: { href: string; label: string };
}

export function Chatbot() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "bot",
      text: "Bonjour ! Je suis l'assistant One Such (Liège). Comment puis-je vous aider ?",
    },
  ]);

  const replyFor = (q: string): Msg => {
    const low = q.toLowerCase();
    if (low.includes("horaire") || low.includes("adresse") || low.includes("liège") || low.includes("liege") || low.includes("hours")) {
      return {
        from: "bot",
        text:
          lang === "fr"
            ? "Notre boutique est située au Passage Lemonnier 36, 4000 Liège (Mar–Sam : 10h30–18h00)."
            : "Our boutique is at Passage Lemonnier 36, 4000 Liège (Tue–Sat: 10:30–18:00).",
        link: { href: "/notre-boutique", label: lang === "fr" ? "Voir la boutique" : "View Store" },
      };
    }
    if (low.includes("livraison") || low.includes("bpost") || low.includes("retrait") || low.includes("shipping")) {
      return {
        from: "bot",
        text:
          lang === "fr"
            ? "Livraison via Bpost à 6,99 € (gratuite dès 50 € d'achat) ou retrait gratuit en magasin à Liège."
            : "Bpost delivery is €6.99 (free over €50) or free pickup in our Liège store.",
        link: { href: "/panier", label: lang === "fr" ? "Mon panier" : "My cart" },
      };
    }
    if (low.includes("vêtement") || low.includes("vetement") || low.includes("lookbook") || low.includes("textile") || low.includes("pull")) {
      return {
        from: "bot",
        text:
          lang === "fr"
            ? "Toutes nos pièces textiles sont présentées dans le Lookbook pour vous permettre de venir les essayer en boutique à Liège !"
            : "All apparel pieces are featured in our Lookbook so you can try them on in our Liège store!",
        link: { href: "/lookbook", label: "Lookbook" },
      };
    }
    if (low.includes("paiement") || low.includes("bancontact") || low.includes("mollie") || low.includes("payment")) {
      return {
        from: "bot",
        text:
          lang === "fr"
            ? "Nous acceptons Bancontact, Belfius, KBC/CBC et cartes Visa/Mastercard via Mollie."
            : "We accept Bancontact, Belfius, KBC/CBC, and Visa/Mastercard via Mollie.",
        link: { href: "/boutique", label: "E-shop" },
      };
    }
    if (low.includes("commande") || low.includes("compte") || low.includes("order")) {
      return {
        from: "bot",
        text:
          lang === "fr"
            ? "Retrouvez l'historique complet de vos commandes dans votre espace membre."
            : "Find your full order history in your member account.",
        link: { href: "/mon-compte", label: lang === "fr" ? "Mon compte" : "My Account" },
      };
    }
    return {
      from: "bot",
      text:
        lang === "fr"
          ? "Je peux vous renseigner sur la boutique à Liège, le lookbook vêtements, les bijoux en ligne, la livraison Bpost ou vos commandes."
          : "I can help with our Liège store hours, apparel lookbook, online jewelry, Bpost shipping, or your orders.",
    };
  };

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { from: "user", text };
    const botMsg = replyFor(text);
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="w-80 sm:w-96 bg-white border border-stone-300 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[480px]">
          <div className="bg-onesuch-navy text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm">Assistant One Such</p>
              <p className="text-[11px] text-onesuch-gold">Passage Lemonnier 36 · Liège</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-lg font-bold" aria-label="Fermer">
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-onesuch-cream text-xs">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 ${
                    m.from === "user"
                      ? "bg-onesuch-navy text-white"
                      : "bg-white border border-stone-200 text-stone-800"
                  }`}
                >
                  <p>{m.text}</p>
                  {m.link && (
                    <Link
                      href={m.link.href}
                      onClick={() => setOpen(false)}
                      className="inline-block mt-1.5 font-bold text-onesuch-navy underline"
                    >
                      {m.link.label} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="px-3 py-2 bg-white border-t border-stone-200 flex flex-wrap gap-1.5">
            {["Horaires Liège", "Livraison Bpost", "Lookbook", "Paiement"].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="text-[11px] px-2 py-1 rounded-full bg-stone-100 hover:bg-amber-100 font-semibold text-stone-700"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-2.5 bg-white border-t border-stone-200 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === "fr" ? "Votre question..." : "Ask a question..."}
              className="flex-1 text-xs px-3 py-2 border border-stone-300 rounded-lg outline-none"
            />
            <button type="submit" className="bg-onesuch-navy text-white text-xs font-bold px-3 py-2 rounded-lg">
              OK
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="bg-onesuch-navy hover:bg-onesuch-navyDark text-white font-bold text-sm px-4 py-3 rounded-full shadow-lg flex items-center gap-2 transition hover:scale-105"
        >
          <span>💬</span>
          <span>{lang === "fr" ? "Aide One Such" : "Need help?"}</span>
        </button>
      )}
    </div>
  );
}
