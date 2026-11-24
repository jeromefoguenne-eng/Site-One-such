import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-onesuch-navyDark text-stone-200 pt-12 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">One Such — Concept Store</h3>
          <p className="text-sm text-stone-300 leading-relaxed max-w-sm">
            Concept Store Belge au cœur de Liège. Mode, bijoux, accessoires et idées cadeaux de créateurs belges.
          </p>
          <p className="text-sm text-onesuch-gold font-medium mt-3">
            Passage Lemonnier 36, 4000 Liège
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">One Such</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/boutique" className="hover:text-onesuch-gold transition">E-shop</Link></li>
            <li><Link href="/#createurs" className="hover:text-onesuch-gold transition">Créateurs</Link></li>
            <li><Link href="/#boutique-liege" className="hover:text-onesuch-gold transition">Notre boutique à Liège</Link></li>
            <li><Link href="/#apropos" className="hover:text-onesuch-gold transition">À propos</Link></li>
            <li><Link href="/admin" className="text-onesuch-gold/90 hover:text-onesuch-gold transition font-medium">Espace Admin (Commandes)</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Informations</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/panier" className="hover:text-onesuch-gold transition">Livraison (Bpost &amp; Retrait gratuit)</Link></li>
            <li><Link href="/commande" className="hover:text-onesuch-gold transition">Paiement sécurisé (Mollie / Bancontact)</Link></li>
            <li><Link href="/boutique" className="hover:text-onesuch-gold transition">Retours &amp; échanges (14 jours)</Link></li>
            <li><Link href="/#infos-legales" className="hover:text-onesuch-gold transition">Conditions générales de vente</Link></li>
            <li><Link href="/#infos-legales" className="hover:text-onesuch-gold transition">Politique de confidentialité</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-stone-400">
        <span>© 2020-2026 One Such. Tous droits réservés.</span>
        <span>Bancontact · Belfius · KBC/CBC · Visa / Mastercard</span>
      </div>
    </footer>
  );
}
