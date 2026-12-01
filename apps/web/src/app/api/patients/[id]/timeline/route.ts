import { NextRequest, NextResponse } from "next/server";
import { getPatientTimeline } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const claims = await requireAuth(req);
    const { id } = await ctx.params;
    const timeline = await getPatientTimeline(claims, id);
    return NextResponse.json(timeline);
  } catch (err) {
    return jsonError(err);
  }
}

