"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";

interface RecommendedProduct {
  slug: string;
  title: string;
  brand: string;
  price: number;
  image: string;
  category: string;
}

interface Msg {
  from: "bot" | "user";
  text: string;
  link?: { href: string; label: string };
  products?: RecommendedProduct[];
}

interface PublicChatMeta {
  botName: string;
  subtitle: string;
  welcomeMessageFr: string;
  welcomeMessageEn: string;
  quickPrompts: string[];
}

export function Chatbot() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<PublicChatMeta>({
    botName: "Assistant One Such",
    subtitle: "Passage Lemonnier 36 · Liège",
    welcomeMessageFr:
      "Bonjour ! Je suis l'assistant One Such (Liège). Comment puis-je vous aider ?",
    welcomeMessageEn:
      "Hello! I'm the One Such assistant (Liège). How can I help you?",
    quickPrompts: [
      "Quels vêtements avez-vous ?",
      "Pièces uniques en magasin ?",
      "Horaires & adresse à Liège",
    ],
  });
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "bot",
      text: "Bonjour ! Je suis l'assistant One Such (Liège). Je peux vous aider à trouver une pièce, vous guider vers le Lookbook ou vous renseigner sur nos modèles uniques en magasin.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/chatbot-config")
      .then((r) => r.json())
      .then((d) => {
        if (d.config) {
          setMeta(d.config);
          setMessages([
            {
              from: "bot",
              text:
                lang === "en"
                  ? d.config.welcomeMessageEn
                  : d.config.welcomeMessageFr,
            },
          ]);
        }
      })
      .catch(() => {
        // garde les valeurs par défaut
      });
  }, [lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Msg = { from: "user", text: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.slice(-6).map((m) => ({ from: m.from, text: m.text })),
          lang,
        }),
      });
      const data = await res.json();
      if (res.ok && data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text: data.reply,
            link: data.link,
            products: data.recommendedProducts,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text: "Désolé, je rencontre un petit souci technique. Passez nous voir au Passage Lemonnier 36 à Liège !",
            link: { href: "/notre-boutique", label: "Notre boutique" },
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Connexion interrompue. Retrouvez toutes nos pièces dans la boutique ou au magasin à Liège.",
          link: { href: "/boutique", label: "Voir la boutique" },
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50">
      {open ? (
        <div className="w-[calc(100vw-2rem)] sm:w-96 bg-white border border-stone-300 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[min(540px,calc(100dvh-5.5rem))]">
          <div className="bg-onesuch-navy text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm">{meta.botName}</p>
              <p className="text-[11px] text-onesuch-gold">{meta.subtitle}</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-lg font-bold px-1"
              aria-label="Fermer"
            >
              ✕
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-onesuch-cream text-xs"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  m.from === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3 py-2 space-y-2 ${
                    m.from === "user"
                      ? "bg-onesuch-navy text-white"
                      : "bg-white border border-stone-200 text-stone-800"
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{m.text}</p>

                  {m.products && m.products.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {m.products.map((prod) => (
                        <Link
                          key={prod.slug}
                          href={`/produit/${prod.slug}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2.5 p-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:border-onesuch-navy transition"
                        >
                          <img
                            src={prod.image}
                            alt={prod.title}
                            className="w-9 h-11 object-cover rounded"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="font-bold text-onesuch-navy truncate">
                              {prod.title}
                            </div>
                            <div className="text-[10.5px] text-stone-500">
                              {prod.brand} · {prod.price.toFixed(2).replace(".", ",")} €
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {m.link && (
                    <Link
                      href={m.link.href}
                      onClick={() => setOpen(false)}
                      className="inline-block font-bold text-onesuch-navy underline"
                    >
                      {m.link.label} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-[11px] text-stone-500 italic px-1">
                L&apos;assistant réfléchit...
              </div>
            )}
          </div>

          <div className="px-3 py-2 bg-stone-50 border-t border-stone-200 flex flex-wrap gap-1.5">
            {meta.quickPrompts.slice(0, 4).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="text-[11px] bg-white border border-stone-300 px-2.5 py-1 rounded-full hover:bg-stone-100 text-stone-700"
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
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "fr" ? "Posez votre question..." : "Ask a question..."
              }
              className="flex-1 text-[16px] sm:text-xs px-3 py-2 border border-stone-300 rounded-lg outline-none focus:border-onesuch-navy"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-onesuch-navy text-white text-xs font-bold px-3 py-2 rounded-lg disabled:opacity-50"
            >
              OK
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="bg-onesuch-navy hover:bg-onesuch-navy-light text-white font-bold px-4 py-3 rounded-full shadow-xl border border-onesuch-gold/50 flex items-center gap-2 text-sm"
        >
          <span>💬</span>
          <span>{lang === "fr" ? "Besoin d'aide ?" : "Need help?"}</span>
        </button>
      )}
    </div>
  );
}
