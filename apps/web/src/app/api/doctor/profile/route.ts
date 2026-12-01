import { NextRequest, NextResponse } from "next/server";
import { doctorProfileSchema } from "@dpms/schemas";
import { getDoctorProfile, updateDoctorProfile } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor" || !claims.doctorId)
      throw new Error("Forbidden");
    return NextResponse.json(await getDoctorProfile(claims.doctorId));
  } catch (err) {
    return jsonError(err);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor" || !claims.doctorId)
      throw new Error("Forbidden");
    const body = doctorProfileSchema.parse(await req.json());
    return NextResponse.json(await updateDoctorProfile(claims.doctorId, body));
  } catch (err) {
    return jsonError(err);
  }
}
