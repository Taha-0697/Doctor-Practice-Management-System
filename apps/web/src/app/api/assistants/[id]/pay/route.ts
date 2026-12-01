import { NextRequest, NextResponse } from "next/server";
import { assistantPaymentSchema } from "@dpms/schemas";
import { findDoctorAssistant, recordAssistantPayment } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor" || !claims.doctorId)
      throw new Error("Forbidden");
    const { id } = await ctx.params;
    await findDoctorAssistant(claims.doctorId, id);
    const body = assistantPaymentSchema.parse(await req.json());
    return NextResponse.json(
      await recordAssistantPayment(id, body.amount, body.currency, body.period),
      { status: 201 },
    );
  } catch (err) {
    return jsonError(err);
  }
}
