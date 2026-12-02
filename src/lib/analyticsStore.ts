import fs from "fs";
import path from "path";
import os from "os";
import { cloudReadJson, cloudWriteJson } from "@/lib/cloudDb";

export interface AnalyticsData {
  totalVisits: number;
  dailyVisits: Record<string, number>;
  pageViews: Record<string, number>;
  socialClicks: Record<string, number>;
}

const DATA_DIR = path.join(process.cwd(), "data");
const TMP_DIR = path.join(os.tmpdir(), "onesuch-data");
const FILE = path.join(DATA_DIR, "analytics.json");
const TMP_FILE = path.join(TMP_DIR, "analytics.json");

const DEFAULT_ANALYTICS: AnalyticsData = {
  totalVisits: 0,
  dailyVisits: {},
  pageViews: {},
  socialClicks: { facebook: 0, instagram: 0 },
};

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function readAnalytics(): AnalyticsData {
  for (const candidate of [TMP_FILE, FILE]) {
    try {
      if (fs.existsSync(candidate)) {
        const parsed = JSON.parse(fs.readFileSync(candidate, "utf-8"));
        return {
          totalVisits: Number(parsed.totalVisits || 0),
          dailyVisits: parsed.dailyVisits || {},
          pageViews: parsed.pageViews || {},
          socialClicks: {
            facebook: Number(parsed.socialClicks?.facebook || 0),
            instagram: Number(parsed.socialClicks?.instagram || 0),
            ...(parsed.socialClicks || {}),
          },
        };
      }
    } catch {
      // ignore
    }
  }
  return {
    ...DEFAULT_ANALYTICS,
    dailyVisits: {},
    pageViews: {},
    socialClicks: { facebook: 0, instagram: 0 },
  };
}

export function saveAnalytics(data: AnalyticsData): void {
  const payload = JSON.stringify(data, null, 2);
  try {
    ensureDir(DATA_DIR);
    fs.writeFileSync(FILE, payload, "utf-8");
    return;
  } catch {
    // Vercel read-only fallback
  }
  try {
    ensureDir(TMP_DIR);
    fs.writeFileSync(TMP_FILE, payload, "utf-8");
  } catch {
    // ignore
  }
}

export function recordVisit(pathname: string): AnalyticsData {
  const data = readAnalytics();
  const cleanPath = (pathname || "/").split("?")[0] || "/";
  const today = new Date().toISOString().slice(0, 10);

  data.totalVisits += 1;
  data.dailyVisits[today] = (data.dailyVisits[today] || 0) + 1;
  data.pageViews[cleanPath] = (data.pageViews[cleanPath] || 0) + 1;

  saveAnalytics(data);
  return data;
}

export function recordSocialClick(network: string): AnalyticsData {
  const data = readAnalytics();
  const key = (network || "other").trim().toLowerCase();
  data.socialClicks[key] = (data.socialClicks[key] || 0) + 1;
  saveAnalytics(data);
  return data;
}

export async function readAnalyticsAsync(): Promise<AnalyticsData> {
  return cloudReadJson<AnalyticsData>("analytics", () => readAnalytics());
}

export async function saveAnalyticsAsync(data: AnalyticsData): Promise<void> {
  return cloudWriteJson("analytics", data, saveAnalytics);
}

export async function recordVisitAsync(pathname: string): Promise<AnalyticsData> {
  const data = await readAnalyticsAsync();
  const cleanPath = (pathname || "/").split("?")[0] || "/";
  const today = new Date().toISOString().slice(0, 10);

  data.totalVisits += 1;
  data.dailyVisits[today] = (data.dailyVisits[today] || 0) + 1;
  data.pageViews[cleanPath] = (data.pageViews[cleanPath] || 0) + 1;

  await saveAnalyticsAsync(data);
  return data;
}

export async function recordSocialClickAsync(network: string): Promise<AnalyticsData> {
  const data = await readAnalyticsAsync();
  const key = (network || "other").trim().toLowerCase();
  data.socialClicks[key] = (data.socialClicks[key] || 0) + 1;
  await saveAnalyticsAsync(data);
  return data;
}
