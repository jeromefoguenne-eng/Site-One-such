import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

const CREATOR_BADGES = [
  { name: "Zusti Bijoux", img: "/wp-content/uploads/2025/08/1-min-2-100x100.png" },
  { name: "Leather Be", img: "/wp-content/uploads/2025/08/2-min-2-100x100.png" },
  { name: "Mon Col Anvers", img: "/wp-content/uploads/2025/08/3-min-2-100x100.png" },
  { name: "Tellmee", img: "/wp-content/uploads/2025/08/4-min-2-100x100.png" },
  { name: "STRØM", img: "/wp-content/uploads/2025/08/5-min-2-100x100.png" },
  { name: "Folies à Trois", img: "/wp-content/uploads/2025/08/6-min-2-100x100.png" },
  { name: "Nuoceans", img: "/wp-content/uploads/2025/08/7-min-2-100x100.png" },
  { name: "Tiroir De Lou", img: "/wp-content/uploads/2025/08/8-min-2-100x100.png" },
  { name: "Maison Kaori", img: "/wp-content/uploads/2025/08/9-min-2-100x100.png" },
];

export default function HomePage() {
  const featured = PRODUCTS.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section id="boutique-liege" className="bg-white border-b border-stone-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5 animate-fade-up">
            <span className="inline-flex items-center gap-2 bg-amber-100 text-onesuch-navy text-xs font-bold px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-onesuch-gold animate-pulse" />
              Passage Lemonnier 36 · Liège
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-onesuch-navy leading-tight">
              Concept Store Belge — Artisanat &amp; Originalité
            </h1>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              Découvrez notre sélection de créateurs belges : mode, bijoux, accessoires et idées cadeaux
              uniques. Commandez en ligne ou profitez du retrait gratuit dans notre boutique liégeoise.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/boutique"
                className="bg-onesuch-navy hover:bg-onesuch-navyDark hover:shadow-lg active:scale-95 text-white font-semibold px-6 py-3 rounded-lg transition-all"
              >
                Découvrir l&apos;E-shop
              </Link>
              <Link
                href="/#createurs"
                className="border border-stone-300 bg-onesuch-cream hover:bg-stone-100 active:scale-95 text-stone-800 font-semibold px-6 py-3 rounded-lg transition-all"
              >
                Découvrez nos créateurs
              </Link>
            </div>
          </div>

          <div className="relative animate-fade-up-delay">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200 group">
              <img
                src="/wp-content/uploads/2025/05/Onesuch_val15-1024x682.jpg"
                alt="Intérieur du concept store One Such au Passage Lemonnier à Liège"
                className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur border border-stone-200 shadow-lg rounded-xl px-4 py-2.5 absolute -bottom-4 left-6 animate-float-slow">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-onesuch-navy">
                Click &amp; Collect gratuit à Liège
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau Créateurs */}
      <section id="createurs" className="bg-onesuch-cream py-10 border-b border-stone-200">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-onesuch-navy text-center mb-6">
            Nos créateurs belges à l&apos;honneur
          </h2>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {CREATOR_BADGES.map((c) => (
              <Link
                key={c.name}
                href={`/boutique?creator=${encodeURIComponent(c.name)}`}
                className="flex flex-col items-center gap-2 group w-20 sm:w-24 hover:-translate-y-1 transition-transform duration-200"
              >
                <img
                  src={c.img}
                  alt={c.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white shadow group-hover:border-onesuch-gold group-hover:shadow-md transition-all"
                />
                <span className="text-xs font-semibold text-stone-700 text-center group-hover:text-onesuch-navy">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Sélection Boutique */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-onesuch-navy">Sélection du moment</h2>
              <p className="text-sm text-stone-600 mt-1">
                {PRODUCTS.length} créations disponibles en ligne et au Passage Lemonnier.
              </p>
            </div>
            <Link href="/boutique" className="text-sm font-bold text-onesuch-navy hover:translate-x-1 transition-transform inline-block">
              Voir toute la boutique →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Avis Clients */}
      <section id="apropos" className="bg-white border-y border-stone-200 py-12">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-onesuch-navy text-center mb-8">
            C&apos;est nos clients qui le disent
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                author: "Camille D.",
                text: "Superbe concept store au cœur de Liège ! Accueil chaleureux et de magnifiques créateurs belges.",
              },
              {
                author: "Thomas L.",
                text: "J’ai commandé en ligne et récupéré mon colis le lendemain au Passage Lemonnier. Top service.",
              },
              {
                author: "Sophie M.",
                text: "Idéal pour trouver des cadeaux originaux et locaux. Bijoux et vêtements de très belle qualité.",
              },
            ].map((rev) => (
              <div
                key={rev.author}
                className="p-6 rounded-xl bg-onesuch-cream border border-stone-200 hover:border-onesuch-gold hover:shadow-sm transition-all"
              >
                <div className="text-onesuch-gold text-sm mb-2">★★★★★</div>
                <p className="text-sm text-stone-700 leading-relaxed mb-3">&laquo; {rev.text} &raquo;</p>
                <span className="text-xs font-bold text-onesuch-navy">{rev.author} · Avis Google</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
