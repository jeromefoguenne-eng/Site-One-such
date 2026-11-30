import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const CONFIG_FILE = path.join(DATA_DIR, "chatbot-config.json");

export interface ChatbotRule {
  id: string;
  title: string;
  keywords: string;
  responseFr: string;
  responseEn: string;
  linkHref: string;
  linkLabel: string;
  active: boolean;
}

export interface ChatbotConfig {
  botName: string;
  subtitle: string;
  welcomeMessageFr: string;
  welcomeMessageEn: string;
  storeAddress: string;
  storeHours: string;
  aiProvider: "auto" | "builtin" | "ollama" | "groq" | "gemini" | "openrouter";
  ollamaModel: string;
  systemInstructions: string;
  quickPrompts: string[];
  customRules: ChatbotRule[];
}

export const DEFAULT_CHATBOT_CONFIG: ChatbotConfig = {
  botName: "Assistant One Such",
  subtitle: "Passage Lemonnier 36 · Liège",
  welcomeMessageFr:
    "Bonjour ! Je suis l'assistant One Such (Liège). Je peux vous aider à trouver une pièce, vous guider vers le Lookbook vêtements ou vous renseigner sur nos modèles uniques en magasin.",
  welcomeMessageEn:
    "Hello! I'm the One Such assistant (Liège). I can help you find a piece, explore our apparel Lookbook, or tell you about unique in-store models!",
  storeAddress: "Passage Lemonnier 36, 4000 Liège, Belgique",
  storeHours: "Mardi au Samedi · 10h30 – 18h00",
  aiProvider: "auto",
  ollamaModel: "qwen3:14b",
  systemInstructions: [
    "Tu es l'assistant chaleureux de la boutique concept-store One Such à Liège (Passage Lemonnier 36).",
    "Lorsqu'un vêtement, une taille ou un modèle n'est pas disponible en ligne, explique au client que nous avons des pièces uniques et d'autres sortes/coloris directement en magasin à Liège, et invite-le à passer nous voir.",
    "Précise qu'il existe plusieurs sortes et variantes de certains articles (t-shirts, pulls, casquettes, bijoux) disponibles en boutique physique.",
    "Aiguille les visiteurs vers les bonnes pages : /lookbook (pour les vêtements STRØM), /boutique (e-shop complet), /notre-boutique (adresse & horaires), /mon-compte (commandes).",
    "Réponds de manière concise, bienveillante et utile en français (ou en anglais si le client écrit en anglais).",
  ].join("\n"),
  quickPrompts: [
    "Quels vêtements avez-vous ?",
    "Un article est-il disponible en magasin ?",
    "Avez-vous plusieurs sortes ou pièces uniques ?",
    "Horaires & adresse à Liège",
  ],
  customRules: [
    {
      id: "rule-unique-store",
      title: "Pièces uniques & indisponibilité en ligne",
      keywords:
        "indisponible, épuisé, epuise, rupture, plus ma taille, taille, pièce unique, piece unique, stock, pas dispo",
      responseFr:
        "Si un vêtement ou une taille n'est pas disponible sur le site, pas d'inquiétude : nous gardons des pièces uniques et d'autres tailles directement en magasin au Passage Lemonnier 36 à Liège. Passez nous voir !",
      responseEn:
        "If an item or size is unavailable online, we keep unique pieces and additional sizes directly in our Liège store at Passage Lemonnier 36. Come visit us!",
      linkHref: "/notre-boutique",
      linkLabel: "Infos magasin Liège",
      active: true,
    },
    {
      id: "rule-variants",
      title: "Plusieurs sortes / variantes disponibles",
      keywords:
        "sorte, sortes, variante, variantes, couleur, coloris, autre modèle, autre modele, choix, collection",
      responseFr:
        "Oui ! Il existe plusieurs sortes, coupes et coloris pour nos créations (t-shirts et pulls STRØM, bijoux Tellmee & Folies à Trois, puzzles Jour Férié). Venez découvrir l'ensemble des variantes en magasin ou dans notre Lookbook.",
      responseEn:
        "Yes! Several styles, fits, and colorways exist for our creations (STRØM apparel, Tellmee jewelry, Jour Férié puzzles). Discover all variants in-store or in our Lookbook.",
      linkHref: "/lookbook",
      linkLabel: "Voir le Lookbook",
      active: true,
    },
    {
      id: "rule-apparel",
      title: "Vêtements & Lookbook STRØM",
      keywords:
        "vêtement, vetement, vêtement, lookbook, strøm, strom, t-shirt, tshirt, pull, sweater, sweat, essayer",
      responseFr:
        "Retrouvez tous nos modèles de vêtements STRØM dans notre Lookbook et venez les essayer en magasin au Passage Lemonnier 36 à Liège !",
      responseEn:
        "Explore all our STRØM apparel models in our Lookbook and try them on in our Liège store at Passage Lemonnier 36!",
      linkHref: "/lookbook",
      linkLabel: "Ouvrir le Lookbook",
      active: true,
    },
  ],
};

export function getChatbotConfig(): ChatbotConfig {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(CONFIG_FILE)) {
    fs.writeFileSync(
      CONFIG_FILE,
      JSON.stringify(DEFAULT_CHATBOT_CONFIG, null, 2),
      "utf-8"
    );
    return DEFAULT_CHATBOT_CONFIG;
  }
  try {
    const raw = JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8")) as Partial<ChatbotConfig>;
    return {
      ...DEFAULT_CHATBOT_CONFIG,
      ...raw,
      quickPrompts: raw.quickPrompts?.length
        ? raw.quickPrompts
        : DEFAULT_CHATBOT_CONFIG.quickPrompts,
      customRules: raw.customRules ?? DEFAULT_CHATBOT_CONFIG.customRules,
    };
  } catch {
    return DEFAULT_CHATBOT_CONFIG;
  }
}

export function saveChatbotConfig(next: ChatbotConfig): ChatbotConfig {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(next, null, 2), "utf-8");
  return next;
}
