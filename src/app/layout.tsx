import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { LangProvider } from "@/context/LangContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { Chatbot } from "@/components/Chatbot";
import { VisitTracker } from "@/components/VisitTracker";

export const metadata: Metadata = {
  title: "One Such — Création belge, Originalité, Good vibes",
  description:
    "Concept Store Belge au Passage Lemonnier 36 à Liège. Bijoux en ligne, lookbook mode en boutique et créateurs belges.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col antialiased overflow-x-hidden">
        <LangProvider>
          <CartProvider>
            <WishlistProvider>
              <SiteHeader />
              <VisitTracker />
              <main className="flex-1">{children}</main>
              <SiteFooter />
              <CartDrawer />
              <Chatbot />
            </WishlistProvider>
          </CartProvider>
        </LangProvider>
      </body>
    </html>
  );
}
