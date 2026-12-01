import { NextRequest, NextResponse } from "next/server";
import { assistantPaymentSchema } from "@dpms/schemas";
import { recordAssistantPayment } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor") throw new Error("Forbidden");
    const { id } = await ctx.params;
    const body = assistantPaymentSchema.parse(await req.json());
    const row = await recordAssistantPayment(id, body.amount, body.currency, body.period);
    return NextResponse.json(row, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

