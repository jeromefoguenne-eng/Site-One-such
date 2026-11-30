import React from "react";
import { BrandLookbookView } from "@/components/BrandLookbookView";

export default function StromLookbookPage() {
  return (
    <BrandLookbookView
      config={{
        brandName: "STRØM",
        kickerFr: "Lookbook Vêtements · STRØM Antwerp",
        kickerEn: "Apparel Lookbook · STRØM Antwerp",
        titleFr: "STRØM — L'Essentiel Graphique",
        titleEn: "STRØM — Graphic Essentials",
        subtitleFr:
          "100 % coton biologique certifié GOTS, coupes relaxed-fit et sérigraphies anversoises à découvrir sans prix avant votre essayage à Liège.",
        subtitleEn:
          "100% GOTS-certified organic cotton, relaxed fits and Antwerp screenprints in a price-free editorial showcase.",
        storyTitleFr: "Coton bio 220 GSM & sérigraphies signature",
        storyTitleEn: "220 GSM Organic Cotton & Signature Prints",
        storyBodyFr:
          "Dessinée à Anvers, la maison STRØM réinvente le t-shirt et le sweater du quotidien avec des matières épaisses, durables et des clins d'œil graphiques assumés.",
        storyBodyEn:
          "Designed in Antwerp, STRØM reimagines everyday t-shirts and sweaters with heavyweight organic fabrics and playful graphic signatures.",
        styleTipFr:
          "Portez nos sweaters backprint une taille au-dessus pour un tombé structuré, ou associez les t-shirts écrus à un pantalon fluide Mon Col d'Anvers.",
        styleTipEn:
          "Wear our backprint sweaters one size up for a relaxed drape, or pair raw-ecru tees with fluid Mon Col d'Anvers trousers.",
        bannerKicker: "STRØM × One Such Liège",
        bannerTitleFr: "Du coton épais à ressentir en main",
        bannerTitleEn: "Heavyweight Cotton You Can Feel",
        bannerBodyFr:
          "Venez comparer les grammages, les coupes crop ou relaxed et découvrir nos pièces exclusives sous la verrière du Passage Lemonnier 36.",
        bannerBodyEn:
          "Visit Passage Lemonnier 36 to compare fabric weights, crop or relaxed cuts and discover exclusive in-store drops.",
        otherBrandHref: "/lookbook/mon-col-danvers",
        otherBrandLabelFr: "Découvrir le Lookbook Mon Col d'Anvers →",
        otherBrandLabelEn: "Explore Mon Col d'Anvers Lookbook →",
        notes: [
          {
            kicker: "Coton Biologique GOTS",
            title: "Une tenue irréprochable lavage après lavage",
            body: "Les t-shirts 220 GSM et pulls STRØM conservent leur structure et leur douceur saison après saison.",
          },
          {
            kicker: "Capsules Graphiques",
            title: "Backprints & détails brodés",
            body: "Cappuccino, Lobster, Margarita, Limonata ou Belgium : chaque visuel raconte une histoire estivale ou urbaine.",
          },
          {
            kicker: "En Boutique à Liège",
            title: "Essayage & séries limitées",
            body: "Certaines tailles ou couleurs exclusives sont réservées à notre portant physique au Passage Lemonnier 36.",
          },
        ],
      }}
    />
  );
}
