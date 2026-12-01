"use client";

import React, { useEffect, useState } from "react";
import { useLang } from "@/context/LangContext";
import type { BlogPost } from "@/lib/store";

function VideoEmbed({ url, title }: { url: string; title: string }) {
  const clean = url.trim();
  if (clean.includes("facebook.com") || clean.includes("fb.watch")) {
    const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(clean)}&show_text=false&width=560`;
    return (
      <div className="aspect-video w-full bg-black overflow-hidden">
        <iframe
          src={src}
          title={title}
          className="w-full h-full border-0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }
  if (clean.includes("youtube.com") || clean.includes("youtu.be")) {
    const id = clean.includes("youtu.be/")
      ? clean.split("youtu.be/")[1]?.split(/[?&]/)[0]
      : new URL(clean).searchParams.get("v");
    if (id) {
      return (
        <div className="aspect-video w-full bg-black overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${id}`}
            title={title}
            className="w-full h-full border-0"
            allowFullScreen
          />
        </div>
      );
    }
  }
  return <video src={clean} controls className="w-full aspect-video bg-black object-cover" />;
}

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

      {/* Articles Blog & Vidéos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <article key={post.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col shadow-sm">
            {post.videoUrl ? (
              <VideoEmbed url={post.videoUrl} title={lang === "fr" ? post.titleFr : post.titleEn} />
            ) : (
              <img src={post.image} alt={lang === "fr" ? post.titleFr : post.titleEn} className="w-full h-64 object-cover" />
            )}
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
              <p className="text-sm text-stone-700 leading-relaxed pt-2 border-t border-stone-100 whitespace-pre-line">
                {lang === "fr" ? post.contentFr : post.contentEn}
              </p>
              {post.gallery && post.gallery.length > 1 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  {post.gallery.slice(1, 5).map((img, i) => (
                    <img key={i} src={img} alt="" className="w-full h-24 object-cover rounded-lg border border-stone-200" />
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Flux officiel Facebook One Such */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row gap-8 items-center justify-between">
        <div className="space-y-3 max-w-lg">
          <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">Facebook HD</span>
          <h2 className="text-2xl font-bold text-onesuch-navy">
            {lang === "fr" ? "Toutes nos vidéos sur Facebook (@onesuch.be)" : "All Our Videos on Facebook (@onesuch.be)"}
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            {lang === "fr"
              ? "Retrouvez nos présentations créateurs, essayages et coulisses en haute définition directement depuis notre page Facebook officielle."
              : "Watch our creator showcases, try-ons, and behind-the-scenes clips in HD directly from our official Facebook page."}
          </p>
          <a
            href="https://www.facebook.com/onesuch.be/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-onesuch-navy hover:bg-onesuch-navyDark text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
          >
            {lang === "fr" ? "Voir les vidéos sur Facebook →" : "Watch videos on Facebook →"}
          </a>
        </div>

        <div className="w-full max-w-[500px] rounded-xl overflow-hidden border border-stone-200 bg-onesuch-cream">
          <iframe
            src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fonesuch.be&tabs=timeline&width=500&height=420&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false"
            title="Page Facebook One Such"
            width="500"
            height="420"
            className="w-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          />
        </div>
      </section>
    </div>
  );
}
