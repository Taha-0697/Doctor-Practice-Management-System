import { NextRequest, NextResponse } from "next/server";
import { listPublicDoctorHospitals } from "@dpms/services";
import { jsonError } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    return NextResponse.json(await listPublicDoctorHospitals(id));
  } catch (err) {
    return jsonError(err);
  }
}
