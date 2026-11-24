"use client";

import React, { useMemo, useState } from "react";
import type { Order, OrderStatus } from "@/lib/ordersStore";

const STATUS_OPTIONS: OrderStatus[] = [
  "En attente",
  "En préparation",
  "Expédiée",
  "Prête au retrait",
  "Livrée",
  "Annulée",
];

const STATUS_BADGE: Record<OrderStatus, string> = {
  "En attente": "bg-amber-100 text-amber-900 border-amber-300",
  "En préparation": "bg-blue-100 text-blue-900 border-blue-300",
  Expédiée: "bg-indigo-100 text-indigo-900 border-indigo-300",
  "Prête au retrait": "bg-teal-100 text-teal-900 border-teal-300",
  Livrée: "bg-emerald-100 text-emerald-900 border-emerald-300",
  Annulée: "bg-rose-100 text-rose-900 border-rose-300",
};

const fmt = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authedPwd, setAuthedPwd] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadOrders = async (pwd: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        headers: { "x-admin-password": pwd },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Accès refusé.");
        setAuthedPwd(null);
        return;
      }
      setAuthedPwd(pwd);
      setOrders(data.orders || []);
      if (data.orders?.length && !selectedOrder) {
        setSelectedOrder(data.orders[0]);
      }
    } catch {
      setError("Impossible de charger les commandes.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loadOrders(password);
  };

  const handleStatusChange = async (id: string, status: OrderStatus) => {
    if (!authedPwd) return;
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": authedPwd,
      },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setOrders((prev) => prev.map((o) => (o.id === id ? data.order : o)));
      if (selectedOrder?.id === id) setSelectedOrder(data.order);
    }
  };

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (filterStatus !== "all" && o.status !== filterStatus) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${o.id} ${o.customer.firstName} ${o.customer.lastName} ${o.customer.email} ${o.customer.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, filterStatus, search]);

  const stats = useMemo(() => {
    const valid = orders.filter((o) => o.status !== "Annulée");
    const revenue = valid.reduce((s, o) => s + o.amount, 0);
    const pending = orders.filter((o) => o.status === "En attente" || o.status === "En préparation").length;
    const avg = valid.length ? revenue / valid.length : 0;
    return { revenue, count: orders.length, pending, avg };
  }, [orders]);

  if (!authedPwd) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <form onSubmit={handleLogin} className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">Espace Gestion</span>
            <h1 className="text-2xl font-extrabold text-onesuch-navy mt-1">Admin One Such</h1>
            <p className="text-sm text-stone-600 mt-1">
              Connectez-vous pour consulter et gérer les commandes clients.
            </p>
          </div>

          {error && (
            <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-lg">
              {error}
            </p>
          )}

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">Mot de passe Admin</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Par défaut en local : onesuch2026"
              className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm outline-none focus:border-onesuch-navy"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-onesuch-navy hover:bg-onesuch-navyDark text-white font-bold py-3 rounded-xl transition"
          >
            {loading ? "Connexion..." : "Accéder aux commandes"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-onesuch-navy">Gestion des Commandes</h1>
          <p className="text-sm text-stone-600">Suivi des commandes clients (e-shop &amp; retrait Passage Lemonnier 36)</p>
        </div>
        <button
          onClick={() => loadOrders(authedPwd)}
          className="px-4 py-2 rounded-lg border border-stone-300 bg-white text-sm font-semibold hover:bg-stone-50"
        >
          ↻ Actualiser
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">Chiffre d&apos;affaires</p>
          <p className="text-2xl font-extrabold text-onesuch-navy mt-1">{fmt(stats.revenue)}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">Total commandes</p>
          <p className="text-2xl font-extrabold text-onesuch-navy mt-1">{stats.count}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">À traiter</p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">Panier moyen</p>
          <p className="text-2xl font-extrabold text-onesuch-navy mt-1">{fmt(stats.avg)}</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterStatus("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              filterStatus === "all" ? "bg-onesuch-navy text-white" : "bg-onesuch-cream text-stone-700"
            }`}
          >
            Toutes ({orders.length})
          </button>
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                filterStatus === s ? "bg-onesuch-navy text-white" : "bg-onesuch-cream text-stone-700"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher client, ville, n°..."
          className="px-3 py-1.5 text-sm border border-stone-300 rounded-lg bg-onesuch-cream outline-none"
        />
      </div>

      {/* Tableau + Détail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-onesuch-cream border-b border-stone-200 text-xs uppercase text-stone-600">
                <tr>
                  <th className="py-3 px-4">Commande</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filtered.map((o) => (
                  <tr
                    key={o.id}
                    onClick={() => setSelectedOrder(o)}
                    className={`cursor-pointer hover:bg-stone-50 transition ${
                      selectedOrder?.id === o.id ? "bg-amber-50/60" : ""
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold text-onesuch-navy">
                      {o.id}
                      <div className="text-[11px] font-normal text-stone-500">
                        {new Date(o.createdAt).toLocaleDateString("fr-BE")}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-stone-900">
                        {o.customer.firstName} {o.customer.lastName}
                      </div>
                      <div className="text-xs text-stone-500">{o.customer.city}</div>
                    </td>
                    <td className="py-3.5 px-4 font-bold">{fmt(o.amount)}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full border ${STATUS_BADGE[o.status]}`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panneau Détail */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 space-y-5">
          {selectedOrder ? (
            <>
              <div className="flex items-start justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-onesuch-navy">{selectedOrder.id}</h2>
                  <p className="text-xs text-stone-500">
                    {new Date(selectedOrder.createdAt).toLocaleString("fr-BE")} · {selectedOrder.paymentMethod.toUpperCase()}
                  </p>
                </div>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value as OrderStatus)}
                  className="text-xs font-bold border border-stone-300 rounded-lg px-2.5 py-1.5 bg-onesuch-cream"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-sm space-y-1">
                <p className="font-bold text-stone-800">Client &amp; Livraison</p>
                <p>{selectedOrder.customer.firstName} {selectedOrder.customer.lastName}</p>
                <p className="text-stone-600">{selectedOrder.customer.email}</p>
                <p className="text-stone-600">
                  {selectedOrder.customer.address}, {selectedOrder.customer.zip} {selectedOrder.customer.city}
                </p>
                <p className="text-xs font-semibold text-onesuch-navy pt-1">
                  Mode : {selectedOrder.shipping === "pickup" ? "Retrait Passage Lemonnier 36 (Gratuit)" : "Livraison Bpost"}
                </p>
              </div>

              <div className="border-t border-stone-200 pt-4 space-y-2">
                <p className="text-sm font-bold text-stone-800">Articles</p>
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>
                      {item.title} ({item.size}) × {item.qty}
                    </span>
                    <span className="font-semibold">{fmt(item.price * item.qty)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-base font-extrabold text-onesuch-navy pt-2 border-t border-stone-100">
                  <span>Total</span>
                  <span>{fmt(selectedOrder.amount)}</span>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-stone-500">Sélectionnez une commande pour voir ses détails.</p>
          )}
        </div>
      </div>
    </div>
  );
}
