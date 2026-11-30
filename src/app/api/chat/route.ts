import { NextResponse } from "next/server";
import { getChatbotConfig, type ChatbotConfig } from "@/lib/chatbotStore";
import { getProducts } from "@/lib/store";
import type { Product } from "@/data/products";

interface ChatMsgInput {
  from: "user" | "bot";
  text: string;
}

interface RecommendedProduct {
  slug: string;
  title: string;
  brand: string;
  price: number;
  image: string;
  category: string;
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function findMatchingProducts(query: string, products: Product[]): Product[] {
  const nq = normalize(query);
  const rawWords = nq
    .replace(/t-?shirts?/g, "t-shirt tshirt")
    .replace(/pulls?/g, "pull sweater")
    .replace(/sweaters?/g, "sweater pull")
    .replace(/vetements?/g, "vetements")
    .replace(/bijoux?/g, "bijoux")
    .split(/[^a-z0-9-]+/)
    .map((w) => w.replace(/s$/, ""))
    .filter(
      (w) =>
        w.length >= 3 &&
        ![
          "les",
          "des",
          "une",
          "pour",
          "avec",
          "dans",
          "vou",
          "avez",
          "est",
          "que",
          "qui",
          "sur",
          "pas",
          "plu",
          "vous",
          "plus",
        ].includes(w)
    );

  const words = Array.from(new Set(rawWords));
  if (words.length === 0) return [];

  const scored = products
    .map((p) => {
      const hay = normalize(
        `${p.title} ${p.brand} ${p.category} ${p.description}`
      );
      let score = 0;
      for (const w of words) {
        if (hay.includes(w)) score += 2;
        if (normalize(p.title).includes(w)) score += 2;
        if (normalize(p.category).includes(w)) score += 1;
      }
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((x) => x.p);
}

function findMatchingRule(query: string, config: ChatbotConfig) {
  const nq = normalize(query);
  for (const rule of config.customRules) {
    if (!rule.active) continue;
    const keys = rule.keywords
      .split(",")
      .map((k) => normalize(k.trim()))
      .filter(Boolean);
    if (keys.some((k) => nq.includes(k))) {
      return rule;
    }
  }
  return null;
}

function detectNavigationLink(
  query: string,
  lang: string
): { href: string; label: string } | undefined {
  const nq = normalize(query);
  if (
    nq.includes("lookbook") ||
    nq.includes("vetement") ||
    nq.includes("pull") ||
    nq.includes("sweater") ||
    nq.includes("t-shirt") ||
    nq.includes("tshirt") ||
    nq.includes("strom")
  ) {
    return {
      href: "/lookbook",
      label: lang === "en" ? "Open Lookbook" : "Voir le Lookbook",
    };
  }
  if (
    nq.includes("horaire") ||
    nq.includes("adresse") ||
    nq.includes("liege") ||
    nq.includes("magasin") ||
    nq.includes("boutique physique") ||
    nq.includes("unique")
  ) {
    return {
      href: "/notre-boutique",
      label: lang === "en" ? "Store info (Liège)" : "Notre boutique à Liège",
    };
  }
  if (nq.includes("panier") || nq.includes("livraison") || nq.includes("bpost")) {
    return {
      href: "/panier",
      label: lang === "en" ? "View cart" : "Mon panier",
    };
  }
  if (nq.includes("commande") || nq.includes("compte")) {
    return {
      href: "/mon-compte",
      label: lang === "en" ? "My account" : "Mon compte",
    };
  }
  if (
    nq.includes("bijou") ||
    nq.includes("collier") ||
    nq.includes("boucle") ||
    nq.includes("puzzle") ||
    nq.includes("casquette") ||
    nq.includes("carnet") ||
    nq.includes("acheter") ||
    nq.includes("boutique")
  ) {
    return {
      href: "/boutique",
      label: lang === "en" ? "Open E-shop" : "Ouvrir la Boutique",
    };
  }
  return undefined;
}

function buildBuiltInReply(
  query: string,
  lang: string,
  config: ChatbotConfig,
  matchedRule: ReturnType<typeof findMatchingRule>,
  matchedProducts: Product[]
): { text: string; link?: { href: string; label: string } } {
  const nq = normalize(query);
  const autoLink = detectNavigationLink(query, lang);

  if (matchedRule) {
    return {
      text: lang === "en" ? matchedRule.responseEn : matchedRule.responseFr,
      link: matchedRule.linkHref
        ? { href: matchedRule.linkHref, label: matchedRule.linkLabel || "Découvrir" }
        : autoLink,
    };
  }

  if (
    nq.includes("horaire") ||
    nq.includes("adresse") ||
    nq.includes("liege") ||
    nq.includes("ouvert")
  ) {
    return {
      text:
        lang === "en"
          ? `Our concept store is at ${config.storeAddress} (${config.storeHours}). Come discover all our models and unique pieces in person!`
          : `Notre boutique vous accueille au ${config.storeAddress} (${config.storeHours}). Venez découvrir tous nos modèles et pièces uniques sur place !`,
      link: {
        href: "/notre-boutique",
        label: lang === "en" ? "Store & Map" : "Adresse & Horaires",
      },
    };
  }

  if (nq.includes("livraison") || nq.includes("bpost") || nq.includes("paiement") || nq.includes("bancontact")) {
    return {
      text:
        lang === "en"
          ? "Bpost shipping is €6.99 (free from €50) or free pickup in Liège. Payment via Bancontact, Belfius, KBC/CBC and Visa/Mastercard."
          : "Livraison Bpost à 6,99 € (gratuite dès 50 €) ou retrait gratuit en magasin à Liège. Paiement sécurisé par Bancontact, Belfius, KBC/CBC et carte Visa/Mastercard.",
      link: { href: "/boutique", label: "Voir l'e-shop" },
    };
  }

  if (matchedProducts.length > 0) {
    const names = matchedProducts.map((p) => `${p.title} (${p.brand})`).join(", ");
    const hasApparel = matchedProducts.some((p) => p.category === "Vêtements");
    return {
      text:
        lang === "en"
          ? `Here is what matches your search on One Such: ${names}.${hasApparel ? " Come try our apparel in our Liège store or discover other styles in stock!" : " Several variants and unique pieces are also available in-store!"}`
          : `Voici les créations correspondantes sur One Such : ${names}.${hasApparel ? " Retrouvez tous nos modèles et d'autres sortes/tailles directement en magasin à Liège !" : " D'autres variantes et pièces uniques vous attendent aussi au Passage Lemonnier 36 !"}`,
      link: hasApparel
        ? { href: "/lookbook", label: "Voir le Lookbook" }
        : autoLink ?? { href: "/boutique", label: "Voir la Boutique" },
    };
  }

  return {
    text:
      lang === "en"
        ? "I can guide you to our apparel Lookbook (STRØM), our online boutique (jewelry, puzzles, caps), or our Liège store for unique pieces and extra styles!"
        : "Je peux vous guider vers le Lookbook vêtements (STRØM), notre boutique en ligne (bijoux Tellmee, puzzles Jour Férié, casquettes) ou vous renseigner sur nos pièces uniques et horaires à Liège !",
    link: autoLink ?? { href: "/boutique", label: "Explorer la boutique" },
  };
}

async function tryFreeExternalAi(
  query: string,
  history: ChatMsgInput[],
  lang: string,
  config: ChatbotConfig,
  matchedRule: ReturnType<typeof findMatchingRule>,
  matchedProducts: Product[],
  productsSummary: string
): Promise<{ text: string; providerUsed: string } | null> {
  if (config.aiProvider === "builtin") return null;

  const systemPrompt = [
    config.systemInstructions,
    `Adresse magasin : ${config.storeAddress} | Horaires : ${config.storeHours}.`,
    `Catalogue actuel (${productsSummary}).`,
    matchedRule
      ? `Règle métier prioritaire configurée par l'admin à intégrer naturellement dans ta réponse : "${lang === "en" ? matchedRule.responseEn : matchedRule.responseFr}".`
      : "",
    matchedProducts.length
      ? `Articles pertinents pour cette question : ${matchedProducts
          .map((p) => `${p.title} (${p.brand}, ${p.category}, ${p.price.toFixed(2)} €)`)
          .join(" ; ")}.`
      : "Aucun article exact trouvé en ligne pour ces mots-clés : rappelle qu'il existe des pièces uniques et plusieurs sortes en magasin à Liège.",
    `Réponds de façon chaleureuse, concise (3 à 5 phrases max) en ${lang === "en" ? "anglais" : "français"}.`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const msgs = [
    { role: "system", content: systemPrompt },
    ...history.slice(-6).map((h) => ({
      role: h.from === "user" ? "user" : "assistant",
      content: h.text,
    })),
    { role: "user", content: query },
  ];

  // 1. Ollama local gratuit
  if (config.aiProvider === "auto" || config.aiProvider === "ollama") {
    try {
      const modelName = config.ollamaModel || "qwen3:14b";
      const res = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: modelName,
          messages: msgs,
          stream: false,
          think: false,
          options: { temperature: 0.4, num_predict: 260 },
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (res.ok) {
        const data = (await res.json()) as { message?: { content?: string } };
        const txt = data.message?.content?.trim();
        if (txt) return { text: txt, providerUsed: `ollama:${modelName}` };
      }
    } catch {
      // Ollama non démarré ou occupé -> repli transparent
    }
  }

  // 2. Groq Free API
  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey && (config.aiProvider === "auto" || config.aiProvider === "groq")) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: msgs,
          temperature: 0.4,
          max_tokens: 260,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const txt = data.choices?.[0]?.message?.content?.trim();
        if (txt) return { text: txt, providerUsed: "groq-free" };
      }
    } catch {
      // repli transparent
    }
  }

  // 3. Google Gemini Free API
  const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (geminiKey && (config.aiProvider === "auto" || config.aiProvider === "gemini")) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: query }] }],
            generationConfig: { temperature: 0.4, maxOutputTokens: 260 },
          }),
          signal: AbortSignal.timeout(5000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const txt = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (txt) return { text: txt, providerUsed: "gemini-free" };
      }
    } catch {
      // repli transparent
    }
  }

  // 4. OpenRouter :free
  const orKey = process.env.OPENROUTER_API_KEY;
  if (orKey && (config.aiProvider === "auto" || config.aiProvider === "openrouter")) {
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${orKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.3-70b-instruct:free",
          messages: msgs,
          temperature: 0.4,
          max_tokens: 260,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const txt = data.choices?.[0]?.message?.content?.trim();
        if (txt) return { text: txt, providerUsed: "openrouter-free" };
      }
    } catch {
      // repli transparent
    }
  }

  return null;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      message?: string;
      history?: ChatMsgInput[];
      lang?: string;
    };
    const message = (body.message ?? "").trim();
    if (!message) {
      return NextResponse.json({ error: "Message vide." }, { status: 400 });
    }

    const lang = body.lang === "en" ? "en" : "fr";
    const config = getChatbotConfig();
    const products = getProducts();
    const matchedProducts = findMatchingProducts(message, products);
    const matchedRule = findMatchingRule(message, config);

    const recommendedProducts: RecommendedProduct[] = matchedProducts.map((p) => ({
      slug: p.slug,
      title: p.title,
      brand: p.brand,
      price: p.price,
      image: p.image,
      category: p.category,
    }));

    const brands = Array.from(new Set(products.map((p) => p.brand))).join(", ");
    const cats = Array.from(new Set(products.map((p) => p.category))).join(", ");
    const summary = `${products.length} produits | Marques : ${brands} | Catégories : ${cats}`;

    let text = "";
    let providerUsed = "builtin-free";
    let link =
      matchedRule?.linkHref
        ? { href: matchedRule.linkHref, label: matchedRule.linkLabel || "Découvrir" }
        : detectNavigationLink(message, lang);

    const aiReply = await tryFreeExternalAi(
      message,
      body.history ?? [],
      lang,
      config,
      matchedRule,
      matchedProducts,
      summary
    );

    if (aiReply) {
      text = aiReply.text;
      providerUsed = aiReply.providerUsed;
    } else {
      const builtIn = buildBuiltInReply(
        message,
        lang,
        config,
        matchedRule,
        matchedProducts
      );
      text = builtIn.text;
      link = builtIn.link;
      if (matchedRule) providerUsed = "custom-rule";
    }

    return NextResponse.json({
      reply: text,
      link,
      recommendedProducts,
      providerUsed,
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur du chatbot." },
      { status: 500 }
    );
  }
}
