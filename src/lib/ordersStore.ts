import fs from "fs";
import os from "os";
import path from "path";
import { cloudReadJson, cloudWriteJson } from "@/lib/cloudDb";

export type OrderStatus =
  | "En attente"
  | "En préparation"
  | "Expédiée"
  | "Prête au retrait"
  | "Livrée"
  | "Annulée";

export interface OrderItem {
  slug: string;
  title: string;
  brand: string;
  size: string;
  price: number;
  qty: number;
}

export type PaymentStatus = "en attente de paiement" | "Payé";

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  paymentStatus?: PaymentStatus;
  mollieId?: string;
  amount: number;
  shipping: "bpost" | "pickup";
  paymentMethod: string;
  paymentMode: "mollie" | "simulation";
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    zip: string;
    city: string;
  };
  items: OrderItem[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

const SEED_ORDERS: Order[] = [
  {
    id: "OS-2026-1001",
    createdAt: "2026-11-23T14:22:00.000Z",
    status: "En préparation",
    amount: 45.0,
    shipping: "pickup",
    paymentMethod: "bancontact",
    paymentMode: "simulation",
    customer: {
      firstName: "Camille",
      lastName: "Dupont",
      email: "camille.dupont@example.be",
      address: "Rue Vinâve d'Île 12",
      zip: "4000",
      city: "Liège",
    },
    items: [
      {
        slug: "athena-or",
        title: "ATHENA OR",
        brand: "Tellmee",
        size: "Unique",
        price: 45.0,
        qty: 1,
      },
    ],
  },
  {
    id: "OS-2026-1002",
    createdAt: "2026-11-23T17:05:00.000Z",
    status: "En attente",
    amount: 69.9,
    shipping: "bpost",
    paymentMethod: "belfius",
    paymentMode: "simulation",
    customer: {
      firstName: "Thomas",
      lastName: "Laurent",
      email: "thomas.laurent@example.be",
      address: "Avenue Louise 140",
      zip: "1050",
      city: "Bruxelles",
    },
    items: [
      {
        slug: "casquette-belgium",
        title: "Casquette / Belgium",
        brand: "STRØM",
        size: "Unique",
        price: 29.95,
        qty: 1,
      },
      {
        slug: "collier-zodiac",
        title: "Collier Zodiac",
        brand: "Folies à Trois",
        size: "Unique",
        price: 39.95,
        qty: 1,
      },
    ],
  },
  {
    id: "OS-2026-1003",
    createdAt: "2026-11-22T10:15:00.000Z",
    status: "Livrée",
    amount: 36.94,
    shipping: "bpost",
    paymentMethod: "creditcard",
    paymentMode: "simulation",
    customer: {
      firstName: "Sophie",
      lastName: "Martin",
      email: "sophie.martin@example.be",
      address: "Rue de Fer 45",
      zip: "5000",
      city: "Namur",
    },
    items: [
      {
        slug: "casquette-frites",
        title: "Casquette / Frites",
        brand: "STRØM",
        size: "Unique",
        price: 29.95,
        qty: 1,
      },
    ],
  },
];

const TMP_ORDERS_FILE = path.join(os.tmpdir(), "onesuch-data", "orders.json");

function ensureFile() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(ORDERS_FILE)) {
      fs.writeFileSync(ORDERS_FILE, JSON.stringify(SEED_ORDERS, null, 2), "utf-8");
    }
  } catch {
    // read-only fs on serverless
  }
}

export function readOrders(): Order[] {
  if (fs.existsSync(TMP_ORDERS_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(TMP_ORDERS_FILE, "utf-8")) as Order[];
    } catch {
      // fallback
    }
  }
  ensureFile();
  try {
    const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
    return JSON.parse(raw) as Order[];
  } catch {
    return SEED_ORDERS;
  }
}

export function saveOrders(orders: Order[]) {
  const payload = JSON.stringify(orders, null, 2);
  try {
    ensureFile();
    fs.writeFileSync(ORDERS_FILE, payload, "utf-8");
  } catch {
    const dir = path.dirname(TMP_ORDERS_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(TMP_ORDERS_FILE, payload, "utf-8");
  }
}

export function addOrder(order: Order) {
  const orders = readOrders();
  orders.unshift(order);
  saveOrders(orders);
  return order;
}

export function updateOrderStatus(
  id: string,
  status: OrderStatus,
  paymentStatus?: PaymentStatus
): Order | null {
  const orders = readOrders();
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  orders[idx].status = status;
  if (paymentStatus) orders[idx].paymentStatus = paymentStatus;
  saveOrders(orders);
  return orders[idx];
}

export function markOrderPaidByMollieId(mollieId: string, orderId?: string): Order | null {
  const orders = readOrders();
  const idx = orders.findIndex(
    (o) => (mollieId && o.mollieId === mollieId) || (orderId && o.id === orderId)
  );
  if (idx === -1) return null;
  orders[idx].paymentStatus = "Payé";
  if (orders[idx].status === "En attente") {
    orders[idx].status = "En préparation";
  }
  saveOrders(orders);
  return orders[idx];
}

export function deleteOrder(id: string): boolean {
  const orders = readOrders();
  const filtered = orders.filter((o) => o.id !== id);
  if (filtered.length === orders.length) return false;
  saveOrders(filtered);
  return true;
}

export async function readOrdersAsync(): Promise<Order[]> {
  return cloudReadJson<Order[]>("orders", () => readOrders());
}

export async function saveOrdersAsync(orders: Order[]): Promise<void> {
  return cloudWriteJson("orders", orders, saveOrders);
}

export async function addOrderAsync(order: Order): Promise<Order> {
  const orders = await readOrdersAsync();
  orders.unshift(order);
  await saveOrdersAsync(orders);
  return order;
}

export async function updateOrderStatusAsync(
  id: string,
  status: OrderStatus,
  paymentStatus?: PaymentStatus
): Promise<Order | null> {
  const orders = await readOrdersAsync();
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  orders[idx].status = status;
  if (paymentStatus) orders[idx].paymentStatus = paymentStatus;
  await saveOrdersAsync(orders);
  return orders[idx];
}

export async function markOrderPaidByMollieIdAsync(
  mollieId: string,
  orderId?: string
): Promise<Order | null> {
  const orders = await readOrdersAsync();
  const idx = orders.findIndex(
    (o) => (mollieId && o.mollieId === mollieId) || (orderId && o.id === orderId)
  );
  if (idx === -1) return null;
  orders[idx].paymentStatus = "Payé";
  if (orders[idx].status === "En attente") {
    orders[idx].status = "En préparation";
  }
  await saveOrdersAsync(orders);
  return orders[idx];
}

export async function deleteOrderAsync(id: string): Promise<boolean> {
  const orders = await readOrdersAsync();
  const filtered = orders.filter((o) => o.id !== id);
  if (filtered.length === orders.length) return false;
  await saveOrdersAsync(filtered);
  return true;
}
