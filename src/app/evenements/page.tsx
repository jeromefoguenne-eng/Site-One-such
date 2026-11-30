"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import type { StoreEvent } from "@/lib/store";

export default function EvenementsPage() {
  const { lang } = useLang();
  const [events, setEvents] = useState<StoreEvent[]>([]);

  useEffect(() => {
    fetch("/api/events")
      .then((r) => r.json())
      .then((d) => setEvents(d.events || []));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">
          Passage Lemonnier 36 · Liège
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-onesuch-navy mt-1">
          {lang === "fr" ? "Événements à venir" : "Upcoming Store Events"}
        </h1>
        <p className="text-stone-600 text-sm sm:text-base mt-2">
          {lang === "fr"
            ? "Rencontres avec nos créateurs belges, nocturnes shopping et lancements lookbook en boutique."
            : "Meet our Belgian creators, enjoy late-night shopping, and discover new lookbook launches in store."}
        </p>
      </div>

      <div className="space-y-4">
        {events.map((evt) => (
          <div key={evt.id} className="bg-white border border-stone-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold bg-amber-100 text-onesuch-navy px-3 py-1 rounded-full">
                <span>📅 {evt.date}</span>
                <span>·</span>
                <span>{evt.time}</span>
              </div>
              <h2 className="text-xl font-bold text-onesuch-navy">
                {lang === "fr" ? evt.titleFr : evt.titleEn}
              </h2>
              <p className="text-sm text-stone-600">
                {lang === "fr" ? evt.descriptionFr : evt.descriptionEn}
              </p>
              <p className="text-xs font-semibold text-stone-500">📍 {evt.location}</p>
            </div>
            <Link
              href="/blog"
              className="shrink-0 bg-onesuch-navy hover:bg-onesuch-navyDark text-white text-sm font-semibold px-5 py-2.5 rounded-lg text-center"
            >
              {lang === "fr" ? "Recevoir les invitations" : "Get event invites"}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
