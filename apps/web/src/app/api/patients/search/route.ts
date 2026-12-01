import { NextRequest, NextResponse } from "next/server";
import { searchPatients } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const q = req.nextUrl.searchParams.get("q") ?? "";
    const rows = await searchPatients(claims, q);
    return NextResponse.json(rows);
  } catch (err) {
    return jsonError(err);
  }
}

