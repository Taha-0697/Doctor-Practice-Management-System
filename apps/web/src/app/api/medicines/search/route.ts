import { NextRequest, NextResponse } from "next/server";
import { searchMedicines } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await requireAuth(req);
    const q = req.nextUrl.searchParams.get("q") ?? "";
    const rows = await searchMedicines(q);
    return NextResponse.json(rows);
  } catch (err) {
    return jsonError(err);
  }
}

