import { NextRequest, NextResponse } from "next/server";
import { approveAssistantSchema } from "@dpms/schemas";
import { approveAssistant } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor" || !claims.doctorId)
      throw new Error("Forbidden");
    const { id } = await params;
    const body = approveAssistantSchema.parse(await req.json());
    return NextResponse.json(await approveAssistant(claims.doctorId, id, body));
  } catch (err) {
    return jsonError(err);
  }
}
