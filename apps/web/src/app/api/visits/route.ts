import { NextRequest, NextResponse } from "next/server";
import { visitSchema } from "@dpms/schemas";
import { createVisit } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const body = visitSchema.parse(await req.json());
    const visit = await createVisit(claims, body);
    return NextResponse.json(visit, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

