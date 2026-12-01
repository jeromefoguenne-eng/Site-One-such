import fs from "fs";
import os from "os";
import path from "path";
import { NextResponse } from "next/server";

const DATA_FILE = path.join(process.cwd(), "data", "creator_applications.json");
const TMP_FILE = path.join(os.tmpdir(), "onesuch-data", "creator_applications.json");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.lastName || !body.firstName || !body.brandName || !body.email) {
      return NextResponse.json({ error: "Veuillez remplir les champs obligatoires." }, { status: 400 });
    }

    const entry = {
      id: `APP-${Date.now()}`,
      createdAt: new Date().toISOString(),
      lastName: String(body.lastName),
      firstName: String(body.firstName),
      brandName: String(body.brandName),
      website: String(body.website || ""),
      email: String(body.email),
      message: String(body.message || ""),
    };

    const target = fs.existsSync(TMP_FILE) ? TMP_FILE : DATA_FILE;
    let list: unknown[] = [];
    if (fs.existsSync(target)) {
      try {
        list = JSON.parse(fs.readFileSync(target, "utf-8"));
      } catch {
        list = [];
      }
    }
    list.unshift(entry);
    const payload = JSON.stringify(list, null, 2);

    try {
      const dir = path.dirname(DATA_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(DATA_FILE, payload, "utf-8");
    } catch {
      const dir = path.dirname(TMP_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(TMP_FILE, payload, "utf-8");
    }

    return NextResponse.json({ ok: true, id: entry.id });
  } catch {
    return NextResponse.json({ error: "Erreur lors de l'envoi." }, { status: 400 });
  }
}
