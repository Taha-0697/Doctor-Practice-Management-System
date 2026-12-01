import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { updateAppointment } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

const schema = z.object({
  startsAt: z.string().optional(),
  status: z.string().optional(),
  notes: z.string().optional(),
  feeAmount: z.number().int().min(0).optional(),
  discountAmount: z.number().int().min(0).optional(),
});

export async function PATCH(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  try {
    const claims = await requireAuth(req);
    const { id } = await ctx.params;
    const body = schema.parse(await req.json());
    return NextResponse.json(await updateAppointment(claims, id, body));
  } catch (err) {
    return jsonError(err);
  }
}
