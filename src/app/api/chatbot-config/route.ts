import { NextResponse } from "next/server";
import {
  getChatbotConfig,
  saveChatbotConfig,
  type ChatbotConfig,
} from "@/lib/chatbotStore";

const EXPECTED_PASSWORD = process.env.ADMIN_PASSWORD || "onesuch2026";

function isAuthorized(req: Request) {
  return req.headers.get("x-admin-password") === EXPECTED_PASSWORD;
}

export async function GET() {
  const config = getChatbotConfig();
  return NextResponse.json({ config });
}

export async function PUT(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { error: "Mot de passe admin invalide." },
      { status: 401 }
    );
  }
  try {
    const body = (await req.json()) as { config?: ChatbotConfig };
    if (!body.config) {
      return NextResponse.json(
        { error: "Configuration manquante." },
        { status: 400 }
      );
    }
    const saved = saveChatbotConfig(body.config);
    return NextResponse.json({ config: saved });
  } catch {
    return NextResponse.json(
      { error: "Impossible d'enregistrer la configuration." },
      { status: 400 }
    );
  }
}
