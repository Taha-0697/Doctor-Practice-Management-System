import { NextRequest, NextResponse } from "next/server";
import { getAdminStats } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const r = String(claims.role);
    if (r !== "admin" && r !== "staff") throw new Error("Forbidden");
    return NextResponse.json(await getAdminStats());
  } catch (err) {
    return jsonError(err);
  }
}
