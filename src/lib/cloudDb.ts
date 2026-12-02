const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const GH_TOKEN = process.env.GITHUB_TOKEN || "";
const GH_REPO = process.env.GITHUB_DATA_REPO || "jeromefoguenne-eng/Site-One-such";
const GH_BRANCH = "data-store";

export type PersistenceBackend = "redis" | "github" | "local";

export function getPersistenceBackend(): PersistenceBackend {
  if (KV_URL && KV_TOKEN) return "redis";
  if (GH_TOKEN) return "github";
  return "local";
}

async function kvGet<T>(key: string): Promise<T | null> {
  if (!KV_URL || !KV_TOKEN) return null;
  try {
    const res = await fetch(`${KV_URL}/get/${encodeURIComponent(`onesuch:${key}`)}`, {
      headers: { Authorization: `Bearer ${KV_TOKEN}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (data.result == null) return null;
    return typeof data.result === "string" ? (JSON.parse(data.result) as T) : (data.result as T);
  } catch {
    return null;
  }
}

async function kvSet<T>(key: string, value: T): Promise<boolean> {
  if (!KV_URL || !KV_TOKEN) return false;
  try {
    const res = await fetch(`${KV_URL}/set/${encodeURIComponent(`onesuch:${key}`)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(value),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function ensureGithubBranch(): Promise<void> {
  if (!GH_TOKEN) return;
  const headers = {
    Authorization: `Bearer ${GH_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const check = await fetch(
    `https://api.github.com/repos/${GH_REPO}/git/ref/heads/${GH_BRANCH}`,
    { headers, cache: "no-store" }
  );
  if (check.ok) return;

  const mainRes = await fetch(
    `https://api.github.com/repos/${GH_REPO}/git/ref/heads/main`,
    { headers, cache: "no-store" }
  );
  if (!mainRes.ok) return;
  const mainData = (await mainRes.json()) as { object?: { sha?: string } };
  const sha = mainData.object?.sha;
  if (!sha) return;

  await fetch(`https://api.github.com/repos/${GH_REPO}/git/refs`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ ref: `refs/heads/${GH_BRANCH}`, sha }),
  });
}

async function ghGet<T>(key: string): Promise<{ data: T; sha: string } | null> {
  if (!GH_TOKEN) return null;
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GH_REPO}/contents/onesuch-data/${key}.json?ref=${GH_BRANCH}`,
      {
        headers: {
          Authorization: `Bearer ${GH_TOKEN}`,
          Accept: "application/vnd.github+json",
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { content?: string; sha?: string };
    if (!json.content) return null;
    const decoded = Buffer.from(json.content.replace(/\n/g, ""), "base64").toString("utf-8");
    return { data: JSON.parse(decoded) as T, sha: json.sha || "" };
  } catch {
    return null;
  }
}

async function ghSet<T>(key: string, value: T): Promise<boolean> {
  if (!GH_TOKEN) return false;
  try {
    await ensureGithubBranch();
    const existing = await ghGet<T>(key);
    const content = Buffer.from(JSON.stringify(value, null, 2), "utf-8").toString("base64");
    const res = await fetch(
      `https://api.github.com/repos/${GH_REPO}/contents/onesuch-data/${key}.json`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${GH_TOKEN}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: `chore(data): sync ${key}.json`,
          content,
          branch: GH_BRANCH,
          ...(existing?.sha ? { sha: existing.sha } : {}),
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function cloudReadJson<T>(key: string, localFallback: () => T): Promise<T> {
  const backend = getPersistenceBackend();
  if (backend === "redis") {
    const remote = await kvGet<T>(key);
    if (remote !== null) return remote;
    const seed = localFallback();
    await kvSet(key, seed);
    return seed;
  }
  if (backend === "github") {
    const remote = await ghGet<T>(key);
    if (remote !== null) return remote.data;
    const seed = localFallback();
    await ghSet(key, seed);
    return seed;
  }
  return localFallback();
}

export async function cloudWriteJson<T>(
  key: string,
  value: T,
  localWrite: (v: T) => void
): Promise<void> {
  localWrite(value);
  const backend = getPersistenceBackend();
  if (backend === "redis") {
    await kvSet(key, value);
  } else if (backend === "github") {
    await ghSet(key, value);
  }
}
