"use client";

import React, { useEffect, useState } from "react";
import { useLang } from "@/context/LangContext";
import type { BlogPost } from "@/lib/store";

function VideoEmbed({ url, title }: { url: string; title: string }) {
  const clean = url.trim();
  if (clean.includes("facebook.com") || clean.includes("fb.watch")) {
    const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(clean)}&show_text=false&width=560`;
    return (
      <div className="aspect-video w-full bg-black overflow-hidden rounded-xl">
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
        <div className="aspect-video w-full bg-black overflow-hidden rounded-xl">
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
  return <video src={clean} controls className="w-full aspect-video bg-black object-cover rounded-xl" />;
}

export default function BlogPage() {
  const { lang, t } = useLang();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; title: string } | null>(null);

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => r.json())
      .then((d) => setPosts(d.posts || []));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox) setLightbox(null);
        else if (selectedPost) setSelectedPost(null);
      }
      if (lightbox && e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      }
      if (lightbox && e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, selectedPost]);

  const openPostGallery = (post: BlogPost, startUrl: string) => {
    const all = Array.from(new Set([post.image, ...(post.gallery || [])].filter(Boolean)));
    const idx = Math.max(0, all.indexOf(startUrl));
    setLightbox({
      images: all,
      index: idx,
      title: lang === "fr" ? post.titleFr : post.titleEn,
    });
  };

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

      {/* Tuiles compactes (résumé de l'article, clic pour lire en entier) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => {
          const title = lang === "fr" ? post.titleFr : post.titleEn;
          const excerpt = lang === "fr" ? post.excerptFr : post.excerptEn;
          const allImgs = Array.from(new Set([post.image, ...(post.gallery || [])].filter(Boolean)));
          return (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
            >
              <div className="relative h-44 bg-stone-100 overflow-hidden">
                <img
                  src={post.image}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {allImgs.length > 1 && (
                  <span className="absolute bottom-2.5 right-2.5 bg-black/75 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    📷 {allImgs.length}
                  </span>
                )}
                {post.videoUrl && (
                  <span className="absolute bottom-2.5 left-2.5 bg-onesuch-navy/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    ▶ Vidéo
                  </span>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-stone-500">
                    <span>{post.publishedAt}</span>
                    {post.sentAsNewsletter && (
                      <span className="bg-amber-100 text-onesuch-navy font-bold px-2 py-0.5 rounded-full">
                        Newsletter
                      </span>
                    )}
                  </div>
                  <h2 className="text-base font-bold text-onesuch-navy leading-snug line-clamp-2 group-hover:underline">
                    {title}
                  </h2>
                  <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">{excerpt}</p>
                </div>

                <span className="text-xs font-bold text-onesuch-navy pt-1">
                  {lang === "fr" ? "Lire l'article →" : "Read article →"}
                </span>
              </div>
            </article>
          );
        })}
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
            onClick={() => {
              fetch("/api/analytics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type: "social", network: "facebook" }),
                keepalive: true,
              }).catch(() => {});
            }}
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

      {/* Modal Article Complet au clic sur la tuile */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <article
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs text-stone-500">{selectedPost.publishedAt}</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-onesuch-navy mt-1">
                  {lang === "fr" ? selectedPost.titleFr : selectedPost.titleEn}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 font-bold shrink-0"
                aria-label="Fermer l'article"
              >
                ✕
              </button>
            </div>

            {selectedPost.videoUrl ? (
              <VideoEmbed
                url={selectedPost.videoUrl}
                title={lang === "fr" ? selectedPost.titleFr : selectedPost.titleEn}
              />
            ) : (
              <button
                type="button"
                onClick={() => openPostGallery(selectedPost, selectedPost.image)}
                className="w-full overflow-hidden rounded-xl border border-stone-200 group relative block"
              >
                <img
                  src={selectedPost.image}
                  alt={lang === "fr" ? selectedPost.titleFr : selectedPost.titleEn}
                  className="w-full max-h-[420px] object-cover group-hover:scale-[1.02] transition-transform duration-500 cursor-zoom-in"
                />
                <span className="absolute bottom-3 right-3 bg-black/75 text-white text-xs font-bold px-3 py-1 rounded-full">
                  🔍 Agrandir en galerie
                </span>
              </button>
            )}

            <p className="text-sm sm:text-base text-stone-700 leading-relaxed whitespace-pre-line">
              {lang === "fr" ? selectedPost.contentFr : selectedPost.contentEn}
            </p>

            {selectedPost.gallery && selectedPost.gallery.length > 1 && (
              <div className="pt-2 border-t border-stone-200 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Photos de l&apos;article (cliquez pour agrandir)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {selectedPost.gallery.slice(1).map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => openPostGallery(selectedPost, img)}
                      className="overflow-hidden rounded-lg border border-stone-200 group"
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-24 object-cover group-hover:scale-105 transition-transform cursor-zoom-in"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      )}

      {/* Lightbox Galerie Photo */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="w-full max-w-4xl flex items-center justify-between text-white mb-3" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm font-semibold truncate pr-4">
              {lightbox.title} · <span className="text-stone-300">{lightbox.index + 1} / {lightbox.images.length}</span>
            </p>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 text-white font-bold flex items-center justify-center"
              aria-label="Fermer la galerie"
            >
              ✕
            </button>
          </div>

          <div className="relative w-full max-w-4xl flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {lightbox.images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index - 1 + lightbox.images.length) % lightbox.images.length,
                  })
                }
                className="absolute left-2 sm:left-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white text-xl font-bold flex items-center justify-center"
                aria-label="Photo précédente"
              >
                ‹
              </button>
            )}

            <img
              src={lightbox.images[lightbox.index]}
              alt={`${lightbox.title} ${lightbox.index + 1}`}
              className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />

            {lightbox.images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index + 1) % lightbox.images.length,
                  })
                }
                className="absolute right-2 sm:right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white text-xl font-bold flex items-center justify-center"
                aria-label="Photo suivante"
              >
                ›
              </button>
            )}
          </div>

          {lightbox.images.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto max-w-full pb-1" onClick={(e) => e.stopPropagation()}>
              {lightbox.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightbox({ ...lightbox, index: i })}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                    i === lightbox.index ? "border-onesuch-gold scale-105" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
