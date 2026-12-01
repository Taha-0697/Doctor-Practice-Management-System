import { NextRequest, NextResponse } from "next/server";
import { assistantSchema } from "@dpms/schemas";
import { createAssistant, listAssistants } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor") throw new Error("Forbidden");
    const hospitalId =
      req.nextUrl.searchParams.get("hospitalId") ||
      req.headers.get("x-hospital-id") ||
      undefined;
    return NextResponse.json(
      await listAssistants(claims.doctorId!, hospitalId),
    );
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const body = assistantSchema.parse(await req.json());
    const created = await createAssistant(claims, body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
