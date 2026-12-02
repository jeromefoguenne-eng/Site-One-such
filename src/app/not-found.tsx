import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
      <h1 className="text-3xl font-extrabold text-onesuch-navy">Page introuvable</h1>
      <p className="text-sm text-stone-600">
        Cette page n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="inline-block bg-onesuch-navy text-white text-sm font-bold px-5 py-2.5 rounded-lg"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
