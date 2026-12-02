import fs from "fs";
import os from "os";
import path from "path";
import { PRODUCTS, type Product } from "@/data/products";
import { cloudReadJson, cloudWriteJson } from "@/lib/cloudDb";

const DATA_DIR = path.join(process.cwd(), "data");
const TMP_DIR = path.join(os.tmpdir(), "onesuch-data");

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readJson<T>(filename: string, seed: T): T {
  const tmpFile = path.join(TMP_DIR, filename);
  if (fs.existsSync(tmpFile)) {
    try {
      return JSON.parse(fs.readFileSync(tmpFile, "utf-8")) as T;
    } catch {
      // fallback
    }
  }
  const file = path.join(DATA_DIR, filename);
  if (!fs.existsSync(file)) {
    try {
      ensureDir(DATA_DIR);
      fs.writeFileSync(file, JSON.stringify(seed, null, 2), "utf-8");
    } catch {
      // read-only fs on serverless
    }
    return seed;
  }
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8")) as T;
  } catch {
    return seed;
  }
}

function writeJson<T>(filename: string, data: T) {
  const payload = JSON.stringify(data, null, 2);
  try {
    ensureDir(DATA_DIR);
    fs.writeFileSync(path.join(DATA_DIR, filename), payload, "utf-8");
  } catch {
    ensureDir(TMP_DIR);
    fs.writeFileSync(path.join(TMP_DIR, filename), payload, "utf-8");
  }
}

/* ---------- PRODUCTS ---------- */
export function getProducts(): Product[] {
  return readJson<Product[]>("products.json", PRODUCTS);
}
export function saveProducts(list: Product[]) {
  writeJson("products.json", list);
}

/* ---------- BLOG & NEWSLETTER ---------- */
export interface BlogPost {
  id: string;
  slug: string;
  titleFr: string;
  titleEn: string;
  excerptFr: string;
  excerptEn: string;
  contentFr: string;
  contentEn: string;
  image: string;
  video?: string;
  videoUrl?: string;
  gallery?: string[];
  publishedAt: string;
  sourcePlatform?: string;
  sourceUrl?: string;
  sentAsNewsletter: boolean;
}

const SEED_POSTS: BlogPost[] = [
  {
    id: "post-1",
    slug: "nouvelle-collection-belgium-strom",
    titleFr: "Nouveauté Lookbook : la capsule Belgium par STRØM",
    titleEn: "Lookbook Drop: The Belgium Capsule by STRØM",
    excerptFr: "Découvrez les nouvelles pièces textiles belges à essayer dès cette semaine au Passage Lemonnier 36.",
    excerptEn: "Discover the new Belgian apparel pieces available to try this week at Passage Lemonnier 36.",
    contentFr:
      "La marque belge STRØM dévoile sa nouvelle capsule coton bio 220 GSM. Retrouvez toute la ligne textile dans notre lookbook et venez l'essayer en boutique à Liège.",
    contentEn:
      "Belgian label STRØM unveils its new 220 GSM organic cotton capsule. Explore the full apparel line in our lookbook and try it on in our Liège store.",
    image: "/wp-content/uploads/2026/06/STROM_Belgium_World-Cup_2026_16-683x1024.jpg",
    publishedAt: "2026-11-20",
    sentAsNewsletter: true,
  },
  {
    id: "post-2",
    slug: "bijoux-artisanaux-tellmee-zusti",
    titleFr: "Sélection Bijoux : Tellmee & Zusti Bijoux pour les fêtes",
    titleEn: "Jewelry Selection: Tellmee & Zusti Bijoux for the Holidays",
    excerptFr: "Acier inoxydable doré à l'or fin et créations belges disponibles en ligne avec livraison Bpost.",
    excerptEn: "Gold-plated stainless steel and Belgian creations available online with Bpost shipping.",
    contentFr:
      "Nos créatrices bijoux présentent leurs nouvelles boucles d'oreilles et colliers Zodiac. Commandez en ligne dès 50 € pour profiter de la livraison gratuite.",
    contentEn:
      "Our jewelry designers present their new earrings and Zodiac necklaces. Order online over €50 for free shipping.",
    image: "/wp-content/uploads/2026/06/627853798_18561555661013579_4080691497324923251_n-1-820x1024.jpg",
    publishedAt: "2026-11-12",
    sentAsNewsletter: true,
  },
];

export function getBlogPosts(): BlogPost[] {
  return readJson<BlogPost[]>("blog.json", SEED_POSTS);
}
export function saveBlogPosts(posts: BlogPost[]) {
  writeJson("blog.json", posts);
}

/* ---------- EVENTS ---------- */
export interface StoreEvent {
  id: string;
  titleFr: string;
  titleEn: string;
  date: string;
  time: string;
  location: string;
  descriptionFr: string;
  descriptionEn: string;
}

const SEED_EVENTS: StoreEvent[] = [
  {
    id: "evt-1",
    titleFr: "Soirée Rencontre Créateurs Belges",
    titleEn: "Meet the Belgian Creators Evening",
    date: "2026-12-05",
    time: "18h00 – 21h00",
    location: "Passage Lemonnier 36, 4000 Liège",
    descriptionFr: "Présentation du lookbook hiver et rencontre avec les créateurs STRØM et Zusti Bijoux autour d'un verre.",
    descriptionEn: "Winter lookbook preview and meet-and-greet with STRØM and Zusti Bijoux designers.",
  },
  {
    id: "evt-2",
    titleFr: "Nocturne Shopping de Noël au Passage Lemonnier",
    titleEn: "Christmas Late-Night Shopping at Passage Lemonnier",
    date: "2026-12-19",
    time: "10h30 – 20h00",
    location: "Passage Lemonnier 36, 4000 Liège",
    descriptionFr: "Idées cadeaux 100 % belges, emballages offerts et conseils personnalisés en boutique.",
    descriptionEn: "100% Belgian gift ideas, complimentary gift wrapping, and personal styling in store.",
  },
];

export function getEvents(): StoreEvent[] {
  return readJson<StoreEvent[]>("events.json", SEED_EVENTS);
}
export function saveEvents(events: StoreEvent[]) {
  writeJson("events.json", events);
}

/* ---------- MEMBERS & NEWSLETTER ---------- */
export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  joinedAt: string;
  newsletter: boolean;
  favorites?: string[];
}

const SEED_MEMBERS: Member[] = [
  {
    id: "mem-1",
    firstName: "Camille",
    lastName: "Dupont",
    email: "camille.dupont@example.be",
    city: "Liège",
    joinedAt: "2026-10-14",
    newsletter: true,
  },
  {
    id: "mem-2",
    firstName: "Thomas",
    lastName: "Laurent",
    email: "thomas.laurent@example.be",
    city: "Bruxelles",
    joinedAt: "2026-11-02",
    newsletter: true,
  },
  {
    id: "mem-3",
    firstName: "Sophie",
    lastName: "Martin",
    email: "sophie.martin@example.be",
    city: "Namur",
    joinedAt: "2026-11-18",
    newsletter: false,
  },
];

export function getMembers(): Member[] {
  return readJson<Member[]>("members.json", SEED_MEMBERS);
}
export function saveMembers(members: Member[]) {
  writeJson("members.json", members);
}

export async function getProductsAsync(): Promise<Product[]> {
  return cloudReadJson<Product[]>("products", () => getProducts());
}
export async function saveProductsAsync(products: Product[]): Promise<void> {
  return cloudWriteJson("products", products, saveProducts);
}

export async function getBlogPostsAsync(): Promise<BlogPost[]> {
  return cloudReadJson<BlogPost[]>("blog", () => getBlogPosts());
}
export async function saveBlogPostsAsync(posts: BlogPost[]): Promise<void> {
  return cloudWriteJson("blog", posts, saveBlogPosts);
}

export async function getEventsAsync(): Promise<StoreEvent[]> {
  return cloudReadJson<StoreEvent[]>("events", () => getEvents());
}
export async function saveEventsAsync(events: StoreEvent[]): Promise<void> {
  return cloudWriteJson("events", events, saveEvents);
}

export async function getMembersAsync(): Promise<Member[]> {
  return cloudReadJson<Member[]>("members", () => getMembers());
}
export async function saveMembersAsync(members: Member[]): Promise<void> {
  return cloudWriteJson("members", members, saveMembers);
}
