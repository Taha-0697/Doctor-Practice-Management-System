import { NextRequest, NextResponse } from "next/server";
import { directoryHospitalSchema } from "@dpms/schemas";
import { addDirectoryHospital, listDirectoryHospitals } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const q = req.nextUrl.searchParams.get("q") ?? "";
    return NextResponse.json(await listDirectoryHospitals(q));
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const body = directoryHospitalSchema.parse(await req.json());
    const row = await addDirectoryHospital({
      ...body,
      addedByUserId: claims.userId,
    });
    return NextResponse.json(row ?? { ok: true }, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
