import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { updateAssistantPay } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

const bodySchema = z.object({
  payType: z.enum(["fixed", "per_appointment", "both"]),
  payAmount: z.number().int().nonnegative(),
  hospitalId: z.string().uuid().optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor" || !claims.doctorId)
      throw new Error("Forbidden");
    const { id } = await params;
    const body = bodySchema.parse(await req.json());
    return NextResponse.json(
      await updateAssistantPay(claims.doctorId, id, body),
    );
  } catch (err) {
    return jsonError(err);
  }
}
