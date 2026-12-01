import { NextRequest, NextResponse } from "next/server";
import { updateAppointmentStatusSchema } from "@dpms/schemas";
import { updateAppointmentStatus } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const claims = await requireAuth(req);
    const { id } = await ctx.params;
    const body = updateAppointmentStatusSchema.parse(await req.json());
    const updated = await updateAppointmentStatus(claims, id, body.status);
    return NextResponse.json(updated);
  } catch (err) {
    return jsonError(err);
  }
}

