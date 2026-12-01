import { NextRequest, NextResponse } from "next/server";
import { patientSchema } from "@dpms/schemas";
import { createPatient, searchPatients } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const q = req.nextUrl.searchParams.get("q") ?? "";
    const hospitalId =
      req.nextUrl.searchParams.get("hospitalId") ||
      req.headers.get("x-hospital-id") ||
      undefined;
    const rows = await searchPatients(claims, q, undefined, hospitalId);
    return NextResponse.json(rows);
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const body = patientSchema.parse(await req.json());
    const res = await createPatient(claims, body);
    return NextResponse.json(res, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
