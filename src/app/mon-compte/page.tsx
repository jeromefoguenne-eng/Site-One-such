"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useLang as useAppLang } from "@/context/LangContext";
import type { Member } from "@/lib/store";
import type { Order } from "@/lib/ordersStore";

const fmt = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

export default function MonComptePage() {
  const { lang } = useAppLang();
  const { addItem } = useCart();

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [member, setMember] = useState<Member | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loginWithEmail = async (targetEmail: string, fName?: string, lName?: string) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, firstName: fName, lastName: lName }),
      });
      const data = await res.json();
      if (res.ok && data.member) {
        setMember(data.member);
        setOrders(data.orders || []);
        localStorage.setItem("onesuch_member_email", data.member.email);
      } else {
        setErrorMsg(data.error || "Impossible de créer ou d'ouvrir le compte.");
      }
    } catch {
      setErrorMsg("Erreur réseau lors de la création du compte.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("onesuch_member_email");
    if (saved) loginWithEmail(saved);
  }, []);

  const logout = () => {
    localStorage.removeItem("onesuch_member_email");
    setMember(null);
    setOrders([]);
  };

  if (!member) {
    return (
      <div className="max-w-lg mx-auto px-4 py-14">
        <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">
              {lang === "fr" ? "Espace Membres" : "Members Area"}
            </span>
            <h1 className="text-2xl font-extrabold text-onesuch-navy mt-1">
              {lang === "fr" ? "Connexion / Création de compte" : "Sign In / Create Account"}
            </h1>
            <p className="text-sm text-stone-600 mt-1">
              {lang === "fr"
                ? "Consultez votre historique de commandes et recommandez en 1 clic."
                : "View your order history and reorder in 1 click."}
            </p>
          </div>

          {errorMsg && (
            <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-lg">
              {errorMsg}
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              loginWithEmail(email, firstName, lastName);
            }}
            className="space-y-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Adresse e-mail *"
              className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Prénom (si nouveau)"
                className="px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm"
              />
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Nom (si nouveau)"
                className="px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-onesuch-navy hover:bg-onesuch-navyDark text-white font-bold py-3 rounded-xl text-sm transition"
            >
              {loading ? "..." : lang === "fr" ? "Accéder à mon compte" : "Access my account"}
            </button>
          </form>

          <div className="pt-4 border-t border-stone-200 text-xs text-stone-500 space-y-2">
            <p className="font-semibold">Comptes démo avec commandes :</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => loginWithEmail("camille.dupont@example.be")}
                className="px-3 py-1.5 rounded-lg bg-onesuch-cream border border-stone-300 font-semibold text-onesuch-navy"
              >
                camille.dupont@example.be
              </button>
              <button
                type="button"
                onClick={() => loginWithEmail("thomas.laurent@example.be")}
                className="px-3 py-1.5 rounded-lg bg-onesuch-cream border border-stone-300 font-semibold text-onesuch-navy"
              >
                thomas.laurent@example.be
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-onesuch-navy">
            {lang === "fr" ? `Bonjour, ${member.firstName}` : `Hello, ${member.firstName}`}
          </h1>
          <p className="text-sm text-stone-600">{member.email} · {member.city}</p>
        </div>
        <button
          onClick={logout}
          className="px-4 py-2 rounded-lg border border-stone-300 bg-white text-xs font-bold text-stone-700 hover:bg-stone-50"
        >
          {lang === "fr" ? "Se déconnecter" : "Sign out"}
        </button>
      </div>

      <div>
        <h2 className="text-xl font-bold text-onesuch-navy mb-4">
          {lang === "fr" ? `Vos commandes (${orders.length})` : `Your Orders (${orders.length})`}
        </h2>

        {orders.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-xl p-8 text-center space-y-3">
            <p className="text-stone-600 text-sm">
              {lang === "fr" ? "Aucune commande enregistrée pour cet e-mail." : "No orders found for this email."}
            </p>
            <Link href="/boutique" className="inline-block bg-onesuch-navy text-white text-sm font-semibold px-5 py-2.5 rounded-lg">
              {lang === "fr" ? "Découvrir l'E-shop" : "Explore E-shop"}
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div key={order.id} className="bg-white border border-stone-300 rounded-xl overflow-hidden shadow-sm">
                {/* En-tête style Amazon */}
                <div className="bg-stone-100 border-b border-stone-200 px-5 py-3 flex flex-wrap justify-between gap-4 text-xs text-stone-600">
                  <div className="flex flex-wrap gap-6">
                    <div>
                      <span className="uppercase block text-[10px] font-bold">Date</span>
                      <strong className="text-stone-900">
                        {new Date(order.createdAt).toLocaleDateString("fr-BE")}
                      </strong>
                    </div>
                    <div>
                      <span className="uppercase block text-[10px] font-bold">Total</span>
                      <strong className="text-stone-900">{fmt(order.amount)}</strong>
                    </div>
                    <div>
                      <span className="uppercase block text-[10px] font-bold">Livraison</span>
                      <strong className="text-stone-900">
                        {order.shipping === "pickup" ? "Retrait Liège" : "Bpost"}
                      </strong>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="uppercase block text-[10px] font-bold">N° {order.id}</span>
                    <span className="inline-block mt-0.5 font-bold text-onesuch-navy">{order.status}</span>
                  </div>
                </div>

                {/* Articles */}
                <div className="p-5 divide-y divide-stone-100">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <Link href={`/produit/${item.slug}`} className="font-bold text-onesuch-navy hover:underline">
                          {item.title}
                        </Link>
                        <p className="text-xs text-stone-500">
                          {item.brand} · Taille : {item.size} · Qté : {item.qty} · {fmt(item.price)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              slug: item.slug,
                              title: item.title,
                              brand: item.brand,
                              size: item.size,
                              price: item.price,
                              image: "/wp-content/uploads/2025/03/cropped-One_Such_Logo_couleursBL.png",
                            })
                          }
                          className="bg-onesuch-gold text-stone-900 font-bold text-xs px-3.5 py-2 rounded-lg"
                        >
                          {lang === "fr" ? "Acheter à nouveau" : "Buy again"}
                        </button>
                        <Link
                          href={`/produit/${item.slug}`}
                          className="border border-stone-300 text-stone-700 font-semibold text-xs px-3.5 py-2 rounded-lg"
                        >
                          {lang === "fr" ? "Voir l'article" : "View item"}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
