import { NextRequest, NextResponse } from "next/server";
import { prescriptionSchema } from "@dpms/schemas";
import { createPrescription } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const body = prescriptionSchema.parse(await req.json());
    const res = await createPrescription(claims, body);
    return NextResponse.json(res, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

