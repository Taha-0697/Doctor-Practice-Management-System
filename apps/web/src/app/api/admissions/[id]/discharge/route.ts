import { NextRequest, NextResponse } from "next/server";
import { dischargeAdmission } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const claims = await requireAuth(req);
    const { id } = await ctx.params;
    const row = await dischargeAdmission(claims, id);
    return NextResponse.json(row);
  } catch (err) {
    return jsonError(err);
  }
}

