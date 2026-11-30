"use client";

import React, { useEffect, useState } from "react";
import { useLang } from "@/context/LangContext";
import type { BlogPost } from "@/lib/store";

export default function BlogPage() {
  const { lang, t } = useLang();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => r.json())
      .then((d) => setPosts(d.posts || []));
  }, []);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-200 pb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">Blog &amp; Newsletter</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-onesuch-navy mt-1">
            {lang === "fr" ? "Le Journal One Such" : "The One Such Journal"}
          </h1>
          <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-xl">{t.newsletterSub}</p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-4 w-full md:w-96">
          {done ? (
            <p className="text-sm font-semibold text-emerald-700">{t.newsletterOk}</p>
          ) : (
            <form onSubmit={subscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.be"
                className="flex-1 px-3 py-2 text-sm border border-stone-300 rounded-lg bg-onesuch-cream outline-none"
              />
              <button type="submit" className="bg-onesuch-navy text-white text-sm font-bold px-4 py-2 rounded-lg">
                {t.newsletterBtn}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <article key={post.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col shadow-sm">
            <img src={post.image} alt={lang === "fr" ? post.titleFr : post.titleEn} className="w-full h-64 object-cover" />
            <div className="p-6 flex-1 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>{post.publishedAt}</span>
                {post.sentAsNewsletter && (
                  <span className="bg-amber-100 text-onesuch-navy font-bold px-2.5 py-0.5 rounded-full">
                    Newsletter &amp; Blog
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-onesuch-navy">
                {lang === "fr" ? post.titleFr : post.titleEn}
              </h2>
              <p className="text-sm text-stone-600 font-medium">
                {lang === "fr" ? post.excerptFr : post.excerptEn}
              </p>
              <p className="text-sm text-stone-700 leading-relaxed pt-2 border-t border-stone-100">
                {lang === "fr" ? post.contentFr : post.contentEn}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
