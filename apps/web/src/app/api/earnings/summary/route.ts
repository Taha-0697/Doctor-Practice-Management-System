import { NextRequest, NextResponse } from "next/server";
import { getEarningsSummary } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const from = req.nextUrl.searchParams.get("from") ?? undefined;
    const to = req.nextUrl.searchParams.get("to") ?? undefined;
    const rawH =
      req.nextUrl.searchParams.get("hospitalId") ||
      req.headers.get("x-hospital-id") ||
      undefined;
    const hospitalId = rawH === "all" ? undefined : rawH;
    const summary = await getEarningsSummary(claims, { from, to, hospitalId });
    return NextResponse.json(summary);
  } catch (err) {
    return jsonError(err);
  }
}
