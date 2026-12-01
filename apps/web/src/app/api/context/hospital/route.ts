import { NextRequest, NextResponse } from "next/server";
import { checkHospitalAccess, setLastHospital } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const { hospitalId } = (await req.json()) as { hospitalId: string };
    await checkHospitalAccess(claims, hospitalId);
    await setLastHospital(claims.userId, hospitalId);
    return NextResponse.json({ activeHospitalId: hospitalId });
  } catch (err) {
    return jsonError(err);
  }
}

