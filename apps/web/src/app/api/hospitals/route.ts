import { NextRequest, NextResponse } from "next/server";
import { hospitalSchema } from "@dpms/schemas";
import { createHospital, listDoctorHospitals } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const rows = await listDoctorHospitals(claims);
    return NextResponse.json(rows);
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor") throw new Error("Forbidden");
    const body = hospitalSchema.parse(await req.json());
    const created = await createHospital(claims.doctorId!, body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

