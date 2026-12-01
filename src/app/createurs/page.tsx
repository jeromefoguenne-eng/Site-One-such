"use client";

import Link from "next/link";
import { useLang } from "@/context/LangContext";

const CREATORS_LIST = [
  {
    name: "GOEGEZEGD",
    shopBrand: "all",
    image: "/wp-content/uploads/2025/09/imgi_3_gg006-min-768x402.png",
    desc: "Chaussettes et accessoires belges pleins d'humour et de caractère.",
  },
  {
    name: "Jessy Poppy",
    shopBrand: "all",
    image: "/wp-content/uploads/2025/06/124614109_1270219626644593_5149134428204720836_n-768x768.jpg",
    desc: "Créations graphiques et accessoires colorés fabriqués avec passion.",
  },
  {
    name: "Kim Jacob Jewelry Design",
    shopBrand: "all",
    image: "/wp-content/uploads/2025/06/168819243_837274717220890_7227658964573298846_n-768x768.jpg",
    desc: "Minimalisme inspiré, élégance essentielle.",
  },
  {
    name: "L GALLERY",
    shopBrand: "all",
    image: "/wp-content/uploads/2025/06/482011621_620652764027860_7288515873720789130_n-768x768.jpg",
    desc: "Bijoux délicats et chaînes rebelles.",
  },
  {
    name: "Jour Férié",
    shopBrand: "Jour Férié",
    image: "/wp-content/uploads/2026/06/464743985_18043379441289800_5525292001565272193_n-768x878.jpg",
    desc: "Puzzles illustrés et papeterie poétique fabriqués en Europe.",
  },
  {
    name: "Leather Be",
    shopBrand: "all",
    image: "/wp-content/uploads/2022/09/271186118_7375993952426533_3266664536035691948_n-768x768.jpg",
    desc: "Maroquinerie belge en cuir véritable travaillée artisanalement.",
  },
  {
    name: "Maison Kaori",
    shopBrand: "Maison Kaori",
    image: "/wp-content/uploads/2025/06/470207878_122177707130109433_2846378504925639386_n-768x768.jpg",
    desc: "Univers olfactif, bougies et objets de bien-être.",
  },
  {
    name: "Mon Col Anvers",
    shopBrand: "Mon Col d'Anvers",
    image: "/wp-content/uploads/2020/02/181194633_1415825765423196_5432942199233590219_n-768x947.jpg",
    desc: "Mailles douces, pulls et pièces intemporelles dessinées à Anvers.",
  },
  {
    name: "Monty's Accessories",
    shopBrand: "Monty's Accessories",
    image: "/wp-content/uploads/2021/05/78266105_156829888999178_5899054116956536832_n-768x768.jpg",
    desc: "Chaussettes originales et accessoires du quotidien.",
  },
  {
    name: "NUOCEANS",
    shopBrand: "Nuoceans",
    image: "/wp-content/uploads/2025/08/imgi_3_Image_1_Mobile-min-768x531.png",
    desc: "Transformer les déchets marins en opportunités pour changer le monde.",
  },
  {
    name: "Payette Ta Vie",
    shopBrand: "all",
    image: "/wp-content/uploads/2025/06/468575130_17951062646891287_4801795321759714366_n-768x960.jpg",
    desc: "Accessoires joyeux et pailletés faits main.",
  },
  {
    name: "STRØM",
    shopBrand: "STRØM",
    image: "/wp-content/uploads/2025/05/470496266_1146406870826771_7322555704492809080_n-768x948.jpg",
    desc: "Le vêtement belge qui va à l’essentiel — coton biologique 220 GSM.",
  },
  {
    name: "TELLMEE",
    shopBrand: "Tellmee",
    image: "/wp-content/uploads/2023/07/photo_-_1422_copie_720x.webp",
    desc: "Bijoux dorés à l'or fin inspirés par les voyages et l'architecture.",
  },
  {
    name: "Terrae",
    shopBrand: "all",
    image: "/wp-content/uploads/2021/11/Victoria-Fondratrice-de-Terrae-bougies-artisanales-et-rechargeables-768x1024.jpg",
    desc: "Bougies artisanales et rechargeables coulées en Belgique.",
  },
  {
    name: "Tiroir de Lou",
    shopBrand: "Tiroir De Lou",
    image: "/wp-content/uploads/2025/06/481161769_1106755758157414_3868566542648419755_n-768x960.jpg",
    desc: "Bijoux fins, poétiques et intemporels.",
  },
  {
    name: "Zusti Bijoux",
    shopBrand: "Zusti Bijoux",
    image: "/wp-content/uploads/2023/07/DSC_8144-768x509.jpg",
    desc: "Créations de bijoux artisanaux colorés et lumineux.",
  },
  {
    name: "Formy",
    shopBrand: "Formy",
    image: "/wp-content/uploads/2025/04/FOR_Gamme-entiere-2023_800x985px-768x946.jpg",
    desc: "La cosmétique belge naturelle, saine et engagée.",
  },
];

export default function CreateursPage() {
  const { lang } = useLang();

  return (
    <div className="bg-[#FAF9F6] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <header className="text-center max-w-2xl mx-auto space-y-3 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-onesuch-gold">
            Your style, Your identity
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-onesuch-navy">
            {lang === "fr" ? "Nos créateurs" : "Our Creators"}
          </h1>
          <p className="text-stone-600 text-sm sm:text-base">
            {lang === "fr"
              ? "Découvrez les marques et créateurs belges sélectionnés par One Such, disponibles en ligne et au Passage Lemonnier 36 à Liège."
              : "Explore the Belgian brands and designers curated by One Such, available online and at Passage Lemonnier 36 in Liège."}
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CREATORS_LIST.map((c) => {
            const href =
              c.shopBrand === "all"
                ? "/boutique"
                : `/boutique?creator=${encodeURIComponent(c.shopBrand)}`;
            return (
              <article
                key={c.name}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all group"
              >
                <Link href={href} className="aspect-[4/3] bg-stone-100 overflow-hidden block">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <Link href={href} className="hover:underline">
                      <h2 className="text-xl font-bold text-onesuch-navy">{c.name}</h2>
                    </Link>
                    <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">{c.desc}</p>
                  </div>
                  <Link
                    href={href}
                    className="inline-flex items-center self-start px-3.5 py-2 rounded-lg bg-onesuch-cream hover:bg-onesuch-gold text-xs font-bold uppercase tracking-wider text-onesuch-navy transition"
                  >
                    {lang === "fr" ? "Voir la sélection →" : "View selection →"}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
