"use client";

import React, { useMemo, useState } from "react";
import type { Order, OrderStatus, PaymentStatus } from "@/lib/ordersStore";
import { CATEGORIES, type Product } from "@/data/products";
import type { BlogPost, Member } from "@/lib/store";
import type { ChatbotConfig, ChatbotRule } from "@/lib/chatbotStore";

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

type AdminTab = "orders" | "products" | "blog" | "members" | "stats" | "chatbot";

interface MemberWithStats extends Member {
  ordersCount: number;
  totalSpent: number;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authedPwd, setAuthedPwd] = useState<string | null>(null);
  const [tab, setTab] = useState<AdminTab>("stats");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Orders
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [search, setSearch] = useState("");

  // Products & URL Importer
  const [products, setProducts] = useState<Product[]>([]);
  const [importUrl, setImportUrl] = useState("");
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [prodDraft, setProdDraft] = useState({
    title: "",
    brand: "STRØM",
    category: "Vêtements",
    price: "49.00",
    image: "",
    description: "",
  });

  // Blog + Newsletter
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);
  const [postDraft, setPostDraft] = useState({
    titleFr: "",
    titleEn: "",
    excerptFr: "",
    contentFr: "",
    videoUrl: "",
    sentAsNewsletter: true,
  });

  // Members
  const [members, setMembers] = useState<MemberWithStats[]>([]);
  const [memberFilter, setMemberFilter] = useState<"all" | "newsletter" | "clients" | "both">("all");
  const [memberDraft, setMemberDraft] = useState({
    firstName: "",
    lastName: "",
    email: "",
    city: "Liège",
    newsletter: true,
  });
  const [memberMsg, setMemberMsg] = useState<string | null>(null);

  // Analytics
  const [analytics, setAnalytics] = useState<{
    totalVisits: number;
    todayVisits: number;
    dailyVisits: Record<string, number>;
    pageViews: Record<string, number>;
    socialClicks: Record<string, number>;
    persistenceBackend?: "redis" | "github" | "local";
  }>({
    totalVisits: 0,
    todayVisits: 0,
    dailyVisits: {},
    pageViews: {},
    socialClicks: { facebook: 0, instagram: 0 },
    persistenceBackend: "local",
  });

  // Chatbot IA
  const [chatbotConfig, setChatbotConfig] = useState<ChatbotConfig | null>(null);
  const [chatbotSaving, setChatbotSaving] = useState(false);
  const [chatbotMsg, setChatbotMsg] = useState<string | null>(null);

  const loadAll = async (pwd: string) => {
    setLoading(true);
    setError(null);
    try {
      const [ordRes, prodRes, blogRes, memRes, chatRes, anaRes] = await Promise.all([
        fetch("/api/orders", { headers: { "x-admin-password": pwd } }),
        fetch("/api/products"),
        fetch("/api/blog"),
        fetch("/api/members", { headers: { "x-admin-password": pwd } }),
        fetch("/api/chatbot-config"),
        fetch("/api/analytics", { headers: { "x-admin-password": pwd } }),
      ]);
      if (!ordRes.ok) {
        const d = await ordRes.json();
        setError(d.error || "Accès refusé.");
        setAuthedPwd(null);
        return;
      }
      const ordData = await ordRes.json();
      const prodData = await prodRes.json();
      const blogData = await blogRes.json();
      const memData = await memRes.json();
      const chatData = await chatRes.json();
      const anaData = anaRes.ok ? await anaRes.json() : null;

      setAuthedPwd(pwd);
      setOrders(ordData.orders || []);
      if (ordData.orders?.length && !selectedOrder) setSelectedOrder(ordData.orders[0]);
      setProducts(prodData.products || []);
      setPosts(blogData.posts || []);
      setMembers(memData.members || []);
      if (chatData.config) setChatbotConfig(chatData.config);
      if (anaData) {
        setAnalytics({
          totalVisits: anaData.totalVisits || 0,
          todayVisits: anaData.todayVisits || 0,
          dailyVisits: anaData.dailyVisits || {},
          pageViews: anaData.pageViews || {},
          socialClicks: anaData.socialClicks || { facebook: 0, instagram: 0 },
          persistenceBackend: anaData.persistenceBackend || "local",
        });
      }
    } catch {
      setError("Erreur de chargement.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveChatbot = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!authedPwd || !chatbotConfig) return;
    setChatbotSaving(true);
    setChatbotMsg(null);
    try {
      const res = await fetch("/api/chatbot-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
        body: JSON.stringify({ config: chatbotConfig }),
      });
      if (res.ok) {
        const d = await res.json();
        setChatbotConfig(d.config);
        setChatbotMsg("Configuration du Chatbot enregistrée !");
      } else {
        setChatbotMsg("Erreur lors de l'enregistrement.");
      }
    } finally {
      setChatbotSaving(false);
    }
  };

  const handleAddChatbotRule = () => {
    if (!chatbotConfig) return;
    const newRule: ChatbotRule = {
      id: `rule-${Date.now()}`,
      title: "Nouvelle règle",
      keywords: "exemple, mot-clé",
      responseFr: "Réponse personnalisée en français...",
      responseEn: "Custom response in English...",
      linkHref: "/notre-boutique",
      linkLabel: "Voir la boutique",
      active: true,
    };
    setChatbotConfig({
      ...chatbotConfig,
      customRules: [newRule, ...chatbotConfig.customRules],
    });
  };

  const handleUpdateChatbotRule = (id: string, patch: Partial<ChatbotRule>) => {
    if (!chatbotConfig) return;
    setChatbotConfig({
      ...chatbotConfig,
      customRules: chatbotConfig.customRules.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    });
  };

  const handleDeleteChatbotRule = (id: string) => {
    if (!chatbotConfig) return;
    setChatbotConfig({
      ...chatbotConfig,
      customRules: chatbotConfig.customRules.filter((r) => r.id !== id),
    });
  };

  const handleStatusChange = async (
    id: string,
    status: OrderStatus,
    paymentStatus?: PaymentStatus
  ) => {
    if (!authedPwd) return;
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
      body: JSON.stringify({ id, status, paymentStatus }),
    });
    if (res.ok) {
      const data = await res.json();
      setOrders((prev) => prev.map((o) => (o.id === id ? data.order : o)));
      if (selectedOrder?.id === id) setSelectedOrder(data.order);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!authedPwd) return;
    const res = await fetch("/api/orders", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      const next = orders.filter((o) => o.id !== id);
      setOrders(next);
      if (selectedOrder?.id === id) {
        setSelectedOrder(next[0] || null);
      }
    }
  };

  const handleImportUrl = async () => {
    if (!authedPwd || !importUrl.trim()) return;
    setImportMsg("Extraction de la fiche produit en cours...");
    const res = await fetch("/api/import-product", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
      body: JSON.stringify({ url: importUrl }),
    });
    const data = await res.json();
    if (!res.ok) {
      setImportMsg(data.error || "Erreur d'import.");
      return;
    }
    setProdDraft({
      title: data.draft.title,
      brand: data.draft.brand,
      category: data.draft.category,
      price: String(data.draft.price),
      image: data.draft.image,
      description: data.draft.description,
    });
    setImportMsg("Fiche générée dans l'univers One Such ! Vérifiez puis cliquez sur Publier.");
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authedPwd) return;
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
      body: JSON.stringify({ ...prodDraft, price: Number(prodDraft.price) }),
    });
    if (res.ok) {
      const d = await res.json();
      setProducts((prev) => [d.product, ...prev]);
      setProdDraft({ title: "", brand: "STRØM", category: "Vêtements", price: "49.00", image: "", description: "" });
      setImportUrl("");
      setImportMsg("Produit publié dans la boutique !");
    }
  };

  const handleDeleteProduct = async (slug: string) => {
    if (!authedPwd) return;
    const res = await fetch("/api/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
      body: JSON.stringify({ slug }),
    });
    if (res.ok) setProducts((prev) => prev.filter((p) => p.slug !== slug));
  };

  const handleDeletePost = async (id: string) => {
    if (!authedPwd) return;
    const res = await fetch("/api/blog", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
      body: JSON.stringify({ id }),
    });
    if (res.ok) setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authedPwd) return;
    const res = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
      body: JSON.stringify(postDraft),
    });
    if (res.ok) {
      const d = await res.json();
      setPosts((prev) => [d.post, ...prev]);
      setPostDraft({ titleFr: "", titleEn: "", excerptFr: "", contentFr: "", videoUrl: "", sentAsNewsletter: true });
    }
  };

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      if (memberFilter === "newsletter") return m.newsletter;
      if (memberFilter === "clients") return m.ordersCount > 0;
      if (memberFilter === "both") return m.newsletter && m.ordersCount > 0;
      return true;
    });
  }, [members, memberFilter]);

  const filteredOrders = useMemo(() => {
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
    const paidOrders = valid.filter((o) => o.paymentStatus === "Payé");
    const paidRevenue = paidOrders.reduce((s, o) => s + o.amount, 0);
    const pending = orders.filter((o) => o.status === "En attente" || o.status === "En préparation").length;
    return {
      revenue,
      paidRevenue,
      paidCount: paidOrders.length,
      unpaidCount: valid.length - paidOrders.length,
      count: orders.length,
      pending,
      membersCount: members.length,
    };
  }, [orders, members]);

  const productOrderStats = useMemo(() => {
    const map = new Map<
      string,
      { slug: string; title: string; brand: string; qty: number; revenue: number }
    >();
    for (const p of products) {
      map.set(p.slug, { slug: p.slug, title: p.title, brand: p.brand, qty: 0, revenue: 0 });
    }
    for (const o of orders) {
      if (o.status === "Annulée") continue;
      for (const it of o.items) {
        const existing = map.get(it.slug) || {
          slug: it.slug,
          title: it.title,
          brand: it.brand,
          qty: 0,
          revenue: 0,
        };
        existing.qty += it.qty;
        existing.revenue += it.price * it.qty;
        map.set(it.slug, existing);
      }
    }
    const all = Array.from(map.values());
    const mostOrdered = [...all].sort((a, b) => b.qty - a.qty || b.revenue - a.revenue).slice(0, 10);
    const leastOrdered = [...all].sort((a, b) => a.qty - b.qty || a.revenue - b.revenue).slice(0, 10);
    return { mostOrdered, leastOrdered };
  }, [orders, products]);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authedPwd || !memberDraft.email.trim()) return;
    setMemberMsg(null);
    const res = await fetch("/api/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(memberDraft),
    });
    if (res.ok) {
      setMemberMsg("Client ajouté avec succès !");
      setMemberDraft({ firstName: "", lastName: "", email: "", city: "Liège", newsletter: true });
      loadAll(authedPwd);
    } else {
      const d = await res.json().catch(() => ({}));
      setMemberMsg(d.error || "Erreur lors de l'ajout.");
    }
  };

  const handleDeleteMember = async (m: MemberWithStats) => {
    if (!authedPwd) return;
    const res = await fetch("/api/members", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", "x-admin-password": authedPwd },
      body: JSON.stringify({ id: m.id, email: m.email }),
    });
    if (res.ok) {
      setMembers((prev) => prev.filter((item) => item.id !== m.id && item.email.toLowerCase() !== m.email.toLowerCase()));
      setMemberMsg(`Client ${m.email} supprimé.`);
    }
  };

  if (!authedPwd) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadAll(password);
          }}
          className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm space-y-5"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-onesuch-gold">Back-office</span>
            <h1 className="text-2xl font-extrabold text-onesuch-navy mt-1">Admin One Such</h1>
            <p className="text-sm text-stone-600 mt-1">Commandes, Boutique, Blog/Newsletter &amp; Membres.</p>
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
              placeholder="Entrez votre mot de passe"
              className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-onesuch-navy hover:bg-onesuch-navyDark text-white font-bold py-3 rounded-xl transition"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-onesuch-navy">Tableau de bord Admin</h1>
          <p className="text-sm text-stone-600">Gestion complète One Such (Commandes, E-shop, Blog/Newsletter, Clients)</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-bold px-3 py-1.5 rounded-full border ${
              analytics.persistenceBackend === "local"
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : "bg-emerald-50 text-emerald-800 border-emerald-200"
            }`}
          >
            {analytics.persistenceBackend === "redis"
              ? "● Base Cloud active (Redis/KV)"
              : analytics.persistenceBackend === "github"
                ? "● Base Cloud active (GitHub)"
                : "○ Mode local (/tmp) — Ajoutez Upstash Redis ou GITHUB_TOKEN sur Vercel"}
          </span>
          <button
            onClick={() => loadAll(authedPwd)}
            className="px-4 py-2 rounded-lg border border-stone-300 bg-white text-sm font-semibold hover:bg-stone-50"
          >
            ↻ Actualiser
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">Visites du site</p>
          <p className="text-2xl font-extrabold text-onesuch-navy mt-1">{analytics.totalVisits}</p>
          <p className="text-[11px] text-stone-500 mt-0.5">Aujourd&apos;hui : {analytics.todayVisits}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">Clics réseaux</p>
          <p className="text-2xl font-extrabold text-onesuch-navy mt-1">
            {(analytics.socialClicks?.facebook || 0) + (analytics.socialClicks?.instagram || 0)}
          </p>
          <p className="text-[11px] text-stone-500 mt-0.5">
            FB {analytics.socialClicks?.facebook || 0} · IG {analytics.socialClicks?.instagram || 0}
          </p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">Chiffre d&apos;affaires</p>
          <p className="text-2xl font-extrabold text-onesuch-navy mt-1">{fmt(stats.revenue)}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">Commandes</p>
          <p className="text-2xl font-extrabold text-onesuch-navy mt-1">{stats.count}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">À traiter</p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-stone-500">Membres inscrits</p>
          <p className="text-2xl font-extrabold text-onesuch-navy mt-1">{stats.membersCount}</p>
        </div>
      </div>

      {/* Onglets */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3">
        {[
          { id: "stats", label: "📊 Statistiques" },
          { id: "orders", label: `Commandes (${orders.length})` },
          { id: "products", label: `Boutique & Import (${products.length})` },
          { id: "blog", label: `Blog & Newsletter (${posts.length})` },
          { id: "members", label: `Clients / Membres (${members.length})` },
          { id: "chatbot", label: "Chatbot IA" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as AdminTab)}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
              tab === t.id ? "bg-onesuch-navy text-white" : "bg-white border border-stone-200 text-stone-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ONGLET COMMANDES */}
      {tab === "orders" && (
        <div className="space-y-4">
          <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3 justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterStatus("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  filterStatus === "all" ? "bg-onesuch-navy text-white" : "bg-onesuch-cream text-stone-700"
                }`}
              >
                Toutes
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
              placeholder="Rechercher client, n°..."
              className="px-3 py-1.5 text-sm border border-stone-300 rounded-lg bg-onesuch-cream outline-none"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="bg-onesuch-cream border-b border-stone-200 text-xs uppercase text-stone-600">
                  <tr>
                    <th className="py-3 px-4">Commande</th>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Paiement</th>
                    <th className="py-3 px-4">Statut</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredOrders.map((o) => (
                    <tr
                      key={o.id}
                      onClick={() => setSelectedOrder(o)}
                      className={`cursor-pointer hover:bg-stone-50 ${selectedOrder?.id === o.id ? "bg-amber-50/60" : ""}`}
                    >
                      <td className="py-3 px-4 font-bold text-onesuch-navy">{o.id}</td>
                      <td className="py-3 px-4">{o.customer.firstName} {o.customer.lastName}</td>
                      <td className="py-3 px-4 font-bold">{fmt(o.amount)}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                            o.paymentStatus === "Payé"
                              ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                              : "bg-amber-100 text-amber-800 border-amber-300"
                          }`}
                        >
                          {o.paymentStatus === "Payé" ? "Payé" : "en attente de paiement"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full border ${STATUS_BADGE[o.status]}`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteOrder(o.id);
                          }}
                          className="text-xs font-bold text-rose-600 hover:text-rose-800 border border-rose-200 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 space-y-4">
              {selectedOrder ? (
                <>
                  <div className="flex justify-between items-start border-b border-stone-200 pb-3">
                    <div>
                      <h2 className="text-lg font-extrabold text-onesuch-navy">{selectedOrder.id}</h2>
                      <p className="text-xs text-stone-500">{selectedOrder.paymentMethod.toUpperCase()}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 items-end">
                      <select
                        value={selectedOrder.paymentStatus || "en attente de paiement"}
                        onChange={(e) =>
                          handleStatusChange(
                            selectedOrder.id,
                            selectedOrder.status,
                            e.target.value as PaymentStatus
                          )
                        }
                        className="text-xs font-bold border border-stone-300 rounded-lg px-2.5 py-1.5 bg-white"
                      >
                        <option value="en attente de paiement">en attente de paiement</option>
                        <option value="Payé">Payé</option>
                      </select>
                      <select
                        value={selectedOrder.status}
                        onChange={(e) =>
                          handleStatusChange(
                            selectedOrder.id,
                            e.target.value as OrderStatus,
                            selectedOrder.paymentStatus
                          )
                        }
                        className="text-xs font-bold border border-stone-300 rounded-lg px-2.5 py-1.5 bg-onesuch-cream"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="text-sm space-y-1">
                    <p className="font-bold">{selectedOrder.customer.firstName} {selectedOrder.customer.lastName}</p>
                    <p className="text-stone-600">{selectedOrder.customer.email}</p>
                    <p className="text-stone-600">{selectedOrder.customer.address}, {selectedOrder.customer.zip} {selectedOrder.customer.city}</p>
                  </div>
                  <div className="border-t border-stone-200 pt-3 space-y-1.5 text-sm">
                    {selectedOrder.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{it.title} ({it.size}) × {it.qty}</span>
                        <span className="font-semibold">{fmt(it.price * it.qty)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-stone-200 pt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleDeleteOrder(selectedOrder.id)}
                      className="text-xs font-bold text-rose-600 hover:text-rose-800 border border-rose-200 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition"
                    >
                      Supprimer cette commande
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-stone-500">Sélectionnez une commande.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ONGLET BOUTIQUE + IMPORTATEUR URL */}
      {tab === "products" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-onesuch-navy">Ajouter / Importer un article</h2>
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
              <p className="text-xs font-bold text-onesuch-navy">Import rapide depuis un site créateur</p>
              <div className="flex gap-2">
                <input
                  value={importUrl}
                  onChange={(e) => setImportUrl(e.target.value)}
                  placeholder="https://site-createur.be/produit..."
                  className="flex-1 text-xs px-3 py-2 border border-stone-300 rounded-lg bg-white"
                />
                <button
                  type="button"
                  onClick={handleImportUrl}
                  className="bg-onesuch-navy text-white text-xs font-bold px-3 py-2 rounded-lg"
                >
                  Importer
                </button>
              </div>
              {importMsg && <p className="text-xs text-stone-700">{importMsg}</p>}
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3 text-sm">
              <input
                required
                value={prodDraft.title}
                onChange={(e) => setProdDraft({ ...prodDraft, title: e.target.value })}
                placeholder="Nom du produit *"
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  value={prodDraft.brand}
                  onChange={(e) => setProdDraft({ ...prodDraft, brand: e.target.value })}
                  placeholder="Créateur *"
                  className="px-3 py-2 border border-stone-300 rounded-lg"
                />
                <select
                  value={prodDraft.category}
                  onChange={(e) => setProdDraft({ ...prodDraft, category: e.target.value })}
                  className="px-3 py-2 border border-stone-300 rounded-lg"
                >
                  {Array.from(new Set([...CATEGORIES, "Chaussettes", "Déco & Cadeaux"])).map(
                    (cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  step="0.01"
                  required
                  value={prodDraft.price}
                  onChange={(e) => setProdDraft({ ...prodDraft, price: e.target.value })}
                  placeholder="Prix €"
                  className="px-3 py-2 border border-stone-300 rounded-lg"
                />
                <input
                  value={prodDraft.image}
                  onChange={(e) => setProdDraft({ ...prodDraft, image: e.target.value })}
                  placeholder="URL image"
                  className="px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <textarea
                rows={3}
                value={prodDraft.description}
                onChange={(e) => setProdDraft({ ...prodDraft, description: e.target.value })}
                placeholder="Description univers One Such..."
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
              <button type="submit" className="w-full bg-onesuch-navy text-white font-bold py-2.5 rounded-lg">
                Publier dans la boutique
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 max-h-[600px] overflow-y-auto">
            {products.map((p) => (
              <div key={p.slug} className="flex items-center justify-between gap-3 border-b border-stone-100 pb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={p.image} alt={p.title} className="w-12 h-12 rounded-lg object-cover bg-stone-100 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate">{p.title}</p>
                    <p className="text-xs text-stone-500">{p.brand} · {p.category} · {fmt(p.price)}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteProduct(p.slug)}
                  className="text-xs font-bold text-rose-600 hover:underline shrink-0"
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ONGLET BLOG & NEWSLETTER */}
      {tab === "blog" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleCreatePost} className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 space-y-3 text-sm">
            <h2 className="text-lg font-bold text-onesuch-navy">Publier un article Blog + Newsletter</h2>
            <input
              required
              value={postDraft.titleFr}
              onChange={(e) => setPostDraft({ ...postDraft, titleFr: e.target.value })}
              placeholder="Titre (FR) *"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
            <input
              value={postDraft.titleEn}
              onChange={(e) => setPostDraft({ ...postDraft, titleEn: e.target.value })}
              placeholder="Title (EN)"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
            <input
              value={postDraft.excerptFr}
              onChange={(e) => setPostDraft({ ...postDraft, excerptFr: e.target.value })}
              placeholder="Résumé court"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
            <input
              value={postDraft.videoUrl}
              onChange={(e) => setPostDraft({ ...postDraft, videoUrl: e.target.value })}
              placeholder="URL vidéo Facebook / Reel / YouTube (optionnel)"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
            <textarea
              rows={4}
              required
              value={postDraft.contentFr}
              onChange={(e) => setPostDraft({ ...postDraft, contentFr: e.target.value })}
              placeholder="Contenu de l'article / newsletter *"
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={postDraft.sentAsNewsletter}
                onChange={(e) => setPostDraft({ ...postDraft, sentAsNewsletter: e.target.checked })}
              />
              Associer et diffuser comme Newsletter aux abonnés
            </label>
            <button type="submit" className="w-full bg-onesuch-navy text-white font-bold py-2.5 rounded-lg">
              Publier sur le Blog
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-onesuch-navy">Synchronisation automatique Facebook → Blog</p>
                <p className="text-[11px] text-stone-600">
                  Importe textes, photos et vidéos de la page Facebook (Meta Graph API + Cron Vercel /6h).
                </p>
                {syncMsg && <p className="text-xs font-semibold text-onesuch-navy mt-1">{syncMsg}</p>}
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!authedPwd) return;
                  setSyncMsg("Synchronisation en cours...");
                  const r = await fetch("/api/sync-facebook", { headers: { "x-admin-password": authedPwd } });
                  const d = await r.json();
                  if (!r.ok) setSyncMsg(d.error || "Erreur de synchronisation.");
                  else {
                    setSyncMsg(`${d.added} nouvelle(s) publication(s) importée(s) !`);
                    loadAll(authedPwd);
                  }
                }}
                className="bg-onesuch-navy text-white text-xs font-bold px-3.5 py-2 rounded-lg shrink-0"
              >
                ↻ Synchroniser Facebook
              </button>
            </div>
            {posts.map((post) => (
              <div key={post.id} className="bg-white border border-stone-200 rounded-xl p-5">
                <div className="flex justify-between items-center text-xs text-stone-500 mb-1 gap-2">
                  <span>{post.publishedAt}</span>
                  <div className="flex items-center gap-3">
                    {post.sentAsNewsletter && (
                      <span className="font-bold text-onesuch-navy">Lié à la Newsletter</span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDeletePost(post.id)}
                      className="text-xs font-bold text-rose-600 hover:text-rose-800 border border-rose-200 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
                <h3 className="font-bold text-onesuch-navy">{post.titleFr}</h3>
                <p className="text-sm text-stone-600 mt-1">{post.contentFr}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ONGLET STATISTIQUES */}
      {tab === "stats" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-xl p-5">
              <p className="text-xs font-semibold text-stone-500">Total des visites</p>
              <p className="text-3xl font-extrabold text-onesuch-navy mt-1">{analytics.totalVisits}</p>
              <p className="text-xs text-stone-500 mt-1">Aujourd&apos;hui : {analytics.todayVisits}</p>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-5">
              <p className="text-xs font-semibold text-stone-500">Commandes totales</p>
              <p className="text-3xl font-extrabold text-onesuch-navy mt-1">{stats.count}</p>
              <p className="text-xs text-stone-500 mt-1">
                {stats.paidCount} payée(s) · {stats.unpaidCount} en attente
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-5">
              <p className="text-xs font-semibold text-stone-500">CA encaissé (Payé)</p>
              <p className="text-3xl font-extrabold text-emerald-700 mt-1">{fmt(stats.paidRevenue)}</p>
              <p className="text-xs text-stone-500 mt-1">Sur {fmt(stats.revenue)} brut</p>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-5">
              <p className="text-xs font-semibold text-stone-500">Catalogue actif</p>
              <p className="text-3xl font-extrabold text-onesuch-navy mt-1">{products.length}</p>
              <p className="text-xs text-stone-500 mt-1">{members.length} clients / contacts</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Articles les plus commandés */}
            <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-3">
              <h2 className="text-lg font-extrabold text-onesuch-navy">Articles les plus commandés</h2>
              <div className="divide-y divide-stone-100 text-sm">
                {productOrderStats.mostOrdered.map((item, idx) => (
                  <div key={item.slug} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-stone-900 truncate">
                        {idx + 1}. {item.title}
                      </p>
                      <p className="text-xs text-stone-500">{item.brand}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                        {item.qty} vendu{item.qty > 1 ? "s" : ""}
                      </span>
                      <p className="text-xs text-stone-500 mt-0.5">{fmt(item.revenue)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Articles les moins commandés */}
            <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-3">
              <h2 className="text-lg font-extrabold text-onesuch-navy">Articles les moins commandés</h2>
              <div className="divide-y divide-stone-100 text-sm">
                {productOrderStats.leastOrdered.map((item, idx) => (
                  <div key={item.slug} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-stone-900 truncate">
                        {idx + 1}. {item.title}
                      </p>
                      <p className="text-xs text-stone-500">{item.brand}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          item.qty === 0
                            ? "bg-stone-100 text-stone-600"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {item.qty} vendu{item.qty > 1 ? "s" : ""}
                      </span>
                      <p className="text-xs text-stone-500 mt-0.5">{fmt(item.revenue)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pages les plus consultées */}
            <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-3">
              <h2 className="text-lg font-extrabold text-onesuch-navy">Pages les plus consultées</h2>
              {Object.keys(analytics.pageViews).length === 0 ? (
                <p className="text-sm text-stone-500">Aucune visite enregistrée pour le moment.</p>
              ) : (
                <div className="divide-y divide-stone-100 text-sm">
                  {Object.entries(analytics.pageViews)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 12)
                    .map(([path, count], idx) => (
                      <div key={path} className="py-2.5 flex items-center justify-between gap-3">
                        <span className="font-semibold text-onesuch-navy truncate">
                          {idx + 1}. {path}
                        </span>
                        <span className="inline-block bg-onesuch-cream border border-stone-200 text-stone-800 text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0">
                          {count} vue{count > 1 ? "s" : ""}
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Clics vers les réseaux sociaux */}
            <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-onesuch-navy">Clics vers les réseaux sociaux</h2>
                <span className="text-xs font-bold bg-onesuch-navy text-white px-2.5 py-1 rounded-full">
                  Total :{" "}
                  {Object.values(analytics.socialClicks || {}).reduce((sum, n) => sum + (n || 0), 0)}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase text-blue-900">Facebook</p>
                    <p className="text-xs text-blue-700 mt-0.5">onesuch.be</p>
                  </div>
                  <p className="text-2xl font-extrabold text-blue-900">
                    {analytics.socialClicks?.facebook || 0}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase text-pink-900">Instagram</p>
                    <p className="text-xs text-pink-700 mt-0.5">@onesuch.be</p>
                  </div>
                  <p className="text-2xl font-extrabold text-pink-900">
                    {analytics.socialClicks?.instagram || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ONGLET MEMBRES / CLIENTS */}
      {tab === "members" && (
        <div className="space-y-4">
          <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-onesuch-navy">
                Base e-mails ({members.length} contacts · {members.filter((m) => m.newsletter).length} inscrits newsletter)
              </p>
              <p className="text-xs text-stone-500">
                Regroupe automatiquement tous les inscrits à la newsletter et tous les clients ayant passé commande.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const csv = [
                  "Prenom,Nom,Email,Ville,Newsletter,Commandes,TotalEUR",
                  ...filteredMembers.map(
                    (m) =>
                      `"${m.firstName}","${m.lastName}","${m.email}","${m.city}",${m.newsletter ? "Oui" : "Non"},${m.ordersCount},${m.totalSpent.toFixed(2)}`
                  ),
                ].join("\n");
                const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "onesuch-contacts-emails.csv";
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="bg-onesuch-navy text-white text-xs font-bold px-4 py-2 rounded-lg"
            >
              ⬇ Exporter la sélection (CSV)
            </button>
          </div>

          {/* Filtres : Tous / Abonnés newsletter / Clients / Les deux */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: `Tous (${members.length})` },
              {
                id: "newsletter",
                label: `Abonnés newsletter (${members.filter((m) => m.newsletter).length})`,
              },
              {
                id: "clients",
                label: `Clients (${members.filter((m) => m.ordersCount > 0).length})`,
              },
              {
                id: "both",
                label: `Les deux (${members.filter((m) => m.newsletter && m.ordersCount > 0).length})`,
              },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() =>
                  setMemberFilter(f.id as "all" | "newsletter" | "clients" | "both")
                }
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  memberFilter === f.id
                    ? "bg-onesuch-navy text-white"
                    : "bg-white border border-stone-200 text-stone-700 hover:bg-stone-50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Ajouter manuellement un client */}
          <form
            onSubmit={handleAddMember}
            className="bg-white border border-stone-200 rounded-xl p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-onesuch-navy text-sm">Ajouter un client / membre manuellement</h3>
              {memberMsg && <span className="text-xs font-semibold text-emerald-700">{memberMsg}</span>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
              <input
                type="text"
                placeholder="Prénom"
                value={memberDraft.firstName}
                onChange={(e) => setMemberDraft({ ...memberDraft, firstName: e.target.value })}
                className="px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Nom"
                value={memberDraft.lastName}
                onChange={(e) => setMemberDraft({ ...memberDraft, lastName: e.target.value })}
                className="px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
              <input
                type="email"
                required
                placeholder="E-mail *"
                value={memberDraft.email}
                onChange={(e) => setMemberDraft({ ...memberDraft, email: e.target.value })}
                className="px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Ville"
                value={memberDraft.city}
                onChange={(e) => setMemberDraft({ ...memberDraft, city: e.target.value })}
                className="px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-1.5 text-xs text-stone-700">
                  <input
                    type="checkbox"
                    checked={memberDraft.newsletter}
                    onChange={(e) => setMemberDraft({ ...memberDraft, newsletter: e.target.checked })}
                  />
                  Newsletter
                </label>
                <button
                  type="submit"
                  className="bg-onesuch-navy hover:bg-onesuch-navyDark text-white text-xs font-bold px-4 py-2 rounded-lg"
                >
                  + Ajouter
                </button>
              </div>
            </div>
          </form>

          <div className="bg-white border border-stone-200 rounded-xl overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-onesuch-cream border-b border-stone-200 text-xs uppercase text-stone-600">
              <tr>
                <th className="py-3 px-4">Membre</th>
                <th className="py-3 px-4">E-mail</th>
                <th className="py-3 px-4">Ville</th>
                <th className="py-3 px-4">Newsletter</th>
                <th className="py-3 px-4">Commandes</th>
                <th className="py-3 px-4">Total dépensé</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredMembers.map((m) => (
                <tr key={m.id}>
                  <td className="py-3 px-4 font-bold text-onesuch-navy">{m.firstName} {m.lastName}</td>
                  <td className="py-3 px-4 text-stone-600">{m.email}</td>
                  <td className="py-3 px-4">{m.city}</td>
                  <td className="py-3 px-4">{m.newsletter ? "✓ Inscrit" : "—"}</td>
                  <td className="py-3 px-4 font-semibold">{m.ordersCount}</td>
                  <td className="py-3 px-4 font-bold">{fmt(m.totalSpent)}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteMember(m)}
                      className="text-xs font-bold text-rose-600 hover:text-rose-800 border border-rose-200 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}

      {/* ONGLET CHATBOT IA */}
      {tab === "chatbot" && chatbotConfig && (
        <form onSubmit={handleSaveChatbot} className="space-y-6">
          <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-onesuch-navy">Configuration du Chatbot IA (Gratuit)</h2>
                <p className="text-xs text-stone-600 mt-0.5">
                  Cascade IA gratuite (Ollama local → Groq / Gemini / OpenRouter gratuits → Moteur sémantique intégré 0 €).
                </p>
              </div>
              <button
                type="submit"
                disabled={chatbotSaving}
                className="px-5 py-2.5 rounded-xl bg-onesuch-navy hover:bg-onesuch-navyDark text-white text-sm font-bold transition"
              >
                {chatbotSaving ? "Enregistrement..." : "💾 Enregistrer la configuration"}
              </button>
            </div>

            {chatbotMsg && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                {chatbotMsg}
              </div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Nom de l&apos;assistant</label>
                <input
                  type="text"
                  value={chatbotConfig.botName}
                  onChange={(e) => setChatbotConfig({ ...chatbotConfig, botName: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Sous-titre</label>
                <input
                  type="text"
                  value={chatbotConfig.subtitle}
                  onChange={(e) => setChatbotConfig({ ...chatbotConfig, subtitle: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Moteur IA</label>
                <select
                  value={chatbotConfig.aiProvider}
                  onChange={(e) =>
                    setChatbotConfig({
                      ...chatbotConfig,
                      aiProvider: e.target.value as ChatbotConfig["aiProvider"],
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm bg-white"
                >
                  <option value="auto">Auto (Ollama → APIs gratuites → Intégré)</option>
                  <option value="builtin">Moteur intégré (100% autonome, sans clé API)</option>
                  <option value="ollama">Ollama Local (localhost:11434)</option>
                  <option value="groq">Groq Free Tier</option>
                  <option value="gemini">Google Gemini Free</option>
                  <option value="openrouter">OpenRouter Free</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Message d&apos;accueil (FR)</label>
                <textarea
                  rows={2}
                  value={chatbotConfig.welcomeMessageFr}
                  onChange={(e) => setChatbotConfig({ ...chatbotConfig, welcomeMessageFr: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Message d&apos;accueil (EN)</label>
                <textarea
                  rows={2}
                  value={chatbotConfig.welcomeMessageEn}
                  onChange={(e) => setChatbotConfig({ ...chatbotConfig, welcomeMessageEn: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Instructions générales (prompt système pour l&apos;IA)
              </label>
              <textarea
                rows={3}
                value={chatbotConfig.systemInstructions}
                onChange={(e) => setChatbotConfig({ ...chatbotConfig, systemInstructions: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Suggestions rapides (1 par ligne)
              </label>
              <textarea
                rows={3}
                value={chatbotConfig.quickPrompts.join("\n")}
                onChange={(e) =>
                  setChatbotConfig({
                    ...chatbotConfig,
                    quickPrompts: e.target.value
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
              />
            </div>
          </div>

          {/* Règles personnalisées */}
          <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-onesuch-navy">
                  Règles métier personnalisées ({chatbotConfig.customRules.length})
                </h3>
                <p className="text-xs text-stone-600">
                  Ex. : pièces uniques disponibles uniquement en magasin, plusieurs sortes/coloris, tailles sur place…
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddChatbotRule}
                className="px-4 py-2 rounded-lg bg-onesuch-gold text-onesuch-navy text-xs font-bold hover:opacity-90"
              >
                + Ajouter une règle
              </button>
            </div>

            <div className="space-y-4">
              {chatbotConfig.customRules.map((rule) => (
                <div key={rule.id} className="border border-stone-200 rounded-xl p-4 bg-onesuch-cream/40 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <input
                      type="text"
                      value={rule.title}
                      onChange={(e) => handleUpdateChatbotRule(rule.id, { title: e.target.value })}
                      className="font-bold text-sm text-onesuch-navy bg-white border border-stone-300 rounded-lg px-3 py-1.5 flex-1 min-w-[200px]"
                      placeholder="Titre de la règle"
                    />
                    <label className="flex items-center gap-2 text-xs font-bold text-stone-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rule.active}
                        onChange={(e) => handleUpdateChatbotRule(rule.id, { active: e.target.checked })}
                      />
                      Active
                    </label>
                    <button
                      type="button"
                      onClick={() => handleDeleteChatbotRule(rule.id)}
                      className="text-xs font-bold text-rose-600 hover:underline px-2 py-1"
                    >
                      Supprimer
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-600 mb-1">
                      Mots-clés déclencheurs (séparés par des virgules)
                    </label>
                    <input
                      type="text"
                      value={rule.keywords}
                      onChange={(e) => handleUpdateChatbotRule(rule.id, { keywords: e.target.value })}
                      className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs bg-white"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-600 mb-1">Réponse FR</label>
                      <textarea
                        rows={2}
                        value={rule.responseFr}
                        onChange={(e) => handleUpdateChatbotRule(rule.id, { responseFr: e.target.value })}
                        className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-600 mb-1">Réponse EN</label>
                      <textarea
                        rows={2}
                        value={rule.responseEn}
                        onChange={(e) => handleUpdateChatbotRule(rule.id, { responseEn: e.target.value })}
                        className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-600 mb-1">Lien suggéré (ex: /lookbook)</label>
                      <input
                        type="text"
                        value={rule.linkHref}
                        onChange={(e) => handleUpdateChatbotRule(rule.id, { linkHref: e.target.value })}
                        className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-600 mb-1">Libellé du bouton</label>
                      <input
                        type="text"
                        value={rule.linkLabel}
                        onChange={(e) => handleUpdateChatbotRule(rule.id, { linkLabel: e.target.value })}
                        className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
