import { NextRequest, NextResponse } from "next/server";
import { getMyAssistantSummary } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "assistant") throw new Error("Forbidden");
    return NextResponse.json(await getMyAssistantSummary(claims));
  } catch (err) {
    return jsonError(err);
  }
}

