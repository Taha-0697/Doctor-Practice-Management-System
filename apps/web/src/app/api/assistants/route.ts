import { NextRequest, NextResponse } from "next/server";
import { db, assistants, eq } from "@dpms/db";
import { assistantSchema } from "@dpms/schemas";
import { createAssistant } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor") throw new Error("Forbidden");
    const rows = await db.select().from(assistants).where(eq(assistants.doctorId, claims.doctorId!));
    return NextResponse.json(rows);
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

