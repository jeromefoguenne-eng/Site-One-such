import React from "react";
import { BrandLookbookView } from "@/components/BrandLookbookView";

export default function MonColDanversLookbookPage() {
  return (
    <BrandLookbookView
      config={{
        brandName: "Mon Col d'Anvers",
        kickerFr: "Lookbook Vêtements · Mon Col d'Anvers",
        kickerEn: "Apparel Lookbook · Mon Col d'Anvers",
        titleFr: "Mon Col d'Anvers — Mailles & Coupes",
        titleEn: "Mon Col d'Anvers — Knits & Tailoring",
        subtitleFr:
          "Pulls doux, pantalons Clio et coupes Han aux teintes franches : une galerie éditoriale sans prix à venir essayer en boutique à Liège.",
        subtitleEn:
          "Soft knits, Clio trousers and Han silhouettes in expressive shades — a price-free editorial gallery.",
        storyTitleFr: "L'élégance anversoise entre maille et tailleur",
        storyTitleEn: "Antwerp Elegance Between Knit & Tailoring",
        storyBodyFr:
          "Mon Col d'Anvers imagine un vestiaire féminin contemporain où les pantalons structurés (Twill Grey, Biking Red, Arctic Ice, Gold) dialoguent avec des pulls enveloppants.",
        storyBodyEn:
          "Mon Col d'Anvers crafts a contemporary wardrobe pairing tailored trousers (Twill Grey, Biking Red, Arctic Ice, Gold) with enveloping knitwear.",
        styleTipFr:
          "Osez le pantalon Clio ou Han en Biking Red ou Bright Blue avec le pull Pia noir pour une silhouette graphique immédiate.",
        styleTipEn:
          "Pair Clio or Han trousers in Biking Red or Bright Blue with the black Pia knit for an effortless statement silhouette.",
        bannerKicker: "Mon Col d'Anvers × One Such",
        bannerTitleFr: "Couleurs franches & tombés fluides en boutique",
        bannerTitleEn: "Bold Shades & Fluid Drapes In-Store",
        bannerBodyFr:
          "Venez essayer les différentes coupes Clio et Han sous la verrière du Passage Lemonnier 36 et trouvez la teinte qui illumine votre vestiaire.",
        bannerBodyEn:
          "Visit Passage Lemonnier 36 to try Clio and Han cuts in person and find the shade that elevates your wardrobe.",
        otherBrandHref: "/lookbook/strom",
        otherBrandLabelFr: "Découvrir le Lookbook STRØM →",
        otherBrandLabelEn: "Explore STRØM Lookbook →",
        notes: [
          {
            kicker: "Coupe & Architecture",
            title: "Pantalons Clio & Han",
            body: "Des tailles hautes flatteuses et des longueurs étudiées pour allonger la silhouette du matin au soir.",
          },
          {
            kicker: "Palette Expressive",
            title: "Du Twill Grey au Biking Red",
            body: "Des neutres intemporels aux couleurs franches qui réveillent les journées d'automne et d'hiver.",
          },
          {
            kicker: "Conseil en Magasin",
            title: "Trouver votre taille exacte",
            body: "Notre équipe vous accueille au Passage Lemonnier 36 pour vous guider sur les coupes et associer vos pièces.",
          },
        ],
      }}
    />
  );
}
